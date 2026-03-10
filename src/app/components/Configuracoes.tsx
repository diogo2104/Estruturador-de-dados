import { Settings, User, Bell, Shield, Database, Palette, Globe, Key, Save } from "lucide-react";

export default function Configuracoes() {
  const sections = [
    {
      title: "Perfil do Usuário",
      icon: User,
      items: [
        { label: "Nome completo", type: "text", value: "Usuário Demo" },
        { label: "Email", type: "email", value: "usuario@depaulasystems.com" },
        { label: "Empresa", type: "text", value: "De Paula Systems" },
      ],
    },
    {
      title: "Notificações",
      icon: Bell,
      items: [
        { label: "Notificações por email", type: "toggle", value: true },
        { label: "Alertas de processamento", type: "toggle", value: true },
        { label: "Relatórios semanais", type: "toggle", value: false },
      ],
    },
    {
      title: "Segurança",
      icon: Shield,
      items: [
        { label: "Autenticação de dois fatores", type: "toggle", value: false },
        { label: "Alterar senha", type: "button", value: null },
      ],
    },
    {
      title: "Preferências do Sistema",
      icon: Settings,
      items: [
        { label: "Idioma", type: "select", value: "pt-BR", options: ["pt-BR", "en-US", "es-ES"] },
        { label: "Tema", type: "select", value: "dark", options: ["dark", "light"] },
        { label: "Formato de data", type: "select", value: "DD/MM/YYYY", options: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          Configurações
        </h2>
        <p className="text-cyan-100/60">Gerencie as preferências e configurações do sistema</p>
      </div>

      {/* Navegação rápida */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-4">
          <div className="flex flex-wrap gap-2">
            {sections.map((section, index) => (
              <button
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400/50 rounded-lg text-sm text-cyan-400 transition-all"
              >
                <section.icon className="w-4 h-4" />
                <span>{section.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Seções de Configuração */}
      <div className="space-y-6">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
            <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="font-semibold text-cyan-100 text-lg">{section.title}</h3>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-cyan-500/10 last:border-0">
                    <label className="text-sm text-cyan-100 font-medium flex-1">
                      {item.label}
                    </label>
                    
                    <div className="flex-1 max-w-xs">
                      {item.type === "text" || item.type === "email" ? (
                        <input
                          type={item.type}
                          defaultValue={item.value as string}
                          className="w-full bg-[#111827] border border-cyan-500/30 rounded-lg px-4 py-2 text-sm text-cyan-100 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
                        />
                      ) : item.type === "select" ? (
                        <select
                          defaultValue={item.value as string}
                          className="w-full bg-[#111827] border border-cyan-500/30 rounded-lg px-4 py-2 text-sm text-cyan-100 focus:outline-none focus:border-cyan-400/50 cursor-pointer"
                        >
                          {item.options?.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : item.type === "toggle" ? (
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={item.value as boolean}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-cyan-500/20 rounded-full peer peer-checked:bg-cyan-500 peer-focus:ring-2 peer-focus:ring-cyan-400/50 transition-all">
                            <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                          </div>
                        </label>
                      ) : item.type === "button" ? (
                        <button className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 transition-all">
                          {item.label}
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Informações do Sistema */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-cyan-100 text-lg">Informações do Sistema</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-400/60 mb-1">Versão</p>
              <p className="text-sm font-semibold text-cyan-100">v2.1.0</p>
            </div>
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-400/60 mb-1">Armazenamento Usado</p>
              <p className="text-sm font-semibold text-cyan-100">245 MB / 10 GB</p>
            </div>
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-400/60 mb-1">Arquivos Processados</p>
              <p className="text-sm font-semibold text-cyan-100">124 arquivos</p>
            </div>
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
              <p className="text-xs text-cyan-400/60 mb-1">Última Sincronização</p>
              <p className="text-sm font-semibold text-cyan-100">Há 5 minutos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Botão de Salvar */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg font-medium transition-all shadow-lg shadow-cyan-500/20">
          <Save className="w-5 h-5" />
          Salvar Configurações
        </button>
      </div>
    </div>
  );
}