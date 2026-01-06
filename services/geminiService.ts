import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StrategyPlan } from "../types";

const strategySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    diagnostico: {
      type: Type.OBJECT,
      properties: {
        funcionaBem: { type: Type.STRING },
        perdeDinheiro: { type: Type.STRING },
        porqueEstrategia: { type: Type.STRING },
      },
      required: ["funcionaBem", "perdeDinheiro", "porqueEstrategia"],
    },
    objetivo: {
      type: Type.OBJECT,
      properties: {
        mudancaNegocio: { type: Type.STRING },
        contribuicaoMarca: { type: Type.STRING },
      },
      required: ["mudancaNegocio", "contribuicaoMarca"],
    },
    estrategiaCentral: {
      type: Type.OBJECT,
      properties: {
        lembranca: { type: Type.STRING },
        frequencia: { type: Type.STRING },
        ticketMedio: { type: Type.STRING },
      },
      required: ["lembranca", "frequencia", "ticketMedio"],
    },
    funil: {
      type: Type.OBJECT,
      properties: {
        desejo: { type: Type.STRING },
        confianca: { type: Type.STRING },
        acao: { type: Type.STRING },
      },
      required: ["desejo", "confianca", "acao"],
    },
    campanhas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          tipo: { type: Type.STRING },
          paraQueServe: { type: Type.STRING },
          momento: { type: Type.STRING },
        },
        required: ["tipo", "paraQueServe", "momento"],
      },
    },
    delivery: {
      type: Type.OBJECT,
      properties: {
        estimulo: { type: Type.STRING },
        foco: { type: Type.STRING },
        comunicacao: { type: Type.STRING },
      },
      required: ["estimulo", "foco", "comunicacao"],
    },
    almoco: {
      type: Type.OBJECT,
      properties: {
        atracao: { type: Type.STRING },
        foco: { type: Type.STRING },
        comunicacao: { type: Type.STRING },
      },
      required: ["atracao", "foco", "comunicacao"],
    },
    orcamento: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          frente: { type: Type.STRING },
          valor: { type: Type.NUMBER },
          funcao: { type: Type.STRING },
          inteligencia: { type: Type.STRING },
        },
        required: ["frente", "valor", "funcao", "inteligencia"],
      },
    },
    resultados: {
      type: Type.OBJECT,
      properties: {
        melhoriaDelivery: { type: Type.STRING },
        melhoriaSalao: { type: Type.STRING },
        resumoCrescimento: { type: Type.STRING },
      },
      required: ["melhoriaDelivery", "melhoriaSalao", "resumoCrescimento"],
    },
    evolucao: {
      type: Type.OBJECT,
      properties: {
        proximosMeses: { type: Type.STRING },
        ajustes: { type: Type.STRING },
        escala: { type: Type.STRING },
      },
      required: ["proximosMeses", "ajustes", "escala"],
    },
  },
  required: [
    "diagnostico",
    "objetivo",
    "estrategiaCentral",
    "funil",
    "campanhas",
    "delivery",
    "almoco",
    "orcamento",
    "resultados",
    "evolucao",
  ],
};

export const generateStrategyPlan = async (apiKey: string): Promise<StrategyPlan> => {
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Você é um estrategista especialista em Meta Ads para restaurantes e delivery.
    Crie um PLANO DE AÇÃO CLARO, DIDÁTICO E MEMORÁVEL para o restaurante "Selva Pizza e Cozinha".
    
    Contexto:
    - Faturamento atual: R$ 300.000/mês. Meta: R$ 400.000/mês.
    - Restaurante físico forte à noite.
    - Delivery iFood fraco.
    - Almoço fim de semana ocioso.
    - Verba: R$ 3.000/mês.
    
    REGRAS DE OURO:
    - NÃO use jargões técnicos (ex: pixel, lookalike, CTR, ROAS).
    - Fale como um plano de negócio simples.
    - Seja direto.
    
    Gere o conteúdo para preencher os 10 blocos do plano estratégico conforme o schema JSON solicitado.
    Garanta que a soma do orçamento seja exatamente R$ 3.000.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-latest",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: strategySchema,
      temperature: 0.7, 
    },
  });

  if (!response.text) {
    throw new Error("No content generated");
  }

  return JSON.parse(response.text) as StrategyPlan;
};
