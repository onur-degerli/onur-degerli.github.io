export interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  about: string;
  highlights: string[];
  bullets: string[];
  tech: string[];
}

export const jobs: Job[] = [
  {
    company: "Prisjakt",
    role: "Software Developer",
    period: "Jun 2026 to Present",
    location: "Malmö",
    about: "A leading Nordic product and price comparison platform.",
    highlights: [
      "Led the end-to-end implementation of Sponsored Offers, a revenue-generating initiative, owning the architecture, system design and database design. Added Grafana metrics and dashboards that monitor the whole flow.",
      "Raised functional test coverage of the GraphQL project from 10% to 90%, giving the team more confidence in future changes.",
    ],
    bullets: [
      "Help develop and maintain the core forwarding application, keeping it reliable, scalable and fast under high demand.",
      "Build event-driven data processing with Apache Kafka and BigQuery for business-critical initiatives across teams.",
      "Develop and maintain GraphQL APIs for internal and external stakeholders.",
      "Build and optimise BigQuery reporting that supports business decisions.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "GraphQL",
      "REST",
      "Apache Kafka",
      "GCP",
      "GKE",
      "Cloud Run Functions",
      "Terraform",
      "Cloud Spanner",
      "BigQuery",
      "MySQL",
      "Looker Studio",
      "Grafana",
    ],
  },
  {
    company: "BIMobject",
    role: "Backend Developer",
    period: "May 2025 to Jun 2026",
    location: "Malmö",
    about: "A sustainability platform that brings together climate impact data for manufacturers and developers in the building sector.",
    highlights: [
      "Built and launched a go-to-market dashboard that shows manufacturers and distributors the climate impact of their products, using RESTful APIs and PostgreSQL analytics.",
      "Took critical customer-facing queries from timing out to about 2 seconds and lowered RDS CPU utilisation from 99% to below 50%, through targeted indexing and query restructuring.",
      "Cut PostgreSQL search times from 10+ seconds to 1–2 seconds by refactoring search functions and adding GIN indexes.",
    ],
    bullets: [
      "Extended the AWS infrastructure with CDK and added CloudWatch monitoring, tracing and Database Insights to find bottlenecks. One critical process went from 5 minutes to under 1 minute.",
      "Designed event-driven workflows on Amazon SQS for product updates, reducing data refresh latency from 1 hour to 5 minutes.",
      "Implemented authentication and token-based authorisation with OpenID Connect and OAuth 2.0.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "AWS Lambda",
      "API Gateway",
      "SQS",
      "SNS",
      "CloudWatch",
      "AWS CDK",
      "OpenID Connect",
      "OAuth 2.0",
      "Jest",
    ],
  },
  {
    company: "Boozt",
    role: "Senior Backend Developer and Team Lead",
    period: "Oct 2020 to Feb 2025",
    location: "Malmö",
    about: "Backend systems for warehouse management, logistics and supply chain operations.",
    highlights: [
      "Improved return operations efficiency by 40% through process optimisation, refactoring and a new initiative that streamlined customer refunds.",
      "Integrated Toyota Automated Guided Vehicles into the Warehouse Management System with zero reported errors, improving returns and inbound handling.",
      "Took ownership of the internal order flow, reducing service dependencies from four to two and cutting AMQP messages and API requests by nearly 50%.",
    ],
    bullets: [
      "Refactored legacy applications, added unit, integration and end-to-end tests, and raised PHPUnit coverage from 40% to 60% across the team's domains.",
      "Reduced the internal ticket system's page load from 14 seconds to under 2, saving about one person-month of operational work.",
      "Led and mentored two senior backend developers, coordinating technical work, sprint priorities, deployments and stakeholders.",
    ],
    tech: [
      "PHP 8",
      "Symfony 5.4",
      "Doctrine ORM",
      "MySQL",
      "JavaScript",
      "HTMX",
      "RabbitMQ",
      "Google Cloud Pub/Sub",
      "PHPUnit",
      "Docker",
      "GitLab CI/CD",
      "Datadog",
    ],
  },
  {
    company: "Healthcare documentation platform",
    role: "Full Stack Developer, part-time side project",
    period: "2024 to 2025",
    location: "Malmö",
    about: "An AI-powered platform that turns patient conversations into structured clinical notes, using real-time speech transcription.",
    highlights: [
      "Moved from a branch per customer to one main branch, reducing deployment time from about 1 hour to 5 minutes.",
      "Consolidated separate customer instances into one shared instance, saving about $200 a month in server costs.",
    ],
    bullets: [
      "Built the note generation workflows with prompt engineering and OpenAI models on Azure, and integrated Azure Speech-to-Text for live transcription.",
      "Designed the RESTful backend APIs with Node.js and NestJS, and rebuilt the responsive interface from Figma designs.",
      "Set up CI/CD with Docker and Azure DevOps, and applied GDPR requirements across code and infrastructure.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "AngularJS",
      "Microsoft Azure",
      "Azure Speech-to-Text",
      "Azure OpenAI",
      "Docker",
      "Azure DevOps",
      "Figma",
    ],
  },
  {
    company: "Printful",
    role: "Developer",
    period: "Feb 2019 to Oct 2020",
    location: "Riga",
    about: "Internal warehouse management and logistics systems for fulfilment.",
    highlights: [
      "Implemented a customer delivery and dropshipping process for parcel and pallet shipments to warehouses, increasing customer deliveries by about 10% per month.",
    ],
    bullets: [
      "Developed Warehouse Management System modules and internal tools that streamlined warehouse operations.",
      "Refactored existing code using SOLID principles to make it easier to maintain.",
    ],
    tech: ["PHP", "Yii Framework", "MySQL", "RabbitMQ", "Vue.js"],
  },
  {
    company: "Sony",
    role: "Software Developer",
    period: "Feb 2016 to Feb 2019",
    location: "Istanbul",
    about: "Development and modernisation of Sony's web applications.",
    highlights: [
      "Developed Sony's Store Locator (now Sony Dealer Locator), which finds nearby stores from the browser's location, using Elasticsearch geospatial search and Google Maps.",
    ],
    bullets: [
      "Migrated an on-premises image-resizing application to AWS Lambda and API Gateway, improving processing performance by about 50%.",
      "Implemented a dynamic sitemap generator to make pages easier for search engines to find.",
    ],
    tech: [
      "PHP",
      "Slim Framework",
      "WordPress",
      "MySQL",
      "AWS Lambda",
      "API Gateway",
      "Elasticsearch",
      "Apache Solr",
      "Google Maps API",
    ],
  },
  {
    company: "incir.com, BerilTech, NoktaDomains.com and AnkaraPatent",
    role: "Software Developer and Web Developer",
    period: "Nov 2008 to Jan 2016",
    location: "Türkiye",
    about: "Web applications, e-commerce platforms, B2B services and domain-related products.",
    highlights: [],
    bullets: [
      "Integrated one-click payment into the checkout.",
      "Built backend functionality and RESTful APIs for iOS and Android applications.",
      "Implemented domain search with Apache Solr and the Java Stripes framework.",
      "Developed B2B services for the Turkish market, including Sirketce.com and UygunTeklif.com.",
    ],
    tech: [
      "PHP",
      "Java",
      "Symfony",
      "CodeIgniter",
      "MySQL",
      "Hibernate",
      "Apache Solr",
      "Memcached",
      "Smarty",
      "Twig",
      "jQuery",
      "Stripes Framework",
    ],
  },
];

