import React, { useState, useEffect } from 'react';
import { 
  Target, 
  TrendingUp, 
  Megaphone, 
  MapPin, 
  Users, 
  Utensils, 
  PieChart as PieChartIcon, 
  ArrowUpCircle,
  BrainCircuit,
  Rocket,
  CheckCircle2,
  MessageCircle,
  Gift,
  Star,
  Camera,
  ChevronRight,
  ChevronLeft,
  Crown,
  Leaf,
  ShoppingBag,
  CalendarDays,
  AlertTriangle
} from 'lucide-react';
import { StrategyPlan } from './types';
import { SlideLayout } from './components/Section';
import { BudgetChart } from './components/BudgetChart';
import { GrowthChart } from './components/GrowthChart';

const SELVA_LOGO = "https://static.wixstatic.com/media/1f17f3_3930e4dea898411e95810ab096731d82~mv2.png";
const UP_LOGO = "https://static.wixstatic.com/media/1f17f3_faf8f8e2f6fc4776b301d807c7ff80e6~mv2.png";

// Imagens fornecidas para background
const BACKGROUND_IMAGES = [
  "https://static.wixstatic.com/media/1f17f3_a338bf6e636b4f248adb3078f1e48f29~mv2.jpg", // Slide 0 (Intro)
  "https://static.wixstatic.com/media/1f17f3_25277367fb2d4ee8a9d91ab6b2532581~mv2.webp", // Slide 1 (Diagnóstico) - Pizza
  "https://static.wixstatic.com/media/1f17f3_3bcce8178a614f678a1741ecd4da9fd9~mv2.webp", // Slide 2 (Objetivo) - Ambiente
  "https://static.wixstatic.com/media/1f17f3_7d8b1399a98d4a3b825b571f15e79b97~mv2.webp", // Slide 3 (Estratégia) - Pizza
  "https://static.wixstatic.com/media/1f17f3_5ab5a7fe1f9f48c8b3bc80e54a1850d8~mv2.jpg", // Slide 4 (Funil) - Prato Camarão
  "https://static.wixstatic.com/media/1f17f3_5d121c8995574f9fabaddcd2504eeb83~mv2.jpg", // Slide 5 (Campanhas) - Ambiente
  "https://static.wixstatic.com/media/1f17f3_f1fdb14f97814e479fd184896ce27830~mv2.jpg", // Slide 6 (Aceleradores) - Pizza Mão
  "https://static.wixstatic.com/media/1f17f3_547b3bf5e960415390dbe936e874bbec~mv2.jpg", // Slide 7 (Delivery) - Prato
  "https://static.wixstatic.com/media/1f17f3_de01511bfcf24c97afbaa823ff181ee3~mv2.jpg", // Slide 8 (Almoço) - Prato Principal
  "https://static.wixstatic.com/media/1f17f3_5a7018790e9a4dc6becff8432f881e9b~mv2.jpg", // Slide 9 (Orçamento) - Pizza
  "https://static.wixstatic.com/media/1f17f3_ce6c3ee772d8432e83c6be43ddb1afe9~mv2.jpg", // Slide 10 (Resultados) - Ambiente
];

