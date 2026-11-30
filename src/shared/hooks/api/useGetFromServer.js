import { useState } from "react";
import axios from "axios";

const useGetFromServer = (baseUrl) => {
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const getFromServer = async (endpoint) => {
    setLoading(true);
    setIsError(false);

    try {
      const response = await axios.get(`${baseUrl}${endpoint}`, {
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

  return { getFromServer, loading, isError };
};

export default useGetFromServer;
