import Link from "next/link";
import { Nunito, Poppins } from "next/font/google";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Image from "next/image";
import Head from "next/head";

const poppins = Poppins({ subsets: ["latin"], weight: "300" });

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
        <title>Sign In</title>
      </Head>
      <div className="flex flex-col md:flex-row w-full justify-center items-center">
        <div className="flex flex-col md:hidden justify-center items-center mt-28">
          <hr className="w-20" />
          <span className="flex flex-row text-2xl font-semibold">
            <Image
              src={"/avs.png"}
              width={40}
              height={40}
              alt="AVS-Logo"
              quality={100}
            />
            <h3 className={`mt-3 ml-2 ${poppins.className}`}>
              AIVerseSynthetics
            </h3>
          </span>
          <hr className="w-20" />
        </div>
        <div className="flex flex-col min-w-[70%] justify-center items-center">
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
        <div className="md:flex flex-col hidden justify-center items-center mt-10 mr-20">
          <hr className="w-1 border-r-none border-y-0 border-l-2 h-60" />
          <span className="flex flex-row text-2xl font-semibold">
            <Image
              src={"/avs.png"}
              width={40}
              height={40}
              alt="AVS-Logo"
              quality={100}
            />
            <h3 className={`mt-3 ml-2 ${poppins.className}`}>
              AIVerseSynthetics
            </h3>
          </span>
          <hr className="w-1 border-2 h-60" />
        </div>
      </div>
    </>
  );
};

export default Login;
