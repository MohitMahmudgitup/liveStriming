import React from 'react';
import { dashboardData } from '../util/adminHomeData';
import type { IconType } from 'react-icons';
import HomeCard from '../Components/UI/HomeCard';
import { homeCardData } from '../util/homeCardData';
import { useNavigate } from 'react-router';

const AdminHome: React.FunctionComponent = () => {
    const navigate = useNavigate();

    return (
        <>
            <div className=" grid grid-cols-3 md:flex flex-wrap gap-4 px-4 justify-center items-center">
                {dashboardData.map((item, index) => {
                    const Icon: IconType = item.icon;
                    return (
                        <div
                            key={index}
                            onClick={() => navigate(item.link)}
                            className="w-32 md:w-44 h-28 md:h-24 flex flex-col justify-between items-center p-4 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                        >
                            {/* Icon in the middle */}
                            <div className="flex-grow flex items-center justify-center">
                                <Icon className="text-4xl text-blue-500" />
                            </div>

                            {/* Title at the bottom */}
                            <span className="text-sm font-semibold text-center text-gray-700 pb-1">
                                {item.title}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* card */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-center items-center p-4 gap-2.5'>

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
        </>
    );
};

export default AdminHome;