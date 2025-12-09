import {
  Users,
  UserPlus,
 
  DollarSign,
  Receipt,
  Info,
  TrendingUp,
  RefreshCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import Unauthorized from "./Unauthorized";
import LoadingSpinner from "../Component/LoadingSpinner";
import { homeCardData } from "../Data/homeCardData";
import HomeCard from "../Component/UI/HomeCard";

export default function AgencyDashboard() {
  const { user, loading } = useAuth();
  const allowedRoles = ["agency", "agency-seller"];
  if (loading) {
    return <LoadingSpinner />
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Unauthorized />;
  }


  const dashboardData = [
    {
      title: "Top-Up",
      icon: Receipt,
      link: "/reseller/topup",
      color: "text-indigo-500",
      roles: ["agency-seller"],
    },
    {
      title: "Refund Coin System",
      icon: RefreshCcw,
      link: "/reseller/refund-coin",
      color: "text-red-500",
      roles: ["agency-seller"],
    },
    {
      title: "Host List",
      icon: Users,
      link: "/host/list",
      color: "text-blue-600",
      roles: ["agency", "agency-seller"],
    },
    {
      title: "Pending Host",
      icon: UserPlus,
      link: "/reseller",
      color: "text-teal-500",
      roles: ["agency", "agency-seller"],
    },

    {
      title: "Host Info",
      icon: Info,
      link: "/host/info",
      color: "text-purple-600",
      roles: ["agency", "agency-seller"],
    },
    {
      title: "Salary",
      icon: DollarSign,
      link: "/salary",
      color: "text-green-600",
      roles: ["agency", "agency-seller"],
    },
    {
      title: "Total Target",
      icon: TrendingUp,
      link: "/agency/total-target",
      color: "text-pink-500",
      roles: ["agency", "agency-seller"],
    },
  ];

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Agency Dashboard</h1>

      {/* GRID CARDS */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-center">


        {dashboardData
          .filter(item => item.roles.includes(user.role))
          .map((item, index) => {
            const Icon = item.icon;
            return (
              <Link to={item.link} key={index}>
                <div className="w-full h-28 flex flex-col justify-between items-center p-4 
                        bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 
                        transition-all duration-200 cursor-pointer">
                  <div className="flex-grow flex items-center justify-center">
                    <Icon className={`text-4xl ${item.color}`} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 pb-1 text-center">
                    {item.title}
                  </span>
                </div>
              </Link>
            );
          })}

      </div>


      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center items-center p-4 gap-2.5'>

        {homeCardData.map((item, idx) => (
          <HomeCard
            key={idx}
            title={item.title}
            subTitle={item.subTitle}
            Icon={item.icon}
            Icon2={item.icon2}
            count={item.count}
          />
        ))}
      </div>
    </div>
  );
}
