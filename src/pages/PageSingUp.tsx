import React from "react";
import { Link, useNavigate } from "react-router";
import { useFormik } from "formik";
import { useRegister } from "../store/Register";
import { useTranslation } from "react-i18next";

const PageSingUp = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { GetRegister } = useRegister();

  const formik = useFormik({
    initialValues: {
      userName: "",
      phoneNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (values) => {
      await GetRegister(values);
      navigate("/Login");
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-white p-4">
      <div className="w-full max-w-[370px]">
        <h1 className="text-3xl mb-2">{t("signup.title")}</h1>
        <p className="mb-6">{t("signup.details")}</p>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <input
            name="userName"
            placeholder={t("signup.name")}
            value={formik.values.userName}
            onChange={formik.handleChange}
            className="w-full border p-3"
          />

          <input
            name="phoneNumber"
            placeholder={t("signup.phone")}
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            className="w-full border p-3"
          />

          <input
            name="email"
            placeholder={t("signup.email")}
            value={formik.values.email}
            onChange={formik.handleChange}
            className="w-full border p-3"
          />

          <input
            type="password"
            name="password"
            placeholder={t("signup.password")}
            value={formik.values.password}
            onChange={formik.handleChange}
            className="w-full border p-3"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder={t("signup.confirmPassword")}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            className="w-full border p-3"
          />

          <button type="submit" className="w-full bg-red-500 text-white p-3">
            {t("signup.createBtn")}
          </button>

          <Link to="/Login" className="block text-center underline">
            {t("signup.loginLink")}
          </Link>
        </form>
      </div>
    </div>
  );
};

export default PageSingUp;