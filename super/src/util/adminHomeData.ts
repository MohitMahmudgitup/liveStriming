import {
  LuUserPlus,
  LuUsers,
  LuList,
  LuCpu,
  LuGift,
  LuWallet,
  LuDollarSign,
  LuActivity,
  LuFrame,
  LuSmartphone,
  LuImage,
  LuLock,
} from "react-icons/lu";
import { MdEmojiEmotions, MdOutlineBlock, MdHistory } from "react-icons/md";
import { GoGift } from "react-icons/go";
import { FaRegNewspaper } from "react-icons/fa6";

import { type IconType } from "react-icons";

interface DashboardItem {
  icon: IconType;
  title: string;
  link: string;
}

export const dashboardData: DashboardItem[] = [
  // HOST
  { icon: LuList, title: "Host List", link: "/super/admin/host/list" },
  { icon: LuUserPlus, title: "Add Host", link: "/super/admin/host/add" },
  { icon: MdHistory, title: "Pending Agency Request", link: "/super/admin/agency/pending-request" },
  { icon: MdEmojiEmotions, title: "Manage VIP", link: "/super/admin/host/manage-vip" },
  { icon: GoGift, title: "Top Host List", link: "/super/admin/host/top-list" },

  // AGENCY
  { icon: LuUserPlus, title: "Add Agency", link: "/super/admin/agency/add" },
  { icon: LuList, title: "Agency List", link: "/super/admin/agency/list" },
  { icon: LuCpu, title: "Manage Farm/Level/Entry", link: "/super/admin/agency/manage-farm" },
  { icon: LuList, title: "Top Agency List", link: "/super/admin/agency/top-list" },
  { icon: LuDollarSign, title: "Agency Performance", link: "/super/admin/agency/performance" },
  { icon: LuDollarSign, title: "Total Target (All Agency)", link: "/super/admin/agency/total-target" },

  // SALARY
  { icon: LuDollarSign, title: "Salary List", link: "/super/admin/salary/list" },
  { icon: LuDollarSign, title: "Update Salary List", link: "/super/admin/salary/update" },
  { icon: LuDollarSign, title: "Agency Host Salary", link: "/super/admin/salary/agency-host" },

  // SECURITY
  { icon: MdOutlineBlock, title: "Ban / Unban ID", link: "/super/admin/security/ban-id" },
  { icon: MdOutlineBlock, title: "Ban / Unban Devices", link: "/super/admin/security/ban-device" },
  { icon: LuCpu, title: "NOC ID", link: "/super/admin/security/noc-id" },

  // TOPUP
  { icon: LuWallet, title: "User Top-Up History", link: "/super/admin/topup/user-history" },
  { icon: LuWallet, title: "Reseller Top-Up History", link: "/super/admin/topup/reseller-history" },
  { icon: GoGift, title: "Top Gifter List", link: "/super/admin/topup/top-gifter" },

  // LIVE
  { icon: FaRegNewspaper, title: "Live Report", link: "/super/admin/live/report" },
  { icon: LuActivity, title: "Live Kickout", link: "/super/admin/live/kickout" },
  { icon: MdOutlineBlock, title: "Remove Black Stream", link: "/super/admin/live/remove-black-stream" },
  { icon: LuActivity, title: "Audio Stream Live", link: "/super/admin/live/audio-stream" },

  // FRAME / GIFT / UPDATE
  { icon: LuFrame, title: "Manage Frame", link: "/super/admin/manage/frame" },
  { icon: LuImage, title: "Update Frame", link: "/super/admin/update/frame" },
  { icon: LuGift, title: "Gift Management", link: "/super/admin/gift/management" },

  // REFUND
  { icon: LuWallet, title: "Refund Coin System", link: "/super/admin/refund/coin-system" },

  // USERS
  { icon: LuUsers, title: "Users", link: "/super/admin/user" },

  // EXTRA
  { icon: LuSmartphone, title: "ID / Device Management", link: "/super/admin/security/ban-device" },
  { icon: LuLock, title: "Change Password", link: "/super/admin/change-password" },
];
