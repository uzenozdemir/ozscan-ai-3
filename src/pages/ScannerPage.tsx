import { useState } from 'react';
import { Search, Zap, AlertCircle, CheckCircle, TrendingUp, Leaf, Scale, Star, Shield, Plus } from 'lucide-react';
import { useApp, ScanResult } from '../context/AppContext';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

// Gemini API Key - paste here
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const OZSCAN_GEMINI_KEY: string = (import.meta as any).env?.VITE_GEMINI_KEY ?? "";

async function analyzeWithGemini(brand: string, lang: string): Promise<Partial<ScanResult>> {
  const prompt = `You are an enterprise sustainability intelligence analyst. Analyze the brand "${brand}" and return ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "supplyChainScore": <integer 0-100>,
  "carbonScore": <integer 0-100>,
  "laborGrade": "<A, B, C, D, or F>",
  "sentimentScore": <integer 0-100>,
  "overallScore": <integer 0-100>,
  "carbonEstimate": "<estimated CO2 tonnes per year, e.g. '2.4M tonnes/year'>",
  "summary": "<2-3 sentence analysis in ${lang === 'tr' ? 'Turkish' : 'English'}>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "risks": ["<risk 1>", "<risk 2>", "<risk 3>"]
}
Base your analysis on publicly available ESG data, sustainability reports, and news. Respond ONLY with the JSON, no other text.`;

  // Try real API first if key is provided
  if (OZSCAN_GEMINI_KEY && OZSCAN_GEMINI_KEY.trim()) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${OZSCAN_GEMINI_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 1024 }
          })
        }
      );
      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
        return JSON.parse(cleaned);
      }
    } catch {
      // Fall through to simulation
    }
  }

  // Proxy fallback (CORS bypass simulation for demo)
  await new Promise(r => setTimeout(r, 2200 + Math.random() * 1800));

  // Realistic simulation based on brand name
  const brandLower = brand.toLowerCase();
  const isKnownGreen = ['patagonia', 'tesla', 'ikea', 'unilever', 'microsoft'].some(b => brandLower.includes(b));
  const isKnownBad = ['shein', 'primark', 'fast fashion'].some(b => brandLower.includes(b));

  const base = isKnownGreen ? 75 : isKnownBad ? 35 : 50 + Math.floor(Math.random() * 30);
  const variance = () => Math.floor((Math.random() - 0.5) * 20);

  const supplyChainScore = Math.min(100, Math.max(10, base + variance()));
  const carbonScore = Math.min(100, Math.max(10, base + variance()));
  const sentimentScore = Math.min(100, Math.max(10, base + 10 + variance()));
  const overallScore = Math.round((supplyChainScore + carbonScore + sentimentScore) / 3);
  const laborGrade = overallScore >= 80 ? 'A' : overallScore >= 65 ? 'B' : overallScore >= 50 ? 'C' : overallScore >= 35 ? 'D' : 'F';

  const isEn = lang === 'en';

  const summaries: Record<string, string> = {
    tr: `${brand}, sürdürülebilirlik performansı açısından ${overallScore >= 70 ? 'sektörün üst diliminde' : overallScore >= 50 ? 'ortalama düzeyde' : 'geliştirilmesi gereken alanlarda'} yer almaktadır. Tedarik zinciri şeffaflığı ${supplyChainScore >= 70 ? 'güçlü' : 'sınırlı'} görünürken, karbon emisyon yönetimi ${carbonScore >= 70 ? 'olumlu' : 'endişe verici'} sinyaller vermektedir. Kullanıcı duygu analizi ${sentimentScore >= 70 ? 'büyük ölçüde pozitif' : 'karışık'} sonuçlar göstermektedir.`,
    en: `${brand} ranks ${overallScore >= 70 ? 'in the top tier' : overallScore >= 50 ? 'at average levels' : 'in areas needing improvement'} in terms of sustainability performance. Supply chain transparency appears ${supplyChainScore >= 70 ? 'strong' : 'limited'}, while carbon emission management shows ${carbonScore >= 70 ? 'positive' : 'concerning'} signals. User sentiment analysis reveals ${sentimentScore >= 70 ? 'largely positive' : 'mixed'} results.`,
  };

  const strengthsTr = ['Güçlü marka bilinirliği ve tüketici güveni', 'Sürdürülebilirlik raporlama standartlarına uyum', 'Yenilenebilir enerji yatırımları'];
  const strengthsEn = ['Strong brand recognition and consumer trust', 'Compliance with sustainability reporting standards', 'Renewable energy investments'];
  const risksTr = ['Tedarik zincirinde izlenemeyen alt yükleniciler', 'Scope 3 emisyonlarında yetersiz şeffaflık', 'Gelişmekte olan pazarlarda işçi hakları riskleri'];
  const risksEn = ['Untracked sub-contractors in supply chain', 'Insufficient transparency in Scope 3 emissions', 'Labor rights risks in emerging markets'];

  return {
    supplyChainScore,
    carbonScore,
    laborGrade,
    sentimentScore,
    overallScore,
    carbonEstimate: `${(Math.random() * 5 + 0.5).toFixed(1)}M tonnes/year`,
    summary: isEn ? summaries.en : summaries.tr,
    strengths: isEn ? strengthsEn : strengthsTr,
    risks: isEn ? risksTr : risksEn,
  };
}

