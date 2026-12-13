import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { type Project, projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { getAgentMarkdownFrontMatter } from "@/lib/agent-search";
import { getSiteUrl } from "@/lib/site";

const POSITIONING = "Full Stack Engineer building AI-powered products.";

function formatProjectBlock(project: Project): string {
  const featuredTag = project.group === "featured" ? " [Featured]" : "";
  const links = [
    project.liveUrl ? `- Live URL: ${project.liveUrl}` : null,
    project.githubUrl ? `- GitHub: ${project.githubUrl}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const features = project.features.map((f) => `- ${f}`).join("\n");
  const linksBlock = links ? `\n${links}` : "";

  return `#### ${project.title}${featuredTag}
${project.description}

${project.details}

Key capabilities / contributions:
${features}

Technologies: ${project.technologies.join(", ")}${linksBlock}`;
}

export function getLlmsTxt(): string {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/`;

  const skillSummary = skills
    .map((group) => `- **${group.title}:** ${group.tags.join(", ")}`)
    .join("\n");

  return `# ${profile.name}

> ${POSITIONING}

${profile.aboutIntro} I build web applications, backend workflows, and AI-enabled features using Next.js, TypeScript, Node.js, PostgreSQL, and LLM integrations.

## Profile & Contact

- [Portfolio Website](${canonicalUrl}): Canonical portfolio
- [Full Profile (llms-full.txt)](${siteUrl}/llms-full.txt): Detailed skills, experience, and project descriptions
- [GitHub](${profile.github}): Public repositories
- [LinkedIn](${profile.linkedin}): Professional profile
- Email: ${profile.email}

## Core Skills

${skillSummary}

## Experience

- **Software Engineer — Noorisys Technologies Pvt. Ltd.** (Sep 2025 — Present): Contributing to healthcare, automotive, and AI-enabled client applications (Welzo AI, AB Sidy, E-Officine, Noorisys website).
- **Full-Stack Developer — Freelance (Luis)** (Feb 2025 — Sep 2025): Contributed full-stack features and Gemini-assisted transaction extraction to Coopay, a private expense-sharing SaaS.

## Featured Projects

- [DentAssist AI](https://dentassist-care.vercel.app/): Deployed personal multi-tenant SaaS for dental clinic enquiry handling (RAG) and Google Calendar scheduling; validation with real dental clinics is pending.
- [Welzo AI](https://welzo.ai/): Client work at Noorisys Technologies; contributed frontend implementation, AI chatbot integrations, and n8n automation workflows.
- [AB Sidy](https://ab-sidy.com/): Client work at Noorisys Technologies; contributed vehicle exchange, auction, and invoice-handling workflows plus frontend and backend API integration.
- [E-Officine](https://e-officine.com/): Client work at Noorisys Technologies; contributed frontend development and responsive UI for a healthcare recruitment platform.
- **Coopay** (Private freelance SaaS project): Contributed expense-splitting logic, debt settlement, recurring expenses, and Gemini-assisted transaction extraction.

Other completed projects ([Noorisys corporate website](https://noorisys.com/), [QuickFolio](https://quickfolio-arfat.vercel.app/), [DM Genie](https://dmgenie-arfat.vercel.app/), and [LetterGenie](https://lettergenie.vercel.app/)) are detailed in the [full profile](${siteUrl}/llms-full.txt).

## Sections

- [Home](${siteUrl}/#home): Introduction and overview
- [About](${siteUrl}/#about): Background and engineering approach
- [Skills](${siteUrl}/#skills): Technical expertise
- [Experience](${siteUrl}/#experience): Work history
- [Projects](${siteUrl}/#projects): Portfolio projects
- [Certifications](${siteUrl}/#certifications): IBM / Coursera certifications
- [Services](${siteUrl}/#services): SaaS, AI-powered apps, and full-stack web development
- [Contact](${siteUrl}/#contact): Contact details

## Optional

- [A2A Agent Card](${siteUrl}/.well-known/agent-card.json): Agent-to-Agent (A2A) protocol discovery card
- [Personal Agent Protocol (Poppy)](${siteUrl}/.well-known/poppy.json): PAP / Poppy draft 0.1 discovery manifest
- [ARD AI Catalog](${siteUrl}/.well-known/ai-catalog.json): Agentic Resource Discovery manifest
- [MCP Server Card](${siteUrl}/.well-known/mcp/server-card.json): Model Context Protocol server metadata (SEP-1649)
- [Agent Skills Index](${siteUrl}/.well-known/agent-skills/index.json): Agent Skills Discovery RFC v0.2.0 index
- [Search for Agents](${siteUrl}/.well-known/search?q={query}): Site-wide Markdown search endpoint for AI agents
- [Auth.md Specification](${siteUrl}/auth.md): Agent authentication and dynamic client registration discovery
- [API Catalog](${siteUrl}/.well-known/api-catalog): RFC 9727 linkset API & resource catalog
- [OAuth 2.0 Protected Resource](${siteUrl}/.well-known/oauth-protected-resource): RFC 9728 OAuth resource metadata
- [OpenID Connect Discovery](${siteUrl}/.well-known/openid-configuration): OIDC Discovery 1.0 metadata for AI agent authentication
- [OAuth 2.0 Authorization Server](${siteUrl}/.well-known/oauth-authorization-server): RFC 8414 OAuth server metadata with Auth.md agent_auth
- [JSON Web Key Set](${siteUrl}/.well-known/jwks.json): RFC 7517 public keys for token validation
- [Web Bot Auth JWKS Directory](${siteUrl}/.well-known/http-message-signatures-directory): Cryptographic HTTP message signatures key directory for bot authentication
`;
}

export function getLlmsFullTxt(): string {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/`;

  const skillBlocks = skills
    .map((group) => `### ${group.title}\n${group.tags.join(", ")}`)
    .join("\n\n");

  const experienceBlocks = experience
    .map((job) => {
      const highlights = job.highlights.map((h) => `- ${h}`).join("\n");
      return `### ${job.role} — ${job.company}\n${job.location} · ${job.period}\n\n${highlights}`;
    })
    .join("\n\n");

  const personalProjects = projects.filter(
    (p) => p.context === "Personal Project" || p.tags.includes("Personal Project"),
  );
  const noorisysProjects = projects.filter(
    (p) => p.context === "Noorisys Technologies",
  );
  const freelanceProjects = projects.filter(
    (p) => p.context === "Freelance (Luis)",
  );

  const personalBlocks = personalProjects.map(formatProjectBlock).join("\n\n");
  const noorisysBlocks = noorisysProjects.map(formatProjectBlock).join("\n\n");
  const freelanceBlocks = freelanceProjects.map(formatProjectBlock).join("\n\n");

  const certBlocks = certifications
    .map((cert) => {
      const urlSuffix = cert.url ? `: ${cert.url}` : "";
      return `- ${cert.title} — ${cert.issuer}${urlSuffix}`;
    })
    .join("\n");

  const educationBlocks = education
    .map(
      (edu) =>
        `- ${edu.degree} — ${edu.institution} (${edu.period}, ${edu.status})`,
    )
    .join("\n");

  const serviceBlocks = profile.footerServices
    .map((s) => `- ${s}`)
    .join("\n");

  return `# ${profile.name} — Full Profile

> ${POSITIONING}

## Summary

${profile.aboutBio}

${profile.philosophyDetail}

## Contact & Links

- Name: ${profile.name}
- Email: ${profile.email}
- GitHub: ${profile.github}
- LinkedIn: ${profile.linkedin}
- Portfolio: ${canonicalUrl}
- Summary Index: ${siteUrl}/llms.txt
- Availability: ${profile.availability}

## Technical Skills

${skillBlocks}

## Experience

${experienceBlocks}

## Projects

Featured projects are **DentAssist AI**, **Welzo AI**, **AB Sidy**, and **E-Officine**. Projects are grouped below by engagement type to distinguish personal work, employer client work, and freelance work.

### Employer Client Work (Noorisys Technologies Pvt. Ltd.)

The following projects are associated with my role as a Software Engineer at Noorisys Technologies Pvt. Ltd. Descriptions reflect my individual contributions rather than sole ownership of the products.

${noorisysBlocks}

### Freelance Work (Luis)

${freelanceBlocks}

### Personal Projects

${personalBlocks}

## Education

${educationBlocks}

## Certifications

${certBlocks}

## Services

${serviceBlocks}

## Site & Agent Discovery

- Framework: Next.js (App Router), TypeScript, Tailwind CSS
- WebMCP: Browser AI tools exposed via \`navigator.modelContext.provideContext()\`
- Sitemap: ${siteUrl}/sitemap.xml
- Robots: ${siteUrl}/robots.txt
- ARD AI Catalog: ${siteUrl}/.well-known/ai-catalog.json
- MCP Server Card: ${siteUrl}/.well-known/mcp/server-card.json
- [Agent Skills Discovery](${siteUrl}/.well-known/agent-skills/index.json)
- Search for Agents: ${siteUrl}/.well-known/search?q={query}
- Auth.md: ${siteUrl}/auth.md
- API Catalog: ${siteUrl}/.well-known/api-catalog
- OAuth Protected Resource: ${siteUrl}/.well-known/oauth-protected-resource
- OpenID Connect Configuration: ${siteUrl}/.well-known/openid-configuration
- OAuth Authorization Server: ${siteUrl}/.well-known/oauth-authorization-server
- JWKS Directory: ${siteUrl}/.well-known/jwks.json
- Web Bot Auth Directory: ${siteUrl}/.well-known/http-message-signatures-directory
- LLMs Summary: ${siteUrl}/llms.txt
- LLMs Full: ${siteUrl}/llms-full.txt
`;
}

/**
 * Estimates the token count for LLM context budgeting (standard heuristic: ~4 chars per token).
 */
export function estimateTokens(text: string): number {
  if (!text) return 0;
  return Math.ceil(text.length / 4);
}

/**
 * Returns the markdown representation for a given route pathname.
 */
export function getMarkdownForPath(pathname: string): string {
  let normalized = pathname;
  while (normalized.length > 1 && normalized.endsWith("/")) {
    normalized = normalized.slice(0, -1);
  }
  const body = normalized === "/llms.txt" ? getLlmsTxt() : getLlmsFullTxt();
  return `${getAgentMarkdownFrontMatter()}\n\n${body}`;
}
