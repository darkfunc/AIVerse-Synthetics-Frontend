import Button from "@/components/Button";
import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const ImagesView = () => {
  const [image, setImage] = useState({});
  const router = useRouter();
  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push("/auth/login");
    }
  };
  async function getData() {
    const tk = sessionStorage.getItem("token");
    const idx = sessionStorage.getItem("image-id");
    console.log(tk, idx);
    const req_body = {
      token: tk,
      id: idx,
    };
    const res = await fetch("/api/images/find", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req_body),
    });
    const data = await res.json();
    console.log(data);
    setImage(data.response.data);
  }
  useEffect(() => {
    checkLogin();
    getData();
  }, []);
  const Image = () => {
    return (
      <img
        src={image.url}
        alt={image.title}
        className="max-w-[600px] min-w-[317px] h-auto w-full mx-auto shadow-xl shadow-black"
      />
    );
  };
  useEffect(() => {
    Image();
  }, [image]);
  return (
    <>
      <Header />
      <div className="flex flex-col justify-center items-center">
        <main className="p-8 lg:p-20">
          <Image />
        </main>
      </div>
    </>
  );
};

export default ImagesView;
