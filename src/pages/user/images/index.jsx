/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { Nunito } from "next/font/google";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const nunito = Nunito({ subsets: ["latin"] });

const Images = () => {
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push("/auth/login");
    }
    try {
      const res = await fetch("http://localhost:8000/auth/me", {
        method: "get",
        headers: { "Content-Type": "application/json", Authorization: token },
      });
      const data = await res.json();
      if (!res.ok) {
        sessionStorage.clear();
        return router.push("/auth/login");
      } else {
        sessionStorage.setItem("user-id", data.id);
        return;
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  const [images, setImages] = useState([]);

  const getUserImages = async () => {
    const token = sessionStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:8000/user/images/all", {
        method: "get",
        headers: { "Content-Type": "application/json", Authorization: token },
      });

      const data = await res.json();
      if (!res.ok) {
        return toast.error(data.message);
      }
      setImages(data);
    } catch (err) {
      return toast.error(err.message);
    }
  };

  useEffect(() => {
    getUserImages();
  }, []);

  const ImageContainer = () => {
    return (
      <>
        <Head>
          <title>Gallery |AVS</title>
        </Head>
        <div
          className={`flex flex-row flex-wrap w-full p-10 justify-center items-center lg:space-x-6 ${nunito.className}`}
        >
          {!images.length < 1 ? (
            images.map((image) => (
              <button
                key={image.id}
                id={image.id}
                onClick={(e) => {
                  sessionStorage.setItem("image-id", e.currentTarget.id);
                  setTimeout(() => {
                    router.push("/user/images/view");
                  }, 1000);
                }}
              >
                <div
                  key={image.id}
                  className="mb-4 text-center mt-2 rounded-lg cursor-pointer"
                >
                  <img
                    src={`http://localhost:8000/public/${sessionStorage.getItem(
                      "user-id"
                    )}/${image.content}`}
                    alt={image.prompt}
                    key={image.id}
                    title={image.prompt}
                    id={image.id}
                    className="max-w-[250px] max-h-[250px] border-2 rounded-lg"
                  />
                  <span className="text-sm font-light capitalize float-left p-2">
                    {image.prompt}
                  </span>
                </div>
              </button>
            ))
          ) : (
            <p className="text-xl font-bold text-center uppercase">
              Your Gallery is empty...
            </p>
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
      <Header />
      <ImageContainer />
    </>
  );
};

export default Images;
