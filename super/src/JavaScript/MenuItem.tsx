import { LuCpu, LuList, LuUserPlus, LuUsers, LuVideo, LuWallet } from "react-icons/lu";
import { MdEmojiEmotions, MdHistory, MdOutlineAudiotrack, MdOutlineBlock } from "react-icons/md";
import { CiMoneyBill } from "react-icons/ci";
import { GoGift } from "react-icons/go";
import { FaHome } from "react-icons/fa";


export const menuItems = [
    { name: "Dashboard", icon: <FaHome />, link: "/" },
        { name: "Users", icon: <LuUsers />, link: "/admin/user" },

    // HOST SECTION
    {
        name: "Host Management",
        icon: <LuUsers />,
        children: [
            { name: "Host List", icon: <LuList />, link: "/super/admin/host/list" },
            { name: "Add Host", icon: <LuUserPlus />, link: "/super/admin/host/add" },
            { name: "Pending Agency Request", icon: <MdHistory />, link: "/super/admin/agency/pending-request" },
            { name: "Manage VIP", icon: <MdEmojiEmotions />, link: "/super/admin/host/manage-vip" },
            { name: "Top Host List", icon: <GoGift />, link: "/super/admin/host/top-list" },
        ],
    },

    // AGENCY SECTION
    {
        name: "Agency Management",
        icon: <LuCpu />,
        children: [
            { name: "Add Agency", icon: <LuUserPlus />, link: "/super/admin/agency/add" },
            { name: "Agency List", icon: <LuList />, link: "/super/admin/agency/list" },
            { name: "Manage Farm / Level / Entry", icon: <LuCpu />, link: "/super/admin/agency/manage-farm" },
            { name: "Top Agency List", icon: <LuList />, link: "/super/admin/agency/top-list" },
            { name: "Agency Performance", icon: <CiMoneyBill />, link: "/super/admin/agency/performance" },
            { name: "Total Target (All Agency)", icon: <CiMoneyBill />, link: "/super/admin/agency/total-target" },
        ],
    },

    // SALARY SECTION
    {
        name: "Salary Management",
        icon: <CiMoneyBill />,
        children: [
            { name: "Salary List", icon: <CiMoneyBill />, link: "/super/admin/salary/list" },
            { name: "Update Salary List", icon: <CiMoneyBill />, link: "/super/admin/salary/update" },
            { name: "Agency Host Salary", icon: <CiMoneyBill />, link: "/super/admin/salary/agency-host" },
        ],
    },

    // SECURITY
    {
        name: "Security Controls",
        icon: <MdOutlineBlock />,
        children: [
            { name: "Ban / Unban ID", icon: <MdOutlineBlock />, link: "/super/admin/security/ban-id" },
            { name: "Ban / Unban Devices", icon: <MdOutlineBlock />, link: "/super/admin/security/ban-device" },
            { name: "NOC ID", icon: <LuCpu />, link: "/super/admin/security/noc-id" },
        ],
    },

    // TOP-UP SECTION
    {
        name: "Top Up Management",
        icon: <CiMoneyBill />,
        children: [
            { name: "User Top-Up History", icon: <MdHistory />, link: "/super/admin/topup/user-history" },
            { name: "Reseller Top-Up History", icon: <MdHistory />, link: "/super/admin/topup/reseller-history" },
            { name: "Top Gifter List", icon: <GoGift />, link: "/super/admin/topup/top-gifter" },
        ],
    },

    // LIVE SECTION
    {
        name: "Live Monitoring",
        icon: <LuVideo />,
        children: [
            { name: "Live Report", icon: <LuVideo />, link: "/super/admin/live/report" },
            { name: "Live Kickout", icon: <LuVideo />, link: "/super/admin/live/kickout" },
            { name: "Remove Black Stream", icon: <MdOutlineBlock />, link: "/super/admin/live/remove-black-stream" },
            { name: "Audio Stream Live", icon: <MdOutlineAudiotrack />, link: "/super/admin/live/audio-stream" },
        ],
    },

    // REFUND
    {
        name: "Refund Coin System",
        icon: <LuWallet />,
        link: "/super/admin/refund/coin-system"
    },
];
