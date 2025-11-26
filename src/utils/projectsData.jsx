// src/components/utils/projectsData.js
export const projects = [
  {
    id: 1,
    title: "Kernel Rojo",
    role: "Prompt Engineer / Conversational AI",
    shortDescription:
      "Protocolo conversacional persistente para controlar modos internos y tono de un LLM.",
    tech: ["Prompt Engineering", "LLMs", "Context Design"],
    details: [
      "Definición de palabra clave para activar un modo de interacción especializado.",
      "Control de tono, franqueza y profundidad analítica del modelo.",
      "Diseño de contexto persistente sin modificar el system prompt."
    ]
  },
  {
    id: 2,
    title: "Ciudad Purgatorio",
    role: "Worldbuilding aplicado a IA",
    shortDescription:
      "Mundo narrativo diseñado para mantener coherencia de personalidad y ambientación en interacciones largas con un LLM.",
    tech: ["Narrative Design", "LLMs", "Context Persistence"],
    details: [
      "Construcción de un universo consistente usado como marco simbólico para la IA.",
      "Uso del worldbuilding para guiar el estilo, tono y comportamiento de las respuestas.",
      "Pruebas con distintas versiones de modelos para observar cambios de comportamiento."
    ]
  },
  {
    id: 3,
    title: "Daemon Personality Framework",
    role: "Conversational AI Designer",
    shortDescription:
      "Framework de personalidad para una IA llamada Daemon, con voz, límites y rol definidos.",
    tech: ["Prompt Engineering", "Personality Design", "LLMs"],
    details: [
      "Definición de rasgos de personalidad, tono, forma de responder y límites del personaje.",
      "Mantenimiento de coherencia de voz durante conversaciones largas.",
      "Equilibrio entre utilidad técnica y estilo narrativo reconocible."
    ]
  }
];
