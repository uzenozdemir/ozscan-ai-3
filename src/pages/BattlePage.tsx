import { useState } from 'react';
import { Zap, AlertCircle, Shield, Leaf, Scale, Star, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from 'recharts';

interface BattleResult {
  brand: string;
  supplyChainScore: number;
  carbonScore: number;
  laborGrade: string;
  sentimentScore: number;
  overallScore: number;
}

function laborToNum(grade: string) {
  return grade === 'A' ? 90 : grade === 'B' ? 75 : grade === 'C' ? 60 : grade === 'D' ? 40 : 20;
}

async function fakeScan(brand: string): Promise<BattleResult> {
  await new Promise(r => setTimeout(r, 1000 + Math.random() * 1000));
  const base = 40 + Math.floor(Math.random() * 50);
  const v = () => Math.floor((Math.random() - 0.5) * 20);
  const s = Math.min(100, Math.max(10, base + v()));
  const c = Math.min(100, Math.max(10, base + v()));
  const sent = Math.min(100, Math.max(10, base + 10 + v()));
  const overall = Math.round((s + c + sent) / 3);
  const grade = overall >= 80 ? 'A' : overall >= 65 ? 'B' : overall >= 50 ? 'C' : overall >= 35 ? 'D' : 'F';
  return { brand, supplyChainScore: s, carbonScore: c, laborGrade: grade, sentimentScore: sent, overallScore: overall };
}

export function BattlePage() {
  const { t, isAuthenticated, user, setShowAuthModal, setAuthModalMode, spendCredit, setCurrentPage } = useApp();
  const [brandA, setBrandA] = useState('');
  const [brandB, setBrandB] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultA, setResultA] = useState<BattleResult | null>(null);
  const [resultB, setResultB] = useState<BattleResult | null>(null);
  const [authWarning, setAuthWarning] = useState(false);
  const [creditWarning, setCreditWarning] = useState(false);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandA.trim() || !brandB.trim()) return;
    setAuthWarning(false); setCreditWarning(false);

    if (!isAuthenticated) { setAuthWarning(true); return; }
    if (!user || user.credits < 2) { setCreditWarning(true); return; }

    setLoading(true);
    setResultA(null); setResultB(null);

    const [a, b] = await Promise.all([fakeScan(brandA.trim()), fakeScan(brandB.trim())]);
    spendCredit(); spendCredit();
    setResultA(a); setResultB(b);
    setLoading(false);
  };

  const radarData = resultA && resultB ? [
    { subject: t('chart_supply'), A: resultA.supplyChainScore, B: resultB.supplyChainScore },
    { subject: t('chart_carbon'), A: resultA.carbonScore, B: resultB.carbonScore },
    { subject: t('chart_labor'), A: laborToNum(resultA.laborGrade), B: laborToNum(resultB.laborGrade) },
    { subject: t('chart_sentiment'), A: resultA.sentimentScore, B: resultB.sentimentScore },
    { subject: t('chart_overall'), A: resultA.overallScore, B: resultB.overallScore },
  ] : [];

  const winner = resultA && resultB
    ? resultA.overallScore > resultB.overallScore ? resultA.brand
    : resultB.overallScore > resultA.overallScore ? resultB.brand
    : null
    : null;

  const gradeColor: Record<string, string> = { A: 'text-green-400', B: 'text-blue-400', C: 'text-yellow-400', D: 'text-orange-400', F: 'text-red-400' };

  const metrics = resultA && resultB ? [
    { label: t('scanner_supply_score'), icon: Shield, a: resultA.supplyChainScore, b: resultB.supplyChainScore },
    { label: t('scanner_carbon_est'), icon: Leaf, a: resultA.carbonScore, b: resultB.carbonScore },
    { label: t('scanner_sentiment_live'), icon: Star, a: resultA.sentimentScore, b: resultB.sentimentScore },
    { label: t('scanner_overall'), icon: Zap, a: resultA.overallScore, b: resultB.overallScore },
  ] : [];

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{t('battle_title')}</h1>
          <p className="text-zinc-400 mt-1">{t('battle_desc')}</p>
          <p className="text-zinc-600 text-xs mt-1">2 kredi harcar</p>
        </div>

        <form onSubmit={handleCompare} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">{t('battle_brand_a')}</label>
              <input
                value={brandA} onChange={e => setBrandA(e.target.value)}
                placeholder="Nike, Tesla, H&M..."
                className="w-full bg-zinc-800 border border-zinc-700 focus:border-green-500 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-600"
              />
            </div>
            <div className="flex items-end justify-center pb-1">
              <div className="bg-zinc-800 border border-zinc-700 text-zinc-400 font-bold text-lg w-12 h-12 flex items-center justify-center rounded-xl">
                {t('battle_vs')}
              </div>
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-2">{t('battle_brand_b')}</label>
              <input
                value={brandB} onChange={e => setBrandB(e.target.value)}
                placeholder="Adidas, Ford, Zara..."
                className="w-full bg-zinc-800 border border-zinc-700 focus:border-blue-500 text-white rounded-xl px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-600"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading || !brandA.trim() || !brandB.trim()}
            className="mt-5 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 disabled:from-zinc-700 disabled:to-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed text-black font-bold py-4 rounded-xl transition-all"
          >
            {loading ? (
              <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />{t('scanner_scanning')}</>
            ) : (
              <><Zap size={18} />{t('battle_compare')}</>
            )}
          </button>
        </form>

        {authWarning && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-yellow-400" />
              <span className="text-yellow-400 text-sm">{t('scanner_auth_required')}</span>
            </div>
            <button onClick={() => { setAuthModalMode('login'); setShowAuthModal(true); }} className="text-xs bg-yellow-500 text-black font-semibold px-3 py-1.5 rounded-lg">
              {t('nav_login')}
            </button>
          </div>
        )}

        {creditWarning && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-red-400" />
              <span className="text-red-400 text-sm">{t('scanner_credit_required')} (2 kredi gerekli)</span>
            </div>
            <button onClick={() => setCurrentPage('pricing')} className="text-xs bg-red-500 text-white font-semibold px-3 py-1.5 rounded-lg">
              {t('settings_buy_credits')}
            </button>
          </div>
        )}

        {resultA && resultB && !loading && (
          <div className="space-y-5">
            {/* Winner banner */}
            <div className={`rounded-2xl p-5 flex items-center gap-4 border ${winner ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-zinc-800/50 border-zinc-700'}`}>
              <Trophy size={28} className={winner ? 'text-yellow-400' : 'text-zinc-500'} />
              <div>
                <div className="text-white font-bold text-lg">
                  {winner ? `${t('battle_winner')}: ${winner}` : t('battle_tie')}
                </div>
                <div className="text-zinc-400 text-sm">
                  {resultA.overallScore} vs {resultB.overallScore} — {t('scanner_overall')}
                </div>
              </div>
            </div>

            {/* Radar */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4">{t('chart_brand_comparison')}</h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 11 }} />
                  <Radar name={resultA.brand} dataKey="A" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} />
                  <Radar name={resultB.brand} dataKey="B" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.15} />
                  <Legend wrapperStyle={{ color: '#a1a1aa', fontSize: '12px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Metric comparison */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              {metrics.map(({ label, icon: Icon, a, b }) => {
                const aWins = a > b;
                const bWins = b > a;
                return (
                  <div key={label}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={14} className="text-zinc-500" />
                      <span className="text-zinc-400 text-sm">{label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-bold w-8 text-right ${aWins ? 'text-green-400' : 'text-zinc-400'}`}>{a}</span>
                      <div className="flex-1 flex gap-1 h-3 rounded-full overflow-hidden bg-zinc-800">
                        <div className="bg-green-500 h-full rounded-full transition-all duration-700" style={{ width: `${(a / (a + b)) * 100}%` }} />
                        <div className="bg-blue-500 h-full rounded-full transition-all duration-700" style={{ width: `${(b / (a + b)) * 100}%` }} />
                      </div>
                      <span className={`text-sm font-bold w-8 ${bWins ? 'text-blue-400' : 'text-zinc-400'}`}>{b}</span>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-600 mt-0.5 px-11">
                      <span>{resultA.brand}</span>
                      <span>{resultB.brand}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Labor grades */}
            <div className="grid grid-cols-2 gap-4">
              {[{ r: resultA }, { r: resultB }].map(({ r }) => (
                <div key={r.brand} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 text-center">
                  <Scale size={20} className="text-zinc-500 mx-auto mb-2" />
                  <div className={`text-4xl font-black mb-1 ${gradeColor[r.laborGrade]}`}>{r.laborGrade}</div>
                  <div className="text-zinc-500 text-xs">{t('scanner_labor_grade')}</div>
                  <div className="text-white text-sm font-medium mt-1">{r.brand}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
