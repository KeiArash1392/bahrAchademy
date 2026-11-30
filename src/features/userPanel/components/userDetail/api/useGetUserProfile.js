import { useState } from "react";
import axios from "axios";

const useGetUserProfile = () => {
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const getUserProfile = async () => {
    setLoading(true);
    setIsError(false);

    try {
      const response = await axios.get(`${"https://fe-api.hexorix.net"}${"/SharePanel/GetProfileInfo"}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response;
    } catch (error) {
      setIsError(true);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { getUserProfile, loading, isError };
};

export default useGetUserProfile;
