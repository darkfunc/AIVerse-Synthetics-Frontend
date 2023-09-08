import Button from "@/components/Button";
import Input from "@/components/Input";
import Link from "next/link";
import { toast } from "react-toastify";
import { Nunito } from "next/font/google";
import { useRouter } from "next/router";
import { useEffect } from "react";

const nunito = Nunito({ subsets: ["cyrillic"] });

const SignUp = () => {
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem('token');

    if (!token) {
      return
    }

    try {
      const res = await fetch('/api/me', {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await res.json();

      if (data.status === 200) {
        router.push('/dashboard');
      } else {
        sessionStorage.clear();
        return
      }
    } catch (error) {
      toast.error('An error occurred while checking login.');
    }}

  const handleSubmission = async (e) => {
    if (e.currentTarget.checkValidity()) {
      e.preventDefault();
      const formData = new FormData(e.target);
      
      if (formData.get("password") !== formData.get("crf_password")) {
        toast.error("Passwords don't match");
        return;
      }

      const req_body = {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
      };

      try {
        const res = await fetch("/api/signup", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify(req_body),
        });

        const data = await res.json();

        if (data.status === 201) {
          toast.success(data.response.message);
          setTimeout(() => {
            router.push('/auth/login');
          }, 2000);
        } else if (data.status === 409) {
          toast.warn(data.message);
        } else {
          toast.error(data.error);
        }
      } catch (error) {
        toast.error("An error occurred while processing the request.");
      }
    } else {
      toast.error("Something went wrong");
    }
  };


  useEffect(()=>{
    checkLogin()
  }, [])

  return (
    <section className={"w-full h-screen flex flex-col justify-center items-center px-6 py-4 bg-white " + nunito.className}>
      <div className="w-[90%] sm:w-[80%] md:w-[50%] lg:w-[35%] xl:w-[30%] flex flex-col justify-center items-center space-y-6">
        <h1 className="text-3xl mb-4 font-bold text-black">Create an Account</h1>
        <hr className="mt-6 mb-4 bg-black w-[90%]" />
        <Link href={"/auth/login"} className="text-xs text-black hover:brightness-50 font-semibold">
          Already have an account?
        </Link>
        <form onSubmit={handleSubmission}>
          <Input label={"Name"} id={"name"} isRequired={true} isPassword={false} type={"text"} />
          <Input label={"Email"} id={"email"} isRequired={true} isPassword={false} type={"email"} />
          <Input label={"Password"} id={"password"} isRequired={true} isPassword={true} type={"password"} />
          <Input label={"Confirm Password"} id={"crf_password"} isRequired={true} isPassword={true} type={"password"} />
          <Button value={"Create an Account"} id={"submit-01"} type={"submit"} className={"block mx-auto mt-10"} />
        </form>
      </div>
    </section>
  );
};

export default SignUp;
