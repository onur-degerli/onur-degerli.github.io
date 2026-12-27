export interface SkillGroup {
  label: string;
  skills: string[];
}

export const techStack: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "PHP", "Java", "Python"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "NestJS", "RESTful APIs", "GraphQL"],
  },
  {
    label: "Databases & data platforms",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Google Cloud Spanner",
      "Redis",
      "BigQuery",
      "MongoDB",
      "Solr",
      "Elasticsearch",
    ],
  },
  {
    label: "Cloud platforms",
    skills: ["Google Cloud Platform (GCP)", "Amazon Web Services (AWS)", "Google Kubernetes Engine (GKE)"],
  },
  {
    label: "Architecture & design",
    skills: [
      "Microservices",
      "Distributed systems",
      "Event-driven architecture",
      "Serverless architecture",
      "API design",
    ],
  },
  {
    label: "Messaging & streaming",
    skills: ["Apache Kafka", "AWS SQS", "AWS SNS", "Google Pub/Sub", "RabbitMQ"],
  },
  {
    label: "DevOps & infrastructure",
    skills: ["Docker", "Kubernetes", "Terraform", "AWS CDK", "CI/CD", "GitHub Actions"],
  },
  {
    label: "Monitoring & observability",
    skills: ["Grafana", "AWS CloudWatch", "AWS X-Ray"],
  },
  {
    label: "AI & LLM technologies",
    skills: [
      "AI-assisted development",
      "Large language models (LLMs)",
      "Prompt engineering",
      "Claude Code",
      "LangChain",
    ],
  },
  {
    label: "Frontend",
    skills: ["Angular", "Vue.js"],
  },
];
