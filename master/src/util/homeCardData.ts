import {
  LuUsers,
  LuUserPlus,
  LuTrendingUp,
  LuActivity,
  LuDollarSign,
  LuClock,
} from "react-icons/lu";


export const homeCardData = [
  {
    title: "Total Users",
    icon: LuUsers,
    count: "0",
    icon2: LuTrendingUp,
    subTitle: "Active this week",
  },
  {
    title: "New Hosts",
    icon: LuUserPlus,
    count: "0",
    icon2: LuActivity,
    subTitle: "Joined today",
  },
  {
    title: "Revenue",
    icon: LuDollarSign,
    count: "0",
    icon2: LuTrendingUp,
    subTitle: "This month",
  },
  {
    title: "Live Sessions",
    icon: LuClock,
    count: "0",
    icon2: LuActivity,
    subTitle: "Happening now",
  },
];
