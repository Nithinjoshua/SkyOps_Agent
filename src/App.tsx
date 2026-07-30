import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { AirportIncidentConsole } from './components/AirportIncidentConsole';
import { PassengerNavView } from './components/PassengerNavView';
import { ActiveAgentPipeline } from './components/ActiveAgentPipeline';
import { InteractiveAirportMap } from './components/InteractiveAirportMap';
import { SkyOpsLandingPage } from './components/SkyOpsLandingPage';

const NavigationMainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <SkyOpsLandingPage onStart={() => setActiveTab('console')} />;
      case 'console':
        return (
          <div className="space-y-8">
            <AirportIncidentConsole />
            <PassengerNavView />
          </div>
        );
      case 'navigation':
        return <PassengerNavView />;
      case 'agents':
        return <ActiveAgentPipeline />;
      case 'map':
        return <InteractiveAirportMap />;
      default:
        return <SkyOpsLandingPage onStart={() => setActiveTab('console')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">
        {renderActiveTab()}
      </main>

      <footer className="w-full border-t border-white/10 glass-panel py-6 px-4 text-center text-xs text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-wider">SKYOPS AI</span>
            <span>•</span>
            <span>Autonomous Airport Passenger Navigation System</span>
          </div>
          <span>Powered by 10 Specialized AI Navigation Agents Engine</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <NavigationMainContent />
    </AppProvider>
  );
}
