import axios from "axios";

import { domain } from "../store";
import toast, { ToastBar } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useUsers() {
  const navigate = useNavigate();
  const displayUsers = async () =>
    await axios
      .get(domain + "/api/users", {
        params: {
          populate: "*",
        },
      })
      .then((res) => {
        return res.data;
      });

  const getUserRoles = async () =>
    await axios.get(domain + "/api/user-roles").then((res) => {
      return res.data.data;
    });

  const addNewUser = async (values) => {
    await axios
      .post(domain + "/api/auth/local/register", {
        username: values.username,
        email: values.email,
        password: values.password,
      })
      .then((res) => {
        let userId = res.data.user.id;
        axios
          .put(domain + `/api/users/${userId}`, {
            user_role: values.user_role - 1,
          })
          .then((res) => {
            toast.success("New user has been added");
            navigate("/admin/users");
          });
      })
      .catch((err) => {
        let message = err.response.data.error.message;
        toast.error(message);
      });
  };
  const deleteUser = async (userId) => {
    await axios.delete(domain + `/api/users/${userId}`);
  };
  const getUserDetails = async (userId) =>
    await axios
      .get(domain + `/api/users/${userId}?populate=*`)
      .then((res) => res.data);

  return { displayUsers, addNewUser, getUserRoles, getUserDetails, deleteUser };
}
