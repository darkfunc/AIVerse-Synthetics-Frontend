export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method is not allowed" });
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({error:"body form invalid", name, email, password});
    const en_url = "http://localhost:8000/auth/signup"
    const resp = await fetch(en_url, { headers: { "Content-Type": "application/json" }, method: "POST", body: JSON.stringify({ name, email, password }) })
    const data = await resp.json()
    return await res.status(200).json(data)
  }
  catch (err) {
    return res.status(500).json({ error: "internal server error"})
  }
}