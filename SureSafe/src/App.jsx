import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Shop from "./Pages/Shop/Shop";
import ProductDetail from "./Pages/ProductDetail/ProductDetail";
import EnquiryCart from "./Pages/EnquiryCart/EnquiryCart";
import EnquiryPage from "./Pages/EnquiryPage/EnquiryPage";
import About from "./Pages/About/About";
import ScrollToTop from "./Components/ScrollTop/ScrollTop";
import Contact from "./Pages/Contact/Contact";
import Login from "./Admin/Pages/Login/Login";
import Dashboard from "./Admin/Pages/Dashboard/Dashboard";
import Product from "./Admin/Pages/Product/Product";
import Enquiries from "./Admin/Pages/Enquiries/Enquiries";
import EnquiryDetails from "./Admin/Layouts/EnquiryDetails/EnquiryDetails";
// import Testimonials from "./Admin/Pages/Testimonials/Testimonials";
// import AdminProtectedRoute from "./Admin/Components/AdminProtectedRoute/AdminProtectedRoute";
import Testmonials from "./Admin/Pages/Testmonials/Testmonials";
import AdminProtectedRoute from "./Admin/Components/AdminProtectedRoute/AdminProtectRoute";
import BrandCategories from "./Admin/Pages/BrandCategories/BrandCategories";
import Inbox from "./Admin/Pages/Inbox/Inbox";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public website */}
        <Route path="/" element={<Home />} />
        <Route path="/shop/:category" element={<Shop />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/productDetail/:id" element={<ProductDetail />} />
        <Route path="/enquiryCart" element={<EnquiryCart />} />
        <Route path="/enquiry" element={<EnquiryPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin login (public) */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin pages (login required) */}
        <Route element={<AdminProtectedRoute><Outlet /></AdminProtectedRoute>}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/products" element={<Product />} />
          <Route path="/admin/enquiries" element={<Enquiries />} />
          <Route path="admin/enquiryDetail/:id" element={<EnquiryDetails />} />
          <Route path="/admin/testimonials" element={<Testmonials />} />
          <Route path="/admin/brands-categories" element={<BrandCategories/>} />
            <Route path="/admin/inbox" element={<Inbox/>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;