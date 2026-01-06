import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { name: 'Atual', faturamento: 300000 },
  { name: 'Meta', faturamento: 400000 },
];

export const GrowthChart: React.FC = () => {
  return (
    <div className="h-64 w-full bg-emerald-900/20 rounded-xl p-4 border border-emerald-500/20 backdrop-blur-sm">
      <h3 className="text-sm font-semibold text-emerald-200 mb-4 text-center tracking-wider uppercase">Projeção de Crescimento Mensal</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#065f46" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a7f3d0'}} />
          <YAxis hide />
          <Tooltip 
             formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Faturamento']}
             cursor={{fill: 'rgba(52, 211, 153, 0.1)'}}
             contentStyle={{ backgroundColor: '#064e3b', borderRadius: '12px', border: '1px solid #34d399', color: '#fff' }}
          />
          <ReferenceLine y={300000} stroke="#6ee7b7" strokeDasharray="3 3" label={{ position: 'top', value: 'Base Atual', fill: '#6ee7b7', fontSize: 12 }} />
          <Bar dataKey="faturamento" fill="#10B981" radius={[8, 8, 0, 0]} barSize={60}>
             {/* Gradient fill defined in SVG normally, simplified here */}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};