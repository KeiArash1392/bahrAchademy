import { useState } from "react";
import axios from "axios";

const usePostToServer = (baseUrl) => {
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const postToServer = async (endpoint, data) => {
    setLoading(true);
    setIsError(false);

    try {
      const response = await axios.post(`${baseUrl}${endpoint}`, data, {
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

  return { postToServer, loading, isError };
};

export default usePostToServer;
