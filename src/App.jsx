import { useState } from 'react';
import Navbar from './components/Navbar';
import MatrixBackground from './components/MatrixBackground';
import HomePage from './pages/HomePage';
import ModulesPage from './pages/ModulesPage';
import ExplorerPage from './pages/ExplorerPage';
import AIAssistantPage from './pages/AIAssistantPage';
import TokenomicsPage from './pages/TokenomicsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [walletConnected, setWalletConnected] = useState(false);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConnectWallet = () => {
    setWalletConnected(!walletConnected);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'modules':
        return <ModulesPage />;
      case 'explorer':
        return <ExplorerPage />;
      case 'ai':
        return <AIAssistantPage />;
      case 'tokenomics':
        return <TokenomicsPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-net-bg text-net-text relative">
      <MatrixBackground />
      <div className="relative z-10">
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          walletConnected={walletConnected}
          onConnectWallet={handleConnectWallet}
        />
        {renderPage()}
      </div>
    </div>
  );
}
