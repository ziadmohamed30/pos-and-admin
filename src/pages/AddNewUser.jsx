import { ErrorMessage, Field, Form, Formik } from "formik";
import { addNewUserSchema } from "../store/validators";
import useUsers from "../hooks/useUsers";
import { useEffect, useState } from "react";

export default function AddNewUser() {
  const { getUserRoles, addNewUser } = useUsers();
  const [roles, setRoles] = useState([]);
  const handleRegister = (values) => {
    addNewUser(values);
  };
  useEffect(() => {
    getUserRoles().then(setRoles);
  }, []);

  return (
    <div className="h-dvh flex items-center justify-center">
      <Formik
        onSubmit={handleRegister}
        initialValues={{ email: "", password: "", username: "", user_role: -1 }}
        validationSchema={addNewUserSchema}
      >
        <Form className="flex flex-col gap-2 justify-center items-center bg-white w-[300px] rounded-2xl p-4">
          <Field
            type="email"
            name="email"
            className="input"
            placeholder="enter email"
          />
          <ErrorMessage
            name="email"
            component={"div"}
            className="text-red-600"
          />
          <Field
            type="text"
            name="password"
            className="input"
            placeholder="enter password"
          />
          <ErrorMessage
            name="password"
            component={"div"}
            className="text-red-600"
          />
          <Field
            type="text"
            name="username"
            className="input"
            placeholder="enter username"
          />
          <ErrorMessage
            name="username"
            component={"div"}
            className="text-red-600"
          />

          <Field className="select text-white" as="select" name="user_role">
            <option disabled hidden value="-1">
              select user role
            </option>
            {roles?.map((el) => (
              <option key={el.documentId} value={el.id}>
                {el.name}
              </option>
            ))}
          </Field>
          <ErrorMessage
            name="user_role"
            component={"div"}
            className="text-red-600"
          />
          <button className="btn btn-success" type={"submit"}>
            add new user
          </button>
        </Form>
      </Formik>
    </div>
  );
}
