export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { prompt, imageBase64, imageMime } = req.body || {}
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' })
    }

    const parts = []
    if (imageBase64 && imageMime) {
      parts.push({ inline_data: { mime_type: imageMime, data: imageBase64 } })
    }
    parts.push({ text: prompt || 'Say hello' })

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({ contents: [{ parts }] })
      }
    )

    const data = await response.json()
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || response.statusText })
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No answer returned.'
    return res.status(200).json({ text })
  } catch (err) {
    return res.status(500).json({ error: 'Server error: ' + (err.message || String(err)) })
  }
}
