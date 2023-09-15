/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaDownload } from "react-icons/fa6";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";
import Head from "next/head";

const ImagesView = () => {
  const [image, setImage] = useState({});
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

      if (!res.ok) {
        sessionStorage.clear();
        return router.push("/auth/login");
      } else {
        return;
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };

  const fetchImageData = async () => {
    const token = sessionStorage.getItem("token");
    const id = sessionStorage.getItem("image-id");
    const requestBody = {
      id,
    };

    try {
      const res = await fetch("http://localhost:8000/user/images/find", {
        method: "post",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message);
        return router.push("/user/images");
      }
      setImage(data);
    } catch (err) {
      toast.error(err.message);
      return router.push("/user/images");
    }
  };

  useEffect(() => {
    checkLogin();
    fetchImageData();
  }, []);
  const deleteImage = async () => {
    const token = sessionStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:8000/user/images/delete", {
        method: "delete",
        headers: { "Content-Type": "application/json", Authorization: token },
        body: JSON.stringify({ id: image.id }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        return router.push("/user/images/");
      } else {
        return toast.error(data.message);
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };
  const Image = () => {
    return (
      <img
        src={image.content}
        alt={image.prompt}
        className="max-w-[600px] min-w-[317px] h-auto w-full mx-auto shadow-xl shadow-black"
      />
    );
  };

  useEffect(() => {
    Image();
  }, [image]);

  return (
    <>
      <Head>
        <title>
          {image.prompt ? image.prompt.toUpperCase() : image.prompt} | AVS
        </title>
      </Head>
      <Header />
      <div className="flex flex-col justify-center items-center">
        <main className="p-8 lg:p-20 min-h-[90vh]">
          <div className="flex flex-row justify-between my- w-full my-10 text-white">
            <button
              className="border-2 p-2 rounded-lg"
              onClick={() => router.push("/user/images")}
              title="Back"
            >
              <FaArrowLeft />
            </button>
            <h2 className="text-xl uppercase font-semibold">{image.prompt}</h2>
            <h3 className="text-lg font-semibold uppercase">{image.title}</h3>
            <div className="flex flex-row space-x-6">
              <button
                className="border-2 p-2 rounded-lg"
                onClick={async () => {
                  try {
                    const res = await fetch(image.content);
                    const blob = await res.blob();
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `${image.prompt.split(" ").join("-")}.png`;
                    a.style.display = "none";
                    document.body.appendChild(a);
                    return a.click();
                  } catch (err) {
                    return toast.error(err.message);
                  }
                }}
                title="Download"
              >
                <FaDownload />
              </button>
              <button
                className="border-2 p-2 rounded-lg"
                onClick={deleteImage}
                title="Delete"
              >
                <MdDelete />
              </button>
            </div>
          </div>
          <Image />
        </main>
      </div>
    </>
  );
};

export default ImagesView;
