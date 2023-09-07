import Header from "@/components/Header";
import { Nunito } from "next/font/google";
import { useRouter } from "next/router";
import { useEffect } from "react";

const nunito = Nunito({ subsets: ["cyrillic"] });

const Dashboard = () => {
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
  return (
    <>
      <div className={`${nunito.className}`}>
        <Header />
      </div>
    </>
  );
};

export default Dashboard;
