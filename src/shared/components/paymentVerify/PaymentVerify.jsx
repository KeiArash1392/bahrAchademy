import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import axios from "axios";

const PaymentVerify = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const authority = searchParams.get("Authority");
  const status = searchParams.get("Status");
  const reserveId = searchParams.get("reserveId");
  const verifyPayment = async () => {
    await axios.patch(
      `${"https://fe-api.hexorix.net"}/NewVersion/CoursePayment/StepTwoToPay/${reserveId}`,
      {
        Authority: authority,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    navigate("/myCourses");
  };
  useEffect(() => {
    status && verifyPayment();
  }, []);
  return <div className="none"></div>;
};

export default PaymentVerify;
