import React from 'react';

import type { NavbarProps } from '../Types/Types';
import { RiLogoutCircleLine } from 'react-icons/ri';
import { signOut } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.config';
import Swal from 'sweetalert2';
import useAuth from '../Hooks/useAuth';

const Navbar: React.FC<NavbarProps> = ({ setIsMobileOpen }) => {
    // const navigate = useNavigate();
    const { adminData } = useAuth()

    const handleLogOut = async () => {
        await signOut(auth)
        Swal.fire('Logout Successfully')
    }
    return (
        <>
            <nav className="bg-base-300 text-white h-16 flex items-center px-6 shadow-md">
                {/* Hamburger Button */}
                <div className="md:hidden p-2 ">
                    <button
                        onClick={() => setIsMobileOpen(true)}
                        className="text-black text-2xl cursor-pointer"
                    >
                        ☰
                    </button>
                </div>
                <div className="ml-auto flex items-center text-gray-900 gap-4">
                    <div>
                        <h1>{adminData?.fullName} Dashboard</h1>
                    </div>
                    <button
                        onClick={handleLogOut}
                        className='bg-[#293547] p-2 flex gap-x-1 items-center text-center text-blue-50 font-bold rounded-xl cursor-pointer'>
                        <RiLogoutCircleLine />
                        Logout
                    </button>

                    {/* Profile Link */}
                    {/* <Link
                        to="/admin/profile"
                        className="bg-gray-700 rounded-full hover:bg-gray-600"
                    >
                        <img className='rounded-full w-14 h-14' src="/img" alt="profile image" />
                    </Link> */}

                </div>
            </nav>
        </>
    );
};

export default Navbar;
