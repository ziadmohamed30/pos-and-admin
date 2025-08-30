import { useEffect, useState } from "react";
import { Cart, toggleCartModal } from "../store";
import { motion } from "motion/react";
import CheckoutModal from "./CheckoutModal";

export default function CartModal() {
  const { cartContent, deleteFromCart, incQty, decQty } = Cart();
  const { closeModal } = toggleCartModal();
  const [billTotal, setBillTotal] = useState(0);
  useEffect(() => {
    let total = cartContent.reduce((acc, el) => (acc += el.qty * el.price), 0);
    setBillTotal(total);
  }, [cartContent]);

  return (
    <div
      onClick={closeModal}
      className="h-dvh w-full bg-black/60 fixed top-0 left-0 z-40"
    >
      <motion.div
        initial={{ x: 500, opacity: 0 }}
        animate={{ x: 0, transition: { duration: 0.5 }, opacity: 1 }}
        exit={{ x: 500, transition: { duration: 1 }, opacity: 0 }}
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="absolute right-0 top-0 w-[600px] bg-gray-800 h-full"
      >
        <table className="table">
          <thead>
            <tr>
              <td>#</td>
              <td>name</td>
              <td>qty</td>
              <td>price</td>
              <td>total price</td>
              <td>actions</td>
            </tr>
          </thead>
          <tbody>
            {cartContent.map((el, index) => (
              <tr key={el.documentId}>
                <td>{index + 1}</td>
                <td>{el.name}</td>
                <td>{el.qty}</td>
                <td>{el.price}</td>
                <td>{+el.qty * +el.price}</td>
                <td>
                  <button
                    onClick={() => {
                      incQty(index);
                    }}
                    className="btn btn-primary"
                  >
                    +
                  </button>
                  <button
                    onClick={() => {
                      decQty(index);
                    }}
                    className="btn btn-error"
                  >
                    -
                  </button>
                  <button
                    onClick={() => {
                      deleteFromCart(index);
                    }}
                    className="btn btn-neutral"
                  >
                    delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th>total bill</th>
              <th>{billTotal}</th>
            </tr>
          </tfoot>
        </table>
        <CheckoutModal />
      </motion.div>
    </div>
  );
}
