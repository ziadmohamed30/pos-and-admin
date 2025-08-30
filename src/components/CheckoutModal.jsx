import { useEffect, useRef, useState } from "react";
import { Cart, domain, toggleCartModal } from "../store";
import axios from "axios";

export default function CheckoutModal() {
  const { closeModal } = toggleCartModal();
  const { cartContent, clearCart } = Cart();
  const [total, setTotal] = useState(0);
  const [paid, setPaid] = useState(0);
  const payType = useRef();
  const saveBill = () => {
    let invoice = [...cartContent];
    axios
      .post(domain + "/api/invoices", {
        data: {
          content: JSON.stringify(cartContent),
          type: payType.current.value,
          users_permissions_user: {
            id: JSON.parse(sessionStorage.getItem("userInfo")).id,
          },
        },
      })
      .then((res) => {
        let invoiceDocumentId = res.data.data.documentId;
        invoice.forEach(async (el) => {
          await axios.post(domain + "/api/invoice-items", {
            data: {
              qty: el.qty,
              products: el.documentId,
              invoice: invoiceDocumentId,
            },
          });
        });
        clearCart();
        closeModal();
      });
  };
  useEffect(() => {
    setTotal(cartContent.reduce((acc, el) => (acc += el.qty * el.price), 0));
  }, []);
  return (
    <div className="p-10">
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <button
        className="btn btn-primary"
        onClick={() => document.getElementById("my_modal_2").showModal()}
      >
        Proceed to checkout
      </button>
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box flex gap-4 flex-col">
          <h3 className="font-bold text-lg">Checkout Bill</h3>
          <p className="py-4">Total: {total} EGP</p>
          <input
            onChange={(event) => {
              setPaid(event.target.value);
            }}
            className="input"
            type="text"
            placeholder="enter amount"
          />
          <p>remain is {paid - total} EGP</p>
          <select ref={payType}>
            <option className="bg-gray-600" value="cash">
              cash
            </option>
            <option className="bg-gray-600" value="visa">
              visa
            </option>
          </select>
          <button
            onClick={saveBill}
            disabled={paid < total ? true : false}
            className="btn btn-success"
          >
            Save bill
          </button>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}
