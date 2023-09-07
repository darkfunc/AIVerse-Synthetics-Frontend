export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method is not allowed" })
  try {
    const en_url = "http://localhost:8000/auth/signin"
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json("body form invalid");

    const resp = await fetch(en_url, { method: "post", headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    
    if (!resp.ok) return res.status(400).json({ error: 'Failed to authenticate' });
    const data = await resp.json()
    return res.status(200).json(data)
  }
  catch (err) {
    return res.status(500).json({ error: 'An error occurred while making the request.' });
  }
}