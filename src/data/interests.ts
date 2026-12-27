export interface Topic {
  title: string;
  about: string;
}

export const topics: Topic[] = [
  {
    title: "Building software with AI",
    about:
      "I use Claude Code and LangChain, and I have built AI workflows that turn patient conversations into structured clinical notes.",
  },
  {
    title: "Google Cloud and AWS",
    about: "I became a certified Google Cloud Digital Leader in 2026 and am continuing with Google Cloud engineering.",
  },
  {
    title: "Data mining and text mining",
    about: "The focus of my Master's degree at Gazi University.",
  },
];

export interface ProjectLink {
  label: string;
  url: string;
}

export interface SideProject {
  name: string;
  lang: string;
  about: string;
  links: ProjectLink[];
}

export const sideProjects: SideProject[] = [
  {
    name: "ZenGate",
    lang: "JavaScript",
    about: "A Chrome extension that blocks distracting websites to help against procrastination. Fully vibe coded.",
    links: [
      { label: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/zengate/agopjpohlanacobkgkjioiachmjebhpp" },
      { label: "View on GitHub", url: "https://github.com/onur-degerli/zengate" },
    ],
  },
  {
    name: "AWS CDK Node.js app",
    lang: "TypeScript",
    about: "An application that runs on AWS with App Runner, API Gateway and GitHub Actions.",
    links: [{ label: "View on GitHub", url: "https://github.com/onur-degerli/aws-cdk-nodejs-app" }],
  },
];
