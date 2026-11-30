import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const useDeleteToApiWithToast = () => {
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const deleteToApiWithToast = async (url, data) => {
    const toastLoading = toast.loading("در حال بارگذاری...");
    setLoading(true);
    setIsError(false);

    try {
      const response = await axios.delete(url, {
        data:data,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      toast.update(toastLoading, {
        render: response.data?.message,
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      return response;
    } catch (error) {
      setIsError(true);
      toast.update(toastLoading, {
        render:
          error.response?.data?.message ||
          "مشکلی پیش آمده لطفا بعدا تلاش کنید!",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { deleteToApiWithToast, loading, isError };
};

export default useDeleteToApiWithToast;
