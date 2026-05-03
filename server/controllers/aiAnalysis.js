let openaiClient = null;

async function getOpenAI() {
  if (!openaiClient && process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-your-openai-key-optional-for-mock-mode') {
    const OpenAI = require('openai');
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
}

async function analyzeWithAI(text) {
  // Mock AI response if no API key (for demo)
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-your-openai-key-optional-for-mock-mode') {
    return {
      topics: [
        { name: 'Calculus', frequency: 12, priority: 'high', difficulty: 'hard' },
        { name: 'Algebra', frequency: 8, priority: 'medium', difficulty: 'medium' },
        { name: 'Geometry', frequency: 5, priority: 'low', difficulty: 'easy' },
        { name: 'Statistics', frequency: 10, priority: 'high', difficulty: 'medium' }
      ],
      studyPlan: [
        { day: 1, topics: ['Calculus', 'Statistics'], hours: 4 },
        { day: 2, topics: ['Algebra'], hours: 3 },
        { day: 3, topics: ['Calculus', 'Geometry'], hours: 4 }
      ],
      trends: {
        yearWise: [
          { year: 2023, topics: 25 },
          { year: 2022, topics: 22 },
          { year: 2021, topics: 28 }
        ],
        difficultyDistribution: {
          easy: 25,
          medium: 50,
          hard: 25
        }
      }
    };
  }

  // Real OpenAI call - only if client available
  const openai = await getOpenAI();
  if (!openai) {
    console.log('No OpenAI client - using mock data');
    return mockAnalysis();
  }

  const prompt = `
Analyze this exam paper text:
${text.substring(0, 4000)}

Extract:
1. Most frequent topics with frequency count
2. Priority ranking (high/medium/low)
3. Difficulty level (easy/medium/hard)
4. 7-day study plan with topics per day
5. Year-wise trends if available

Return ONLY valid JSON format:
{
  "topics": [{"name": "Topic", "frequency": 5, "priority": "high", "difficulty": "medium"}],
  "studyPlan": [{"day": 1, "topics": ["A", "B"], "hours": 3}],
  "trends": {"yearWise": [...], "difficultyDistribution": {...}}
}
`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3
    });

    const result = JSON.parse(completion.choices[0].message.content);
    return result;
  } catch (error) {
    console.error('OpenAI error:', error);
    // Fallback to mock data
    return mockAnalysis();
  }
}

function mockAnalysis() {
  return {
    topics: [
      { name: 'Calculus', frequency: 12, priority: 'high', difficulty: 'hard' },
      { name: 'Algebra', frequency: 8, priority: 'medium', difficulty: 'medium' },
      { name: 'Geometry', frequency: 5, priority: 'low', difficulty: 'easy' },
      { name: 'Statistics', frequency: 10, priority: 'high', difficulty: 'medium' }
    ],
    studyPlan: [
      { day: 1, topics: ['Calculus', 'Statistics'], hours: 4 },
      { day: 2, topics: ['Algebra'], hours: 3 },
      { day: 3, topics: ['Calculus', 'Geometry'], hours: 4 }
    ],
    trends: {
      yearWise: [
        { year: 2023, topics: 25 },
        { year: 2022, topics: 22 },
        { year: 2021, topics: 28 }
      ],
      difficultyDistribution: { 
        easy: 25, 
        medium: 50, 
        hard: 25 
      }
    }
  };
}

module.exports = { analyzeWithAI };

