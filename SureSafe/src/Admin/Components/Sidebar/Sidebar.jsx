import { motion } from "framer-motion";
import { LayoutDashboard, Package, Layers, MessageSquare, Mail, Quote, LogOut, Lock, ArrowUpRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const BRASS = "#C9A04A";
const INK = "#0D141B";

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
  { id: "products", icon: Package, label: "Products", path: "/admin/products" },
  { id: "catalog", icon: Layers, label: "Brands & Categories", path: "/admin/brands-categories" },
  { id: "enquiries", icon: MessageSquare, label: "Enquiries", path: "/admin/enquiries" },
  { id: "inbox", icon: Mail, label: "Inbox", path: "/admin/inbox" },
  { id: "testimonials", icon: Quote, label: "Testimonials", path: "/admin/testimonials" },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="relative">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>

      {/* Desktop sidebar */}
      <nav
        className="fixed left-3 top-3 z-50 hidden h-[calc(100dvh-1.5rem)] w-[16.5rem] flex-col overflow-hidden rounded-[28px] border border-white/10 shadow-[0_25px_70px_-25px_rgba(13,20,27,0.7)] lg:flex"
        style={{ background: INK, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full opacity-20 blur-3xl" style={{ background: BRASS }} />

        <div className="relative flex items-center gap-3 px-7 py-7">
          <span className="grid h-10 w-10 place-items-center rounded-lg border" style={{ borderColor: BRASS }}>
            <Lock size={18} color={BRASS} />
          </span>
          <div>
            <p className="text-[15px] font-bold leading-tight text-white">Sure Safe</p>
            <p className="text-[11px] text-slate-500">Admin console</p>
          </div>
        </div>

        <div className="relative z-10 flex-1 space-y-1 overflow-y-auto px-4 py-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(item.path)}
                className={`group relative flex w-full cursor-pointer items-center rounded-xl px-3 py-2.5 transition-colors duration-300 ${
                  isActive ? "bg-white/[0.08] text-white" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span layoutId="admin-active-bar" className="absolute left-0 top-2.5 h-[calc(100%-1.25rem)] w-[3px] rounded-r" style={{ background: BRASS }} />
                )}
                <Icon size={18} color={isActive ? BRASS : undefined} className="shrink-0" />
                <span className="ml-3 text-sm font-semibold">{item.label}</span>
                <ArrowUpRight size={14} className="ml-auto -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" style={{ color: BRASS }} />
              </motion.button>
            );
          })}
        </div>

        <div className="relative z-10 border-t border-white/10 px-4 py-3">
          <button onClick={logout} className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-400 transition hover:bg-red-500/10 hover:text-red-400">
            <LogOut size={18} className="transition-transform group-hover:-translate-x-1" />
            Sign out
          </button>
        </div>
      </nav>

      {/* Desktop spacer */}
      <div className="hidden h-screen w-[17.25rem] shrink-0 lg:block" />

      {/* Mobile bottom navigation (scrolls sideways when there are many items) */}
      <nav className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 p-2 shadow-2xl lg:hidden" style={{ background: INK }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button key={item.id} onClick={() => navigate(item.path)} aria-label={item.label} className="relative flex h-11 w-12 shrink-0 items-center justify-center">
              <Icon size={20} className="z-10 transition-all duration-300" color={isActive ? BRASS : "#94A3B8"} />
              {isActive && (
                <motion.div layoutId="admin-nav-pill" className="absolute inset-0 rounded-xl bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
            </button>
          );
        })}
        <button onClick={logout} aria-label="Sign out" className="flex h-11 w-12 shrink-0 items-center justify-center">
          <LogOut size={20} color="#94A3B8" />
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;