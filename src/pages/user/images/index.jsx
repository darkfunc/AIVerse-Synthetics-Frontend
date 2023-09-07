/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { Nunito } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const nunito = Nunito({subsets:["latin"]})

const Images= () => {
  const router = useRouter()
  const checkLogin = async()=>{
    const token = sessionStorage.getItem("token")
    if(!token){
      return router.push('/auth/login')
    }}
    useEffect(()=>{checkLogin()}, [])
  const [images, setImages] = useState([]);
  const getUserImages = async () => {
    const tk = sessionStorage.getItem("token");
    if(!tk){
      return router.push('/auth/login')
    }
    const res = await fetch("/api/images/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: tk }),
    });
    const data = await res.json();
    setImages(data.response.data);
  };
  useEffect(() => {
    getUserImages();
  }, []);
  const ImageContainer = () => {
    return (
      <>
   <div className={`flex flex-row flex-wrap w-full p-10 justify-center items-center lg:space-x-6 ${nunito.className}`}>
   {images ? (
     images.map((image) => (
      <button key={image.id} id={image.id} onClick={(e)=>{
        sessionStorage.setItem("image-id", e.currentTarget.id)
        setTimeout(()=>{
          router.push("/user/images/view")
        }, 1000)
      }}>
         <div key={image.id} className="mb-4 text-center mt-2 border-2 border-neutral-600 rounded-lg cursor-pointer">
             <img
              src={image.url.toString()}
              alt={image.title}
              key={image.id}
              title={image.title}
              id={image.id}
              className="max-w-[250px]  max-h-[250px] border-t-2 rounded-t-lg"
              />
         <span className="text-sm font-bold capitalize">{image.title}</span>
           </div>
      </button>
          ))
        ) : (
          <>Your Galley Is Empty</>
        )}
   </div>
      </>
    );
  };
  useEffect(() => {
    ImageContainer();
  }, [images]);
  return (
    <>
    <Header/>
      <ImageContainer />
    </>
  );
};

export default Images;
