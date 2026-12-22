// Backend (Vercel function). The API key stays here, never in the browser.
const CATEGORIES = ['Facts', 'Amazing Facts', 'Bhakti', 'Mahadev', 'Hanuman', 'Shayari', 'Motivation']

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  const key = process.env.GROQ_API_KEY
  if (!key) return res.status(500).json({ error: 'GROQ_API_KEY is not set in Vercel. Add it, then redeploy.' })

  const { category, language, seconds, topic = '' } = req.body || {}
  const secs = Number(seconds)
  if (!CATEGORIES.includes(category) || !['Hindi', 'English'].includes(language) || ![10, 15, 30, 60].includes(secs))
    return res.status(400).json({ error: 'Invalid choice. Reload the page and try again.' })

  const prompt = `Write a YouTube Shorts voiceover script.
Type: ${category}. Language: ${language}${language === 'Hindi' ? ' (Devanagari script)' : ''}.
Length: about ${Math.round(secs * 2.2)} words (${secs} seconds).
Topic: ${String(topic).slice(0, 200) || 'your choice'}.
Start with a strong hook and end with a short call to action.
Do not invent facts or scripture quotes. Shayari must be original.
Return only the spoken words, no headings or scene notes.`

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
        messages: [{ role: 'user', content: prompt }],
        reasoning_effort: 'low',
        include_reasoning: false,
        max_completion_tokens: 2000,
      }),
      signal: AbortSignal.timeout(9000),
    })
    if (r.status === 429) return res.status(429).json({ error: 'Free limit reached. Wait a minute, or try again tomorrow.' })
    if (r.status === 401) return res.status(502).json({ error: 'Groq rejected the API key. Check GROQ_API_KEY.' })
    if (!r.ok) return res.status(502).json({ error: `Groq error ${r.status}. The model may have changed.` })
    const data = await r.json()
    const script = data.choices?.[0]?.message?.content?.trim()
    if (!script) return res.status(502).json({ error: 'Empty reply. Try again.' })
    return res.status(200).json({ script })
  } catch {
    return res.status(504).json({ error: 'Groq did not answer in time. Try again.' })
  }
}
