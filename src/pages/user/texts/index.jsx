import Button from "@/components/Button";
import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Texts = () => {
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push('/auth/login');
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  const [texts, setTexts] = useState([]);

  const getUserTexts = async () => {
    const tk = sessionStorage.getItem("token");
    if (!tk) {
      return router.push('/auth/login');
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
      <div className="flex flex-col lg:flex-row lg:space-x-4 justify-center items-center flex-wrap p-6 lg:p-10">
        {texts.length > 0 ? (
          texts.map((text) => (
            <article key={text.id} className="z-0 max-w-[500px] border-2 p-6 mt-2 mb-4 mx-4 space-y-4 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold uppercase">{text.title}</h3>
              <p className="text-sm">{text.content.slice(0, 100)}...</p>
              <div className="flex flex-row justify-between">
                <Button
                  id={text.id}
                  value={"Read more"}
                  onClick={(e) => {
                    sessionStorage.setItem("text-id", e.currentTarget.id);
                    router.push('/user/texts/view');
                  }}
                />
                <p className="text-xs m-3">
                  {new Date(text.createdAt).toLocaleDateString()}
                </p>
              </div>
            </article>
          ))
        ) : (
          <p className="text-xl font-bold text-center uppercase">Your Library is empty...</p>
        )}
      </div>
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
