import { useEffect, useState } from "react";
import { CiShoppingCart } from "react-icons/ci";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

import LogOutModal from "./LogOutModal";

import CartModal from "./CartModal";
import { Cart, toggleCartModal } from "../store";
import { AnimatePresence } from "motion/react";

export default function Header() {
  const [userInfo, setUserInfo] = useState({});
  const { cartContent } = Cart();
  const { index, openModal } = toggleCartModal();

  useEffect(() => {
    let userData = JSON.parse(localStorage.getItem("userInfo"));
    setUserInfo(userData);
  }, []);
  return (
    <div className="w-full bg-gray-500 flex items-center justify-between p-4">
      <h1>Welcome,{userInfo?.username}</h1>

      <LogOutModal />
      <div className="flex gap-4 items-center">
        <button
          disabled={cartContent.length == 0 ? true : false}
          onClick={openModal}
          className="btn btn-success"
        >
          <CiShoppingCart className="text-2xl" /> Open Cart
          {cartContent.length > 0 && (
            <span className="text-black">{cartContent.length}</span>
          )}
        </button>
        <AnimatePresence>{index && <CartModal />}</AnimatePresence>

        <Link to={"/pos"}>
          <button className="btn btn-primary">
            <FaHome />
            All Categories
          </button>
        </Link>
      </div>
    </div>
  );
}
