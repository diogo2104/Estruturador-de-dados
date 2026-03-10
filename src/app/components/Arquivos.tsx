import { useState } from "react";
import { Upload, FileText, FileSpreadsheet, Trash2, Download, Eye, Filter, Search } from "lucide-react";

export default function Arquivos() {
  const [dragActive, setDragActive] = useState(false);

  const files = [
    { id: 1, name: "vendas_marco.pdf", type: "PDF", size: "2.4 MB", date: "10/03/2026 14:30", status: "Processado", records: 127 },
    { id: 2, name: "estoque_produtos.xlsx", type: "Excel", size: "1.8 MB", date: "09/03/2026 09:15", status: "Processado", records: 89 },
    { id: 3, name: "relatorio_mensal.pdf", type: "PDF", size: "4.2 MB", date: "08/03/2026 16:45", status: "Processando", records: 0 },
    { id: 4, name: "clientes_cadastro.xlsx", type: "Excel", size: "980 KB", date: "07/03/2026 11:20", status: "Processado", records: 45 },
    { id: 5, name: "fornecedores.pdf", type: "PDF", size: "1.5 MB", date: "05/03/2026 08:00", status: "Processado", records: 67 },
    { id: 6, name: "inventario_loja.xlsx", type: "Excel", size: "2.1 MB", date: "03/03/2026 13:30", status: "Processado", records: 234 },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Aqui iria a lógica de upload
    console.log("Arquivos soltos:", e.dataTransfer.files);
  };

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          Upload de Arquivos
        </h2>
        <p className="text-cyan-100/60">Envie PDFs e planilhas Excel - Ideal para supermercados, empresas, escritórios e qualquer tipo de negócio</p>
      </div>

      {/* Área de Upload */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Upload className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-cyan-100">Upload de Arquivos</h3>
          </div>
          
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
              dragActive
                ? "border-cyan-400 bg-cyan-500/10 scale-[1.02]"
                : "border-cyan-500/30 hover:border-cyan-400/50 hover:bg-cyan-500/5"
            }`}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full flex items-center justify-center mb-6">
              <Upload className="w-10 h-10 text-cyan-400" />
            </div>
            <p className="text-xl text-cyan-100 font-medium mb-2">
              {dragActive ? "Solte os arquivos aqui" : "Arraste seus arquivos aqui"}
            </p>
            <p className="text-cyan-400/60 mb-6">ou</p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg font-medium transition-all shadow-lg shadow-cyan-500/20">
                <FileText className="w-5 h-5" />
                Enviar PDF
              </button>
              <button className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 rounded-lg font-medium transition-all shadow-lg shadow-emerald-500/20">
                <FileSpreadsheet className="w-5 h-5" />
                Enviar Excel
              </button>
            </div>

            <p className="text-xs text-cyan-400/40 mt-6">Formatos aceitos: PDF, XLS, XLSX (Máx. 10MB)</p>
          </div>
        </div>
      </div>

      {/* Lista de Arquivos */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold text-cyan-100">Arquivos Enviados</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/60" />
                <input
                  type="text"
                  placeholder="Buscar arquivos..."
                  className="w-full sm:w-64 bg-[#111827] border border-cyan-500/30 rounded-lg pl-10 pr-4 py-2 text-sm text-cyan-100 placeholder-cyan-400/40 focus:outline-none focus:border-cyan-400/50"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filtrar</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cyan-500/20">
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Arquivo</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Tipo</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Tamanho</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Data</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400/70">Registros</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-cyan-400/70">Ações</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file) => (
                  <tr key={file.id} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          {file.type === "PDF" ? (
                            <FileText className="w-5 h-5 text-cyan-400" />
                          ) : (
                            <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                          )}
                        </div>
                        <span className="text-sm text-cyan-100 font-medium truncate max-w-[200px]">{file.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded ${
                        file.type === "PDF" 
                          ? "bg-cyan-500/20 text-cyan-400" 
                          : "bg-emerald-500/20 text-emerald-400"
                      }`}>
                        {file.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-cyan-100/70">{file.size}</td>
                    <td className="py-3 px-4 text-sm text-cyan-100/70">{file.date}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded ${
                        file.status === "Processado" 
                          ? "bg-emerald-500/20 text-emerald-400" 
                          : "bg-amber-500/20 text-amber-400"
                      }`}>
                        {file.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-cyan-100/70">{file.records > 0 ? file.records : "-"}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-cyan-500/10 rounded text-cyan-400 transition-colors" title="Visualizar">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-cyan-500/10 rounded text-cyan-400 transition-colors" title="Download">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded text-red-400 transition-colors" title="Excluir">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Paginação */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-cyan-500/20">
            <p className="text-sm text-cyan-400/60">Mostrando 1 a 6 de 6 arquivos</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                Anterior
              </button>
              <button className="px-3 py-1 bg-cyan-500/20 border border-cyan-400 rounded text-sm text-cyan-400">1</button>
              <button className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                Próximo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}