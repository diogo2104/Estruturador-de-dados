import { FileText, Download, Eye, Calendar, TrendingUp, PieChart, BarChart3, Filter } from "lucide-react";

export default function Relatorios() {
  const relatorios = [
    { id: 1, nome: "Relatório de Vendas - Q1 2026", tipo: "Vendas", data: "10/03/2026", status: "Gerado", formato: "PDF" },
    { id: 2, nome: "Análise de Clientes - Fevereiro", tipo: "Clientes", data: "28/02/2026", status: "Gerado", formato: "Excel" },
    { id: 3, nome: "Performance Mensal - Março", tipo: "Performance", data: "05/03/2026", status: "Processando", formato: "PDF" },
    { id: 4, nome: "Dados Consolidados - 2025", tipo: "Anual", data: "15/01/2026", status: "Gerado", formato: "PDF" },
  ];

  const templates = [
    { icon: TrendingUp, nome: "Relatório de Vendas", descricao: "Análise detalhada de vendas por período" },
    { icon: PieChart, nome: "Análise de Clientes", descricao: "Segmentação e distribuição de clientes" },
    { icon: BarChart3, nome: "Performance Geral", descricao: "Métricas e KPIs do sistema" },
    { icon: FileText, nome: "Relatório Personalizado", descricao: "Crie seu próprio relatório" },
  ];

  const stats = [
    { label: "Relatórios Gerados", value: "48", change: "+12%" },
    { label: "Este Mês", value: "8", change: "+3" },
    { label: "Downloads", value: "156", change: "+28%" },
  ];

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          Relatórios
        </h2>
        <p className="text-cyan-100/60">Gere relatórios personalizados para seu negócio - Supermercados, Empresas e mais</p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
            <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
              <p className="text-sm text-cyan-400/70 mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  {stat.value}
                </p>
                <span className="text-sm text-emerald-400">{stat.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Templates de Relatórios */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-cyan-100">Criar Novo Relatório</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {templates.map((template, index) => (
              <button
                key={index}
                className="group/card relative overflow-hidden bg-gradient-to-br from-cyan-500/10 to-blue-600/10 hover:from-cyan-500/20 hover:to-blue-600/20 border border-cyan-500/30 hover:border-cyan-400/50 rounded-xl p-6 text-left transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover/card:scale-110 transition-transform">
                  <template.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-sm font-semibold text-cyan-100 mb-2">{template.nome}</h4>
                <p className="text-xs text-cyan-400/60">{template.descricao}</p>
                
                <div className="absolute top-2 right-2 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de Relatórios */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-cyan-100">Relatórios Gerados</h3>
            </div>
            
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Período</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filtrar</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {relatorios.map((relatorio) => (
              <div
                key={relatorio.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 rounded-xl transition-all group/item"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                    <FileText className="w-6 h-6 text-cyan-400" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-cyan-100 mb-1">{relatorio.nome}</h4>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                        {relatorio.tipo}
                      </span>
                      <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded">
                        {relatorio.formato}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        relatorio.status === "Gerado" 
                          ? "bg-emerald-500/20 text-emerald-400" 
                          : "bg-amber-500/20 text-amber-400"
                      }`}>
                        {relatorio.status}
                      </span>
                      <span className="text-xs text-cyan-400/60">{relatorio.data}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 transition-all">
                    <Eye className="w-4 h-4" />
                    <span className="hidden sm:inline">Visualizar</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg text-sm font-medium transition-all shadow-lg shadow-cyan-500/20">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Paginação */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-cyan-500/20">
            <p className="text-sm text-cyan-400/60">Mostrando 4 de 48 relatórios</p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                Anterior
              </button>
              <button className="px-3 py-1.5 bg-cyan-500/20 border border-cyan-400 rounded text-sm text-cyan-400">1</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">2</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">3</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                Próximo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}