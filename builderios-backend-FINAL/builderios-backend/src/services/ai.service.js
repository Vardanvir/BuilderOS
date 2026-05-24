/**
 * AI Service — pluggable adapter pattern.
 * Set AI_PROVIDER env var to switch: 'mock' | 'openai' | 'gemini'
 *
 * To add OpenAI later:
 *   1. npm install openai
 *   2. Implement openaiProvider() below
 *   3. Set AI_PROVIDER=openai in .env
 */

// ── Response schema ────────────────────────────────────────────────────────
// { recommendation: string, reasoning: string, riskLevel: 'low'|'medium'|'high', actionSteps: string[] }

// ── Mock provider (default for v1) ────────────────────────────────────────
const MOCK_TEMPLATES = [
  {
    keywords: ['startup', 'business', 'product', 'launch', 'saas', 'company'],
    result: {
      recommendation: 'Validate the core assumption before committing resources.',
      reasoning: 'Most startups fail not from execution issues but from building something no one needs. A structured validation phase — interviews, landing page test, or a concierge MVP — significantly de-risks the decision before you invest significant time or capital.',
      riskLevel: 'medium',
      actionSteps: [
        'Define the single most important assumption your decision rests on',
        'Design a 1–2 week experiment to test that assumption cheaply',
        'Set a clear go/no-go metric before starting the experiment',
        'Talk to 5 potential users or stakeholders this week',
        'Make the final call only after reviewing real data, not opinions',
      ],
    },
  },
  {
    keywords: ['quit', 'job', 'career', 'salary', 'work', 'hire', 'team'],
    result: {
      recommendation: 'Negotiate your current position before making an irreversible move.',
      reasoning: 'Career transitions carry high switching costs and often underestimate the value of your current network, domain knowledge, and compounding experience. Exhausting negotiation options first gives you leverage and clarity — if you still want to leave after a real conversation, that conviction is much stronger signal.',
      riskLevel: 'high',
      actionSteps: [
        'List your top 3 reasons — are any solvable in the current role?',
        'Schedule an honest conversation with your manager or key stakeholder',
        'Research market salaries and competing offers for leverage',
        'Set a clear deadline: if nothing changes by [date], you move forward',
        'Build a 3-month financial runway before any transition',
      ],
    },
  },
  {
    keywords: ['invest', 'money', 'finance', 'buy', 'spend', 'budget', 'cost'],
    result: {
      recommendation: 'Apply the 10/10/10 test before committing capital.',
      reasoning: 'Financial decisions made under time pressure or emotional momentum tend to be regretted. The 10/10/10 framework — how will you feel in 10 minutes, 10 months, 10 years — combined with a clear downside scenario analysis provides a more objective basis for the decision.',
      riskLevel: 'medium',
      actionSteps: [
        'Define the worst-case financial outcome and confirm you can survive it',
        'Check if this decision reverses easily or is permanent',
        'Identify one person who has made a similar decision successfully',
        'Wait 48 hours before committing if the amount is significant',
        'Verify the opportunity cost — what else could these resources do?',
      ],
    },
  },
  {
    keywords: ['relationship', 'partner', 'friend', 'family', 'move', 'relocate'],
    result: {
      recommendation: 'Separate what you need from what you want before deciding.',
      reasoning: 'Interpersonal and lifestyle decisions are often framed as binary when they contain hidden third options. Clarifying non-negotiable needs vs. preferences opens up solutions that satisfy both parties and avoids resentment from one-sided compromise.',
      riskLevel: 'low',
      actionSteps: [
        'Write down your non-negotiables separately from your preferences',
        'Have a direct conversation with the person(s) affected',
        'Explore hybrid or phased options before all-or-nothing choices',
        'Give yourself a reflection period — at least one sleep cycle',
        'Ask: will this decision matter in 5 years?',
      ],
    },
  },
];

const DEFAULT_RESULT = {
  recommendation: 'Break the decision into smaller, reversible steps where possible.',
  reasoning: 'Most decisions that feel large become clearer when decomposed. Identifying which components are reversible vs. permanent, and tackling reversible ones first, lowers the cost of being wrong while generating real data to inform the irreversible parts.',
  riskLevel: 'medium',
  actionSteps: [
    'Write the decision as a clear one-sentence question',
    'List all options — including "do nothing" and "delay"',
    'Identify which parts are reversible and start there',
    'Assign a decision deadline to avoid indefinite analysis paralysis',
    'Review the decision with one trusted person who will challenge you',
  ],
};

const mockProvider = async (problem, _context) => {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 900));

  const lower = problem.toLowerCase();
  const match = MOCK_TEMPLATES.find((t) =>
    t.keywords.some((kw) => lower.includes(kw))
  );

  return match ? match.result : DEFAULT_RESULT;
};

// ── OpenAI provider (stub — wire up when ready) ───────────────────────────
// const openaiProvider = async (problem, context) => {
//   const { OpenAI } = require('openai');
//   const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
//   const chat = await client.chat.completions.create({
//     model: 'gpt-4o-mini',
//     response_format: { type: 'json_object' },
//     messages: [
//       { role: 'system', content: SYSTEM_PROMPT },
//       { role: 'user',   content: `Problem: ${problem}\nContext: ${context}` },
//     ],
//   });
//   return JSON.parse(chat.choices[0].message.content);
// };

// ── Anthropic provider (stub) ─────────────────────────────────────────────
// const anthropicProvider = async (problem, context) => { ... };

// ── Public interface ───────────────────────────────────────────────────────
const PROVIDERS = {
  mock: mockProvider,
  // openai:    openaiProvider,
  // anthropic: anthropicProvider,
};

const analyzeDecision = async (problem, context = '') => {
  const providerKey = process.env.AI_PROVIDER || 'mock';
  const provider = PROVIDERS[providerKey];

  if (!provider) {
    console.warn(`Unknown AI_PROVIDER "${providerKey}", falling back to mock`);
    return mockProvider(problem, context);
  }

  return provider(problem, context);
};

module.exports = { analyzeDecision };
