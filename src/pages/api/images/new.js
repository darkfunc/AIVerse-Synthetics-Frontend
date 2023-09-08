export default async function handler(req, res) {
  if(req.method!=="POST")return res.status(405).json({ error: "Method is not allowed" });

  try{
    const {token, prompt} = req.body
    if(!token|| !prompt)return res.status(400).json({err:"invalid body form"});
  
    const endpointURL = "https://aiversesynthetics.cyclic.cloud/api/user/images/new"

    const response = await fetch(endpointURL, {method:"POST" , headers:{"Content-Type":"application/json", "Authorization":token}, body:JSON.stringify({prompt})})
    const data = await response.json()
    return res.status(201).json(data.response.data[0])
  }
  catch(err){
       return res.status(500).json({err, error:"internal server error"})
  }
}