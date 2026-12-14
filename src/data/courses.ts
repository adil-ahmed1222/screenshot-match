export type CourseModule = {
  title: string;
  description: string;
};

export type Course = {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  topics: string[];
  modules: CourseModule[];
  outcomes: string[];
  visual: "analytics" | "science" | "intelligence" | "agents" | "deployment" | "business" | "tools";
};

export const courses: Course[] = [
  {
    number: "01",
    slug: "data-analytics-generative-ai",
    title: "Data Analytics with Generative AI",
    shortTitle: "Data Analytics",
    description: "Transform raw data into meaningful business intelligence using modern analytics tools and Generative AI.",
    overview: "Move from spreadsheets and structured queries to clear, decision-ready dashboards. This programme connects analytics foundations with practical Generative AI workflows so you can explore, interpret and communicate data with confidence.",
    topics: ["Excel", "SQL", "Python", "Power BI", "Tableau", "Statistics", "Data Visualization", "Generative AI", "AI-powered analytics"],
    modules: [
      { title: "Analytics Foundations", description: "Work with data structures, spreadsheets, statistics and the questions that shape useful analysis." },
      { title: "Data with SQL & Python", description: "Query, clean and transform datasets using practical SQL and Python workflows." },
      { title: "Business Intelligence", description: "Build clear Power BI and Tableau dashboards that communicate patterns and decisions." },
      { title: "Generative AI for Analysts", description: "Use AI-assisted exploration, explanation and reporting while checking outputs critically." },
    ],
    outcomes: ["Prepare and analyse structured datasets", "Build interactive business dashboards", "Communicate insights through visual stories", "Apply Generative AI responsibly in analytics workflows"],
    visual: "analytics",
  },
  {
    number: "02",
    slug: "data-science-generative-ai",
    title: "Data Science with Generative AI",
    shortTitle: "Data Science",
    description: "Learn to extract insights, develop predictive models and solve real-world problems using Data Science and Generative AI.",
    overview: "Develop a complete data science workflow, from framing a problem and preparing data to evaluating predictive models. Explore how modern Generative AI extends analysis, experimentation and model development.",
    topics: ["Python", "Statistics", "Mathematics", "Data Cleaning", "Machine Learning", "Deep Learning", "NLP", "Generative AI", "Model Development"],
    modules: [
      { title: "Python & Data Thinking", description: "Use Python, mathematics and statistics to investigate structured problems and datasets." },
      { title: "Machine Learning", description: "Train and evaluate predictive models while understanding features, errors and validation." },
      { title: "Deep Learning & NLP", description: "Explore neural approaches for complex patterns and language-based applications." },
      { title: "Generative AI Models", description: "Integrate modern model capabilities into thoughtful, evaluated data science solutions." },
    ],
    outcomes: ["Structure an end-to-end data science project", "Train and evaluate predictive models", "Work with language and neural-network concepts", "Document and communicate model decisions"],
    visual: "science",
  },
  {
    number: "03",
    slug: "ai-ml-generative-ai",
    title: "AI / ML with Generative AI",
    shortTitle: "AI / ML",
    description: "Build intelligent applications by mastering Artificial Intelligence, Machine Learning and modern Generative AI technologies.",
    overview: "Go beneath the interface of intelligent products. Learn the principles behind machine learning, neural networks and language models, then connect them to deployable application workflows.",
    topics: ["Python", "Machine Learning", "Deep Learning", "Neural Networks", "NLP", "Computer Vision", "LLMs", "Generative AI", "Model Deployment"],
    modules: [
      { title: "Machine Learning Systems", description: "Understand learning algorithms, data preparation, evaluation and iterative model improvement." },
      { title: "Neural Networks", description: "Explore deep learning architectures for language, vision and nonlinear patterns." },
      { title: "Large Language Models", description: "Work with prompts, context and application patterns for modern language models." },
      { title: "From Model to Product", description: "Package, evaluate and deploy intelligent capabilities as usable application features." },
    ],
    outcomes: ["Explain core AI and machine-learning concepts", "Build and assess intelligent application workflows", "Apply NLP and computer-vision foundations", "Take a model prototype towards deployment"],
    visual: "intelligence",
  },
  {
    number: "04",
    slug: "ai-agents-automation",
    title: "AI Agents & Automation",
    shortTitle: "AI Agents",
    description: "Build autonomous AI agents and intelligent workflows that automate real-world business operations.",
    overview: "Design AI systems that can reason across steps, use tools and participate in structured workflows. Connect agent frameworks, retrieval and business automation into reliable, observable processes.",
    topics: ["AI Agents", "Agentic AI", "LangChain", "LangGraph", "n8n", "Make.com", "API Integrations", "RAG", "Vector Databases", "Multi-Agent Systems", "Workflow Automation"],
    modules: [
      { title: "Agent Foundations", description: "Understand goals, tools, memory, planning and the limits of autonomous AI systems." },
      { title: "Retrieval & Context", description: "Ground agent responses with retrieval-augmented generation and vector search." },
      { title: "Agent Workflows", description: "Compose structured single-agent and multi-agent workflows with LangChain and LangGraph." },
      { title: "Business Automation", description: "Connect APIs, n8n and Make.com to create practical automated operations." },
    ],
    outcomes: ["Design a tool-using AI agent", "Build retrieval-grounded workflows", "Connect agents to business systems", "Evaluate and monitor automated processes"],
    visual: "agents",
  },
  {
    number: "05",
    slug: "forward-deployment-engineering",
    title: "Forward Deployment Engineering",
    shortTitle: "Deployment Engineering",
    description: "Become an engineer who works directly with real-world business problems, integrates AI into production systems and delivers scalable technical solutions.",
    overview: "Bridge software engineering and practical implementation. Learn to understand a business problem, design the right technical approach and deliver AI-enabled systems that work beyond a prototype.",
    topics: ["Python / JavaScript", "Full-Stack Development", "APIs", "Cloud Deployment", "AI Integration", "LLM Applications", "Production Engineering", "System Architecture", "Client Implementation", "Problem Solving"],
    modules: [
      { title: "Full-Stack Foundations", description: "Build application interfaces, services and APIs with Python or JavaScript." },
      { title: "AI Application Architecture", description: "Integrate model capabilities, data and business rules into coherent systems." },
      { title: "Production Delivery", description: "Deploy, observe and iterate cloud-based applications with production thinking." },
      { title: "Implementation in Context", description: "Translate real requirements into scoped, tested and usable technical solutions." },
    ],
    outcomes: ["Build full-stack AI-enabled applications", "Design pragmatic system architectures", "Deploy and monitor production services", "Translate business needs into technical delivery"],
    visual: "deployment",
  },
  {
    number: "06",
    slug: "business-analyst",
    title: "Business Analyst",
    shortTitle: "Business Analyst",
    description: "Develop the analytical, business and technical skills required to translate business requirements into actionable insights and solutions.",
    overview: "Learn to connect people, process and data. Practise requirement gathering, structured documentation and analytical reporting so business needs become clear, actionable solutions.",
    topics: ["Business Analysis", "Advanced Excel", "SQL", "Power BI", "Data Analytics", "Requirement Gathering", "Business Documentation", "Dashboard Development", "Data Interpretation", "Reporting"],
    modules: [
      { title: "Business Analysis Practice", description: "Map processes, gather requirements and communicate with stakeholders clearly." },
      { title: "Data for Business", description: "Use Advanced Excel and SQL to organise, query and interpret business data." },
      { title: "Dashboards & Reporting", description: "Turn requirements into focused Power BI dashboards and useful reports." },
      { title: "Solution Communication", description: "Create documentation and recommendations that connect evidence to action." },
    ],
    outcomes: ["Gather and document business requirements", "Analyse operational data", "Build decision-focused dashboards", "Present actionable recommendations"],
    visual: "business",
  },
  {
    number: "07",
    slug: "ai-integration-tools",
    title: "AI Integration with AI Tools",
    shortTitle: "AI Integration",
    description: "Master modern AI tools and integrate them into everyday business operations, productivity systems and digital workflows.",
    overview: "Make modern AI useful in daily work. Compare leading tools, develop strong prompting habits and connect no-code and API-based capabilities into responsible, repeatable workflows.",
    topics: ["ChatGPT", "Claude", "Gemini", "Groq", "AI Productivity Tools", "Prompt Engineering", "AI Content Creation", "No-Code AI", "API Integrations", "AI Workflow Automation", "Business Use Cases"],
    modules: [
      { title: "The Modern AI Toolkit", description: "Understand the strengths and appropriate use cases for leading AI tools." },
      { title: "Prompting & Evaluation", description: "Write clear instructions, supply context and check outputs against useful criteria." },
      { title: "AI-Assisted Work", description: "Apply AI to content, research, productivity and structured business tasks." },
      { title: "Connected Workflows", description: "Integrate no-code tools and APIs into repeatable, human-aware automations." },
    ],
    outcomes: ["Choose appropriate AI tools for a task", "Write and evaluate effective prompts", "Improve everyday digital workflows", "Build practical no-code AI integrations"],
    visual: "tools",
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
