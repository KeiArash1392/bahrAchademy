import useCountDown from "../../../../shared/hooks/countDown/useCountDown.js";
import { useState } from "react";
import usePostToServer from "../../../../shared/hooks/api/usePostToServer.js";
import { toast } from "react-toastify";
const baseUrl = "https://fe-api.hexorix.net";

const AuthTimer = ({ gmail }) => {
  const [left, restart] = useCountDown({ start: 60 });
  const [sending, setSending] = useState(false);
  const { postToServer } = usePostToServer(baseUrl);

  const resend = async () => {
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      if (sending) return;
      setSending(true);
      const response = await postToServer("/Sign/SendVerifyMessage", {
        gmail: gmail,
      });
      toast.update(toastLoading, {
        render: response.data?.message,
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      restart();
    } catch (error) {
      toast.update(toastLoading, {
        render:
          error.response?.data?.message ||
          "مشکلی پیش آمده. لطفا بعدا تلاش کنید!",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setSending(false);
    }
  };
  return (
    <div className="w-fit mt-6">
      {left > 0 ? (
        <span className="font-Estedad-VF font-regular text-[14px] text-text2">
          {left}
        </span>
      ) : (
        <div className="flex w-fit h-fit mt-6 gap-1">
          <p className="font-Estedad-VF font-regular text-[14px] text-text2">
            کد ارسال نشد؟
          </p>
          <div
            className="font-Estedad-VF font-regular text-[14px] text-text3"
            onClick={resend}
          >
            ارسال دوباره
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthTimer;