export interface Education {
  title: string;
  org: string;
  period: string;
  location?: string;
  about?: string;
}

export const education: Education[] = [
  {
    title: "Google Cloud Digital Leader",
    org: "Google Cloud",
    period: "Jul 2026 to Jul 2029",
  },
  {
    title: "Master's degree in Computer Science",
    org: "Gazi University, Institute of Informatics",
    period: "Aug 2009 to Dec 2012",
    location: "Ankara",
    about:
      "Focus on data mining and text mining, with thesis. Assessed by the Swedish Council for Higher Education (UHR) as corresponding to a Swedish Master's degree (SeQF level 7).",
  },
];

export const languages = "Turkish (Native), English (Professional), Swedish (SFI graduate)";

export const wins = [
  {
    what: "Product data refresh",
    where: "BIMobject",
    before: "1 hour",
    after: "5 min",
    afterPct: 8.33,
  },
  {
    what: "Deployment",
    where: "Healthcare side project",
    before: "~1 hour",
    after: "5 min",
    afterPct: 8.33,
  },
  {
    what: "Ticket system page load",
    where: "Boozt",
    before: "14 s",
    after: "under 2 s",
    afterPct: 14.3,
  },
  {
    what: "PostgreSQL search",
    where: "BIMobject",
    before: "10+ s",
    after: "1–2 s",
    afterPct: 20,
  },
];
