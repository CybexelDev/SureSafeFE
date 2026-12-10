import api from "./axiosInstance";

// Get all categories
export const getAllCategories = async () => {
  const res = await api.get("/categories");
  return res.data.categories;
};

// Get featured products
export const getFeaturedProducts = async () => {
  const res = await api.get("/products/featured");
  return res.data.products;
};


// Get all active products
export const getAllProducts = async (search = "") => {
  const res = await api.get("/products", {
    params: search ? { search } : {},
  });
  return res.data.products;
};

// Get all categories
// export const getAllCategories = async () => {
//   const res = await api.get("/categories");
//   return res.data.categories;
// };

// Get product filter options
export const getProductFilterOptions = async () => {
  const res = await api.get("/products/filter-options");

  return {
    availability: res.data.availability,
    productTypes: res.data.productTypes,
  };
};

export const getAllBrands = async () => {
  const res = await api.get("/brands");
  return res.data.brands;
};

// Get single product by ID
export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data.product;
};


// Persistent guest ID
export const getGuestId = () => {
  let guestId = localStorage.getItem("sureSafe_guestId");

  if (!guestId) {
    guestId = crypto.randomUUID();
    localStorage.setItem("sureSafe_guestId", guestId);
  }

  return guestId;
};

// Get Cart
export const getCart = async () => {
  const guestId = getGuestId();
  const res = await api.get(`/cart/${guestId}`);
  return res.data.cart;
};

// Add to Cart
export const addToCart = async (productId, quantity = 1) => {
  const guestId = getGuestId();

  const res = await api.post(`/cart/${guestId}/items`, {
    productId,
    quantity,
  });

  return res.data.cart;
};

// Update Quantity
export const updateCartItem = async (productId, quantity) => {
  const guestId = getGuestId();

  const res = await api.put(
    `/cart/${guestId}/items/${productId}`,
    { quantity }
  );

  return res.data.cart;
};

// Remove Item
export const removeCartItem = async (productId) => {
  const guestId = getGuestId();

  const res = await api.delete(
    `/cart/${guestId}/items/${productId}`
  );

  return res.data.cart;
};

// Clear Cart
export const clearCart = async () => {
  const guestId = getGuestId();

  const res = await api.delete(`/cart/${guestId}`);
  return res.data.cart;
};

export const getProductsByCategory = async (categoryId) => {
  const res = await api.get("/products", {
    params: {
      category: categoryId,
    },
  });

  return res.data.products;
};


export const getTestimonials = async () => {
  const res = await api.get("/testimonials/all");
  return res.data.testimonials;
};