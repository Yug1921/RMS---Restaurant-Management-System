import React, { useEffect, useState } from "react";
import axios from "axios";

function useGetApi(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      setLoading(true);
      axios.get(url).then((response) => {
        if (response.status === 200) {
          const data = response.data;
          setData(data);
        }
      });
    } catch (err) {
      setError(err.messsage);
    } finally {
      setLoading(false);
    }
  }, [url]);
  return {
    data,
    loading,
    error,
  };
}

export default useGetApi;
