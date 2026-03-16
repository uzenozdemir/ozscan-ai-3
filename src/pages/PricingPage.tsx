import { useState } from 'react';
import { Check, Zap, Star, Crown, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Plan {
  key: string;
  price: { monthly: string; annual: string };
  icon: typeof Zap;
  color: string;
  border: string;
  bg: string;
  features: string[];
  highlighted?: boolean;
}

export function PricingPage() {
  const { t, isAuthenticated, user, addCredits, setShowAuthModal, setAuthModalMode } = useApp();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [buying, setBuying] = useState<string | null>(null);
  const [creditBought, setCreditBought] = useState<string | null>(null);

  const plans: Plan[] = [
    {
      key: 'free',
      price: { monthly: '$0', annual: '$0' },
      icon: Zap,
      color: 'text-zinc-300',
      border: 'border-zinc-800',
      bg: 'bg-zinc-900',
      features: ['pricing_feature_scans5', 'pricing_feature_basic', 'pricing_feature_email'],
    },
    {
      key: 'pro',
      price: { monthly: '$3.99', annual: '$3.19' },
      icon: Star,
      color: 'text-blue-400',
      border: 'border-blue-500/50',
      bg: 'bg-gradient-to-b from-blue-500/10 to-zinc-900',
      highlighted: true,
      features: ['pricing_feature_scans100', 'pricing_feature_deep', 'pricing_feature_battle', 'pricing_feature_watchlist', 'pricing_feature_priority'],
    },
    {
      key: 'elite',
      price: { monthly: '$9.99', annual: '$7.99' },
      icon: Crown,
      color: 'text-purple-400',
      border: 'border-purple-500/30',
      bg: 'bg-gradient-to-b from-purple-500/10 to-zinc-900',
      features: ['pricing_feature_unlimited', 'pricing_feature_api', 'pricing_feature_team', 'pricing_feature_white', 'pricing_feature_dedicated'],
    },
  ];

  const creditPacks = [
    { key: 'pack1', label: t('credits_pack1'), amount: 10, price: '$0.99', color: 'border-zinc-700' },
    { key: 'pack2', label: t('credits_pack2'), amount: 50, price: '$3.99', color: 'border-blue-500/30' },
    { key: 'pack3', label: t('credits_pack3'), amount: 200, price: '$9.99', color: 'border-purple-500/30' },
  ];

  const handlePlanClick = (planKey: string) => {
    if (!isAuthenticated) {
      setAuthModalMode('signup');
      setShowAuthModal(true);
      return;
    }
    if (planKey === 'elite') {
      alert('Satış ekibimizle iletişime geçin: sales@ozscan.ai');
      return;
    }
    setBuying(planKey);
    setTimeout(() => {
      setBuying(null);
      alert(`${planKey.toUpperCase()} planı seçildi! Ödeme sistemi yakında aktif olacak. (Stripe/iyzico entegrasyonu)`);
    }, 1500);
  };

  const handleBuyCredits = (pack: typeof creditPacks[0]) => {
    if (!isAuthenticated) {
      setAuthModalMode('signup');
      setShowAuthModal(true);
      return;
    }
    setBuying(pack.key);
    setTimeout(() => {
      addCredits(pack.amount);
      setCreditBought(pack.key);
      setBuying(null);
      setTimeout(() => setCreditBought(null), 3000);
    }, 1500);
  };

  const currentPlan = user?.plan || null;

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">{t('pricing_title')}</h1>
          <p className="text-zinc-400 text-lg mb-8">{t('pricing_desc')}</p>

          {/* Billing toggle */}
          <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${billing === 'monthly' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'}`}
            >
              {t('pricing_monthly')}
            </button>
            <button
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${billing === 'annual' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'}`}
            >
              {t('pricing_annual')}
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {plans.map(plan => {
            const isCurrentPlan = currentPlan === plan.key;
            return (
              <div
                key={plan.key}
                className={`relative ${plan.bg} border ${plan.highlighted ? plan.border + ' shadow-lg shadow-blue-500/10' : plan.border} rounded-2xl p-7 flex flex-col`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${plan.highlighted ? 'bg-blue-500/20' : plan.key === 'elite' ? 'bg-purple-500/20' : 'bg-zinc-800'}`}>
                  <plan.icon size={22} className={plan.color} />
                </div>

                <div className="mb-1">
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{t(`pricing_${plan.key}` as any)}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black text-white">{plan.price[billing]}</span>
                  {plan.price.monthly !== '$0' && <span className="text-zinc-500 text-sm">{t('pricing_per_month')}</span>}
                </div>
                <p className="text-zinc-500 text-sm mb-6">{t(`pricing_${plan.key}_desc` as any)}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-zinc-300">
                      <Check size={15} className={plan.color} />
                      {t(f as any)}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanClick(plan.key)}
                  disabled={isCurrentPlan || buying === plan.key}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                    isCurrentPlan
                      ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                      : plan.highlighted
                      ? 'bg-blue-500 hover:bg-blue-400 text-white'
                      : plan.key === 'elite'
                      ? 'bg-purple-500 hover:bg-purple-400 text-white'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                  }`}
                >
                  {buying === plan.key ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t('loading')}
                    </div>
                  ) : isCurrentPlan ? t('pricing_current') : plan.key === 'elite' ? t('pricing_contact') : t('pricing_get_started')}
                </button>
              </div>
            );
          })}
        </div>

        {/* Credit packs */}
        <div className="border-t border-zinc-900 pt-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">{t('credits_title')}</h2>
            <p className="text-zinc-400">{t('credits_desc')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {creditPacks.map(pack => (
              <div key={pack.key} className={`bg-zinc-900 border ${pack.color} rounded-2xl p-6 text-center`}>
                <CreditCard size={24} className="text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-black text-white mb-1">{pack.label}</div>
                <div className="text-green-400 text-2xl font-bold mb-3">{pack.price}</div>
                <button
                  onClick={() => handleBuyCredits(pack)}
                  disabled={buying === pack.key}
                  className="w-full bg-green-500 hover:bg-green-400 disabled:bg-zinc-700 text-black font-bold py-3 rounded-xl text-sm transition-all"
                >
                  {buying === pack.key ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    </div>
                  ) : creditBought === pack.key ? '✓ ' + t('success') : t('credits_buy')}
                </button>
                {creditBought === pack.key && (
                  <p className="text-green-400 text-xs mt-2">{pack.amount} kredi eklendi!</p>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-zinc-600 text-xs mt-6">
            * Gerçek ödeme altyapısı Stripe/iyzico ile entegre edilecektir. Şu an demo modundadır.
          </p>
        </div>
      </div>
    </div>
  );
}
