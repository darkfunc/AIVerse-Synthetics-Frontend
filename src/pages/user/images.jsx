import Image from "next/image";
import { useEffect, useState } from "react";

const Images= () => {
  const [images, setImages] = useState([]);
  const getUserImages = async () => {
    const tk = sessionStorage.getItem("token");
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
   <div className=" ">
   {images ? (
          
          images.map((image) => (
            // eslint-disable-next-line @next/next/no-img-element
            image.id = images[images.length-1].id?
            <img
              src={image.url.toString()}
              alt={image.title}
              key={image.id}
            />:<></>
          ))
        ) : (
          <>Dude</>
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
      <ImageContainer />
    </>
  );
};

export default Images;
