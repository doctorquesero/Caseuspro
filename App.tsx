import React, { useState } from 'react';
import { AppView } from './types';
import Dashboard from './views/Dashboard';
import Academia from './views/Academia';
import Laboratorio from './views/Laboratorio';
import Negocio from './views/Negocio';
import Marketing from './views/Marketing';
import Comunidad from './views/Comunidad';
import LiveConsultation from './views/LiveConsultation';
import { 
  Home, 
  GraduationCap, 
  FlaskConical, 
  TrendingUp, 
  Store, 
  Users, 
  Mic, 
  Menu, 
  X,
  ChevronLeft
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Inicio', view: AppView.DASHBOARD, icon: Home },
    { name: 'Academia', view: AppView.ACADEMIA, icon: GraduationCap },
    { name: 'Laboratorio', view: AppView.LABORATORIO, icon: FlaskConical },
    { name: 'Negocio', view: AppView.NEGOCIO, icon: TrendingUp },
    { name: 'Ventas', view: AppView.MARKETING, icon: Store },
    { name: 'Comunidad', view: AppView.COMUNIDAD, icon: Users },
    { name: 'Doctor Live', view: AppView.LIVE_CONSULTA, icon: Mic },
  ];

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard setCurrentView={setCurrentView} />;
      case AppView.ACADEMIA: return <Academia onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.LABORATORIO: return <Laboratorio onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.NEGOCIO: return <Negocio onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.MARKETING: return <Marketing onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.COMUNIDAD: return <Comunidad onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.LIVE_CONSULTA: return <LiveConsultation onBack={() => setCurrentView(AppView.DASHBOARD)} />;
      default: return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F9F5F0]">
      {/* Sidebar Navigation - Doctor Quesero Branding (Dark Brown) */}
      <nav className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-[#2B1A12] text-[#F9F5F0] transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 hidden md:block border-b border-white/5">
          <h1 className="text-3xl font-serif font-bold italic tracking-tight text-[#F2B705]">Caseus Pro</h1>
          <p className="text-[10px] text-[#A67C52] mt-1 font-bold tracking-widest uppercase">By Doctor Quesero</p>
        </div>
        
        <div className="px-4 py-8 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setCurrentView(item.view);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all
                ${currentView === item.view 
                  ? 'bg-[#F2B705] text-[#2B1A12] font-bold shadow-lg scale-[1.02]' 
                  : 'hover:bg-white/5 text-[#A67C52] hover:text-[#F9F5F0]'}
              `}
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="absolute bottom-8 left-0 right-0 px-8">
          <div className="p-5 bg-white/5 rounded-2xl text-center border border-white/10">
            <p className="text-[10px] text-[#F2B705] mb-2 font-bold uppercase tracking-tighter">Soporte Maestro</p>
            <button className="text-sm font-bold text-[#F9F5F0] underline decoration-[#F2B705]">Contactar Experto</button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile / Global Top Bar */}
        <div className="bg-[#2B1A12] md:bg-transparent text-white md:text-[#2B1A12] p-4 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            {currentView !== AppView.DASHBOARD && (
              <button 
                onClick={() => setCurrentView(AppView.DASHBOARD)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors hidden md:block"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            <h1 className="text-xl font-serif font-bold italic md:hidden text-[#F2B705]">Caseus Pro</h1>
            <h1 className="text-xl font-serif font-bold hidden md:block opacity-80">
              {navigation.find(n => n.view === currentView)?.name}
            </h1>
          </div>
          <button className="md:hidden p-2 text-[#F2B705]" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 transition-all">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;