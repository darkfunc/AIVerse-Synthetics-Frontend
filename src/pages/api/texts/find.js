export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method is not allowed" });
  }

  try {
    const { id, token } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const endpointURL = "https://aiversesynthetics.cyclic.cloud/api/user/texts/find";
    const response = await fetch(endpointURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token,
      },
      body: JSON.stringify({ id }),
    });

    const data = await response.json();
    return res.status(200).json(data.response.data);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
}
