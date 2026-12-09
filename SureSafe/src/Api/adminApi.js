import adminApi from "./adminInstance";

export const adminLogin = async (email, password) => {
  const res = await adminApi.post("/auth/login", {
    email,
    password,
  });

  return res.data;
};

export const getAllEnquiries = async () => {
  const res = await adminApi.get("/enquiries");
  return res.data.enquiries;
};

export const updateEnquiryStatus = async (id, status) => {
  const res = await adminApi.put(`/enquiries/${id}/status`, {
    status,
  });
  return res.data;
};

export const deleteEnquiry = async (id) => {
  const res = await adminApi.delete(`/enquiries/${id}`);
  return res.data;
};

export const getEnquiryById = async (id) => {
  const res = await adminApi.get(`/enquiries/${id}`);
  return res.data.enquiry;
};


// Categories
export const getAllCategories = async () => {
  const res = await adminApi.get("/categories");
  return res.data.categories;
};

export const createCategory = async (data) => {
  const res = await adminApi.post("/categories", data);
  return res.data.category;
};

export const updateCategory = async (id, data) => {
  const res = await adminApi.put(`/categories/${id}`, data);
  return res.data.category;
};

export const deleteCategory = async (id) => {
  const res = await adminApi.delete(`/categories/${id}`);
  return res.data;
};

// Brands
export const getAllBrands = async () => {
  const res = await adminApi.get("/brands");
  return res.data.brands;
};

export const createBrand = async (data) => {
  const res = await adminApi.post("/brands", data);
  return res.data.brand;
};

export const updateBrand = async (id, data) => {
  const res = await adminApi.put(`/brands/${id}`, data);
  return res.data.brand;
};

export const deleteBrand = async (id) => {
  const res = await adminApi.delete(`/brands/${id}`);
  return res.data;
};

