import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { FaGamepad, FaHome } from "react-icons/fa";
import { IoChevronDown, IoChevronForward } from "react-icons/io5";
import type { isMenuOpen } from "../Types/Types";
import { LuCpu, LuImage, LuList, LuUserPlus, LuUsers, LuVideo, LuWallet } from "react-icons/lu";
import { MdEmojiEmotions, MdHistory, MdOutlineAudiotrack, MdOutlineBlock } from "react-icons/md";
import { IoMdNotificationsOutline } from "react-icons/io";
import { CiMoneyBill, CiUser } from "react-icons/ci";
import { SlFrame } from "react-icons/sl";
import { GoGift } from "react-icons/go";

const Sidebar: React.FC<isMenuOpen> = ({ isMobileOpen, setIsMobileOpen }) => {
    const [isOpen, setIsOpen] = useState(true);
    const [openGroups, setOpenGroups] = useState<string[]>([]);
    const sideRef = useRef<HTMLDivElement>(null)
    const location = useLocation();
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (isMobileOpen && sideRef.current && !sideRef.current.contains(event.target as Node)) {
                setIsMobileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMobileOpen, setIsMobileOpen]);
    // @ nested navigation handler
    const toggleGroup = (name: string) => {
        if (openGroups.includes(name)) {
            setOpenGroups(openGroups.filter((g) => g !== name));
        } else {
            setOpenGroups([...openGroups, name]);
        }
    };

    const menuItems = [
        { name: "Dashboard", icon: <FaHome />, link: "/" },
        { name: "Users", icon: <LuUsers />, link: "/admin/user" },
        { name: "Add Admins ", icon: <LuUserPlus />, link: "/admin/add/admin/users" },
        {
            name: "Admin List", icon: <LuUsers />, link: "/admin/admin/list"
        },
        { name: "Game Control", icon: <FaGamepad />, link: "/admin/game/controll" },
        {
            name: "Coin Generate", icon: <MdHistory />, link: "/admin/coin/generation"
        },
        { name: "Update Frame", icon: <LuImage />, link: "/admin/user" },
        {
            name: "Manage Frame", icon: <SlFrame />, link: "/admin/manage/frame"
        },
        {
            name: "Gift", icon: <GoGift />, link: "/admin/gift/management"
        },
        {
            name: "Emoji", icon: <MdEmojiEmotions />, link: "admin/emoji/management"
        },
        { name: "Pending Host Request", icon: <LuWallet />, link: "/Pending/Host/Request" },


        { name: "Video StreamLive Kickout", icon: <LuVideo />, link: "/admin/user" },

        { name: "Remove Black Stream", icon: <MdOutlineBlock />, link: "/admin/user" },
        { name: "Audio StreamLive Live", icon: <MdOutlineAudiotrack />, link: "/admin/user" },
        {
            name: "Agency",
            icon: <LuCpu />, link: "/admin/agencies",

        },
        {
            name: "HOST", icon: <IoMdNotificationsOutline />, children: [
                { name: "Add Agency", icon: <LuUserPlus />, link: "/admin/agency/add" },
                { name: "Agency List", icon: <LuList />, link: "/admin/agency/list" },
            ],
        },
        {
            name: "TOP UP", icon: <CiMoneyBill />, children: [
                { name: "Add Agency", icon: <LuUserPlus />, link: "/admin/agency/add" },
                { name: "Agency List", icon: <LuList />, link: "/admin/agency/list" },
            ],
        },
        {
            name: "PROFILE", icon: <CiUser />, children: [
                { name: "Add Agency", icon: <LuUserPlus />, link: "/admin/agency/add" },
                { name: "Agency List", icon: <LuList />, link: "/admin/agency/list" },
            ],
        },
        {
            name: "Salary", icon: <CiMoneyBill />, link: "/admin/user"
        },
        {
            name: "Agency Host Salary", icon: <CiMoneyBill />, link: "/admin/user"
        },
        {
            name: "Agency Performance", icon: <CiMoneyBill />, link: "/admin/user"
        },


    ];

    return (
        <div className="flex">
            {/* Sidebar */}
            <div
                ref={sideRef}
                className={`fixed top-0 left-0 h-screen bg-[#293547] text-white p-5 pt-8 z-50 transform transition-transform duration-300 overflow-y-auto overflow-x-hidden shadow-2xl custom-scrollbar
    ${isOpen ? "w-68" : "w-20"} 
    md:relative md:translate-x-0
    ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
  `}

            >

                {/* Toggle button */}
                {/* Close button */}
                <div className="md:hidden absolute top-4 right-4 cursor-pointer text-white text-xl" onClick={() => setIsMobileOpen(false)}>
                    ✕
                </div>

                <div
                    className="absolute -right-3 top-9 w-7 h-7 hidden sm:block bg-white text-gray-800 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "<" : ">"}

                </div>


                {/* Menu */}
                <ul className="flex flex-col gap-2">
                    {menuItems.map((item, index) => {
                        const isActive = location.pathname === item.link;

                        if (item.children) {
                            const isGroupOpen = openGroups.includes(item.name);
                            return (
                                <li key={index}>
                                    <div
                                        className={`flex items-center justify-between cursor-pointer p-2 rounded-md hover:bg-gray-700 ${isGroupOpen ? "bg-gray-700" : ""
                                            }`}
                                        onClick={() => toggleGroup(item.name)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl">{item.icon}</span>
                                            {isOpen && (
                                                <span className="text-md font-medium">{item.name}</span>
                                            )}
                                        </div>
                                        {isOpen &&
                                            (isGroupOpen ? (
                                                <IoChevronDown size={16} />
                                            ) : (
                                                <IoChevronForward size={16} />
                                            ))}
                                    </div>
                                    {isGroupOpen && (
                                        <ul className="ml-8 mt-2 flex flex-col gap-2">
                                            {item.children.map((child, i) => {
                                                const childActive = location.pathname === child.link;
                                                return (
                                                    <Link
                                                        to={child.link}
                                                        key={i}
                                                        className={`flex items-center gap-2 p-2 rounded-md text-sm hover:bg-gray-600 ${childActive ? "bg-gray-600" : ""}`}
                                                    >
                                                        <span className="text-gray-400 text-sm">{child.icon}</span>
                                                        <span>{child.name}</span>
                                                    </Link>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </li>
                            );
                        }

                        return (
                            <Link
                                to={item.link!}
                                key={index}
                                className={`flex items-center gap-3 p-2 cursor-pointer rounded-md hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""
                                    }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span
                                    className={`text-md font-medium duration-200 ${isOpen ? "block" : "hidden"
                                        }`}
                                >
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;








// import React, { useEffect, useRef, useState, useMemo } from "react";
// import { Link, useLocation } from "react-router";
// import { FaGamepad, FaHome } from "react-icons/fa";
// import { IoChevronDown, IoChevronForward } from "react-icons/io5";
// import type { isMenuOpen } from "../Types/Types";
// import { LuCpu, LuImage, LuList, LuUserPlus, LuUsers, LuVideo, LuWallet } from "react-icons/lu";
// import { MdHistory, MdOutlineAudiotrack, MdOutlineBlock } from "react-icons/md";
// import { IoMdNotificationsOutline } from "react-icons/io";
// import { CiMoneyBill, CiUser } from "react-icons/ci";
// import { SlFrame } from "react-icons/sl";
// import { GoGift } from "react-icons/go";

// // টাইপ ডিফিনিশন আপডেট করা হলো
// interface MenuItem {
//     name: string;
//     icon: React.ReactNode;
//     link?: string;
//     roles?: string[]; // এই ফিল্ডটি দিয়ে কন্ট্রোল হবে
//     children?: MenuItem[];
// }

// const Sidebar: React.FC<isMenuOpen> = ({ isMobileOpen, setIsMobileOpen }) => {
//     const [isOpen, setIsOpen] = useState(true);
//     const [openGroups, setOpenGroups] = useState<string[]>([]);
//     const sideRef = useRef<HTMLDivElement>(null);
//     const location = useLocation();

//     // TODO: আপনার অথেনটিফিকেশন সিস্টেম থেকে ইউজারের রোল এখানে আনুন
//     // উদাহরন: const { role } = useAuth();
//     // টেস্টিংয়ের জন্য আমি এখানে হার্ডকোড করে দিচ্ছি:
//     const userRole = "admin"; // এখানে 'mother', 'super', 'admin', বা 'master' আসবে

//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             if (isMobileOpen && sideRef.current && !sideRef.current.contains(event.target as Node)) {
//                 setIsMobileOpen(false);
//             }
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, [isMobileOpen, setIsMobileOpen]);

//     const toggleGroup = (name: string) => {
//         if (openGroups.includes(name)) {
//             setOpenGroups(openGroups.filter((g) => g !== name));
//         } else {
//             setOpenGroups([...openGroups, name]);
//         }
//     };

//     // @ মেইন মেনু কনফিগারেশন (Roles যুক্ত করা হয়েছে)
//     const menuItems: MenuItem[] = [
//         {
//             name: "Dashboard",
//             icon: <FaHome />,
//             link: "/",
//             // roles না দিলে সবাই দেখতে পাবে
//         },
//         {
//             name: "Users",
//             icon: <LuUsers />,
//             link: "/admin/user",
//             roles: ["mother", "super", "master"] // admin দেখতে পাবে না
//         },
//         {
//             name: "Game Control",
//             icon: <FaGamepad />,
//             link: "/admin/game/controll",
//             roles: ["mother", "master"]
//         },
//         {
//             name: "Superadmin",
//             icon: <LuUsers />,
//             roles: ["mother", "master"], // শুধুমাত্র মাদার এবং মাস্টার দেখবে
//             children: [
//                 { name: "Add Superadmin", icon: <LuUserPlus />, link: "/admin/superadmin/add" },
//                 { name: "Superadmin List", icon: <LuList />, link: "/admin/superadmin/list" },
//             ],
//         },
//         {
//             name: "ADMIN",
//             icon: <LuUsers />,
//             roles: ["mother", "master", "super"], // Admin নিজে Admin সেকশন দেখতে পারবে না (উদাহরন)
//             children: [
//                 { name: "Add Admin", icon: <LuUserPlus />, link: "/admin/admin/add" },
//                 { name: "Admin List", icon: <LuList />, link: "/admin/admin/list" },
//             ],
//         },
//         {
//             name: "Agency",
//             icon: <LuCpu />,
//             roles: ["admin", "super", "mother", "master"],
//             children: [
//                 { name: "Add Agency", icon: <LuUserPlus />, link: "/admin/agency/add" },
//                 { name: "Agency List", icon: <LuList />, link: "/admin/agency/list" },
//             ],
//         },
//         // ... বাকি আইটেমগুলোতেও প্রয়োজনমত roles: [...] যোগ করুন
//         { name: "Video StreamLive Kickout", icon: <LuVideo />, link: "/admin/user" },
//         { name: "Remove Black Stream", icon: <MdOutlineBlock />, link: "/admin/user" },
//         { name: "Audio StreamLive Live", icon: <MdOutlineAudiotrack />, link: "/admin/user" },
//         {
//             name: "HOST", icon: <IoMdNotificationsOutline />, children: [
//                 { name: "Add Agency", icon: <LuUserPlus />, link: "/admin/agency/add" },
//                 { name: "Agency List", icon: <LuList />, link: "/admin/agency/list" },
//             ],
//         },
//     ];

//     // @ ফিল্টারিং লজিক (Recursively children সহ চেক করবে)
//     const filteredMenuItems = useMemo(() => {
//         const checkAccess = (items: MenuItem[]): MenuItem[] => {
//             return items.filter((item) => {
//                 // ১. চেক করি এই আইটেমে কোনো রেস্ট্রিকশন আছে কিনা
//                 const hasAccess = !item.roles || item.roles.includes(userRole);

//                 if (!hasAccess) return false; // অ্যাক্সেস না থাকলে বাদ

//                 // ২. যদি চিলড্রেন থাকে, তাদেরও ফিল্টার করতে হবে
//                 if (item.children) {
//                     // আমরা মেইন অ্যারে মিউটেট করব না, তাই কপি করে নিচ্ছি
//                     const filteredChildren = checkAccess(item.children);
//                     // যদি ফিল্টার করার পর চিলড্রেন খালি হয়ে যায়, তবে প্যারেন্টও দেখানোর দরকার নেই (অপশনাল)
//                     if (filteredChildren.length > 0) {
//                         item.children = filteredChildren;
//                         return true;
//                     } else {
//                         // যদি প্যারেন্টের নিজস্ব লিংক থাকে তবে দেখাব, না হলে হাইড করব
//                         return !!item.link;
//                     }
//                 }

//                 return true;
//             });
//         };

//         // আমরা অরিজিনাল অ্যারে কপি করে ফাংশনে পাঠাবো যাতে অরিজিনাল ডাটা নষ্ট না হয়
//         return checkAccess(JSON.parse(JSON.stringify(menuItems)));
//     }, [userRole]); // userRole পাল্টালে আবার ক্যালকুলেট হবে

//     return (
//         <div className="flex">
//             <div
//                 ref={sideRef}
//                 className={`fixed top-0 left-0 h-screen bg-[#293547] text-white p-5 pt-8 z-50 transform transition-transform duration-300 overflow-y-auto overflow-x-hidden shadow-2xl custom-scrollbar
//     ${isOpen ? "w-68" : "w-20"}
//     md:relative md:translate-x-0
//     ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
//   `}
//             >
//                 {/* Close button */}
//                 <div className="md:hidden absolute top-4 right-4 cursor-pointer text-white text-xl" onClick={() => setIsMobileOpen(false)}>
//                     ✕
//                 </div>

//                 <div
//                     className="absolute -right-3 top-9 w-7 h-7 hidden sm:block bg-white text-gray-800 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
//                     onClick={() => setIsOpen(!isOpen)}
//                 >
//                     {isOpen ? "<" : ">"}
//                 </div>

//                 {/* Menu */}
//                 <ul className="flex flex-col gap-2">
//                     {/* এখানে menuItems এর বদলে filteredMenuItems ম্যাপ করা হচ্ছে */}
//                     {filteredMenuItems.map((item, index) => {
//                         const isActive = location.pathname === item.link;

//                         if (item.children && item.children.length > 0) {
//                             const isGroupOpen = openGroups.includes(item.name);
//                             return (
//                                 <li key={index}>
//                                     <div
//                                         className={`flex items-center justify-between cursor-pointer p-2 rounded-md hover:bg-gray-700 ${isGroupOpen ? "bg-gray-700" : ""}`}
//                                         onClick={() => toggleGroup(item.name)}
//                                     >
//                                         <div className="flex items-center gap-3">
//                                             <span className="text-xl">{item.icon}</span>
//                                             {isOpen && (
//                                                 <span className="text-md font-medium">{item.name}</span>
//                                             )}
//                                         </div>
//                                         {isOpen &&
//                                             (isGroupOpen ? (
//                                                 <IoChevronDown size={16} />
//                                             ) : (
//                                                 <IoChevronForward size={16} />
//                                             ))}
//                                     </div>
//                                     {isGroupOpen && (
//                                         <ul className="ml-8 mt-2 flex flex-col gap-2">
//                                             {item.children.map((child, i) => {
//                                                 const childActive = location.pathname === child.link;
//                                                 return (
//                                                     <Link
//                                                         to={child.link!}
//                                                         key={i}
//                                                         className={`flex items-center gap-2 p-2 rounded-md text-sm hover:bg-gray-600 ${childActive ? "bg-gray-600" : ""}`}
//                                                     >
//                                                         <span className="text-gray-400 text-sm">{child.icon}</span>
//                                                         <span>{child.name}</span>
//                                                     </Link>
//                                                 );
//                                             })}
//                                         </ul>
//                                     )}
//                                 </li>
//                             );
//                         }

//                         return (
//                             <Link
//                                 to={item.link!}
//                                 key={index}
//                                 className={`flex items-center gap-3 p-2 cursor-pointer rounded-md hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`}
//                             >
//                                 <span className="text-xl">{item.icon}</span>
//                                 <span className={`text-md font-medium duration-200 ${isOpen ? "block" : "hidden"}`}>
//                                     {item.name}
//                                 </span>
//                             </Link>
//                         );
//                     })}
//                 </ul>
//             </div>
//         </div>
//     );
// };

// export default Sidebar;