const FIXED_PLAN: StrategyPlan = {
  diagnostico: {
    funcionaBem: "A 'Magia da Selva' encanta as crianças. Nota 4.9 no Google valida a experiência temática que os pais amam pela tranquilidade.",
    perdeDinheiro: "Dependência Cega do iFood. Vendemos bem lá, mas não temos os dados (nome/telefone) para fazer remarketing. Estamos 'alugando' clientes em vez de tê-los.",
    porqueEstrategia: "Somos um Restaurante Temático, não uma pizzaria comum. A estratégia de 2026 é usar o TEMA para atrair e a BASE DE DADOS PRÓPRIA para reter."
  },
  objetivo: {
    mudancaNegocio: "Sair de R$ 300k para R$ 400k transformando clientes anônimos do iFood em clientes fiéis da Casa e dominando o nicho família.",
    contribuicaoMarca: "Consolidar o Selva como a 'Disney Gastronômica' da cidade. O lugar onde comer é uma expedição divertida."
  },
  estrategiaCentral: {
    lembranca: "Imersão Total: O anúncio não vende pizza, vende a aventura. 'Traga seu pequeno explorador para jantar na Selva'.",
    frequencia: "Gamificação: Criar motivos lúdicos para o retorno. Passaporte da Selva, Personagens e eventos temáticos nos dias fracos.",
    ticketMedio: "Experiência Completa: Famílias pagam pela paz e pelo sorriso dos filhos. Vender combos que incluem a experiência (ex: Drink Temático + Prato Kids)."
  },
  funil: {
    desejo: "Topo (Atração): Vídeos focados na CENOGRAFIA e na reação das crianças. O encanto visual é o maior diferencial competitivo do Selva.",
    confianca: "Meio (Consideração): Mostrar segurança e diversão. 'Pais comem tranquilos enquanto filhos se divertem'. Reforçar a nota 4.9.",
    acao: "Fundo (Conversão): Oferta Direta de Experiência. 'Reserve sua mesa na floresta' ou 'Leve a Selva para casa'."
  },
  campanhas: [
    { tipo: "Aventura de Terça a Quinta", paraQueServe: "Dias de semana são perfeitos para 'Pequenos Exploradores'. Campanhas com foco em quebra de rotina escolar.", momento: "Seg a Qua (16h-19h)" },
    { tipo: "Expedição de Domingo", paraQueServe: "Almoço em família temático. Onde a criança escolhe ir, os pais vão junto. Foco total na decisão infantil.", momento: "Sex a Dom (Manhã)" },
    { tipo: "Delivery: A Selva em Casa", paraQueServe: "Estender a experiência temática para o delivery com embalagens interativas e brindes colecionáveis.", momento: "Noite (Foco FDS)" }
  ],
  aceleradores: [
    {
      titulo: "ALERTA: Caixa Preta iFood",
      descricao: "No iFood, o cliente não é seu. Não temos pixel nem whatsapp para remarketing. Isso é um risco enorme a longo prazo.",
      acaoPratica: "Usar o Delivery para enviar 'Iscas' (QR Code na caixa) que tragam o cliente para o nosso WhatsApp/Instagram.",
      icone: "alert"
    },
    {
      titulo: "O Poder do Temático",
      descricao: "Nenhum concorrente tem a sua cenografia. Isso é uma barreira de entrada enorme. Use e abuse dos elementos visuais nos anúncios.",
      acaoPratica: "Filmar as crianças interagindo com a decoração e usar isso em Tráfego Pago (com autorização).",
      icone: "camera"
    },
    {
      titulo: "Aniversários na Selva",
      descricao: "O maior LTV (Lifetime Value) de família. Uma festa de aniversário traz 20 novas famílias para conhecer o restaurante.",
      acaoPratica: "Campanha perpétua de 'Comemore seu Aniversário na Selva' rodando para mães da região.",
      icone: "gift"
    },
    {
      titulo: "Reputação Blindada (4.9)",
      descricao: "Para pais, segurança é tudo. A nota quase perfeita no Google elimina a objeção de 'será que é bom?'.",
      acaoPratica: "Anúncios de carrossel mostrando apenas prints de avaliações de mães elogiando o atendimento.",
      icone: "star"
    }
  ],
  delivery: {
    estimulo: "Não entregue apenas comida, entregue um 'Kit Expedição'. A embalagem deve ter adesivos ou jogos para as crianças.",
    foco: "Migração de Canal: Usar o iFood para aquisição, mas tentar migrar o cliente para pedido direto/mesa onde temos os dados.",
    comunicacao: "Lúdico e Prático: 'O Jantar Selvagem chegou para salvar a noite da família'."
  },
  almoco: {
    atracao: "O almoço de domingo é o momento de conexão. O ambiente temático tira as crianças das telas e gera interação.",
    foco: "Mães Decisoras: Anúncios para mulheres, 25-45 anos, com interesses em 'Maternidade', 'Lazer em Família'.",
    comunicacao: "Memórias Afetivas: 'Domingo é dia de criar histórias na Selva'."
  },
  orcamento: [
    { frente: "Campanha 'Vem pra Selva' (Salão)", valor: 2100, funcao: "Atrair famílias pela Experiência Temática", inteligencia: "70% - Visual/Vídeo" },
    { frente: "Campanha Delivery e Conversão", valor: 900, funcao: "Vendas iFood + Captura de Leads", inteligencia: "30% - Fundo de Funil" }
  ],
  resultados: {
    melhoriaDelivery: "Independência Gradual. Aumentar pedidos, mas começar a construir uma lista própria de clientes (CRM) para não depender só do iFood.",
    melhoriaSalao: "Destino Turístico Local. O Selva deixa de ser só um restaurante e vira o principal programa de lazer da família na semana.",
    resumoCrescimento: "Marca Forte: Em 2026, somos donos da nossa audiência e referência absoluta em experiência temática na cidade."
  },
  evolucao: {
    proximosMeses: "Focar em 'Experiencalizar' os anúncios. Mostrar menos prato estático e mais ambiente/diversão.",
    ajustes: "Medir quantos clientes do iFood estamos conseguindo cadastrar em nossa base própria via QR Code/Ações.",
    escala: "Desenvolver produtos exclusivos da marca Selva (ex: bonecos, copos) para aumentar o ticket médio e o desejo das crianças."
  }
};

