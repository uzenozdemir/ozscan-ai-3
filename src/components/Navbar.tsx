import { useState } from 'react';
import { Menu, X, Globe, Zap, LogOut, Settings, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { t, lang, setLang, user, isAuthenticated, logout, currentPage, setCurrentPage, setShowAuthModal, setAuthModalMode } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', label: t('nav_home') },
    { key: 'dashboard', label: t('nav_dashboard') },
    { key: 'scanner', label: t('nav_scanner') },
    { key: 'battle', label: t('nav_battle') },
    { key: 'watchlist', label: t('nav_watchlist') },
    { key: 'pricing', label: t('nav_pricing') },
  ];

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setMobileOpen(false);
  };

  const handleLogin = () => {
    setAuthModalMode('login');
    setShowAuthModal(true);
    setMobileOpen(false);
  };

  const handleSignup = () => {
    setAuthModalMode('signup');
    setShowAuthModal(true);
    setMobileOpen(false);
  };

  const planBadge: Record<string, string> = {
    free: 'bg-zinc-700 text-zinc-300',
    pro: 'bg-blue-500/20 text-blue-400',
    elite: 'bg-purple-500/20 text-purple-400',
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex-shrink-0">
            <Logo size="sm" />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.key
                    ? 'text-green-400 bg-green-500/10'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Lang toggle */}
            <button
              onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <Globe size={14} />
              <span className="uppercase font-medium text-xs">{lang}</span>
            </button>

            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center text-black text-xs font-bold flex-shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:flex flex-col items-start">
                    <span className="text-white text-xs font-medium leading-none">{user.name.split(' ')[0]}</span>
                    <span className={`text-[10px] px-1 rounded font-medium mt-0.5 ${planBadge[user.plan]}`}>{user.plan.toUpperCase()}</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-1 text-xs text-zinc-400">
                    <Zap size={12} className="text-yellow-400" />
                    <span>{user.credits}</span>
                  </div>
                  <ChevronDown size={14} className="text-zinc-500" />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-52 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl z-20 overflow-hidden">
                      <div className="px-4 py-3 border-b border-zinc-800">
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-zinc-400 text-xs">{user.email}</p>
                        <div className="flex items-center gap-1 mt-1.5">
                          <Zap size={11} className="text-yellow-400" />
                          <span className="text-zinc-400 text-xs">{user.credits} {t('nav_credits')}</span>
                        </div>
                      </div>
                      <div className="p-1">
                        <button onClick={() => { handleNav('settings'); setUserMenuOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors">
                          <Settings size={14} />
                          {t('nav_settings')}
                        </button>
                        <button onClick={() => { handleNav('pricing'); setUserMenuOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors">
                          <Zap size={14} className="text-yellow-400" />
                          {t('credits_buy')}
                        </button>
                        <button onClick={() => { logout(); setUserMenuOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                          <LogOut size={14} />
                          {t('nav_logout')}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button onClick={handleLogin} className="px-4 py-1.5 text-sm text-zinc-300 hover:text-white transition-colors font-medium">
                  {t('nav_login')}
                </button>
                <button onClick={handleSignup} className="px-4 py-1.5 text-sm bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg transition-colors">
                  {t('nav_signup')}
                </button>
              </div>
            )}

            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950">
          <div className="px-4 py-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.key ? 'text-green-400 bg-green-500/10' : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            {!isAuthenticated && (
              <div className="flex gap-2 pt-2">
                <button onClick={handleLogin} className="flex-1 py-2 text-sm border border-zinc-700 text-zinc-300 rounded-lg font-medium">
                  {t('nav_login')}
                </button>
                <button onClick={handleSignup} className="flex-1 py-2 text-sm bg-green-500 text-black rounded-lg font-semibold">
                  {t('nav_signup')}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
