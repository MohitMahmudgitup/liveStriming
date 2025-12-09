import { useState } from "react";
import { Menu, Users } from "lucide-react";
import { motion } from "framer-motion";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  
  Clock,
  DollarSign,
  Info,
  Receipt,
  RefreshCcw,
  TrendingUp,

} from "lucide-react";
import { useAuth } from "../Hooks/useAuth";
import LoadingSpinner from "../Component/LoadingSpinner";
import Unauthorized from "../Pages/Unauthorized";
import { toast } from "react-toastify";


export default function DashboardLayout() {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const allowedRoles = ["agency", "agency-seller"];
  if (loading) {
    return <LoadingSpinner />
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Unauthorized />;
  }

  const navItems = [
    {
      name: "Top-Up",
      path: "/reseller/topup",
      icon: <Receipt size={18} />,
      roles: ["agency-seller"],
    },
    {
      name: "Refund Coin System",
      path: "/reseller/refund-coin",
      icon: <RefreshCcw size={18} />,
      roles: ["agency-seller"],
    },
    {
      name: "Pending Host",
      path: "/host/pending",
      icon: <Clock size={18} />,
      roles: ["agency", "agency-seller"],
    },
    {
      name: "Host List",
      path: "/host/list",
      icon: <Users size={18} />,
      roles: ["agency", "agency-seller"],
    },

    {
      name: "Host Info",
      path: "/host/info",
      icon: <Info size={18} />,
      roles: ["agency", "agency-seller"],
    },
    {
      name: "Salary",
      path: "/salary",
      icon: <DollarSign size={18} />,
      roles: ["agency", "agency-seller"],
    },
    {
      name: "Total Target",
      path: "/agency/total-target",
      icon: <TrendingUp size={18} />,
      roles: ["agency", "agency-seller"],
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('agency-info');
    toast.success(`Agency Account Logout Successfully` )
    navigate('/agency/login');
  }

  const activeClass = "bg-[#1F2A37] text-white";
  const defaultClass = "text-gray-300 hover:bg-[#1F2A37] hover:text-white";

  return (
    <div className="flex min-h-screen bg-gray-100 overflow-auto">

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 flex-col bg-[#293547] text-white shadow-xl p-4 space-y-6 h-screen overflow-y-auto custom-scrollbar">
        <h1 className="text-2xl font-bold tracking-wide pl-2">Agency Panel</h1>

        <nav className="flex flex-col gap-2 text-[15px] font-medium">
          {navItems.filter(item => item.roles.includes(user.role)).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg transition-all ${isActive ? activeClass : defaultClass
                }`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer */}
      <motion.div
        animate={{ x: open ? 0 : -260 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="fixed md:hidden top-0 left-0 h-screen w-64 bg-[#293547] text-white shadow-xl p-4 z-40 flex flex-col space-y-6 overflow-y-auto custom-scrollbar"
      >
        <h1 className="text-2xl font-bold tracking-wide">Agency Panel</h1>

        <nav className="flex flex-col gap-2 text-[15px] font-medium">
          {navItems.filter(item => item.roles.includes(user.role)).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 p-2 rounded-lg transition-all ${isActive ? activeClass : defaultClass
                }`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>
      </motion.div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="w-full bg-white shadow p-4 flex items-center  justify-between gap-4">
          <button onClick={() => setOpen(true)} className="md:hidden">
            <Menu />
          </button>
          <div className="flex justify-between items-center  ">
            <h2 className="text-xl font-semibold ml-3">Agency Name : {user?.name} {user?.role === 'agency-seller' ? 'Seller' : 'Normal Agency'}</h2>
          </div>
          <button onClick={handleLogout} className="p-2 bg-gray-900 cursor-pointer text-white rounded-lg">Logout</button>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
