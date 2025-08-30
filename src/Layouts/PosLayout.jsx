import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import useLogin from "../hooks/useLogin";
import { useEffect } from "react";

export default function PosLayout() {
  const { checkToken } = useLogin();
  useEffect(() => {
      checkToken();
    }, []);
  return (
    <div className="flex justify-center items-center">
      <div className="container w-full min-h-[100vh] bg-violet-400 flex flex-col gap-7 items-center">
        <Header />
        <Outlet />
      </div>
    </div>
  );
}
