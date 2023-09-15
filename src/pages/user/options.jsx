import Header from "@/components/Header";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Update = () => {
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
        sessionStorage.setItem("email", data.email);
        return;
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };
  const handleSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const requestBody = {
        name: formData.get("name"),
      };

      try {
        const res = await fetch("http://localhost:8000/auth/update", {
          method: "patch",
          headers: { "Content-Type": "application/json", Authorization: token },
          body: JSON.stringify(requestBody),
        });

        const data = await res.json();

        if (!res.ok) {
          return toast.error(data.message);
        }
        return toast.success(data.message);
      } catch (err) {
        return toast.error(err.message);
      }
    }
  };

  const handleDelete = async (e) => {
    if (e.target.checkValidity()) {
      e.preventDefault();
      const token = sessionStorage.getItem("token");
      if (!token) {
        toast.error("Session Expired");
        return router.push("/auth/login");
      }
      try {
        const res = await fetch("http://localhost:8000/auth/delete", {
          method: "DELETE",
          headers: { "Content-Type": "application/json", Authorization: token },
        });

        const data = await res.json();
        if (res.ok) {
          toast.success(data.message);
          sessionStorage.clear();
          return router.push("/auth/login");
        } else {
          return toast.error(data.message);
        }
      } catch (err) {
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
        <title>Options | AVS</title>
      </Head>
      <Header />
      <div className="flex flex-col justify-center items-center">
        <form className="p-10 md:p-20" onSubmit={handleSubmission}>
          <div className="label">
            <h1 className="text-2xl font-semibold">Update Account Data</h1>
          </div>
          <div className="label">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="new-password"
              required
            />
          </div>
          <div className="label">
            <label htmlFor="email">Email</label>
            <input
              type="password"
              value={"no email +_+ lol"}
              className="cursor-not-allowed blur-sm"
              disabled={true}
              readOnly={true}
            />
          </div>
          <div className="label">
            <label htmlFor="password">Password</label>
            <input
              value={"7`70ohi`h0w`wy"}
              type="password"
              className="cursor-not-allowed blur-sm"
              disabled={true}
              readOnly={true}
            />
          </div>
          <button
            type="submit"
            className="max-w-[350px] text-sm bg-white w-full py-2 rounded-lg text-black font-semibold"
          >
            Update Name
          </button>
        </form>
        <span className="flex flex-row justify-between">
          <hr className="w-20" />
          or
          <hr className="w-20" />
        </span>
        <div className="flex flex-col justify-center items-center py-10">
          <h1 className="text-2xl font-semibold">Contact US</h1>
          <code className="text-sm font-semibold from-stone-50 font-sans mt-10 mb-4">
            byteblazedev@gmail.com
          </code>
          <code className="text-sm font-semibold from-stone-50 font-sans mb-10">
            sithikadangampala@gmail.com
          </code>
        </div>
        <span className="flex flex-row justify-between">
          <hr className="w-20" />
          or
          <hr className="w-20" />
        </span>
        <form
          className="space-y-6 p-10 md:p-20 flex flex-col justify-center items-center"
          onSubmit={handleDelete}
        >
          <h2 className="text-2xl font-semibold">Delete Your Account</h2>
          <div>
            <input type="checkbox" name="chekbox" required />
            <label
              htmlFor="checkbox"
              className="text-xs ml-2 text-neutral-500 font-semibold"
            >
              I confirm to delete my account!
            </label>
          </div>
          <button
            type="submit"
            className="w-[160px] h-[40px] border-2 uppercase font-semibold border-red-500 rounded-md text-red-500"
          >
            Delete
          </button>
        </form>
      </div>
    </>
  );
};

export default Update;
