const https = require('https');

// ── Gemini provider ───────────────────────────────────────────────────────
const geminiProvider = async (problem, context) => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  const prompt = `You are BuilderOS's AI Decision Engine. Analyze this decision and respond ONLY with a valid JSON object (no markdown, no extra text, no backticks).

Decision Problem: ${problem}
Context: ${context || 'No additional context provided'}

Respond with EXACTLY this JSON structure:
{
  "recommendation": "Clear 1-2 sentence recommendation",
  "reasoning": "Detailed explanation of why this is the best approach",
  "riskLevel": "low or medium or high",
  "actionSteps": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"]
}`;

  const requestBody = JSON.stringify({
    contents: [{
      parts: [{ text: prompt }]
    }],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1000,
    }
  });

  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestBody)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          const text = response.candidates[0].content.parts[0].text;
          const clean = text.replace(/```json\n?|\n?```/g, '').trim();
          const result = JSON.parse(clean);
          resolve(result);
        } catch (e) {
          reject(new Error('Failed to parse Gemini response'));
        }
      });
    });

    req.on('error', reject);
    req.write(requestBody);
    req.end();
  });
};

// ── Mock provider ─────────────────────────────────────────────────────────
const MOCK_TEMPLATES = [
  {
    keywords: ['startup', 'business', 'product', 'launch', 'saas', 'company'],
    result: {
      recommendation: 'Validate the core assumption before committing resources.',
      reasoning: 'Most startups fail not from execution issues but from building something no one needs. A structured validation phase significantly de-risks the decision.',
      riskLevel: 'medium',
      actionSteps: ['Define your core assumption', 'Design a 1-2 week experiment', 'Set a clear go/no-go metric', 'Talk to 5 potential users', 'Make the final call after reviewing real data'],
    },
  },
  {
    keywords: ['quit', 'job', 'career', 'salary', 'work'],
    result: {
      recommendation: 'Negotiate your current position before making an irreversible move.',
      reasoning: 'Career transitions carry high switching costs. Exhausting negotiation options first gives you leverage and clarity.',
      riskLevel: 'high',
      actionSteps: ['List your top 3 reasons for leaving', 'Schedule an honest conversation with your manager', 'Research market salaries', 'Set a clear deadline for decision', 'Build 3-month financial runway'],
    },
  },
];

const DEFAULT_RESULT = {
  recommendation: 'Break the decision into smaller, reversible steps where possible.',
  reasoning: 'Most decisions that feel large become clearer when decomposed into smaller parts.',
  riskLevel: 'medium',
  actionSteps: ['Write the decision as a clear one-sentence question', 'List all options including do nothing', 'Identify which parts are reversible', 'Assign a decision deadline', 'Review with one trusted person'],
};

const mockProvider = async (problem) => {
  await new Promise((r) => setTimeout(r, 900));
  const lower = problem.toLowerCase();
  const match = MOCK_TEMPLATES.find((t) => t.keywords.some((kw) => lower.includes(kw)));
  return match ? match.result : DEFAULT_RESULT;
};

// ── Main export ───────────────────────────────────────────────────────────
const analyzeDecision = async (problem, context = '') => {
  const providerKey = process.env.AI_PROVIDER || 'mock';
  
  try {
    if (providerKey === 'gemini') {
      return await geminiProvider(problem, context);
    }
    return await mockProvider(problem, context);
  } catch (err) {
    console.error('AI provider error:', err.message);
    // Fallback to mock if AI fails
    return await mockProvider(problem, context);
  }
};

module.exports = { analyzeDecision };