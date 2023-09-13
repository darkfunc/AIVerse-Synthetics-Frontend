import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { useEffect } from "react";

const SignUp = () => {
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return;
    }
    try {
      const res = await fetch("http://localhost:8000/auth/me", {
        method: "get",
        headers: { "Content-Type": "application/json", Authorization: token },
      });

      if (!res.ok) {
        sessionStorage.clear();
        return;
      } else {
        return router.push("/");
      }
    } catch (err) {
      return toast.error(err.message);
    }
  };

  const handleSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);

      if (formData.get("password").length < 8) {
        return toast.warn("Password doesn't seem strong!");
      }

      if (formData.get("password") !== formData.get("crf_password")) {
        return toast.warn("Password doesn't match!");
      }

      const requestBody = {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      };

      try {
        const res = await fetch("http://localhost:8000/auth/signup", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify(requestBody),
        });

        const data = await res.json();

        if (res.ok) {
          toast.success(data.message);
          return router.push("/auth/login");
        } else {
          return toast.error(data.message);
        }
      } catch (err) {
        toast.error(err.message);
      }
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <div className="flex flex-col justify-center items-center">
      <form className="p-10 md:p-20" onSubmit={handleSubmission}>
        <div className="label">
          <h1 className="text-2xl font-semibold">Sign up</h1>
          <Link href="/auth/login">
            Already have an account?{" "}
            <span className="text-blue-500">Sign in. </span>
          </Link>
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
            type="email"
            id="email"
            name="email"
            autoComplete="new-password"
            required
          />
        </div>
        <div className="label">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            autoComplete="new-password"
            required
          />
        </div>
        <div className="label">
          <label htmlFor="crf_password">Confirm Password</label>
          <input
            type="password"
            id="crf_password"
            name="crf_password"
            autoComplete="new-password"
            required
          />
        </div>
        <button
          type="submit"
          className="max-w-[350px] bg-white w-full py-2 rounded-lg text-black font-semibold"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
