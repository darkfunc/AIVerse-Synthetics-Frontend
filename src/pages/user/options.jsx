import Button from "@/components/Button";
import Header from "@/components/Header";
import Input from "@/components/Input";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Update = () => {
  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push('/auth/login');
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);
  const router = useRouter()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("whduhe639163698");

  const handleSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);
      try {
        const req_body = {
          token: sessionStorage.getItem("token"),
          name: formData.get("name"),
        };
        const res = await fetch("/api/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(req_body),
        });
        const data = await res.json();
        if (data.status == 200) {
          return toast.success("Your name has upated successfully");
        } else {
          throw new Error("something went wrong");
        }
      } catch (err) {
        return toast.error(err.message);
      }
    }
  };
  const fetchUserData = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const res = await fetch("/api/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      setEmail(data.data.email);
      setName(data.data.name);
      setPassword(Math.floor(Math.random() * 10000000000000));
    } catch (err) {
      toast.error(err.message);
    }
  };
  useEffect(() => {
    fetchUserData();
  }, []);
  useEffect(() => {
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("password").value = password;
  }, [name, email, password]);
  const deleteAccount = async () => {
      try {
        var load = toast.loading("Deleting your account and data")
        const token = sessionStorage.getItem("token");
        const res = await fetch("/api/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const data = await res.json();
        if (data.status === 200) {
          toast.done(load)
          toast.success("Your account deleted successfully");
          sessionStorage.clear()
          return router.push("/")
        } else {
          throw new Error("something went wrong");
        }
      } catch (err) {
        toast.dismiss(load)
        return toast.error(err.message);
      }
  };
  return (
    <>
      <Header />
      <div className="w-full flex flex-col justify-center items-center space-y-6 mx-auto p-10">
        <form
          className="flex flex-col mt-10 justify-center items-center text-center lg:text-left"
          onSubmit={handleSubmission}
        >
          <h1 className="text-xl uppercase text-center">
            Update Your Account Data
          </h1>
          <div>
            <Input
              label={"Name"}
              id={"name"}
              isRequired={true}
              isPassword={false}
              type={"text"}
            />
            <Input
              label={"Email"}
              id={"email"}
              isDisabled={true}
              isPassword={false}
              type={"email"}
            />
            <Input
              label={"Password"}
              id={"password"}
              isDisabled={true}
              isPassword={true}
              type={"password"}
            />
            <div className="text-center">
              <Button
                value={"Update"}
                id={"submit-01"}
                type={"submit"}
                className={"block mx-auto  mt-8"}
              />
            </div>
          </div>
        </form>
      </div>
      <div className="flex flex-row justify-between">
        <hr className="w-[40%]" />
        <span className="text-xs text-neutral-600 font-bold">or</span>
        <hr className="w-[40%]" />
      </div>
      <form
        onSubmit={(e) => {
          if (e.currentTarget.checkValidity()) {
            e.preventDefault();
            const formData = new FormData(e.target);
            if(formData.get("confirmed")==="on"){
              deleteAccount()
            }
          }
        }}
      >
        <div className=" flex flex-col space-y-6 justify-center items-center mt-20  p-6">
          <div className="flex flex-row space-x-4">
            <input type="checkbox" id="confirmed" name="confirmed" required />
            <p className="text-sm font-bold text-neutral-800">
              I confirm that I want to delete my account.(
              <span className="text-xs text-red-400">
                this will delete all data belongs to your account
              </span>
              )
            </p>
          </div>
          <button
            type="submit"
            className="border-2 max-w-[180px] hover:bg-red-600 hover:text-white border-red-600 text-red-600 text-sm p-2 rounded-md uppercase font-bold mx-auto"
          >
            Delete My Account
          </button>
        </div>
      </form>
    </>
  );
};

export default Update;
