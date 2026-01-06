import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SlideLayoutProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  step: number;
  totalSteps: number;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({ title, subtitle, icon: Icon, children, step, totalSteps }) => {
  return (
    <div className="h-full flex flex-col relative z-10 animate-fade-in">
      {/* Header do Slide */}
      <div className="flex items-start justify-between mb-6 md:mb-8 shrink-0">
        <div className="flex items-center gap-4">
          {Icon && (
            <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-float">
              <Icon size={32} />
            </div>
          )}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-lg">{title}</h2>
            {subtitle && <p className="text-emerald-200/80 text-lg mt-1 font-light">{subtitle}</p>}
          </div>
        </div>
        <div className="text-6xl font-black text-emerald-900/30 select-none absolute top-0 right-0 -z-10">
          {step.toString().padStart(2, '0')}
        </div>
      </div>

      {/* Conteúdo do Slide */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar animate-slide-in">
        {children}
      </div>

      {/* Barra de Progresso */}
      <div className="h-1 w-full bg-emerald-900/50 mt-6 rounded-full overflow-hidden shrink-0">
        <div 
          className="h-full bg-emerald-400 shadow-[0_0_10px_#34d399] transition-all duration-500 ease-out"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
};