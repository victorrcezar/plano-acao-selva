export interface StrategyPlan {
  diagnostico: {
    funcionaBem: string;
    perdeDinheiro: string;
    porqueEstrategia: string;
  };
  objetivo: {
    mudancaNegocio: string;
    contribuicaoMarca: string;
  };
  estrategiaCentral: {
    lembranca: string;
    frequencia: string;
    ticketMedio: string;
  };
  funil: {
    desejo: string;
    confianca: string;
    acao: string;
  };
  campanhas: Array<{
    tipo: string;
    paraQueServe: string;
    momento: string;
  }>;
  aceleradores: Array<{
    titulo: string;
    descricao: string;
    acaoPratica: string;
    icone: 'whatsapp' | 'gift' | 'star' | 'camera' | 'alert';
  }>;
  delivery: {
    estimulo: string;
    foco: string;
    comunicacao: string;
  };
  almoco: {
    atracao: string;
    foco: string;
    comunicacao: string;
  };
  orcamento: Array<{
    frente: string;
    valor: number;
    funcao: string;
    inteligencia: string;
  }>;
  resultados: {
    melhoriaDelivery: string;
    melhoriaSalao: string;
    resumoCrescimento: string;
  };
  evolucao: {
    proximosMeses: string;
    ajustes: string;
    escala: string;
  };
}

export const INITIAL_PLAN_CONTEXT = `
Contexto do negócio (2026):
- Restaurante físico (Selva Pizza e Cozinha).
- Faturamento atual: R$ 300.000/mês. Meta: R$ 400.000/mês.
- ESTRATÉGIA: Foco absoluto em FAMÍLIAS COM CRIANÇAS + EXPERIÊNCIA TEMÁTICA.
- PONTO CRÍTICO: iFood não entrega dados (Caixa Preta). Precisamos criar nossa base.
- O Selva é um parque de diversões gastronômico. A comunicação deve refletir a "Expedição".
`;