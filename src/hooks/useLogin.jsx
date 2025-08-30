import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { domain } from "../store";
import { loginRepo } from "../data/repo";

export default function useLogin() {
  let url = domain + "/api/auth/local";
  const navigate = useNavigate();
  const location = useLocation();

  const login = (values) => {
    loginRepo
      .auth_Login(values)
      .then((res) => {
        let token = res.data.jwt;
        if (values.rememberIndex) {
          localStorage.setItem("token", token);
        } else {
          sessionStorage.setItem("token", token);
        }
        loginRepo
          .auth_tokenCheck(token)
          .then((res) => {
            let role = res.data.user_role.name;
            if (role == "admin") {
              navigate("/admin");
            } else {
              navigate("/pos");
            }
          })
          .catch((err) => {});
      })
      .catch((err) => {
        toast.error("This didn't work");
      });
  };

  const checkToken = () => {
   let adminLocation=location.pathname.includes('admin')
    let token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    loginRepo
      .auth_tokenCheck(token)
      .then((res) => {
        let role = res.data.user_role.name;
        sessionStorage.setItem("userInfo", JSON.stringify(res.data));
        if (role == "admin" && !adminLocation) {
          navigate("/admin");
        } else if(role!='admin' && adminLocation) {
          navigate("/pos");
        }
      })
      .catch((err) => {
        localStorage.clear();
        sessionStorage.clear();
        navigate("/login");
      });
  };
  const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  return { login, checkToken, logout };
}
