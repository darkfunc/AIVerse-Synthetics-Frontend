export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method is not allowed" });
  }

  try {
    const endpointURL = "https://aiversesynthetics.cyclic.cloud/auth/delete";
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const response = await fetch(endpointURL, {
      method: "DELETE",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token,
      },
    });

    const data = await response.json();
    return res.status(200).json({ status: 200, data:data.response });
  } catch (error) {
    return res.status(500).json({ error: 'An error occurred while making the request.' });
  }
}
