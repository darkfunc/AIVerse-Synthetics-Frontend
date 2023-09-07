export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method is not allowed" });
  try {
    const { id, token } = req.body
    console.log(id, token)
    if (!id) return res.status(400).json({error:"body form invalid"});
    const en_url = "http://localhost:8000/api/user/images/find"
    const resp = await fetch(en_url, { headers: { "Content-Type": "application/json", "Authorization":token }, method: "POST", body: JSON.stringify({ id }) })
    const data = await resp.json()
    return await res.status(200).json(data)
  }
  catch (err) {
    return res.status(500).json({ error: "internal server error"})
  }
}