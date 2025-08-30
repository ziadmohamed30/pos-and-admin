import axios from "axios";
import { domain } from "../../store";


export const tokenCheck = async(token) => {
  let res =await axios.get(domain + "/api/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      populate: "*",
    },
  });
  return res
};
