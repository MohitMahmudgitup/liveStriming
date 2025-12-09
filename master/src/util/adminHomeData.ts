import {
  LuUserPlus,
  LuUserCog,
  LuUsers,
  LuImage,
  LuSmartphone,
  LuList,
  LuFileText,
  LuCreditCard,
  LuLock,
  LuActivity,
  LuGift,
  LuTrendingUp,
  LuWallet,
  LuFrame,
  LuDollarSign,
  LuClock,
} from "react-icons/lu";
import { FaRegNewspaper } from "react-icons/fa6";

import { type IconType } from "react-icons";

interface DashboardItem {
  icon: IconType;
  title: string;
  link: string;
}

export const dashboardData: DashboardItem[] = [
  {
    icon: LuUserPlus,
    title: "Pending Host Request",
    link: "/Pending/Host/Request",
  },
  { icon: LuUserCog, title: "Add Sub Admin", link: "/agency-performance" },
  { icon: LuUsers, title: "Users", link: "/admin/user" },
  { icon: LuImage, title: "Update Frame", link: "/agency-performance" },
  { icon: LuSmartphone, title: "ID/Device", link: "/agency-performance" },
  { icon: LuList, title: "Sub Admin List", link: "/agency-performance" },
  { icon: LuUserPlus, title: "Add Agency", link: "/agency-performance" },
  { icon: LuList, title: "Agency List", link: "/agency-performance" },
  { icon: LuActivity, title: "Live Kickout", link: "/agency-performance" },
  { icon: LuUserCog, title: "Assign Host", link: "/agency-performance" },
  { icon: LuUsers, title: "Host List", link: "/agency-performance" },
  { icon: FaRegNewspaper, title: "Live Report", link: "/agency-performance" },
  { icon: LuUserCog, title: "Host Info", link: "/agency-performance" },
  { icon: LuCreditCard, title: "Agent Top Up", link: "/agency-performance" },
  {
    icon: LuFileText,
    title: "Agent Top Up Sending History",
    link: "/agency-performance",
  },
  { icon: LuWallet, title: "User Top Up", link: "/agency-performance" },
  {
    icon: LuFileText,
    title: "User Top Up Sending History",
    link: "/agency-performance",
  },
  {
    icon: LuClock,
    title: "Receiving Top Up History",
    link: "/agency-performance",
  },
  { icon: LuLock, title: "Change Password", link: "/agency-performance" },
  { icon: LuDollarSign, title: "Salary", link: "/agency-performance" },
  { icon: LuFileText, title: "PK History", link: "/agency-performance" },
  { icon: LuFrame, title: "Manage Frame", link: "/agency-performance" },
  { icon: LuGift, title: "Gifts", link: "/agency-performance" },
  {
    icon: LuTrendingUp,
    title: "Agency Performance",
    link: "/agency-performance",
  },
];
