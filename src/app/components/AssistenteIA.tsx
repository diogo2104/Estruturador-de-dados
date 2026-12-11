import { useState } from "react";
import { Send, ChevronRight, Sparkles } from "lucide-react";

interface AssistenteIAProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function AssistenteIA({ isOpen, onToggle }: AssistenteIAProps) {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  const exampleCommands = [
    "Conte as vendas desta semana",
    "Exiba clientes de SP",
    "Crie um relatório PDF",
    "Analise dados de março",
  ];

  const handleSend = () => {
    if (message.trim()) {
      setFeedback("Demonstração: nenhum comando foi enviado a um serviço de IA.");
      setMessage("");
    }
  };

  return (
    <>
      {/* Toggle button para mobile */}
      <button
        onClick={onToggle}
        aria-label="Alternar assistente demonstrativo"
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 lg:hidden z-30 w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </button>

      {/* Painel do Assistente */}
      <aside
        inert={!isOpen}
        aria-hidden={!isOpen}
        className={`fixed lg:fixed top-0 lg:top-auto right-0 bottom-0 w-full sm:w-96 lg:w-80 bg-gradient-to-b from-[#0d1425] to-[#0a0e1a] border-l border-cyan-500/20 z-30 transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: 'var(--header-height, 73px)' }}
      >
        {/* Header do assistente */}
        <div className="flex items-center justify-between p-4 border-b border-cyan-500/20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h3 className="font-semibold text-cyan-100">Assistente IA</h3>
          </div>
          <button
            onClick={onToggle}
            aria-label="Fechar assistente"
            className="p-2 hover:bg-cyan-500/10 rounded-lg text-cyan-400"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Comandos de exemplo */}
        <div className="p-4 border-b border-cyan-500/20">
          <p className="text-xs text-cyan-400/70 mb-3">Exemplos comandos</p>
          <div className="space-y-2">
            {exampleCommands.map((cmd, index) => (
              <button
                key={index}
                onClick={() => setMessage(cmd)}
                className="w-full text-left text-sm px-3 py-2 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-100/80 transition-all"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Mensagem de boas-vindas */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="flex items-start gap-3 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-lg p-4">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-cyan-100/90">
                Interface demonstrativa de assistente. Não há integração com IA; não informe dados reais.
              </p>
            </div>
          </div>
        </div>

        {feedback && <p role="status" className="px-4 py-2 text-sm text-cyan-200">{feedback}</p>}
        {/* Input de mensagem */}
        <div className="p-4 border-t border-cyan-500/20">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && handleSend()}
              aria-label="Comando demonstrativo"
              placeholder="Digite um comando..."
              className="w-full bg-[#0a0e1a] border border-cyan-500/30 rounded-lg px-4 py-3 pr-12 text-cyan-100 placeholder-cyan-400/40 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
            />
            <button
              onClick={handleSend}
              aria-label="Simular envio de comando"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
