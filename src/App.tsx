import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { ScannerPage } from './pages/ScannerPage';
import { BattlePage } from './pages/BattlePage';
import { WatchlistPage } from './pages/WatchlistPage';
import { PricingPage } from './pages/PricingPage';
import { SettingsPage } from './pages/SettingsPage';

function AppContent() {
  const { currentPage, isAuthenticated, setShowAuthModal, setAuthModalMode } = useApp();

  const requireAuth = () => {
    if (!isAuthenticated) {
      setAuthModalMode('login');
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'dashboard':
        if (!requireAuth()) return <HomePage />;
        return <DashboardPage />;
      case 'scanner':
        return <ScannerPage />;
      case 'battle':
        return <BattlePage />;
      case 'watchlist':
        return <WatchlistPage />;
      case 'pricing':
        return <PricingPage />;
      case 'settings':
        if (!requireAuth()) return <HomePage />;
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  const showFooter = !['dashboard', 'settings'].includes(currentPage);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      {showFooter && <Footer />}
      <AuthModal />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
