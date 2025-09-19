import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, Bounce } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile, updateProfile } from "../redux/slices/adminApiSlice";

const ProfileScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.profile);

  const user = JSON.parse(localStorage.getItem("user"));
  const tenantId = user?.tenantId;

  const [updateProfileData, setUpdateProfileData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  // Fetch profile
  useEffect(() => {
    if (tenantId) dispatch(fetchProfile(tenantId));
  }, [dispatch, tenantId]);

  // Populate form when profile loads
  useEffect(() => {
    if (profile) {
      setUpdateProfileData({
        fullName: profile.fullName || "",
        email: profile.email || "",
        mobile: profile.mobile || "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [profile]);

  const onChangeUpdate = (e) => {
    setUpdateProfileData({
      ...updateProfileData,
      [e.target.name]: e.target.value,
    });
  };

  const onChangeSubmit = async (e) => {
    e.preventDefault();

    if (
      updateProfileData.password &&
      updateProfileData.password !== updateProfileData.confirmPassword
    ) {
      toast.error("Passwords do not match!", { transition: Bounce });
      return;
    }

    const payload = {
      fullName: updateProfileData.fullName,
      ...(updateProfileData.password && {
        password: updateProfileData.password,
        confirmPassword: updateProfileData.confirmPassword,
      }),
    };

    try {
      const resultAction = await dispatch(
        updateProfile({ tenantId, updatedData: payload })
      );
      if (updateProfile.fulfilled.match(resultAction)) {
        const updatedUser = { ...user, fullName: payload.fullName };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        dispatch(fetchProfile(tenantId));

        toast.success("Profile Updated!...", { transition: Bounce });
        navigate("/");
      } else {
        toast.error(resultAction.payload || "Failed to update profile", {
          transition: Bounce,
        });
      }
    } catch (error) {
  console.error("Profile update error:", error);
  toast.error("Something went wrong. Try again!", { transition: Bounce });
}
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-4xl">
          <div className="bg-gradient-to-br from-gray-50 to-gray-200 rounded-3xl shadow-xl p-6 md:p-10">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left: Form */}
              <div>
                <h3 className="text-2xl font-bold text-center mb-6 text-indigo-600">
                  👤 Update Profile
                </h3>

                <form onSubmit={onChangeSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={updateProfileData.fullName}
                      placeholder="Enter your full name"
                      onChange={onChangeUpdate}
                      disabled
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={updateProfileData.email}
                      placeholder="Enter your email"
                      onChange={onChangeUpdate}
                      disabled
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-gray-100 shadow-sm"
                    />
                  </div>

                  {/* Mobile */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Mobile No
                    </label>
                    <input
                      type="text"
                      name="mobile"
                      value={updateProfileData.mobile}
                      placeholder="Enter your mobile"
                      onChange={onChangeUpdate}
                      disabled
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-gray-100 shadow-sm"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={updateProfileData.password}
                      placeholder="Enter new password"
                      onChange={onChangeUpdate}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 shadow-sm"
                    />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={updateProfileData.confirmPassword}
                      placeholder="Confirm new password"
                      onChange={onChangeUpdate}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 shadow-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => navigate("/home")}
                      className="rounded-full border border-gray-400 px-6 py-2 text-gray-600 hover:bg-gray-200 transition"
                    >
                      ⬅ Go Back
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-indigo-600 px-6 py-2 text-white font-medium shadow-md hover:bg-indigo-700 transition"
                    >
                      💾 Update
                    </button>
                  </div>
                </form>
              </div>

              {/* Right: Emoji / Image */}
              <div className="flex items-center justify-center">
                <div className="text-6xl">📝</div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </>
  );
};

export default ProfileScreen;
