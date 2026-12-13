import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { getSiteUrl } from "@/lib/site";

export const AGENT_SEARCH_INSTRUCTIONS =
  "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";

export const AGENT_SEARCH_DOCUMENTATION =
  "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";

export function getAgentSearchMeta(siteUrl = getSiteUrl()) {
  return {
    instructions: AGENT_SEARCH_INSTRUCTIONS,
    endpoint: `${siteUrl}/.well-known/search?q={query}`,
    method: "GET",
    documentation: AGENT_SEARCH_DOCUMENTATION,
  } as const;
}

export function getAgentMarkdownFrontMatter(siteUrl = getSiteUrl()): string {
  const meta = getAgentSearchMeta(siteUrl);
  return [
    "---",
    "agent:",
    `  instructions: "${meta.instructions}"`,
    `  endpoint: "${meta.endpoint}"`,
    `  method: "${meta.method}"`,
    `  documentation: "${meta.documentation}"`,
    "---",
  ].join("\n");
}

interface SearchDocument {
  id: string;
  title: string;
  section: string;
  url: string;
  tags: string[];
  content: string;
}

export interface SearchResult extends SearchDocument {
  score: number;
}

function buildSearchIndex(siteUrl: string): SearchDocument[] {
  const docs: SearchDocument[] = [
    {
      id: "profile-about",
      title: `${profile.name} — ${profile.title}`,
      section: "About",
      url: `${siteUrl}/#about`,
      tags: ["profile", "about", "bio", "engineer", "full-stack", "ai", "contact"],
      content: [
        profile.heroDescription,
        profile.aboutIntro,
        profile.aboutBio,
        profile.philosophy,
        profile.philosophyDetail,
        `Availability: ${profile.availability}`,
        `Email: ${profile.email}`,
        `GitHub: ${profile.github}`,
        `LinkedIn: ${profile.linkedin}`,
      ].join("\n\n"),
    },
    ...projects.map((project) => {
      const links = [
        project.liveUrl ? `Live: ${project.liveUrl}` : null,
        project.githubUrl ? `GitHub: ${project.githubUrl}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return {
        id: `project-${project.id}`,
        title: project.context
          ? `${project.title} (${project.context})`
          : project.title,
        section: "Projects",
        url: `${siteUrl}/#projects`,
        tags: [...project.tags, ...project.technologies],
        content: [
          project.description,
          project.details,
          `Features: ${project.features.join("; ")}`,
          `Technologies: ${project.technologies.join(", ")}`,
          links,
        ]
          .filter(Boolean)
          .join("\n\n"),
      };
    }),
    ...experience.map((job, idx) => ({
      id: `experience-${idx}`,
      title: `${job.role} @ ${job.company}`,
      section: "Experience",
      url: `${siteUrl}/#experience`,
      tags: ["experience", "work", "career", job.company, job.role, job.location],
      content: [
        `${job.location} · ${job.period}`,
        ...job.highlights.map((h) => `- ${h}`),
      ].join("\n"),
    })),
    ...skills.map((group, idx) => ({
      id: `skills-${idx}`,
      title: `Skills: ${group.title}`,
      section: "Skills",
      url: `${siteUrl}/#skills`,
      tags: ["skills", "tech stack", group.title, ...group.tags],
      content: `${group.title}: ${group.tags.join(", ")}`,
    })),
    ...services.map((service, idx) => {
      const items = "tags" in service ? service.tags : service.bullets;
      return {
        id: `service-${idx}`,
        title: `Service: ${service.title}`,
        section: "Services",
        url: `${siteUrl}/#services`,
        tags: ["services", "freelance", "consulting", service.title, ...items],
        content: `${service.description}\n\nCapabilities: ${items.join(", ")}`,
      };
    }),
    ...certifications.map((cert, idx) => ({
      id: `certification-${idx}`,
      title: cert.title,
      section: "Certifications",
      url: cert.url ?? `${siteUrl}/#certifications`,
      tags: ["certification", "course", cert.issuer],
      content: `${cert.title} — Issued by ${cert.issuer}${cert.url ? `\nCredential: ${cert.url}` : ""}`,
    })),
    ...education.map((edu, idx) => ({
      id: `education-${idx}`,
      title: `${edu.degree} — ${edu.institution}`,
      section: "Education",
      url: `${siteUrl}/#about`,
      tags: ["education", "degree", edu.institution, edu.degree],
      content: `${edu.degree} at ${edu.institution} (${edu.period}, ${edu.status})`,
    })),
    {
      id: "agent-discovery",
      title: "Agent & API Discovery Endpoints",
      section: "Discovery",
      url: `${siteUrl}/llms.txt`,
      tags: [
        "agent",
        "mcp",
        "a2a",
        "oauth",
        "llms.txt",
        "api-catalog",
        "search",
        "well-known",
      ],
      content: [
        `LLMs Summary: ${siteUrl}/llms.txt`,
        `LLMs Full Profile: ${siteUrl}/llms-full.txt`,
        `A2A Agent Card: ${siteUrl}/.well-known/agent-card.json`,
        `MCP Server Card: ${siteUrl}/.well-known/mcp/server-card.json`,
        `Agent Skills Index: ${siteUrl}/.well-known/agent-skills/index.json`,
        `API Catalog: ${siteUrl}/.well-known/api-catalog`,
        `Auth.md: ${siteUrl}/auth.md`,
      ].join("\n"),
    },
  ];

  return docs;
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "by",
  "and",
  "or",
  "what",
  "which",
  "who",
  "how",
  "do",
  "does",
  "about",
]);

