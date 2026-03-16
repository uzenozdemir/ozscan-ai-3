import { ArrowRight, Zap, Shield, Globe, Cpu, Star, TrendingUp, Users, CheckCircle, Activity, Leaf, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar
} from 'recharts';

const radarData = (t: (k: any) => string) => [
  { subject: t('chart_supply'), A: 82, B: 65 },
  { subject: t('chart_carbon'), A: 71, B: 88 },
  { subject: t('chart_labor'), A: 90, B: 55 },
  { subject: t('chart_sentiment'), A: 78, B: 72 },
  { subject: t('chart_overall'), A: 85, B: 68 },
];

const trendData = (t: (k: any) => string) => [
  { name: t('chart_month_jan'), score: 68 },
  { name: t('chart_month_feb'), score: 72 },
  { name: t('chart_month_mar'), score: 75 },
  { name: t('chart_month_apr'), score: 71 },
  { name: t('chart_month_may'), score: 80 },
  { name: t('chart_month_jun'), score: 85 },
];

const activityData = (t: (k: any) => string) => [
  { name: t('chart_month_jan'), scans: 120 },
  { name: t('chart_month_feb'), scans: 180 },
  { name: t('chart_month_mar'), scans: 150 },
  { name: t('chart_month_apr'), scans: 210 },
  { name: t('chart_month_may'), scans: 190 },
  { name: t('chart_month_jun'), scans: 260 },
];

export function HomePage() {
  const { t, setCurrentPage, isAuthenticated, setShowAuthModal, setAuthModalMode } = useApp();

  const handleStart = () => {
    if (isAuthenticated) {
      setCurrentPage('scanner');
    } else {
      setAuthModalMode('signup');
      setShowAuthModal(true);
    }
  };

  const features = [
    { icon: Activity, key: 'feat1', color: 'text-green-400', bg: 'bg-green-400/10' },
    { icon: Leaf, key: 'feat2', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { icon: Star, key: 'feat3', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { icon: Scale, key: 'feat4', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { icon: Zap, key: 'feat5', color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { icon: Shield, key: 'feat6', color: 'text-red-400', bg: 'bg-red-400/10' },
  ];

  const stats = [
    { value: '50K+', key: 'hero_stat1' },
    { value: '120+', key: 'hero_stat2' },
    { value: '97%', key: 'hero_stat3' },
    { value: '12K+', key: 'hero_stat4' },
  ];

  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-green-400/5 rounded-full blur-3xl" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              {t('hero_badge')}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6">
              <span className="text-white">{t('hero_title')}</span>
              <br />
              <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                {t('hero_title2')}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('hero_desc')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button
                onClick={handleStart}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-lg shadow-green-500/20 hover:shadow-green-500/30 hover:scale-105"
              >
                {t('hero_cta_primary')}
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => setCurrentPage('pricing')}
                className="flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-medium px-8 py-4 rounded-xl text-base transition-all duration-200"
              >
                {t('hero_cta_secondary')}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map(stat => (
                <div key={stat.key} className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 backdrop-blur-sm">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-zinc-400">{t(stat.key as any)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('features_title')}</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">{t('features_desc')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, key, color, bg }) => (
              <div key={key} className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-2xl p-6 transition-all duration-300 group hover:bg-zinc-800/50">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className={color} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{t(`${key}_title` as any)}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{t(`${key}_desc` as any)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Charts / Bento Grid */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('chart_brand_comparison')}</h2>
            <p className="text-zinc-400">{t('features_desc')}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Radar */}
            <div className="lg:col-span-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-1">{t('chart_brand_comparison')}</h3>
              <p className="text-zinc-500 text-xs mb-4">Nike vs Adidas</p>
              <ResponsiveContainer width="100%" height={240}>
                <RadarChart data={radarData(t)}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 11 }} />
                  <Radar name="Nike" dataKey="A" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} />
                  <Radar name="Adidas" dataKey="B" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.15} />
                </RadarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2 justify-center">
                <div className="flex items-center gap-1.5 text-xs text-zinc-400"><span className="w-2 h-2 bg-green-500 rounded-full" />Nike</div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400"><span className="w-2 h-2 bg-blue-400 rounded-full" />Adidas</div>
              </div>
            </div>

            {/* Trend */}
            <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-1">{t('chart_score_trend')}</h3>
              <p className="text-zinc-500 text-xs mb-4">2024</p>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={trendData(t)}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[60, 90]} tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff' }} />
                  <Area type="monotone" dataKey="score" stroke="#22c55e" fill="url(#scoreGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Bar */}
            <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-1">{t('chart_scan_activity')}</h3>
              <p className="text-zinc-500 text-xs mb-4">Platform geneli tarama sayısı</p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={activityData(t)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="scans" fill="#22c55e" radius={[4, 4, 0, 0]} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* CTA mini */}
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <Cpu size={20} className="text-black" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">AI-Powered</h3>
                <p className="text-zinc-400 text-sm">Gemini Pro destekli gerçek zamanlı analiz motoru</p>
              </div>
              <div className="mt-6 space-y-2">
                {['Supply Chain Intelligence', 'Carbon Footprint AI', 'Sentiment Engine'].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                    <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <button onClick={handleStart} className="mt-6 w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-3 rounded-xl text-sm transition-colors">
                {t('hero_cta_primary')} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-30">
            {['GOOGLE', 'MICROSOFT', 'AMAZON', 'NIKE', 'UNILEVER', 'H&M'].map(brand => (
              <span key={brand} className="text-white font-bold text-lg tracking-widest">{brand}</span>
            ))}
          </div>
          <p className="text-center text-zinc-600 text-sm mt-4">Trusted by leading global brands</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-transparent border border-green-500/20 rounded-3xl p-12">
            <Globe size={48} className="text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Markaları Mercek Altına Al
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
              Ücretsiz başla, 5 kredi ile ilk analizini yap. Kredi kartı gerekmez.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={handleStart} className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl transition-all hover:scale-105">
                <Users size={18} />
                {t('hero_cta_primary')}
              </button>
              <button onClick={() => setCurrentPage('pricing')} className="flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-medium px-8 py-4 rounded-xl transition-colors">
                <TrendingUp size={18} />
                {t('pricing_title')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
