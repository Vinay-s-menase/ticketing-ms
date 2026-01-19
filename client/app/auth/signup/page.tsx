"use client";
import React, { FormEventHandler, useState } from "react";
import useRequest from "@/hooks/useRequest";
import { useRouter } from "next/navigation";
export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { errors, doRequest } = useRequest({
    url: "/api/users/signup",
    body: { email, password },
    method: "post",
    onSuccess: () => router.push("/"),
  });

  const onSubmit = (event: any) => {
    event.preventDefault();
    doRequest();
  };
  return (
    <form
      onSubmit={onSubmit}
      className="m-4 bg-white flex flex-col w-100 gap-2"
    >
      <h1 className="text-bold text-lg">SignUp</h1>
      <label>Email</label>
      <input
        value={email}
        type="email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <label>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="cursor-pointer p-2 border border-1">Submit</button>

      {errors}
    </form>
  );
}
