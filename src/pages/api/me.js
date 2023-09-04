export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method is not allowed" })
  try {
    const en_url = "http://localhost:8000/auth/me"
    const { token } = req.body
    if (!token) return res.status(400).json("body form invalid");
    const resp = await fetch(en_url, { method: "get", headers: { 'Content-Type': 'application/json', 'Authorization':token } })
    const data = await resp.json()
    return res.status(200).json({status:200, data})
  }
  catch (err) {
    return res.status(500).json({ error: 'An error occurred while making the request.' });
  }
}