import { useState } from "react";
import { Database, Search, Filter, Download, ChevronDown, MoreVertical, Edit, Trash2 } from "lucide-react";

export default function Dados() {
  const [selectedFile, setSelectedFile] = useState("vendas_marco.pdf");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const files = [
    "Todos",
    "vendas_marco.pdf",
    "estoque_produtos.xlsx",
    "clientes_cadastro.xlsx",
    "fornecedores.pdf",
  ];

  const dados = [
    { id: 1, nome: "João Silva", documento: "123.456.789-00", cidade: "São Paulo", item: "Notebook Dell", valor: "R$ 4.500,00" },
    { id: 2, nome: "Maria Santos", documento: "987.654.321-00", cidade: "Presidente Prudente", item: "Impressora HP", valor: "R$ 1.200,00" },
    { id: 3, nome: "Pedro Oliveira", documento: "456.789.123-00", cidade: "São Paulo", item: "Mouse Logitech", valor: "R$ 150,00" },
    { id: 4, nome: "Ana Costa", documento: "789.123.456-00", cidade: "Campinas", item: "Teclado Mecânico", valor: "R$ 450,00" },
    { id: 5, nome: "Carlos Ferreira", documento: "321.654.987-00", cidade: "Ribeirão Preto", item: "Monitor LG 27\"", valor: "R$ 1.800,00" },
    { id: 6, nome: "Juliana Lima", documento: "654.987.321-00", cidade: "São Paulo", item: "Webcam Logitech", valor: "R$ 380,00" },
    { id: 7, nome: "Roberto Alves", documento: "147.258.369-00", cidade: "Santos", item: "Cadeira Gamer", valor: "R$ 1.100,00" },
    { id: 8, nome: "Fernanda Souza", documento: "369.258.147-00", cidade: "Bauru", item: "Headset Razer", valor: "R$ 650,00" },
  ];

  const toggleRow = (id: number) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setSelectedRows(selectedRows.length === dados.length ? [] : dados.map(d => d.id));
  };

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          {selectedFile === "Todos" ? "Dados Organizados" : selectedFile}
        </h2>
        <p className="text-cyan-100/60">Visualize e gerencie os dados extraídos dos arquivos - Universal para qualquer negócio</p>
      </div>

      {/* Filtros e Ações */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/60" />
                <input
                  type="text"
                  placeholder="Buscar dados..."
                  className="w-full bg-[#111827] border border-cyan-500/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-cyan-100 placeholder-cyan-400/40 focus:outline-none focus:border-cyan-400/50"
                />
              </div>

              <div className="relative">
                <select
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-[#111827] border border-cyan-500/30 rounded-lg pl-4 pr-10 py-2.5 text-sm text-cyan-100 focus:outline-none focus:border-cyan-400/50 cursor-pointer"
                >
                  {files.map((file) => (
                    <option key={file} value={file}>{file}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/60 pointer-events-none" />
              </div>

              <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                <Filter className="w-4 h-4" />
                <span>Filtrar cidade</span>
              </button>
            </div>

            <button className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg font-medium transition-all shadow-lg shadow-cyan-500/20">
              <Download className="w-4 h-4" />
              <span>Exportar</span>
            </button>
          </div>

          {selectedRows.length > 0 && (
            <div className="mt-4 pt-4 border-t border-cyan-500/20 flex items-center justify-between">
              <p className="text-sm text-cyan-400">
                {selectedRows.length} {selectedRows.length === 1 ? 'linha selecionada' : 'linhas selecionadas'}
              </p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                  Exportar selecionados
                </button>
                <button className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400 hover:bg-red-500/20 transition-all">
                  Excluir selecionados
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabela de Dados */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl blur-sm"></div>
        <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cyan-500/20 bg-cyan-500/5">
                  <th className="py-4 px-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedRows.length === dados.length}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-cyan-500/30 bg-[#111827] text-cyan-500 focus:ring-cyan-500/50"
                    />
                  </th>
                  <th className="py-4 px-4 text-left text-sm font-medium text-cyan-400">Nome</th>
                  <th className="py-4 px-4 text-left text-sm font-medium text-cyan-400">Documento</th>
                  <th className="py-4 px-4 text-left text-sm font-medium text-cyan-400">Cidade</th>
                  <th className="py-4 px-4 text-left text-sm font-medium text-cyan-400">Item/Produto</th>
                  <th className="py-4 px-4 text-left text-sm font-medium text-cyan-400">Valor</th>
                  <th className="py-4 px-4 text-right text-sm font-medium text-cyan-400">Ações</th>
                </tr>
              </thead>
              <tbody>
                {dados.map((item) => (
                  <tr 
                    key={item.id} 
                    className={`border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors ${
                      selectedRows.includes(item.id) ? 'bg-cyan-500/10' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.id)}
                        onChange={() => toggleRow(item.id)}
                        className="w-4 h-4 rounded border-cyan-500/30 bg-[#111827] text-cyan-500 focus:ring-cyan-500/50"
                      />
                    </td>
                    <td className="py-3 px-4 text-sm text-cyan-100 font-medium">{item.nome}</td>
                    <td className="py-3 px-4 text-sm text-cyan-100/70 font-mono">{item.documento}</td>
                    <td className="py-3 px-4 text-sm text-cyan-100/70">{item.cidade}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded">
                        {item.item}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-emerald-400 font-semibold">{item.valor}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-cyan-500/10 rounded text-cyan-400 transition-colors" title="Editar">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded text-red-400 transition-colors" title="Excluir">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-cyan-500/10 rounded text-cyan-400 transition-colors" title="Mais opções">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Paginação */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-t border-cyan-500/20 bg-cyan-500/5">
            <p className="text-sm text-cyan-400/60">Mostrando 1 a 8 de 27 registros</p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">
                Anterior
              </button>
              <button className="px-3 py-1.5 bg-cyan-500/20 border border-cyan-400 rounded text-sm text-cyan-400">1</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">2</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">3</button>
              <button className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all">4</button>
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