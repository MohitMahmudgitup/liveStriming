
import {
  LuUserPlus,
  LuUsers,
  LuList,
  LuCpu,
} from "react-icons/lu";
import { GoGift } from "react-icons/go";
import { CiMoneyBill } from "react-icons/ci";
import { MdEmojiEmotions } from "react-icons/md";
import { LuVideo } from "react-icons/lu";
import { Home } from "lucide-react";


export const menuItems = [
 

  // HOST SECTION
  { 
    name: "Dashboard", 
    icon: <Home />, 
    link: "/" 
  },
  { 
    name: "Add Host", 
    icon: <LuUserPlus />, 
    link: "/admin/host/add" 
  },
  { 
    name: "Host List", 
    icon: <LuList />, 
    link: "/admin/host/list" 
  },
  { 
    name: "Host Info", 
    icon: <LuUsers />, 
    link: "/admin/host/info" 
  },

  // LIVE CONTROLS
  { 
    name: "Live Kick Out", 
    icon: <LuVideo />, 
    link: "/admin/live/kickout" 
  },

  // AGENCY RANKING
  { 
    name: "Top Agency List", 
    icon: <LuUsers />, 
    link: "/admin/agency/top-list" 
  },
  { 
    name: "Top Host List", 
    icon: <GoGift />, 
    link: "/admin/host/top-list" 
  },

  // MANAGEMENT
  { 
    name: "Manage Frame / Level / Entry", 
    icon: <LuCpu />, 
    link: "/admin/manage/frame-level-entry" 
  },
  { 
    name: "Manage VIP", 
    icon: <MdEmojiEmotions />, 
    link: "/admin/host/manage-vip" 
  },

  // SALARY
  { 
    name: "Salary List (Agency by Agency)", 
    icon: <CiMoneyBill />, 
    link: "/admin/salary/agency-wise" 
  },

  // PERFORMANCE
  { 
    name: "Agency Performance", 
    icon: <CiMoneyBill />, 
    link: "/admin/agency/performance" 
  },
  { 
    name: "Total Agency Target", 
    icon: <CiMoneyBill />, 
    link: "/admin/agency/total-target" 
  },

  // REFUND
  { 
    name: "Refund Coin System", 
    icon: <CiMoneyBill />, 
    link: "/admin/refund/coin-system" 
  },
];
