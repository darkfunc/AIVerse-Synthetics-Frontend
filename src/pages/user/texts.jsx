import { useEffect, useState } from "react";

const Texts = () => {
  const [texts, setTexts] = useState([]);
  const getUserTexts = async () => {
    const tk = sessionStorage.getItem("token");
    const res = await fetch("/api/texts/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: tk }),
    });
    const data = await res.json();
    setTexts(data.response.data);
  };
  useEffect(() => {
    getUserTexts();
  }, []);
  const TextContainer = () => {
    return (
      <>
   <div className=" ">
   {texts ? (
          
          texts.map((text) => (
           <div key={text.id}>
            <h1>{text.title}</h1>
            <p>{text.content}</p>
           </div>
          ))
        ) : (
          <>Dude</>
        )}
   </div>
      </>
    );
  };
  useEffect(() => {
    TextContainer();
  }, [texts]);
  return ( 
    <><TextContainer/></>
   );
}
 
export default Texts;