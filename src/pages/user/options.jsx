import Header from "@/components/Header";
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

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <>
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
      </div>
    </>
  );
};

export default Update;
