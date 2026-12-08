export const projects = [
  {
    slug: 'recruitment',
    area: 'People operations',
    title: 'Recruitment evidence review',
    intro: 'Collect traceable source lines from synthetic résumés and route the evidence to a human reviewer.',
    steps: ['Synthetic résumé', 'Extract source lines', 'Pause for reviewer'],
    supports: ['Human acknowledgment and expiry', 'Source evidence for each item', 'Synthetic intake fixtures'],
    boundary: 'The demo pauses for acknowledgment. Reviewers make all hiring decisions, and no candidate is scored or ranked.',
    repository: 'https://github.com/jayrajdodiya26/recruitment-assistant',
    envKey: 'PORTFOLIO_RECRUITMENT_REPO',
  },
  {
    slug: 'skincare-support',
    area: 'Customer experience',
    title: 'Skincare support assistant',
    intro: 'Answer routine customer questions from approved sample knowledge and route sensitive or unknown requests to a person.',
    steps: ['Customer question', 'Match approved knowledge', 'Reply or escalate'],
    supports: ['Source IDs in replies', 'Structured handoff for an agent'],
    groq: {
      description: 'GroqCloud can select the tone of an approved answer. The workflow sends an intent label and selects from approved responses.',
      setupAnchor: 'optional-groqcloud-integration',
    },
    boundary: 'The knowledge base is fictional. The workflow uses approved responses and hands off medical or uncertain requests.',
    repository: 'https://github.com/jayrajdodiya26/skincare-support',
    envKey: 'PORTFOLIO_SUPPORT_REPO',
  },
  {
    slug: 'business-reporting',
    area: 'Business operations',
    title: 'Business reporting',
    intro: 'Turn synthetic commerce data into reproducible KPIs and a readable summary.',
    steps: ['Business data', 'Calculate metrics', 'Summarize results'],
    supports: ['Deterministic KPI calculations', 'Synthetic sample data'],
    groq: {
      description: 'GroqCloud can write a plain-language summary from calculated KPIs. The workflow sends only aggregate numbers.',
      setupAnchor: 'optional-groqcloud',
    },
    boundary: 'The workflow calculates KPI values before any model call. A summary is supplementary to the calculated report.',
    repository: 'https://github.com/jayrajdodiya26/business-reporting',
    envKey: 'PORTFOLIO_REPORTING_REPO',
  },
];

export function publicLink(value, hostname) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !hostname.includes(url.hostname) ||
        url.username || url.password || url.port || url.pathname === '/') return null;
    return url.href;
  } catch {
    return null;
  }
}
