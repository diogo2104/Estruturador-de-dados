import { FileText, FileSpreadsheet, Database, Upload, TrendingUp, Users, Activity } from "lucide-react";
import StatsCard from "./StatsCard";

export default function Dashboard() {
  const stats = [
    { icon: FileText, label: "Arquivos enviados", value: 124 },
    { icon: FileText, label: "PDFs analisados", value: 80 },
    { icon: FileSpreadsheet, label: "Planilhas", value: 44 },
    { icon: Database, label: "Dados organizados", value: 3540 },
  ];

  const recentFiles = [
    { name: "vendas_marco.pdf", date: "10/03/2026", size: "2.4 MB", status: "Processado" },
    { name: "estoque_produtos.xlsx", date: "09/03/2026", size: "1.8 MB", status: "Processado" },
    { name: "relatorio_mensal.pdf", date: "08/03/2026", size: "4.2 MB", status: "Processando" },
    { name: "clientes_cadastro.xlsx", date: "07/03/2026", size: "980 KB", status: "Processado" },
  ];

  const activities = [
    { action: "Upload de arquivo", file: "vendas_marco.pdf", time: "Há 2 horas" },
    { action: "Análise concluída", file: "estoque_produtos.xlsx", time: "Há 5 horas" },
    { action: "Relatório gerado", file: "relatorio_q1.pdf", time: "Há 1 dia" },
    { action: "Dados organizados", file: "clientes_cadastro.xlsx", time: "Há 2 dias" },
  ];

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          Dashboard
        </h2>
        <p className="text-cyan-100/60">Sistema inteligente de organização de dados para seu negócio</p>
      </div>

      {/* Seção de Upload */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-cyan-100">Upload de Arquivos</h3>
            </div>
          </div>
          
          <div className="border-2 border-dashed border-cyan-500/30 rounded-lg p-8 text-center hover:border-cyan-400/50 hover:bg-cyan-500/5 transition-all cursor-pointer group-hover:scale-[1.01]">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-cyan-400" />
            </div>
            <p className="text-cyan-100 font-medium mb-2">Arraste seus arquivos aqui ou</p>
            <p className="text-cyan-400/60 text-sm mb-4">Ideal para supermercados, empresas, escritórios e qualquer tipo de negócio</p>
            <div className="flex flex-wrap gap-3 justify-center mt-4">
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg font-medium transition-all shadow-lg shadow-cyan-500/20">
                <FileText className="w-4 h-4 inline mr-2" />
                Enviar PDF
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 rounded-lg font-medium transition-all shadow-lg shadow-emerald-500/20">
                <FileSpreadsheet className="w-4 h-4 inline mr-2" />
                Enviar Excel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Grid com arquivos recentes e atividades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Arquivos Recentes */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
          <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-cyan-100">Arquivos Recentes</h3>
            </div>
            
            <div className="space-y-3">
              {recentFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 rounded-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      {file.name.endsWith('.pdf') ? (
                        <FileText className="w-5 h-5 text-cyan-400" />
                      ) : (
                        <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-cyan-100 truncate">{file.name}</p>
                      <p className="text-xs text-cyan-400/60">{file.date} · {file.size}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    file.status === 'Processado' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {file.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Atividades Recentes */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl blur-sm"></div>
          <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-cyan-100">Atividades Recentes</h3>
            </div>
            
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    {index < activities.length - 1 && (
                      <div className="w-px h-full bg-cyan-500/20 mt-1"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-sm text-cyan-100 font-medium">{activity.action}</p>
                    <p className="text-xs text-cyan-400/60">{activity.file}</p>
                    <p className="text-xs text-cyan-400/40 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de tendências */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-cyan-100">Tendências de Processamento</h3>
          </div>
          
          <div className="h-48 flex items-end gap-2">
            {[65, 45, 80, 55, 90, 70, 85].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t" style={{ height: `${height}%` }}></div>
                <span className="text-xs text-cyan-400/60">
                  {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][index]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}