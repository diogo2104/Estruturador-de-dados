import { useState } from "react";
import { Outlet, NavLink } from "react-router";
import { Menu, X, Gauge, Upload, Database, FileText, Settings, Bell, User, Sparkles } from "lucide-react";
import AssistenteIA from "./AssistenteIA";
import logoImage from "figma:asset/cae4d146d65751992e6a581e7e8c9c3233889f4f.png";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const menuItems = [
    { path: "/", icon: Gauge, label: "Dashboard" },
    { path: "/arquivos", icon: Upload, label: "Upload Arquivos" },
    { path: "/dados", icon: Database, label: "Dados" },
    { path: "/relatorios", icon: FileText, label: "Relatórios" },
    { path: "/configuracoes", icon: Settings, label: "Configurações" },
  ];

  return (
    <div className="min-h-screen bg-[#111827] text-cyan-50 overflow-hidden relative">
      {/* Efeitos de fundo tecnológico */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl"></div>
      </div>

      {/* Overlay para mobile quando sidebar está aberto */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-[#1f2937] to-[#111827] border-r border-cyan-500/20 z-40 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-cyan-500/20">
          <img src={logoImage} alt="De Paula Systems" className="w-full h-auto" />
        </div>

        {/* Menu de navegação */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative ${
                  isActive
                    ? "bg-cyan-500/20 text-cyan-400 border-l-4 border-cyan-400"
                    : "text-cyan-100/70 hover:bg-cyan-500/10 hover:text-cyan-300"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-blue-500"></div>
                  )}
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Decoração de circuito */}
        <div className="absolute bottom-0 left-0 right-0 h-48 opacity-20 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <path
              d="M10,50 L50,50 L50,100 L100,100 L100,150 L150,150"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-cyan-500"
            />
            <circle cx="50" cy="50" r="3" fill="currentColor" className="text-cyan-400" />
            <circle cx="100" cy="100" r="3" fill="currentColor" className="text-cyan-400" />
            <circle cx="150" cy="150" r="3" fill="currentColor" className="text-cyan-400" />
          </svg>
        </div>
      </aside>

      {/* Conteúdo principal */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[#1f2937]/90 backdrop-blur-md border-b border-cyan-500/20">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                De Paula Systems
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-cyan-400 rounded-full"></span>
              </button>
              <button className="p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg">
                <User className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                <User className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-100">Usuário</span>
              </div>
            </div>
          </div>
        </header>

        {/* Área de conteúdo */}
        <div className="flex">
          <main className={`flex-1 transition-all duration-300 pb-20 ${assistantOpen ? 'lg:mr-80' : ''}`}>
            <div className="p-4 lg:p-8">
              <Outlet />
            </div>
          </main>

          {/* Assistente IA */}
          <AssistenteIA isOpen={assistantOpen} onToggle={() => setAssistantOpen(!assistantOpen)} />
        </div>

        {/* Botão fixo do Assistente IA no rodapé */}
        <button
          onClick={() => setAssistantOpen(!assistantOpen)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-full shadow-2xl shadow-cyan-500/50 transition-all hover:scale-105 group"
        >
          <Sparkles className="w-6 h-6 text-white" />
          <span className="hidden sm:inline font-semibold text-white">Assistente IA</span>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
        </button>
      </div>
    </div>
  );
}