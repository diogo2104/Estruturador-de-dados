import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  gradient?: string;
}

export default function StatsCard({ icon: Icon, label, value, gradient = "from-cyan-500/20 to-blue-600/20" }: StatsCardProps) {
  return (
    <div className="relative group">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-xl blur-sm group-hover:blur-md transition-all`}></div>
      <div className="relative bg-[#1f2937]/90 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400/50 transition-all">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-cyan-400/70 text-sm mb-2">
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </div>
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {value.toLocaleString()}
            </div>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-cyan-400" />
          </div>
        </div>
        
        {/* Decoração de circuito */}
        <div className="absolute bottom-0 right-0 w-32 h-16 opacity-20 overflow-hidden rounded-br-xl">
          <svg className="w-full h-full" viewBox="0 0 100 50">
            <path
              d="M0,25 L30,25 L30,40 L60,40 L60,10 L100,10"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-500"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}