import Header from "@/components/Header";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Texts = () => {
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
  useEffect(() => {
    checkLogin();
  }, []);

  const [texts, setTexts] = useState([]);

  const getUserTexts = async () => {
    const token = sessionStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:8000/user/texts/all", {
        method: "get",
        headers: { "Content-Type": "application/json", Authorization: token },
      });

      const data = await res.json();
      if (res.ok) {
        setTexts(data);
      } else {
        return toast.error(data.message);
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };

  useEffect(() => {
    getUserTexts();
  }, []);

  const TextContainer = () => {
    return (
      <>
        <Head>
          <title>Library | AVS</title>
        </Head>
        <div className="flex flex-col lg:flex-row lg:space-x-4 justify-center items-center flex-wrap p-6 lg:p-10">
          {texts.length > 0 ? (
            texts.map((text) => (
              <article
                key={text.id}
                className="z-0 max-w-[500px] border-2 p-6 mt-2 mb-4 mx-4 space-y-4 rounded-lg shadow-lg"
              >
                <h3 className="text-xl font-bold uppercase">{text.prompt}</h3>
                <p className="text-sm">{text.content.slice(0, 100)}...</p>
                <div className="flex flex-row justify-between">
                  <button
                    className="bg-white text-xs uppercase max-w-[130px] rounded-md text-[#0f0f0f] px-3 py-1 font-bold"
                    id={text.id}
                    onClick={(e) => {
                      sessionStorage.setItem("text-id", e.currentTarget.id);
                      router.push("/user/texts/view");
                    }}
                  >
                    Read More
                  </button>
                  <p className="text-xs m-3">
                    {new Date(text.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </article>
            ))
          ) : (
            <p className="text-xl font-bold text-center uppercase">
              Your Library is empty...
            </p>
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
      <Header />
      <TextContainer />
    </>
  );
};

export default Texts;
