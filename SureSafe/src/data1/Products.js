// src/data/products.js
// Dummy data. Replace with your API response later.

import sh10 from "../assets/shop/product2.jpg";


export const CATEGORIES = [
  "Safety Helmets",
  "Safety Shoes",
  "Safety Gloves",
  "Safety Glasses",
  "Safety Belts",
  "Reflective Wear",
  "Rain Protection",
  "Hand Tools",
];

export const BRANDS = ["SURE-PRO", "Karam", "3M", "Udyogi", "Mallcom"];
export const AVAILABILITY = ["In Stock", "Bulk Order Only", "Ready to Dispatch"];
export const PRODUCT_TYPES = ["ISI Certified", "EN Certified", "Heavy Duty"];

export const FILTER_GROUPS = [
  { key: "category", label: "Category", options: CATEGORIES },
  { key: "brand", label: "Brand", options: BRANDS },
  { key: "availability", label: "Availability", options: AVAILABILITY },
  { key: "type", label: "Product Type", options: PRODUCT_TYPES },
];

export const EMPTY_FILTERS = { category: [], brand: [], availability: [], type: [] };
const PRODUCT_DATA = [
  { name: "SURE-PRO Ventilated Safety Helmet", description: "HDPE Shell, 6-Point Ratchet, Sweatband", category: "Safety Helmets", brand: "SURE-PRO", price: 480, gst: 18, badge: "ISI / EN 397", material: "Virgin Grade HDPE", moq: 10, rating: 4.9, reviews: 64 },
  { name: "Karam Industrial Safety Helmet", description: "Lightweight Shell, Adjustable Headband", category: "Safety Helmets", brand: "Karam", price: 550, gst: 18, badge: "ISI Certified", material: "High-Density Polyethylene", moq: 10, rating: 4.7, reviews: 42 },
  { name: "3M Premium Safety Helmet", description: "Impact Resistant, Comfortable Fit", category: "Safety Helmets", brand: "3M", price: 720, gst: 18, badge: "EN 397", material: "ABS Plastic", moq: 5, rating: 4.8, reviews: 91 },

  { name: "Udyogi Industrial Safety Shoes", description: "Steel Toe, Anti-Slip Sole, Oil Resistant", category: "Safety Shoes", brand: "Udyogi", price: 1250, gst: 18, badge: "ISI Certified", material: "Leather and PU Sole", moq: 5, rating: 4.6, reviews: 38 },
  { name: "SURE-PRO Steel Toe Safety Shoes", description: "Heavy Duty, Padded Collar, Durable Sole", category: "Safety Shoes", brand: "SURE-PRO", price: 1450, gst: 18, badge: "EN Certified", material: "Genuine Leather", moq: 5, rating: 4.9, reviews: 76 },
  { name: "Mallcom Executive Safety Shoes", description: "Lightweight Design, Anti-Static Sole", category: "Safety Shoes", brand: "Mallcom", price: 1650, gst: 18, badge: "EN ISO 20345", material: "Leather and PU", moq: 5, rating: 4.5, reviews: 29 },

  { name: "3M Nitrile Coated Safety Gloves", description: "Grip Protection, Abrasion Resistant", category: "Safety Gloves", brand: "3M", price: 180, gst: 12, badge: "EN 388", material: "Nylon and Nitrile", moq: 20, rating: 4.8, reviews: 112 },
  { name: "Karam Leather Safety Gloves", description: "Heavy Duty Palm, Reinforced Stitching", category: "Safety Gloves", brand: "Karam", price: 250, gst: 5, badge: "Heavy Duty", material: "Genuine Leather", moq: 20, rating: 4.4, reviews: 23 },
  { name: "Udyogi Cut Resistant Gloves", description: "High Grip, Cut Protection, Flexible Fit", category: "Safety Gloves", brand: "Udyogi", price: 320, gst: 12, badge: "EN 388", material: "HPPE Fiber", moq: 10, rating: 4.7, reviews: 58 },

  { name: "3M Clear Safety Goggles", description: "Anti-Fog Lens, Wraparound Protection", category: "Safety Glasses", brand: "3M", price: 210, gst: 18, badge: "EN 166", material: "Polycarbonate Lens", moq: 10, rating: 4.9, reviews: 87 },
  { name: "SURE-PRO Industrial Safety Glasses", description: "Scratch Resistant, UV Protection", category: "Safety Glasses", brand: "SURE-PRO", price: 160, gst: 18, badge: "ISI Certified", material: "Polycarbonate", moq: 10, rating: 4.3, reviews: 19 },

  { name: "Mallcom Full Body Safety Harness", description: "Adjustable Straps, Double Lanyard", category: "Safety Belts", brand: "Mallcom", price: 1850, gst: 18, badge: "EN 361", material: "High Strength Polyester", moq: 2, rating: 4.8, reviews: 53 },
  { name: "Karam Safety Harness Belt", description: "Full Body Support, Adjustable Buckles", category: "Safety Belts", brand: "Karam", price: 2200, gst: 18, badge: "EN Certified", material: "Polyester Webbing", moq: 2, rating: 4.6, reviews: 34 },

  { name: "Udyogi Reflective Safety Jacket", description: "High Visibility, Front Zip, Reflective Tape", category: "Reflective Wear", brand: "Udyogi", price: 350, gst: 5, badge: "EN ISO 20471", material: "Polyester Fabric", moq: 10, rating: 4.7, reviews: 68 },
  { name: "SURE-PRO Reflective Safety Vest", description: "High Visibility, Lightweight Mesh", category: "Reflective Wear", brand: "SURE-PRO", price: 280, gst: 5, badge: "High Visibility", material: "Polyester Mesh", moq: 10, rating: 4.5, reviews: 41 },

  { name: "Mallcom Industrial Raincoat", description: "Waterproof, Hooded, Full Body Protection", category: "Rain Protection", brand: "Mallcom", price: 650, gst: 12, badge: "Waterproof", material: "PVC Coated Fabric", moq: 5, rating: 4.6, reviews: 47 },
  { name: "Udyogi Waterproof Safety Suit", description: "Heavy Duty Rain Protection, Adjustable Hood", category: "Rain Protection", brand: "Udyogi", price: 950, gst: 12, badge: "Heavy Duty", material: "PVC Polyester", moq: 5, rating: 4.8, reviews: 82 },

  { name: "SURE-PRO Industrial Measuring Tape", description: "5 Meter, Lock Mechanism, Durable Body", category: "Hand Tools", brand: "SURE-PRO", price: 190, gst: 18, badge: "Heavy Duty", material: "Steel Blade and ABS Body", moq: 10, rating: 4.2, reviews: 16 },
  { name: "3M Industrial Utility Cutter", description: "Retractable Blade, Ergonomic Grip", category: "Hand Tools", brand: "3M", price: 240, gst: 18, badge: "Industrial Grade", material: "Stainless Steel and ABS", moq: 10, rating: 4.6, reviews: 37 },
  { name: "Karam Industrial Tool Kit", description: "Multi-Purpose Hand Tool Set", category: "Hand Tools", brand: "Karam", price: 1850, gst: 18, badge: "Heavy Duty", material: "Chrome Vanadium Steel", moq: 2, rating: 4.9, reviews: 103 },
];

export const PRODUCTS = PRODUCT_DATA.map((product, index) => ({
  ...product,
  id: index + 1,
  sku: `SS-PRO-${String(index + 1).padStart(3, "0")}`,
  Gst: String(product.gst),
  image: sh10,
  images: [sh10, sh10, sh10, sh10],
  availability: ["In Stock"],
  type: ["ISI Certified"],
  inStock: true,
  isCode: "IS 2925/1984",
  compliance: "INDUSTRIAL SAFETY PRODUCT",
  batchRef: `#KL-2025-IND-${String(881 + index)}`,
  specs: {
    "Product Name": product.name,
    Brand: product.brand,
    Category: product.category,
    Material: product.material,
    "Minimum Order Quantity": `${product.moq} Units`,
    "Product Code": `SS-PRO-${String(index + 1).padStart(3, "0")}`,
  },
}));