import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect } from "react";
import useLogin from "../hooks/useLogin";
import { Loginschema } from "../store/validators";

export default function LoginPage() {
  const { login, checkToken } = useLogin();

  useEffect(() => {
    checkToken();
  }, []);
  return (
    <div className="h-[100vh] bg-black flex justify-center items-center">
      <Formik
        onSubmit={login}
        validationSchema={Loginschema}
        initialValues={{ email: "", password: "", rememberIndex: true }}
      >
        <Form className="w-1/3 flex justify-center items-center p-9 bg-blue-950 flex-col gap-2 rounded-2xl">
          <Field
            name="email"
            type="text"
            placeholder="enter your email"
            className="input"
          />
          <ErrorMessage
            name="email"
            component={"div"}
            className="text-red-600"
          />
          <Field
            name="password"
            type="text"
            placeholder="enter your password"
            className="input"
          />
          <ErrorMessage
            name="password"
            component={"div"}
            className="text-red-600"
          />
          <label>
            <Field type="checkbox" name="rememberIndex" /> Remember Me
          </label>
          <button type="submit" className="btn btn-primary w-50">
            login
          </button>
        </Form>
      </Formik>
    </div>
  );
}