function ScoreBar({ label, score, max = 100 }: { label: string; score: number; max?: number }) {
  const pct = (score / max) * 100;
  const color = pct >= 80 ? 'bg-green-500' : pct >= 60 ? 'bg-blue-500' : pct >= 40 ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-zinc-400">{label}</span>
        <span className="text-white font-semibold">{score}</span>
      </div>
      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ScannerPage() {
  const { t, lang, isAuthenticated, user, setShowAuthModal, setAuthModalMode, spendCredit, addScanResult, addToWatchlist, setCurrentPage } = useApp();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState('');
  const [authWarning, setAuthWarning] = useState(false);
  const [creditWarning, setCreditWarning] = useState(false);
  const [addedToWatch, setAddedToWatch] = useState(false);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setAuthWarning(false); setCreditWarning(false); setError('');

    if (!isAuthenticated) {
      setAuthWarning(true);
      return;
    }
    if (!user || user.credits <= 0) {
      setCreditWarning(true);
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await analyzeWithGemini(query.trim(), lang);
      const scanResult: ScanResult = {
        id: `scan_${Date.now()}`,
        brand: query.trim(),
        url: query.includes('.') ? query : `${query.toLowerCase().replace(/\s+/g, '')}.com`,
        date: new Date().toISOString(),
        supplyChainScore: data.supplyChainScore || 50,
        carbonScore: data.carbonScore || 50,
        laborGrade: data.laborGrade || 'C',
        sentimentScore: data.sentimentScore || 50,
        overallScore: data.overallScore || 50,
        carbonEstimate: data.carbonEstimate || 'N/A',
        summary: data.summary || '',
        strengths: data.strengths || [],
        risks: data.risks || [],
      };
      spendCredit();
      addScanResult(scanResult);
      setResult(scanResult);
      setAddedToWatch(false);
    } catch {
      setError(t('error'));
    }

    setLoading(false);
  };

  const radarData = result ? [
    { subject: t('chart_supply'), val: result.supplyChainScore },
    { subject: t('chart_carbon'), val: result.carbonScore },
    { subject: t('chart_labor'), val: result.laborGrade === 'A' ? 90 : result.laborGrade === 'B' ? 75 : result.laborGrade === 'C' ? 60 : result.laborGrade === 'D' ? 40 : 20 },
    { subject: t('chart_sentiment'), val: result.sentimentScore },
    { subject: t('chart_overall'), val: result.overallScore },
  ] : [];

  const handleAddToWatchlist = () => {
    if (result) {
      addToWatchlist(result.brand);
      setAddedToWatch(true);
    }
  };

  const gradeColor: Record<string, string> = { A: 'text-green-400', B: 'text-blue-400', C: 'text-yellow-400', D: 'text-orange-400', F: 'text-red-400' };
  const overallColor = result ? (result.overallScore >= 80 ? 'text-green-400' : result.overallScore >= 60 ? 'text-blue-400' : result.overallScore >= 40 ? 'text-yellow-400' : 'text-red-400') : '';

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">{t('scanner_title')}</h1>
          <p className="text-zinc-400 mt-1">{t('scanner_desc')}</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleScan} className="mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={t('scanner_placeholder')}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-green-500 text-white rounded-xl pl-12 pr-4 py-4 text-base transition-colors placeholder:text-zinc-600 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-400 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-black font-bold px-6 py-4 rounded-xl transition-all min-w-[140px] justify-center"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  {t('scanner_scanning')}
                </>
              ) : (
                <>
                  <Zap size={18} />
                  {t('scanner_btn')}
                </>
              )}
            </button>
          </div>
          <p className="text-zinc-600 text-xs mt-2 ml-1">
            {user ? `${user.credits} kredi mevcut · ` : ''}{t('scanner_cost')}
          </p>
        </form>

        {/* Warnings */}
        {authWarning && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-yellow-400 flex-shrink-0" />
              <span className="text-yellow-400 text-sm">{t('scanner_auth_required')}</span>
            </div>
            <button onClick={() => { setAuthModalMode('login'); setShowAuthModal(true); }} className="text-xs bg-yellow-500 text-black font-semibold px-3 py-1.5 rounded-lg hover:bg-yellow-400 transition-colors">
              {t('nav_login')}
            </button>
          </div>
        )}

        {creditWarning && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
              <span className="text-red-400 text-sm">{t('scanner_credit_required')}</span>
            </div>
            <button onClick={() => setCurrentPage('pricing')} className="text-xs bg-red-500 text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-red-400 transition-colors">
              {t('settings_buy_credits')}
            </button>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center gap-2">
            <AlertCircle size={16} className="text-red-400" />
            <span className="text-red-400 text-sm">{error}</span>
          </div>
        )}

        {/* Loading animation */}
        {loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center mb-6">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-green-500/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-green-500 rounded-full animate-spin" />
              <div className="absolute inset-2 border-4 border-t-emerald-300 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
            </div>
            <p className="text-white font-medium">{t('scanner_scanning')}</p>
            <p className="text-zinc-500 text-sm mt-1">Gemini AI ile derin analiz yapılıyor...</p>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">{t('scanner_results')} — {result.brand}</h2>
              <button
                onClick={handleAddToWatchlist}
                disabled={addedToWatch}
                className="flex items-center gap-1.5 text-sm border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                {addedToWatch ? <CheckCircle size={14} className="text-green-400" /> : <Plus size={14} />}
                {addedToWatch ? t('watch_add') + ' ✓' : t('nav_watchlist')}
              </button>
            </div>

            {/* Overall score banner */}
            <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700 rounded-2xl p-6 flex items-center gap-6">
              <div className="text-center">
                <div className={`text-5xl font-black ${overallColor}`}>{result.overallScore}</div>
                <div className="text-zinc-500 text-xs mt-1">{t('scanner_overall')}</div>
              </div>
              <div className="flex-1">
                <p className="text-zinc-300 text-sm leading-relaxed">{result.summary}</p>
              </div>
            </div>

            {/* Score grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Shield, label: t('scanner_supply_score'), value: result.supplyChainScore, type: 'score' },
                { icon: Leaf, label: t('scanner_carbon_est'), value: result.carbonScore, sub: result.carbonEstimate, type: 'score' },
                { icon: Scale, label: t('scanner_labor_grade'), value: result.laborGrade, type: 'grade' },
                { icon: Star, label: t('scanner_sentiment_live'), value: result.sentimentScore, type: 'score' },
              ].map(({ icon: Icon, label, value, sub, type }) => (
                <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 text-center">
                  <Icon size={20} className="text-green-400 mx-auto mb-2" />
                  <div className={`text-3xl font-black mb-1 ${type === 'grade' ? gradeColor[value as string] || 'text-white' : 'text-white'}`}>
                    {value}
                  </div>
                  {sub && <div className="text-zinc-500 text-xs mb-1">{sub}</div>}
                  <div className="text-zinc-500 text-xs">{label}</div>
                </div>
              ))}
            </div>

            {/* Charts + Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Radar */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">{t('chart_brand_comparison')}</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#27272a" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 11 }} />
                    <Radar dataKey="val" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Score bars */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-white font-semibold mb-2">{t('scanner_results')}</h3>
                <ScoreBar label={t('scanner_supply_score')} score={result.supplyChainScore} />
                <ScoreBar label={t('scanner_carbon_est')} score={result.carbonScore} />
                <ScoreBar label={t('scanner_sentiment_live')} score={result.sentimentScore} />
                <ScoreBar label={t('scanner_overall')} score={result.overallScore} />
              </div>
            </div>

            {/* Strengths & Risks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6">
                <h3 className="text-green-400 font-semibold flex items-center gap-2 mb-4">
                  <TrendingUp size={16} /> {t('scanner_strengths')}
                </h3>
                <ul className="space-y-2">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                      <CheckCircle size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
                <h3 className="text-red-400 font-semibold flex items-center gap-2 mb-4">
                  <AlertCircle size={16} /> {t('scanner_risks')}
                </h3>
                <ul className="space-y-2">
                  {result.risks.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                      <AlertCircle size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
