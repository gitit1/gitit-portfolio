// Single source of truth for identity/positioning.
// Node-safe: no browser globals, no asset imports. Consumed by UI, chat prompt,
// MCP tools, resume.json and llms.txt generation.

export type Link = {
  label: string;
  href: string;
  handle?: string;
};

export const profile = {
  name: 'Gitit Regev',
  title: 'Senior Software Engineer',
  tagline: 'Full-stack and AI-first development, from plan to running system.',
  location: 'Israel',
  // Positioning paragraph — used in the hero intro, chat system prompt, and llms.txt summary.
  summary:
    'I am a senior software engineer with 12+ years in tech, working full-stack: React and TypeScript on the front, Node.js and databases behind it, Docker and self-hosted infrastructure underneath. My focus is AI-first development. I design systems, split the work into scoped tasks for AI coding agents, and review what comes back (tests, screenshots, measured results) before anything ships.',
  // A tighter one-liner for meta descriptions and cards.
  blurb:
    'Senior Software Engineer, full-stack and AI-first. I design systems, direct the AI agents that build them, and verify the result.',
  headshot: 'home/gitit.jpg',
  email: 'gititregev1@gmail.com',
  links: {
    email: {
      label: 'Email',
      href: 'mailto:gititregev1@gmail.com',
      handle: 'gititregev1@gmail.com',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gitit-regev-aa6a4961/',
      handle: 'gitit-regev',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/gitit1',
      handle: 'gitit1',
    },
  } satisfies Record<string, Link>,
  // Machine-readable endpoints this site exposes.
  site: {
    origin: 'https://gititregev.com',
    mcpUrl: 'https://gititregev.com/api/mcp',
    resumeJson: 'https://gititregev.com/resume.json',
    llmsTxt: 'https://gititregev.com/llms.txt',
    resumeDoc: '/files/resume-gitit-regev.docx',
  },
} as const;

export type Profile = typeof profile;