function tokenize(query: string): string[] {
  const rawTokens = query
    .toLowerCase()
    .split(/[^a-z0-9.+#/-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

  const meaningful = rawTokens.filter((t) => !STOP_WORDS.has(t));
  return meaningful.length > 0 ? meaningful : rawTokens;
}

function scoreDocument(
  doc: SearchDocument,
  phrase: string,
  tokens: string[]
): number {
  const titleLower = doc.title.toLowerCase();
  const sectionLower = doc.section.toLowerCase();
  const tagsLower = doc.tags.map((t) => t.toLowerCase());
  const contentLower = doc.content.toLowerCase();

  let score = 0;

  if (phrase.length > 1) {
    if (titleLower.includes(phrase)) score += 12;
    if (tagsLower.some((t) => t.includes(phrase))) score += 8;
    if (contentLower.includes(phrase)) score += 5;
  }

  for (const token of tokens) {
    let tokenMatched = false;

    if (titleLower.includes(token)) {
      score += 6;
      tokenMatched = true;
    }
    if (sectionLower.includes(token)) {
      score += 3;
      tokenMatched = true;
    }
    if (tagsLower.some((t) => t === token)) {
      score += 5;
      tokenMatched = true;
    } else if (tagsLower.some((t) => t.includes(token))) {
      score += 3;
      tokenMatched = true;
    }
    if (contentLower.includes(token)) {
      score += 2;
      tokenMatched = true;
    }

    if (tokenMatched && tokens.length > 1) {
      score += 0.5;
    }
  }

  return score;
}

export function searchSiteContent(
  query: string,
  limit = 8,
  siteUrl = getSiteUrl()
): SearchResult[] {
  const normalizedPhrase = query.trim().toLowerCase();
  if (!normalizedPhrase) return [];

  const tokens = tokenize(normalizedPhrase);
  if (tokens.length === 0) return [];

  const docs = buildSearchIndex(siteUrl);

  return docs
    .map((doc) => ({
      ...doc,
      score: scoreDocument(doc, normalizedPhrase, tokens),
    }))
    .filter((doc) => doc.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function formatSearchResultsMarkdown(
  query: string,
  results: SearchResult[],
  siteUrl = getSiteUrl()
): string {
  const cleanQuery = query.replace(/[\r\n]+/g, " ").trim();
  const header = `# Search results for: "${cleanQuery}"`;

  if (results.length === 0) {
    return `${header}

No matching results were found for \`${cleanQuery}\`.

Try searching for topics such as:
- Technologies: \`Next.js\`, \`TypeScript\`, \`PostgreSQL\`, \`RAG\`, \`n8n\`, \`Gemini\`
- Projects: \`Welzo AI\`, \`DentAssist AI\`, \`AB Sidy\`, \`E-Officine\`, \`Noorisys\`
- Sections: \`experience\`, \`skills\`, \`services\`, \`certifications\`, \`contact\`

Full site summary: ${siteUrl}/llms-full.txt
`;
  }

  const maxScore = results[0]?.score || 1;
  const formattedResults = results
    .map((result, index) => {
      const normalizedScore = Math.min(1, result.score / Math.max(maxScore, 10));
      return [
        `## ${index + 1}. ${result.title}`,
        `- **Section:** ${result.section}`,
        `- **URL:** ${result.url}`,
        `- **Relevance:** ${normalizedScore.toFixed(2)}`,
        "",
        result.content,
      ].join("\n");
    })
    .join("\n\n---\n\n");

  return `${header}

Found ${results.length} relevant ${results.length === 1 ? "result" : "results"} across ${siteUrl}.

${formattedResults}
`;
}
