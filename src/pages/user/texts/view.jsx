import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaMoon, FaSun, FaFilePdf, FaArrowLeft } from "react-icons/fa6";
import { PDFDocument, rgb } from "pdf-lib";
import { toast } from "react-toastify";
import {MdDelete} from "react-icons/md"

const TextsView = () => {
  const [content, setContent] = useState({});
  const [isDark, setDark] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkLogin();
    getData();
  }, []);

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push("/auth/login");
    }
  };

  const getData = async () => {
    const tk = sessionStorage.getItem("token");
    const idx = sessionStorage.getItem("text-id");
    const req_body = {
      token: tk,
      id: idx,
    };
    try {
      const res = await fetch("/api/texts/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req_body),
      });
      const data = await res.json();
      setContent(data);
    } catch (error) {
      toast.error("Error fetching data");
    }
  };

  const createPdf = async () => {
    const pdf = await PDFDocument.create();
    const page = pdf.addPage();
    const { width, height } = page.getSize();
    const heading_size = 30;
    page.drawText(content.title.toUpperCase(), {
      size: heading_size,
      x: 50,
      y: height - 4 * heading_size,
    });
    page.drawText(content.content.split(".").join(".\n").split(",").join(",\n"), {
      size: 10,
      color: rgb(0, 0, 0),
      x: 20,
      y: height - 20 * 10,
      lineHeight: 14,
    });
    pdf.setAuthor = "AIVerse Synthetics";
    pdf.setCreationDate = new Date();
    pdf.setLanguage = "en-us";
    const pdfBytes = await pdf.save();
    return pdfBytes;
  };

  const handlePdfDownload = async () => {
    try {
      const pdf = await createPdf();
      const blob = new Blob([pdf], { type: 'application/pdf' });
      const _url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = _url;
      a.download = content.title + ".pdf";
      document.body.appendChild(a);
      a.click();
      toast.success("PDF downloaded successfully");
    } catch (error) {
      toast.error("Error while downloading PDF");
    }
  };

  const deleteText = async () => {
    const token = sessionStorage.getItem("token");
    try {
      const res = await fetch("/api/texts/delete", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, id: content.id }),
      });
      const data = await res.json();
      if (data.status === 200) {
        toast.success("Text deleted successfully");
				return router.push('/user/texts/')
      } else {
        throw new Error("something went wrong");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <Header />
      <div className={`flex flex-col justify-center items-center ${isDark ? "dark-theme" : "light-theme"}`}>
        <main className="p-8 lg:p-20 min-h-[90vh]">
          <div className="flex flex-row justify-between my- w-full my-10">
            <button
              className="flex flex-col justify-center items-center border-2 text-gray-900  p-2 rounded-lg"
              onClick={() => router.push('/user/texts')}
              title="Back"
            >
              <FaArrowLeft />
            </button>
            <div className="flex flex-row space-x-4">
              <button
                className="flex flex-col justify-center items-center border-2 text-gray-900  p-2 rounded-lg"
                onClick={() => setDark(!isDark)}
                title="Switch Theme"
              >
                {isDark ? <FaSun /> : <FaMoon />}
              </button>
              <button
                className="flex flex-col justify-center items-center border-2 text-gray-900  p-2 rounded-lg"
                onClick={handlePdfDownload}
                title="Download"
              >
                <FaFilePdf />
              </button>
              <button
              className="border-2 text-gray-900 p-2 rounded-lg"
              onClick={deleteText}
              title="Delete"
            >
              <MdDelete/>
            </button>
            </div>
          </div>
          <div className={`p-4 lg:p-10 ${isDark ? "text-white bg-black" : "text-black bg-white"}`}>
            <h2 className={"text-center text-2xl font-bold uppercase pb-6"}>{content.title}</h2>
            <textarea
              className={`w-full h-auto min-w-[300px] text-center min-h-[70vh] lg:min-w-[600px] focus:outline-none p-10 resize-none ${isDark ? "text-white bg-black" : "text-black bg-white"}`}
              readOnly
              value={content.content}
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default TextsView;
