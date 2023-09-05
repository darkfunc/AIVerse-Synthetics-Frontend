export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method is not allowed" })
  try {
    const en_url = "http://localhost:8000/api/user/images"
    const token = req.body.token
    const resp = await fetch(en_url, { method: "get", headers: { 'Content-Type': 'application/json', 'Authorization':token }})
    if(!resp.ok)return res.status(400).json({ error: 'Failed to authenticate' });
    const data = await resp.json()
    return res.status(200).json(data)
  }
  catch (err) {
    return res.status(500).json({ error: 'An error occurred while making the request.' , err:err.message});
  }
}