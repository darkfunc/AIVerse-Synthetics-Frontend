import Header from "@/components/Header";
import { Orbitron } from "next/font/google";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { TripleMaze } from "react-spinner-animated";
import { toast } from "react-toastify";

const orbriton = Orbitron({ subsets: ["latin"] });

export default function Home() {
  const router = useRouter();
  const [isTextChecked, setTextChecked] = useState(true);
  const [isImageChecked, setImageChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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
        return router.push("/");
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };

  const hanldeSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const requestBody = {
        prompt: formData.get("prompt"),
      };
      let endpointUrl;
      let load;

      if (formData.get("image") == "on") {
        endpointUrl = "http://localhost:8000/user/images/create";
        load = toast.loading("Generating your image");
      } else {
        endpointUrl = "http://localhost:8000/user/texts/create";
        load = toast.loading("Generating your essay");
      }

      setIsLoading(!isLoading);
      try {
        const token = sessionStorage.getItem("token");
        const res = await fetch(endpointUrl, {
          method: "post",
          headers: { "Content-Type": "application/json", Authorization: token },
          body: JSON.stringify(requestBody),
        });
        const data = await res.json();
        if (res.ok) {
          setIsLoading(!isLoading);
          toast.done(load);
          if (formData.get("image") == "on") {
            sessionStorage.setItem("image-id", data.id);
            return router.push("/user/images/view");
          } else {
            sessionStorage.setItem("text-id", data.id);
            return router.push("/user/texts/view");
          }
        } else {
          toast.error("Unable to complete your request");
          setTimeout(() => {
            return router.reload();
          }, 2000);
        }
      } catch (err) {
        setIsLoading(!isLoading);
        return toast.error(err.message);
      }
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <>
      <Head>
        <title>Dashboard | AVS</title>
      </Head>
      <main>
        <Header />
        <div className="w-full flex flex-col justify-center items-center space-y-6 mx-auto p-10">
          <h1 className={`${orbriton.className} text-2xl font-bold mb-10`}>
            Welcome To AiVerseSynthetics
          </h1>
          {isLoading ? (
            <>
              <TripleMaze width={"200px"} height={"200px"} />
            </>
          ) : (
            <form
              className="flex flex-col lg:flex-row mt-10 justify-center items-center text-center lg:text-left"
              onSubmit={hanldeSubmission}
            >
              <Image
                src={"/zombie.jpg"}
                width={300}
                height={300}
                alt="zombie"
                className="mx-10 w-auto h-auto rounded-md"
              />
              <div className="space-y-6">
                <div className="label">
                  <label htmlFor="name" className='font-semibold capitalize">'>
                    Prompt
                  </label>
                  <input
                    type="text"
                    id="prompt"
                    name="prompt"
                    autoComplete="new-password"
                    className="px-4"
                    required
                  />
                </div>
                <div className="flex flex-col pl-2 font-semibold capitalize">
                  select the type
                  <div className="flex space-x-7 pl-2 font-normal text-sm mx-auto lg:mx-0">
                    <label htmlFor="text">Text</label>
                    <input
                      type="checkbox"
                      name="text"
                      checked={isTextChecked}
                      onChange={() => {
                        setTextChecked(!isTextChecked);
                        setImageChecked(!isImageChecked);
                      }}
                    />
                  </div>
                  <div className="flex space-x-4 pl-2 font-normal text-sm mx-auto lg:mx-0">
                    <label htmlFor="image">Image</label>
                    <input
                      type="checkbox"
                      name="image"
                      checked={isImageChecked}
                      onChange={() => {
                        setTextChecked(!isTextChecked);
                        setImageChecked(!isImageChecked);
                      }}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="max-w-[350px] text-sm bg-white w-full py-2 rounded-lg text-black font-semibold"
                >
                  Generate
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </>
  );
}
