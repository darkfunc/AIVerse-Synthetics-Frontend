import Header from "@/components/Header";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaDownload } from "react-icons/fa6";
import { toast } from "react-toastify";
import {MdDelete} from "react-icons/md"

const ImagesView = () => {
  const [image, setImage] = useState({});
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      return router.push("/auth/login");
    }
  };

  const fetchImageData = async () => {
    const tk = sessionStorage.getItem("token");
    const idx = sessionStorage.getItem("image-id");
    const req_body = {
      token: tk,
      id: idx,
    };

    try {
      const res = await fetch("/api/images/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req_body),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch image data");
      }

      const data = await res.json();
      setImage(data.response.data);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    checkLogin();
    fetchImageData();
  }, []);
  const deleteImage = async () => {
    const token = sessionStorage.getItem("token");
    try {
      const res = await fetch("/api/images/delete", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, id: image.id }),
      });
      const data = await res.json();
      if (data.status === 200) {
        toast.success("Image deleted successfully");
				return router.push('/user/images/')
      } else {
        throw new Error("something went wrong");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };
  const Image = () => {
    return (
      <img
        src={image.url}
        alt={image.title}
        className="max-w-[600px] min-w-[317px] h-auto w-full mx-auto shadow-xl shadow-black"
      />
    );
  };

  useEffect(() => {
    Image();
  }, [image]);

  return (
    <>
      <Header />
      <div className="flex flex-col justify-center items-center">
        <main className="p-8 lg:p-20 min-h-[90vh]">
          <div className="flex flex-row justify-between my- w-full my-10">
            <button
              className="border-2 text-gray-900 p-2 rounded-lg"
              onClick={() => router.push("/user/images")}
              title="Back"
            >
              <FaArrowLeft />
            </button>
            <h3 className="text-lg font-semibold uppercase">{image.title}</h3>
          <div className="flex flex-row space-x-6">
					<button
              className="border-2 text-gray-900 p-2 rounded-lg"
              onClick={async () => {
                try {
                  const res = await fetch(image.url);
                  const blob = await res.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `${image.title}.png`;
                  a.style.display = "none";
                  document.body.appendChild(a);
                  a.click();
                } catch (error) {
                  toast.error(error.message);
                }
              }}
              title="Download"
            >
              <FaDownload />
            </button>
            <button
              className="border-2 text-gray-900 p-2 rounded-lg"
              onClick={deleteImage}
              title="Delete"
            >
              <MdDelete/>
            </button>
					</div>
          </div>
          <Image />
        </main>
      </div>
    </>
  );
};

export default ImagesView;
