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

export interface SideProject {
  name: string;
  url: string;
  lang: string;
  about: string;
}

export const sideProjects: SideProject[] = [
  {
    name: "ZenGate",
    url: "https://github.com/onur-degerli/zengate",
    lang: "JavaScript",
    about: "A Chrome extension that blocks distracting websites to help against procrastination. Fully vibe coded.",
  },
  {
    name: "Stremio Oscar Movies",
    url: "https://github.com/onur-degerli/stremio-oscar-movies",
    lang: "JavaScript",
    about: "The Oscar nominees of the year, for Stremio.",
  },
  {
    name: "AWS CDK Node.js app",
    url: "https://github.com/onur-degerli/aws-cdk-nodejs-app",
    lang: "TypeScript",
    about: "An application that runs on AWS with App Runner, API Gateway and GitHub Actions.",
  },
];
