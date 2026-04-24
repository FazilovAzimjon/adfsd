import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useFormik } from "formik";
import { UserGetbyid } from "../store/Acount";

const PageAcount = () => {
  const { id } = useParams();
  const { getById, dataId, EditUser } = UserGetbyid();
  const navigate = useNavigate();

  const formik = useFormik({

    initialValues: {
      firstName: dataId?.firstName,
      lastName: dataId?.lastName || "",
      userName: dataId?.userName || "",
      email: dataId?.email || "",
      dob: dataId?.dob || "",
      phoneNumber: dataId?.phoneNumber || "",
      Image: null,
    },


    onSubmit: async (values) => {
      try {
        const edituser = new FormData();
        edituser.append("FirstName", values.firstName);
        edituser.append("LastName", values.lastName);
        edituser.append("UserName", values.userName);
        edituser.append("Email", values.email);
        edituser.append("Dob", values.dob);
        edituser.append("PhoneNumber", values.phoneNumber);

        if (values.Image) {
          edituser.append("Image", values.Image);
        }

        await EditUser(edituser);
        if (id) await getById(id);

      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/login");
        }
      }
    }
  });
  useEffect(() => {
    if (id) {
      getById(id)
    }
  }, [id])
  useEffect(() => {
    if (dataId) {
      formik.setValues({
        firstName: dataId.firstName || "",
        lastName: dataId.lastName || "",
        userName: dataId.userName || "",
        email: dataId.email || "",
        dob: dataId.dob || "",
        phoneNumber: dataId.phoneNumber || "",
        Image: null,
      });
    }
  }, [dataId]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-400 mb-12">
        <span className="hover:text-black cursor-pointer">Home</span> /{" "}
        <span className="text-black">My Account</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-10">
        <aside className="w-full md:w-64 shrink-0">
          <div className="mb-8">
            <h3 className="font-medium text-base mb-4">Manage My Account</h3>
            <ul className="pl-8 space-y-2 text-gray-500 text-sm">
              <li className="text-red-500 cursor-pointer font-medium">My Profile</li>
              <li className="hover:text-red-500 cursor-pointer">Address Book</li>
              <li className="hover:text-red-500 cursor-pointer">My Payment Options</li>
            </ul>
          </div>
        </aside>

        <main className="flex-1 bg-white p-8 md:px-12 md:py-10 shadow-lg rounded-sm">
          <h2 className="text-red-500 text-lg font-medium mb-6">
            Edit Your Profile
          </h2>

          <form key={dataId?.id} onSubmit={formik.handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">First Name</label>
                <input
                  name="firstName"
                  type="text"
                  onChange={formik.handleChange}
                  value={formik.values.firstName || dataId.firstName}
                  className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Last Name</label>
                <input
                  name="lastName"
                  type="text"
                  onChange={formik.handleChange}
                  value={formik.values.lastName}
                  className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">Address</label>
                <input
                  name="userName"
                  type="text"
                  onChange={formik.handleChange}
                  value={formik.values.userName}
                  className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  onChange={formik.handleChange}
                  value={formik.values.email}
                  className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-medium">Password Changes</h3>

              <input
                name="dob"
                type="text"
                onChange={formik.handleChange}
                value={formik.values.dob}
                className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
              />

              <input
                name="phoneNumber"
                type="text"
                onChange={formik.handleChange}
                value={formik.values.phoneNumber}
                className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
              />

              <input
                type="file"
                onChange={(event) =>
                  formik.setFieldValue("Image", event.currentTarget.files[0])
                }
                className="w-full bg-[#F5F5F5] p-3 rounded-sm outline-none"
              />
            </div>

            <div className="flex justify-end items-center gap-8 pt-4">
              <button type="button" className="text-sm">
                Cancel
              </button>
              <button
                type="submit"
                className="bg-red-500 text-white px-12 py-4 rounded-sm"
              >
                Save Changes
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default PageAcount;