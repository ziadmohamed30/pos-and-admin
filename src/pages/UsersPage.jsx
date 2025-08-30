import { useEffect, useState } from "react";

import useUsers from "../hooks/useUsers";
import { Link, useNavigate } from "react-router-dom";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [usersFilters, setUsersFilters] = useState("");
  const { displayUsers } = useUsers();
  const navigate = useNavigate();
  useEffect(() => {
    displayUsers().then(setUsers);
  }, []);
  return (
    <div>
      <div className="p-3 flex justify-between">
        <h1 className="text-2xl">system users</h1>
        <input
          onChange={(e) => {
            setUsersFilters(e.target.value);
          }}
          type="text"
          placeholder="search"
          className="input"
        />
        <Link className="btn btn-primary" to={"new"}>
          add new users
        </Link>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>email</th>
            <th>username</th>
            <th>role</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((el) => {
              return el.username
                ?.toLowerCase()
                .includes(usersFilters.toLowerCase());
            })
            .map((el, index) => (
              <tr
                onClick={() => navigate(`${el.id}`)}
                key={el.documentId}
                className="hover:bg-gray-500 hover:cursor-pointer "
              >
                <td>{index + 1}</td>
                <td>{el.email}</td>
                <td>{el.username}</td>
                <td>{el.user_role.name}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
