import Button from "@/components/Button";
import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Texts = () => {
  const router = useRouter()
  const checkLogin = async()=>{
    const token = sessionStorage.getItem("token")
    if(!token){
      return router.push('/auth/login')
    }}
    useEffect(()=>{checkLogin()}, [])
  const [texts, setTexts] = useState([]);
  const getUserTexts = async () => {
    const tk = sessionStorage.getItem("token");
    if(!tk){
      return router.push('/auth/login')
    }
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
   <div className="flex flex-col space-y-6 lg:flex-row lg:space-x-4 justify-between flex-wrap p-10">
   {texts ? (
          
          texts.map((text) => (
           <article key={text.id} className="-z-10 max-w-[500px] border-2 p-6 space-y-4 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold uppercase">{text.title}</h3>
            <p className="text-sm">{text.content.slice(0, 100)}...</p>
            <Button id={text.id} value={"Read more"} onClick={(e)=>{
              sessionStorage.setItem("text-id", e.currentTarget.id)
            }}/>
           </article>
          ))
        ) : (
          <>Your Gallery is empty...</>
        )}
   </div>
      </>
    );
  };
  useEffect(() => {
    TextContainer();
  }, [texts]);
  return ( 
    <>
    <Header/>
    <TextContainer/>
    </>
   );
}
 
export default Texts;