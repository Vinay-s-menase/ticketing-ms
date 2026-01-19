"use client";

import axios from "axios";
import { ReactNode, useState } from "react";

type requestTypes = {
  method: "get" | "post" | "put" | "patch" | "delete";
  url: string;
  body: {
    email: string;
    password: string;
  };
  onSuccess?: () => void;
};
export default function useRequest({
  method,
  url,
  body,
  onSuccess,
}: requestTypes) {
  const [errors, setErrors] = useState<ReactNode>(null);

  const doRequest = async () => {
    setErrors([]);
    try {
      const response = await axios[method](url, body);
      if (onSuccess) {
        onSuccess();
      }
      return response.data;
    } catch (err) {
      setErrors(
        <div>
          {err?.response?.data?.errors?.map((err) => (
            <li key={err?.message}>{err?.message}</li>
          ))}
        </div>
      );
    }
  };

  return { errors, doRequest };
}
