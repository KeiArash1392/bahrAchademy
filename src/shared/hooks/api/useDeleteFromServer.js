import { useState } from "react";
import axios from "axios";

const useDeleteFromServer = (baseUrl) => {
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const deleteFromServer = async (endpoint, data) => {
    setLoading(true);
    setIsError(false);

    try {
      const response = await axios.delete(`${baseUrl}${endpoint}`, {
        data,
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

  return { deleteFromServer, loading, isError };
};

export default useDeleteFromServer;
