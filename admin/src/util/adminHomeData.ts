import { type IconType } from "react-icons";
import { Home } from "lucide-react";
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

interface DashboardItem {
  icon: IconType;
  title: string;
  link: string;
}

export const dashboardData: DashboardItem[] = [
  {
    icon: Home,
    title: "Dashboard",
    link: "/",
  },
  {
    icon: LuUserPlus,
    title: "Add Host",
    link: "/admin/host/add",
  },
  {
    icon: LuList,
    title: "Host List",
    link: "/admin/host/list",
  },
  {
    icon: LuUsers,
    title: "Host Info",
    link: "/admin/host/info",
  },
  {
    icon: LuVideo,
    title: "Live Kick Out",
    link: "/admin/live/kickout",
  },
  {
    icon: LuUsers,
    title: "Top Agency List",
    link: "/admin/agency/top-list",
  },
  {
    icon: GoGift,
    title: "Top Host List",
    link: "/admin/host/top-list",
  },
  {
    icon: LuCpu,
    title: "Manage Frame / Level / Entry",
    link: "/admin/manage/frame-level-entry",
  },
  {
    icon: MdEmojiEmotions,
    title: "Manage VIP",
    link: "/admin/host/manage-vip",
  },
  {
    icon: CiMoneyBill,
    title: "Salary List (Agency by Agency)",
    link: "/admin/salary/agency-wise",
  },
  {
    icon: CiMoneyBill,
    title: "Agency Performance",
    link: "/admin/agency/performance",
  },
  {
    icon: CiMoneyBill,
    title: "Total Agency Target",
    link: "/admin/agency/total-target",
  },
  {
    icon: CiMoneyBill,
    title: "Refund Coin System",
    link: "/admin/refund/coin-system",
  },
];
