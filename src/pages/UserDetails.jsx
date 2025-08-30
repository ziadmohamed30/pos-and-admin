import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { domain } from "../store";
import useUsers from "../hooks/useUsers";
import toast from "react-hot-toast";

export default function UserDetails() {
  const params = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const { getUserDetails, deleteUser } = useUsers();
  const removeUser = () => {
    deleteUser(params.userId).then((res) => {
      toast.success("user has been removed");
      navigate("../");
    });
  };
  useEffect(() => {
    getUserDetails(params.userId).then(setUser);
  }, []);

  return (
    <div>
      <button>{user.username}</button>
      <button onClick={removeUser} className="btn btn-error">
        delete user
      </button>
    </div>
  );
}
