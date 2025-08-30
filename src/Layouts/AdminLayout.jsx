import { Link, Outlet } from "react-router-dom";
import useLogin from "../hooks/useLogin";
import { useEffect } from "react";
import LogOutModal from "../components/LogOutModal";

export default function AdminLayout() {
  const { checkToken } = useLogin(
    useEffect(() => {
      checkToken();
    }, [])
  );
  return (
    <div className="flex">
      <div className="w-[300px] bg-gray-700 h-[100vh] flex flex-col gap-3 p-4">
        <Link to={"/admin"}>dashboard</Link>
        <Link to={"invoices"}>invoices</Link>

        <Link to={"users"}>users</Link>
        <LogOutModal />
      </div>
      <div className=" grow">
        <Outlet />
      </div>
    </div>
  );
}
