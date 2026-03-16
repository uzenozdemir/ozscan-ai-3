import { TrendingUp, Zap, Activity, Star, ArrowRight, Clock, ChevronRight } from 'lucide-react';
import { useApp, ScanResult } from '../context/AppContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';

function ScoreRing({ score, size = 80 }: { score: number; size?: number }) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : score >= 40 ? '#f97316' : '#ef4444';

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#27272a" strokeWidth={6} />
      <circle
        cx={size / 2} cy={size / 2} r={radius} fill="none"
        stroke={color} strokeWidth={6}
        strokeDasharray={circumference} strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central" fill="white" fontSize={size * 0.22} fontWeight="bold">
        {score}
      </text>
    </svg>
  );
}

function ScanCard({ scan, t }: { scan: ScanResult; t: (k: any) => string }) {
  const gradeColor: Record<string, string> = { A: 'text-green-400', B: 'text-blue-400', C: 'text-yellow-400', D: 'text-orange-400', F: 'text-red-400' };

  return (
    <div className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-4 transition-all group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold truncate">{scan.brand}</h4>
          <p className="text-zinc-500 text-xs mt-0.5 flex items-center gap-1">
            <Clock size={10} />
            {new Date(scan.date).toLocaleDateString()}
          </p>
        </div>
        <ScoreRing score={scan.overallScore} size={52} />
      </div>
      <div className="grid grid-cols-3 gap-2 mt-3">
        <div className="bg-zinc-800/60 rounded-lg p-2 text-center">
          <div className="text-xs text-zinc-500 mb-0.5">{t('dash_supply_chain')}</div>
          <div className="text-sm font-bold text-white">{scan.supplyChainScore}</div>
        </div>
        <div className="bg-zinc-800/60 rounded-lg p-2 text-center">
          <div className="text-xs text-zinc-500 mb-0.5">{t('dash_carbon')}</div>
          <div className="text-sm font-bold text-white">{scan.carbonScore}</div>
        </div>
        <div className="bg-zinc-800/60 rounded-lg p-2 text-center">
          <div className="text-xs text-zinc-500 mb-0.5">{t('dash_labor')}</div>
          <div className={`text-sm font-bold ${gradeColor[scan.laborGrade] || 'text-zinc-300'}`}>{scan.laborGrade}</div>
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { t, user, setCurrentPage } = useApp();

  if (!user) return null;

  const recentScans = user.scanHistory.slice(0, 6);
  const avgScore = recentScans.length > 0
    ? Math.round(recentScans.reduce((s, r) => s + r.overallScore, 0) / recentScans.length)
    : 0;

  const trendData = recentScans.slice(0, 6).reverse().map((s, i) => ({
    name: `#${i + 1}`,
    score: s.overallScore,
  }));

  const radarData = recentScans.length > 0 ? [
    { subject: t('chart_supply'), val: recentScans[0]?.supplyChainScore || 0 },
    { subject: t('chart_carbon'), val: recentScans[0]?.carbonScore || 0 },
    { subject: t('chart_labor'), val: recentScans[0]?.laborGrade === 'A' ? 90 : recentScans[0]?.laborGrade === 'B' ? 75 : 55 },
    { subject: t('chart_sentiment'), val: recentScans[0]?.sentimentScore || 0 },
    { subject: t('chart_overall'), val: recentScans[0]?.overallScore || 0 },
  ] : [];

  const stats = [
    { label: t('dash_total_scans'), value: user.totalScans, icon: Activity, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: t('dash_brands_tracked'), value: user.watchlist.length, icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { label: t('dash_avg_score'), value: avgScore || '—', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: t('dash_credits_left'), value: user.credits, icon: Zap, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('dash_welcome')}</h1>
          <p className="text-zinc-400 mt-1">{t('dash_subtitle')}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon size={18} className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-zinc-500 text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Credits warning */}
        {user.credits === 0 && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-red-400" />
              <span className="text-red-400 text-sm font-medium">{t('credits_zero')}</span>
            </div>
            <button onClick={() => setCurrentPage('pricing')} className="text-xs bg-red-500 hover:bg-red-400 text-white px-3 py-1.5 rounded-lg font-medium transition-colors">
              {t('settings_buy_credits')}
            </button>
          </div>
        )}
        {user.credits > 0 && user.credits <= 2 && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-yellow-400" />
              <span className="text-yellow-400 text-sm font-medium">{t('credits_low')}</span>
            </div>
            <button onClick={() => setCurrentPage('pricing')} className="text-xs bg-yellow-500 hover:bg-yellow-400 text-black px-3 py-1.5 rounded-lg font-semibold transition-colors">
              {t('settings_buy_credits')}
            </button>
          </div>
        )}

        {/* Charts + Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-5">
            {trendData.length > 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">{t('chart_score_trend')}</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff' }} />
                    <Area type="monotone" dataKey="score" stroke="#22c55e" fill="url(#dashGrad)" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center justify-center h-40">
                <div className="text-center">
                  <Activity size={32} className="text-zinc-700 mx-auto mb-2" />
                  <p className="text-zinc-500 text-sm">{t('dash_no_scans')}</p>
                </div>
              </div>
            )}

            {/* Quick actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { page: 'scanner', label: t('nav_scanner'), icon: Activity, color: 'bg-green-500' },
                { page: 'battle', label: t('nav_battle'), icon: Zap, color: 'bg-purple-500' },
                { page: 'watchlist', label: t('nav_watchlist'), icon: Star, color: 'bg-yellow-500' },
              ].map(a => (
                <button key={a.page} onClick={() => setCurrentPage(a.page)} className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-4 flex items-center justify-between group transition-all">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 ${a.color} rounded-lg flex items-center justify-center`}>
                      <a.icon size={15} className="text-black" />
                    </div>
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white">{a.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-zinc-600 group-hover:text-zinc-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Radar (last scan) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-1">Son Analiz Profili</h3>
            {radarData.length > 0 ? (
              <>
                <p className="text-zinc-500 text-xs mb-2">{recentScans[0]?.brand}</p>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#27272a" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 11 }} />
                    <Radar dataKey="val" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="text-center mt-2">
                  <ScoreRing score={recentScans[0]?.overallScore || 0} size={72} />
                  <p className="text-zinc-500 text-xs mt-1">{t('scanner_overall')}</p>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-48">
                <p className="text-zinc-600 text-sm text-center">{t('dash_no_scans')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Scans */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">{t('dash_recent')}</h3>
            <button onClick={() => setCurrentPage('scanner')} className="text-green-400 hover:text-green-300 text-sm flex items-center gap-1 transition-colors">
              {t('scanner_btn')} <ArrowRight size={14} />
            </button>
          </div>
          {recentScans.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center">
              <Activity size={40} className="text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400">{t('dash_no_scans')}</p>
              <button onClick={() => setCurrentPage('scanner')} className="mt-4 bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
                {t('scanner_btn')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentScans.map(scan => (
                <ScanCard key={scan.id} scan={scan} t={t} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
