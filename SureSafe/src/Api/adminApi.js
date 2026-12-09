import adminApi from "./adminInstance";

export const adminLogin = async (email, password) => {
  const res = await adminApi.post("/auth/login", {
    email,
    password,
  });

  return res.data;
};