import adminApi from "./adminInstance";
import api from "./axiosInstance";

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

export const getAllProducts = async () => {
  const res = await api.get("/products");
  return res.data.products;
};

export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data.product;
};

export const createProduct = async (data) => {
  const res = await adminApi.post("/products", data);
  return res.data.product;
};

export const updateProduct = async (id, data) => {
  const res = await adminApi.put(`/products/${id}`, data);
  return res.data.product;
};

export const deleteProduct = async (id) => {
  const res = await adminApi.delete(`/products/${id}`);
  return res.data;
};



// Get all testimonials
export const getAllTestimonials = async () => {
  const res = await adminApi.get("/testimonials");
  return res.data.testimonials;
};

// Create testimonial
export const createTestimonial = async (data) => {
  const res = await adminApi.post("/testimonials", data);
  return res.data.testimonial;
};

// Update testimonial
export const updateTestimonial = async (id, data) => {
  const res = await adminApi.put(`/testimonials/${id}`, data);
  return res.data.testimonial;
};

// Delete testimonial
export const deleteTestimonial = async (id) => {
  const res = await adminApi.delete(`/testimonials/${id}`);
  return res.data;
};


// Get all contact messages (Admin)
export const getAllContacts = async () => {
  const res = await adminApi.get("/contact");
  return res.data.contacts;
};

// Get contact by ID
export const getContactById = async (id) => {
  const res = await adminApi.get(`/contact/${id}`);
  return res.data.contact;
};

// Update contact status
export const updateContactStatus = async (id, status) => {
  const res = await adminApi.put(`/contact/${id}/status`, { status });
  return res.data.contact;
};

// Delete contact message
export const deleteContact = async (id) => {
  const res = await adminApi.delete(`/contact/${id}`);
  return res.data;
};

