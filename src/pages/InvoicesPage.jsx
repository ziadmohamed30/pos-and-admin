import { useEffect, useRef, useState } from "react";
import Pagination from "../components/Pagination";
import axios from "axios";

import { domain } from "../store";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { dateSchema } from "../store/validators";
import { useNavigate } from "react-router-dom";

export default function InvoicesPage() {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [activePage, setActivePage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [filters, setFilter] = useState({ begdate: null, finaldate: null });
  const [totalRecord, setTotalRecord] = useState(0);

  const getAllInvoices = (start, end) => {
    let params = {
      populate: "*",
      pagination: {
        page: activePage,
        pageSize: pageSize,
      },
    };
    if (start) {
      const startDate = `${start}T00:00:00.000Z`;
      const endDate = `${end}T23:59:59.999Z`;
      params.filters = {
        $and: [
          {
            createdAt: {
              $gte: startDate,
            },
          },

          {
            createdAt: {
              $lte: endDate,
            },
          },
        ],
      };
    }
    axios
      .get(domain + "/api/invoices", {
        params: params,
      })
      .then((res) => {
        setInvoices(res.data.data);
        setTotalRecord(res.data.meta.pagination.total);
      });
  };
  const clearFilters = (resetForm) => {
    resetForm();
    getAllInvoices();
    setActivePage(1);
    setFilter({ begdate: null, finaldate: null });
  };

  useEffect(() => {
    getAllInvoices(filters.begdate, filters.finaldate);
  }, [activePage, pageSize, filters]);

  return (
    <div className="h-dvh flex flex-col">
      <header className="bg-amber-900 flex gap-4 p-4">
        <Formik
          validationSchema={dateSchema}
          onSubmit={(values) => {
            setFilter({
              begdate: values.startDate,
              finaldate: values.endDate,
            });
            setActivePage(1);
          }}
          initialValues={{ startDate: "", endDate: "" }}
        >
          {({ resetForm }) => (
            <Form className="flex gap-3">
              <Field name="startDate" type="date" className="input" />
              <ErrorMessage
                name="startDate"
                component={"div"}
                className="text-red-600"
              />
              <Field name="endDate" type="date" className="input" />
              <ErrorMessage
                name="endDate"
                component={"div"}
                className="text-red-600"
              />
              <button className="btn btn-success" type="submit">
                filter by date
              </button>
              <button
                type="button"
                onClick={() => {
                  clearFilters(resetForm);
                }}
                className="btn btn-primary"
              >
                Clear Filters
              </button>
            </Form>
          )}
        </Formik>

        <select
          className="bg-gray-500"
          onChange={(event) => {
            setPageSize(event.target.value);
            setActivePage(1);
          }}
        >
          <option value={pageSize}>5</option>
          <option value="10">10</option>
          <option value="12">12</option>
        </select>
      </header>
      <div className=" h-2 grow overflow-auto ">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>id</th>
              <th>bill total</th>
              <th>done by</th>
              <th>date</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((el, index) => (
              <tr
                className="hover:cursor-pointer"
                onClick={() => {
                  navigate(`${el.documentId}`);
                }}
                key={el.documentId}
              >
                <td>{index + 1 + (activePage - 1) * pageSize}</td>
                <td>{el.documentId}</td>

                <td>
                  {el.content?.reduce(
                    (acc, el) => (acc += el.price * el.qty),
                    0
                  )}{" "}
                  EGP
                </td>
                <td>{el.users_permissions_user?.username}</td>
                <td>{el.createdAt?.split("T")[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="p-3">
        <Pagination
          activePage={activePage}
          setActivePage={setActivePage}
          total={totalRecord}
          pageSize={pageSize}
        />
      </footer>
    </div>
  );
}
