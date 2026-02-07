import { useState, useEffect } from "react";

import { Tariff } from "@/src/types/types";

export const useTariffs = () => {
  const [data, setData] = useState<Tariff[] | []>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch("/api/data");

        if (!res.ok) throw new Error(`Response status: ${res.status}`);

        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error(error);
      }
    };

    getData();
  }, []);

  return data;
};
