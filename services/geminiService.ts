import { GoogleGenAI, Type } from "@google/genai";
import type { ScheduleEntry } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

export const extractSchedule = async (file: File, personName: string): Promise<ScheduleEntry[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const base64Data = await fileToBase64(file);

  const imagePart = {
    inlineData: {
      mimeType: file.type,
      data: base64Data,
    },
  };

  const prompt = `
    Sua tarefa é extrair os turnos do funcionário "${personName}" a partir do documento fornecido.
    **Seja extremamente fiel ao texto original.** Não adivinhe nem infira informações.

    1.  **Localize o Nome:** Encontre "${personName}" no documento. Se não encontrar o nome exato (permitindo pequenas variações como acentos), retorne um erro JSON: \`{ "error": "Nome não encontrado." }\`.
    2.  **Extraia os Dados Literalmente:** Para cada dia do mês, copie o código do turno, o horário e as observações **exatamente** como aparecem na escala. Se uma célula estiver vazia, deixe o campo correspondente no JSON como uma string vazia.
    3.  **Formato de Saída:** Retorne um objeto JSON que siga o schema fornecido, com os dias em ordem cronológica.
    `;
  
  const schema = {
    type: Type.OBJECT,
    properties: {
      schedule: {
        type: Type.ARRAY,
        description: "Lista de turnos para a pessoa selecionada, ordenada por dia. Os dados devem ser uma cópia exata do documento.",
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.NUMBER, description: "O dia do mês (número)." },
            shiftCode: { type: Type.STRING, description: "O código do turno EXATAMENTE como no documento (ex: M, T, N, F)." },
            time: { type: Type.STRING, description: "O horário do turno EXATAMENTE como no documento (ex: 08:00-16:00) ou status (ex: Folga)." },
            notes: { type: Type.STRING, description: "Qualquer observação para o dia. Vazio se não houver." },
          },
          required: ["day", "shiftCode", "time", "notes"],
        },
      },
      error: {
          type: Type.STRING,
          description: "Mensagem de erro se o nome não for encontrado."
      }
    },
  };
    
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
        responseMimeType: "application/json",
        responseSchema: schema,
    }
  });

  const rawText = response.text.trim();
  let parsedResult: any;

  try {
    parsedResult = JSON.parse(rawText);
  } catch (parseError) {
    console.error("Erro ao analisar a resposta JSON da API:", parseError);
    console.error("Resposta bruta recebida:", rawText);
    throw new Error("A IA retornou uma resposta inválida. Por favor, tente novamente com um documento mais claro.");
  }

  if (parsedResult.error) {
    throw new Error(parsedResult.error);
  }

  if (Array.isArray(parsedResult.schedule)) {
    return parsedResult.schedule;
  }
  
  console.error("Resposta da API em formato inesperado:", parsedResult);
  throw new Error("A resposta da IA não pôde ser compreendida. Verifique se o documento é uma escala de trabalho.");
};