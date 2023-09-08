export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method is not allowed" });
  }

  try {
    const endpointURL = "http://localhost:8000/api/user/images";
    const token = req.body.token;

    const response = await fetch(endpointURL, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token,
      },
    });

    if (!response.ok) {
      return res.status(400).json({ error: 'Failed to authenticate' });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'An error occurred while making the request.', err: error.message });
  }
}
