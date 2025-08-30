import { useEffect, useState } from "react";
import { domain } from "../store";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function InvoiceDetails() {
  const params = useParams();
  const navigate = useNavigate();
  const [invoiceInfo, setInvoiceInfo] = useState({});
  useEffect(() => {
    axios
      .get(domain + `/api/invoices/${params.invoiceId}`, {
        params: {
          populate: "*",
        },
      })
      .then((res) => {
        setInvoiceInfo(res.data.data);
       
      });
  }, []);

  return (
    <div>
      <div>
        <button onClick={() => navigate("../")} className="btn btn-primary">
          Back to all invoices
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>done by</th>
            <th>document Id</th>
            <th>type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{invoiceInfo.users_permissions_user?.username}</td>
            <td>{invoiceInfo.documentId}</td>
            <td>{invoiceInfo.type}</td>
            <td>{invoiceInfo.createdAt?.split("T")[0]}</td>
          </tr>
          <tr>
            <th>items</th>
            <th>price of one item</th>
            <th>qty</th>
            <th>total price of each item</th>
          </tr>
          {invoiceInfo.content?.map((el) => (
            <tr key={el.documentId}>
              <td>{el.name}</td>
              <td>{el.price} EGP</td>
              <td>{el.qty}</td>
              <td>{el.price * el.qty} EGP</td>
            </tr>
          ))}
          <tr>
            <th>total bill</th>
            <td className="text-center" colSpan={10}>
              {invoiceInfo.content?.reduce((acc, el) => {
                return (acc += +el.price * +el.qty);
              }, 0)} EGP
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