const TOTAL_SLIDES = 11;

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const plan = FIXED_PLAN;

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES - 1) setCurrentSlide(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'alert': return AlertTriangle;
      case 'gift': return Gift;
      case 'star': return Star;
      case 'camera': return Camera;
      default: return Target;
    }
  };

  const renderSlideContent = () => {
    switch (currentSlide) {
      case 0: // Intro
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-fade-in z-20 relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/30 rounded-full blur-xl animate-pulse"></div>
              <Crown size={80} className="text-yellow-400 relative z-10 animate-float" />
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              Plano Estratégico<br/>
              <span className="text-emerald-400">Selva 2026</span>
            </h1>
            <div className="h-1 w-32 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
            <div className="bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <p className="text-xl md:text-2xl text-white font-light">
                Experiência Temática e Estratégia Familiar
              </p>
            </div>
            <div className="flex gap-4 mt-8">
              <img src={UP_LOGO} alt="UP" className="h-12 brightness-0 invert drop-shadow-lg" />
              <div className="w-px h-12 bg-white/50"></div>
              <img src={SELVA_LOGO} alt="Selva" className="h-12 brightness-0 invert drop-shadow-lg" />
            </div>
            <button onClick={nextSlide} className="mt-12 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] flex items-center gap-2">
              Iniciar Apresentação <ChevronRight size={20}/>
            </button>
          </div>
        );

      case 1: // Diagnóstico
        return (
          <SlideLayout title="1. Cenário Estratégico" subtitle="Onde estamos pisando" icon={Target} step={1} totalSteps={TOTAL_SLIDES}>
            <div className="grid md:grid-cols-2 gap-6 h-full items-center">
              <div className="glass-card p-8 rounded-2xl border-l-4 border-emerald-500 bg-black/60 backdrop-blur-xl">
                <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2"><CheckCircle2/> O Poder do Tema</h3>
                <p className="text-lg leading-relaxed text-gray-100">{plan.diagnostico.funcionaBem}</p>
              </div>
              <div className="glass-card p-8 rounded-2xl border-l-4 border-red-500 bg-black/60 backdrop-blur-xl">
                <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2"><AlertTriangle/> Armadilha do iFood</h3>
                <p className="text-lg leading-relaxed text-gray-100">{plan.diagnostico.perdeDinheiro}</p>
              </div>
              <div className="md:col-span-2 glass-panel p-6 rounded-xl text-center bg-emerald-950/80">
                <p className="text-emerald-200 font-medium italic text-lg">"{plan.diagnostico.porqueEstrategia}"</p>
              </div>
            </div>
          </SlideLayout>
        );

      case 2: // Objetivo
        return (
          <SlideLayout title="2. Meta 400K" subtitle="Consolidação da Marca" icon={TrendingUp} step={2} totalSteps={TOTAL_SLIDES}>
             <div className="flex flex-col md:flex-row gap-8 items-center h-full justify-center">
               <div className="flex-1 space-y-6">
                  <div className="glass-card p-6 rounded-xl bg-black/50">
                    <h3 className="text-emerald-400 font-bold mb-2">Visão de Negócio</h3>
                    <p className="text-xl text-white font-medium">{plan.objetivo.mudancaNegocio}</p>
                  </div>
                  <div className="glass-card p-6 rounded-xl bg-black/50">
                    <h3 className="text-emerald-400 font-bold mb-2">Posicionamento Temático</h3>
                    <p className="text-gray-100">{plan.objetivo.contribuicaoMarca}</p>
                  </div>
               </div>
               <div className="w-full md:w-1/2 bg-black/40 p-4 rounded-xl backdrop-blur-sm">
                 <GrowthChart />
               </div>
             </div>
          </SlideLayout>
        );

      case 3: // Estrategia Central
        return (
          <SlideLayout title="3. A Experiência Selva" subtitle="Diferenciação Radical" icon={BrainCircuit} step={3} totalSteps={TOTAL_SLIDES}>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { title: "Imersão", text: plan.estrategiaCentral.lembranca, icon: Leaf },
                { title: "Gamificação", text: plan.estrategiaCentral.frequencia, icon: CalendarDays },
                { title: "Ticket Experiência", text: plan.estrategiaCentral.ticketMedio, icon: PieChartIcon }
              ].map((item, idx) => (
                <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-emerald-900/60 transition-all group bg-black/60 backdrop-blur-lg">
                  <div className="p-4 bg-emerald-500/20 rounded-full mb-4 group-hover:bg-emerald-500/40 transition-colors animate-float-delayed">
                    <item.icon size={32} className="text-emerald-400" />
                  </div>
                  <h4 className="font-bold text-xl text-white mb-3">{item.title}</h4>
                  <p className="text-gray-200 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </SlideLayout>
        );

      case 4: // Funil
        return (
          <SlideLayout title="4. Jornada do Explorador" subtitle="Encantamento Visual" icon={Users} step={4} totalSteps={TOTAL_SLIDES}>
            <div className="flex flex-col items-center justify-center space-y-4 max-w-3xl mx-auto mt-4">
              <div className="w-full p-6 bg-gradient-to-r from-emerald-600/80 to-emerald-800/80 rounded-t-3xl border-b border-white/10 text-center animate-slide-in backdrop-blur-md shadow-lg" style={{animationDelay: '0ms'}}>
                <h4 className="font-bold text-white mb-1 text-lg">TOPO: Magia Visual e Cenografia</h4>
                <p className="text-sm text-emerald-100">{plan.funil.desejo}</p>
              </div>
              <div className="w-[85%] p-6 bg-gradient-to-r from-emerald-700/80 to-emerald-900/80 border-b border-white/10 text-center animate-slide-in backdrop-blur-md shadow-lg" style={{animationDelay: '100ms'}}>
                <h4 className="font-bold text-white mb-1 text-lg">MEIO: Segurança de Pais (4.9 ⭐)</h4>
                <p className="text-sm text-emerald-100">{plan.funil.confianca}</p>
              </div>
              <div className="w-[70%] p-6 bg-gradient-to-r from-emerald-800/90 to-black/90 rounded-b-3xl text-center animate-slide-in backdrop-blur-md shadow-lg border border-emerald-500/30" style={{animationDelay: '200ms'}}>
                <h4 className="font-bold text-emerald-400 mb-1 text-lg">FUNDO: Reserva da Expedição</h4>
                <p className="text-sm text-gray-300">{plan.funil.acao}</p>
              </div>
            </div>
          </SlideLayout>
        );

      case 5: // Campanhas
        return (
          <SlideLayout title="5. Campanhas Temáticas" subtitle="Falam com a Criança e com a Mãe" icon={Megaphone} step={5} totalSteps={TOTAL_SLIDES}>
             <div className="grid gap-4 mt-4">
               {plan.campanhas.map((camp, idx) => (
                 <div key={idx} className="glass-card p-5 rounded-xl flex flex-col md:flex-row items-center md:items-start gap-4 bg-black/60 backdrop-blur-lg border-l-4 border-emerald-500">
                   <div className="bg-emerald-500/20 px-4 py-2 rounded-lg font-bold text-emerald-300 whitespace-nowrap">
                     {camp.tipo}
                   </div>
                   <div className="flex-1 text-center md:text-left">
                     <p className="text-white font-medium mb-1">{camp.paraQueServe}</p>
                     <p className="text-sm text-gray-400 flex items-center justify-center md:justify-start gap-2">
                       <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                       {camp.momento}
                     </p>
                   </div>
                 </div>
               ))}
             </div>
          </SlideLayout>
        );

      case 6: // Aceleradores
        return (
          <SlideLayout title="6. Aceleradores e Alertas" subtitle="Diferenciais Estratégicos" icon={Rocket} step={6} totalSteps={TOTAL_SLIDES}>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              {plan.aceleradores?.map((item, idx) => {
                const ItemIcon = getIcon(item.icone);
                const isAlert = item.icone === 'alert';
                return (
                  <div key={idx} className={`glass-card p-5 rounded-xl transition-colors flex gap-4 items-start group bg-black/70 backdrop-blur-md ${isAlert ? 'border-red-500/50 hover:bg-red-950/20' : 'hover:border-emerald-400/50'}`}>
                    <div className={`${isAlert ? 'bg-red-900/50 text-red-400' : 'bg-emerald-900/50 text-emerald-400'} p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                      <ItemIcon size={24} />
                    </div>
                    <div>
                      <h4 className={`font-bold text-lg ${isAlert ? 'text-red-400' : 'text-white'}`}>{item.titulo}</h4>
                      <p className="text-sm text-gray-300 my-2">{item.descricao}</p>
                      <div className={`inline-block border rounded px-2 py-1 text-xs font-mono ${isAlert ? 'bg-red-500/20 border-red-500/30 text-red-200' : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-200'}`}>
                        Ação: {item.acaoPratica}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SlideLayout>
        );
      
      case 7: // Delivery
        return (
          <SlideLayout title="7. Delivery: Selva em Casa" subtitle="Levando a Experiência" icon={ShoppingBag} step={7} totalSteps={TOTAL_SLIDES}>
             <div className="space-y-6 mt-4">
                <div className="glass-card p-6 rounded-xl border-l-4 border-emerald-500 bg-black/60">
                  <h4 className="text-emerald-400 text-sm font-bold uppercase tracking-wider mb-2">Conceito Visual</h4>
                  <p className="text-xl text-white">{plan.delivery.estimulo}</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 glass-card p-6 rounded-xl bg-black/60">
                    <h4 className="text-emerald-400 text-sm font-bold uppercase tracking-wider mb-2">Estratégia de Dados</h4>
                    <p className="text-gray-300">{plan.delivery.foco}</p>
                  </div>
                  <div className="flex-1 glass-card p-6 rounded-xl bg-black/60">
                    <h4 className="text-emerald-400 text-sm font-bold uppercase tracking-wider mb-2">Mensagem Chave</h4>
                    <p className="text-gray-300 italic">"{plan.delivery.comunicacao}"</p>
                  </div>
                </div>
             </div>
          </SlideLayout>
        );

      case 8: // Almoço
         return (
          <SlideLayout title="8. Expedição de Domingo" subtitle="O Dia da Família" icon={Utensils} step={8} totalSteps={TOTAL_SLIDES}>
             <div className="grid md:grid-cols-2 gap-8 items-center h-full">
               <div className="space-y-6">
                 <div className="glass-card p-6 rounded-xl bg-black/60">
                    <h4 className="text-emerald-400 font-bold mb-2">Atração Principal</h4>
                    <p className="text-white text-lg">{plan.almoco.atracao}</p>
                 </div>
                 <div className="glass-card p-6 rounded-xl bg-black/60">
                    <h4 className="text-emerald-400 font-bold mb-2">Público-Alvo</h4>
                    <p className="text-gray-300">{plan.almoco.foco}</p>
                 </div>
                 <div className="glass-card p-4 rounded-xl border border-yellow-500/30 bg-black/70">
                    <p className="text-yellow-200 text-sm">💡 <strong>Dica:</strong> Se o restaurante temático diverte as crianças, os pais conseguem almoçar e conversar. Venda essa <strong>"Paz"</strong> para os pais.</p>
                 </div>
               </div>
               <div className="relative glass-panel p-8 rounded-full aspect-square flex items-center justify-center text-center bg-black/40 border-4 border-emerald-500/30">
                 <div className="absolute inset-0 rounded-full animate-pulse shadow-[0_0_50px_rgba(16,185,129,0.2)]"></div>
                 <div>
                   <h4 className="text-2xl font-bold text-white mb-2">Domingo<br/>Selvagem</h4>
                   <p className="text-emerald-300 italic">"{plan.almoco.comunicacao}"</p>
                 </div>
               </div>
             </div>
          </SlideLayout>
         );

      case 9: // Orçamento
        return (
          <SlideLayout title="9. Investimento (R$ 3.000)" subtitle="Alocação Inteligente" icon={PieChartIcon} step={9} totalSteps={TOTAL_SLIDES}>
            <div className="flex flex-col md:flex-row items-center gap-12 h-full justify-center">
              <div className="w-full md:w-1/2 bg-black/50 p-4 rounded-full backdrop-blur-md">
                <BudgetChart data={plan.orcamento} />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                {plan.orcamento.map((item, idx) => (
                  <div key={idx} className="glass-card p-4 rounded-xl flex justify-between items-center border-l-4 border-emerald-500 bg-black/60">
                    <div>
                      <h4 className="font-bold text-white">{item.frente}</h4>
                      <p className="text-sm text-gray-400">{item.inteligencia}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-bold text-emerald-400">R$ {item.valor}</span>
                    </div>
                  </div>
                ))}
                <p className="text-sm text-emerald-200/80 text-center mt-4 border-t border-emerald-500/20 pt-4 bg-black/40 rounded-lg py-2">
                  70% Salão (Imersão) | 30% Delivery (Conversão + Iscas de Dados).
                </p>
              </div>
            </div>
          </SlideLayout>
        );

      case 10: // Resultados
        return (
          <SlideLayout title="10. Impacto Esperado" subtitle="Construindo o Reino" icon={Target} step={10} totalSteps={TOTAL_SLIDES}>
             <div className="grid gap-6 mt-4">
               <div className="glass-card p-6 rounded-xl flex gap-4 bg-black/60">
                 <div className="bg-emerald-500/20 p-3 h-fit rounded-lg text-emerald-400"><ShoppingBag/></div>
                 <div>
                   <h4 className="font-bold text-white text-lg">Independência de Dados</h4>
                   <p className="text-gray-300">{plan.resultados.melhoriaDelivery}</p>
                 </div>
               </div>
               <div className="glass-card p-6 rounded-xl flex gap-4 bg-black/60">
                 <div className="bg-emerald-500/20 p-3 h-fit rounded-lg text-emerald-400"><Utensils/></div>
                 <div>
                   <h4 className="font-bold text-white text-lg">Destino Turístico</h4>
                   <p className="text-gray-300">{plan.resultados.melhoriaSalao}</p>
                 </div>
               </div>
               <div className="glass-panel p-6 rounded-xl text-center mt-4 bg-emerald-900/40 border border-emerald-500/40">
                  <p className="text-xl text-emerald-300 font-light italic">"{plan.resultados.resumoCrescimento}"</p>
               </div>
             </div>
          </SlideLayout>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen bg-[#022c22] text-white overflow-hidden relative font-sans selection:bg-emerald-500/30 transition-all duration-700 ease-in-out">
      
      {/* Dynamic Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform scale-105"
        style={{ 
          backgroundImage: `url('${BACKGROUND_IMAGES[currentSlide % BACKGROUND_IMAGES.length]}')`,
          filter: 'brightness(0.9)'
        }}
      ></div>

      {/* Heavy Gradient Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/80 to-black/60 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      {/* Main Content Area */}
      <main className="relative z-10 h-full max-w-6xl mx-auto px-6 py-8 md:py-12 flex flex-col">
        
        {/* Navbar Minimal */}
        <div className="flex justify-between items-center mb-4 md:mb-0 h-16 shrink-0">
          <div className="flex items-center gap-4 opacity-90 hover:opacity-100 transition-opacity">
            <img src={UP_LOGO} alt="UP!" className="h-6 md:h-8 brightness-0 invert drop-shadow-md" />
            <div className="h-4 w-px bg-white/40"></div>
            <img src={SELVA_LOGO} alt="Selva" className="h-8 md:h-10 brightness-0 invert drop-shadow-md" />
          </div>
          {currentSlide > 0 && (
             <div className="text-xs font-bold text-emerald-200 uppercase tracking-widest border border-emerald-500/30 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
               Plano Estratégico 2026
             </div>
          )}
        </div>

        {/* Slide Content */}
        <div className="flex-1 relative">
           {renderSlideContent()}
        </div>

        {/* Navigation Controls */}
        {currentSlide > 0 && (
          <div className="absolute bottom-8 right-8 flex gap-3 z-50">
            <button 
              onClick={prevSlide}
              className="p-3 rounded-full bg-black/50 hover:bg-black/70 border border-white/10 text-white transition-all hover:scale-105 disabled:opacity-30 backdrop-blur-md"
              disabled={currentSlide === 0}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="p-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400 transition-all hover:scale-105 disabled:opacity-30 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
              disabled={currentSlide === TOTAL_SLIDES - 1}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;