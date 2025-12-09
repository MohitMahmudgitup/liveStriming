import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { IoChevronDown, IoChevronForward } from "react-icons/io5";
import type { isMenuOpen } from "../Types/Types";
import { menuItems } from "../JavaScript/MenuItem";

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