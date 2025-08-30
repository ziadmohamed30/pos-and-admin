import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminLayout from "./Layouts/AdminLayout";
import PosLayout from "./Layouts/PosLayout";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";
import Categories from "./pages/Categories";
import ProductsPage from "./pages/ProductsPage";
import InvoicesPage from "./pages/InvoicesPage";
import UsersPage from "./pages/UsersPage";
import AddNewUser from "./pages/AddNewUser";
import UserDetails from "./pages/UserDetails";
import InvoiceDetails from "./pages/InvoiceDetails";

export default function App() {
  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<h1>admin</h1>} />
            <Route path="invoices">
              <Route index element={<InvoicesPage />} />
              <Route path=":invoiceId" element={<InvoiceDetails />} />
            </Route>

            <Route path="users">
              <Route index element={<UsersPage />} />
              <Route path=":userId" element={<UserDetails />} />
              <Route path="new" element={<AddNewUser />} />
            </Route>
          </Route>
          <Route path="/pos" element={<PosLayout />}>
            <Route index element={<Categories />} />
            <Route path="categories/:catId" element={<ProductsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
