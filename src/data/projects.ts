export type LearningProject = {
  title: string;
  category: string;
  description: string;
  tools: string[];
  pattern: "resume" | "dashboard" | "support" | "leads" | "predictive" | "agents";
};

export const learningProjects: LearningProject[] = [
  { title: "AI-powered Resume Screening System", category: "Applied AI", description: "Structure candidate information, compare role requirements and surface explainable screening insights with human review.", tools: ["Python", "LLMs", "RAG"], pattern: "resume" },
  { title: "Intelligent Business Analytics Dashboard", category: "Data Analytics", description: "Bring business metrics into a focused dashboard with AI-assisted exploration and clear visual reporting.", tools: ["SQL", "Power BI", "Gen AI"], pattern: "dashboard" },
  { title: "AI Customer Support Agent", category: "AI Agents", description: "Ground responses in approved knowledge, route complex questions and preserve a smooth handoff to a person.", tools: ["LangGraph", "RAG", "APIs"], pattern: "support" },
  { title: "Automated Lead Generation System", category: "Automation", description: "Connect enrichment, qualification and follow-up steps in a transparent, configurable business workflow.", tools: ["n8n", "APIs", "CRM"], pattern: "leads" },
  { title: "Predictive Analytics Application", category: "Data Science", description: "Prepare historical data, evaluate predictive models and communicate forecasts alongside their limitations.", tools: ["Python", "ML", "Statistics"], pattern: "predictive" },
  { title: "Multi-Agent Automation Workflow", category: "Agentic AI", description: "Coordinate specialised agents across research, reasoning and action with visible checkpoints and tool controls.", tools: ["LangChain", "Agents", "Vector DB"], pattern: "agents" },
];
