export type PromptTemplate = {
  id: string;
  title: string;
  category: 'writing' | 'code' | 'product' | 'research';
  body: string;
};

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'cold-email-indie',
    title: 'Cold email for indie founders',
    category: 'writing',
    body: 'Write a 4-sentence cold email pitching {product} to an indie SaaS founder. Lead with the result they want, not the features. End with a soft single-call CTA.',
  },
  {
    id: 'feature-spec',
    title: 'Feature spec from rough idea',
    category: 'product',
    body: 'Turn the following rough idea into a tight feature spec with: problem statement, user story, acceptance criteria, and out-of-scope list. Idea: {idea}',
  },
  {
    id: 'refactor-review',
    title: 'Refactor review (TypeScript)',
    category: 'code',
    body: 'Review the following TypeScript for: naming, side effects, type safety, and testability. Suggest the smallest set of changes that materially improve it.\n\n```ts\n{code}\n```',
  },
  {
    id: 'competitor-teardown',
    title: 'Competitor teardown',
    category: 'research',
    body: 'Visit {url} and summarize: positioning, pricing, top 3 features, weakest point, and the angle a smaller competitor could exploit.',
  },
  {
    id: 'changelog-post',
    title: 'Changelog post from PR list',
    category: 'writing',
    body: 'Turn the following list of PR titles into a customer-facing changelog post. Group by theme. Plain language. No marketing fluff.\n\n{prs}',
  },
];
