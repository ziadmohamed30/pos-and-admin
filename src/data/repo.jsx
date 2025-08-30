import { authLogin } from "./api/authLogin";

import { getCategories } from "./api/getCategories";
import { productsApi } from "./api/productsApi";
import { tokenCheck } from "./api/tokenCheck";

export const loginRepo = {
  auth_Login: (values) => authLogin(values),
  auth_tokenCheck: (token) => tokenCheck(token),
};

export const catRepo = {
  auth_categories: () => getCategories(),
  auth_products: (params) => productsApi(params),
};
