import Link from "next/link";
import { Nunito } from "next/font/google";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { useEffect } from "react";

const nunito = Nunito({ subsets: ["cyrillic"] });

const Login = () => {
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
      const requestBody = {
        email: formData.get("email"),
        password: formData.get("password"),
      };

      try {
        const res = await fetch("http://localhost:8000/auth/login", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify(requestBody),
        });

        const data = await res.json();

        if (!res.ok) {
          return toast.error(data.message);
        }
        sessionStorage.setItem("token", data.data.token);
        toast.success(data.message);
        return router.push("/");
        console.log(data);
      } catch (err) {
        return toast.error(err.message);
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
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <Link href="/auth/signup">
            Haven&apos;t created an account yet?{" "}
            <span className="text-blue-500">Sign up. </span>
          </Link>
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
        <button
          type="submit"
          className="max-w-[350px] bg-white w-full py-2 rounded-lg text-black font-semibold"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Login;
