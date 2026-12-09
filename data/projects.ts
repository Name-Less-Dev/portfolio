export type Project = {
  title: string;
  description: string;
  stack: string[];
  /** Repositório do código. Opcional: o card só mostra "Ver código" quando existe. */
  repoUrl?: string;
  /** Versão publicada. Opcional: o card só mostra "Ver ao vivo" quando existe. */
  liveUrl?: string;
  /**
   * Capa exibida em 16:9 (em /public), recortada com object-fit: cover. Sem ela, o card
   * usa um placeholder na paleta do site. `pixelated`: pixel art — amplia sem borrar e
   * é servida como está (sem o otimizador do Next, que reamostraria os pixels).
   * `position`: ponto de corte do cover (object-position) quando a imagem não é 16:9.
   */
  image?: { src: string; alt: string; pixelated?: boolean; position?: string };
};

// Ordem proposital: produto → app → API → sistema completo → jogo
export const projects: Project[] = [
  {
    title: "FlowForge",
    description: "Interface de produto pensada pra parecer que já tem usuários pagantes.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    repoUrl: "https://github.com/Name-Less-Dev/flowforge-landing",
    image: {
      src: "/projects/flowforge.png",
      alt: "Página inicial do FlowForge: título “Automatize tarefas. Escale resultados.” ao lado de um painel de análise de workflow",
      // 2,14:1 → o 16:9 corta ~17% da largura; puxa o corte pra direita e preserva o título/logo
      position: "20% 50%",
    },
  },
  {
    title: "taskdeck",
    description:
      "App de tarefas em formato de cartas, mobile-first e instalável, que funciona offline e sem backend. Domínio puro e testado — 910 testes unitários, 246 de componente e 88 e2e — com CI rodando em 3 fusos horários.",
    stack: ["React", "TypeScript", "PWA", "IndexedDB", "Playwright"],
    repoUrl: "https://github.com/Name-Less-Dev/taskdeck",
    liveUrl: "https://taskdeck-flax.vercel.app",
    image: {
      src: "/projects/taskdeck.png",
      alt: "Tela do taskdeck: a carta da tarefa “Organizar a gaveta de documentos” inclinada sobre o baralho, com os botões Mais tarde, Amanhã, Apagar e Concluir embaixo",
    },
  },
  {
    title: "Storyboard API",
    description:
      "API que transforma o brief de um vídeo publicitário em roteiro por cenas, validada na entrada e na saída, com testes e CI.",
    stack: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "pytest", "GitHub Actions"],
    repoUrl: "https://github.com/Name-Less-Dev/storyboard-api",
    image: {
      src: "/projects/storyboard-api.png",
      alt: "Terminal showing the JSON storyboard returned by POST /briefs",
      // 2,32:1 → o 16:9 corta ~23% da largura; o JSON começa na borda esquerda, então ancora
      // o corte à esquerda e quem perde é só o fim das linhas longas
      position: "0% 50%",
    },
  },
  {
    title: "OpsBoard",
    description:
      "Painel de ordens de serviço full-stack: login com JWT, dois perfis, fluxo de status com controle de concorrência e importação/exportação de CSV. Mais de 1.100 testes e CI com 6 jobs.",
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Playwright"],
    repoUrl: "https://github.com/Name-Less-Dev/opsboard",
    liveUrl: "https://opsboard-sage.vercel.app",
    image: {
      src: "/projects/opsboard.png",
      alt: "Painel do OpsBoard no tema escuro: contadores de ordens atrasadas, abertas, em andamento, concluídas e canceladas, e o resumo por status",
      // 16:10 → o 16:9 corta ~10% da altura; ancora no topo pra manter o cabeçalho e os contadores
      position: "50% 0%",
    },
  },
  {
    title: "FoundCalc",
    description:
      "Sistema full-stack para cálculo de fundações, do banco de dados à interface de quem usa em campo.",
    stack: ["Java", "Kotlin", "SwiftUI", "PostgreSQL", "Arquitetura de software"],
    image: {
      src: "/projects/foundcalc.png",
      alt: "Tela de apresentação do FoundCalc com o diagrama de uma estaca no solo e o gráfico de N SPT por profundidade",
    },
  },
  {
    title: "Hex Broom",
    description:
      "Um jogo 2D construído do zero em Unity — a mesma lógica de sistemas que uso pra construir para a web.",
    stack: ["Unity", "C#", "Aseprite"],
    repoUrl: "https://github.com/Name-Less-Dev/Hex-Broom",
    image: {
      src: "/projects/hexbroom.png",
      alt: "Pixel art do Hex Broom: uma bruxinha de chapéu roxo voando de vassoura num céu estrelado",
      pixelated: true,
    },
  },
];
