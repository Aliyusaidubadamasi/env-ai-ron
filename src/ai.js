export async function callAI({ prompt, imageBase64, imageMime }) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, imageBase64, imageMime })
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || 'AI request failed')
  }
  return data.text
}
