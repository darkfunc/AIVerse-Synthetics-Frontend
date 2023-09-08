import Button from "@/components/Button";
import Header from "@/components/Header";
import Input from "@/components/Input";
import { Nunito, Orbitron } from "next/font/google";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {TripleMaze} from "react-spinner-animated"

const nunito = Nunito({ subsets: ["cyrillic"] });
const orbriton = Orbitron({ subsets: ["latin"] });

const Dashboard = () => {
  const [isTextChecked, setTextChecked] = useState(true);
  const [isImageChecked, setImageChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push("/auth/login");
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);
  const hanldeSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);
      try {
        const req_body = {
          token: sessionStorage.getItem("token"),
          prompt: formData.get("prompt"),
        };
        let endpointUrl;
        let load;
        if(formData.get("image")=="on"){
          endpointUrl = "/api/images/new"
          load = toast.loading("generating your image");
        }else{
          endpointUrl = "/api/texts/new"
          load = toast.loading("generating your essay")
        }
        setIsLoading(!isLoading)
        const res = await fetch(endpointUrl, {
          method: "post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(req_body),
        });
        const data = await res.json();
        if(formData.get("image")=="on"){
          sessionStorage.setItem("image-id", data.id);
          toast.success("image generated successfully")
        }else{
          sessionStorage.setItem("text-id", data.id);
          toast.success("essay generated successfully")
        }
        setIsLoading(!isLoading)
        toast.done(load);
        if(formData.get("image")=="on"){
         return  router.push("/user/images/view");
        }else{
         return router.push("/user/texts/view");
        }
      } catch (err) {
        setIsLoading(!isLoading)
        return toast.error(err.message);
      }
    }
  };
  return (
    <div className={nunito.className}>
      <Header />
      <div className="w-full flex flex-col justify-center items-center space-y-6 mx-auto p-10">
        <h1 className={`${orbriton.className} text-2xl font-bold mb-10`}>
          Welcome To AiVerseSynthetics
        </h1>
        {isLoading ? (
          <><TripleMaze bgColor={"#fff"} width={"200px"} height={"200px"}/></>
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
              className="mx-10 w-auto h-auto"
            />
            <div className="space-y-6">
              <Input
                label={"Enter the prompt"}
                type={"text"}
                id={"prompt"}
                isRequired={true}
                className={"mx-auto text-center"}
              />
              <div className="flex flex-col pl-2 font-bold">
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
              <Button type="submit" value={"Generate"} />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
