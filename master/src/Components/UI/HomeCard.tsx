import React from 'react';
import type { IconType } from 'react-icons';

interface CardProps {
    title: string;
    Icon: IconType;
    count: string;
    Icon2: IconType;
    subTitle: string;
}
const HomeCard: React.FunctionComponent<CardProps> = ({ title, subTitle, Icon, Icon2, count }) => {
    const handleNavigate = () => {

    }
    return (
        <div onClick={() => handleNavigate()} className='p-4 bg-blue-600 rounded-lg'>
            <div className='flex justify-between items-center'>
                <h1 className='text-white font-bold'>{title}</h1>
                <div className='w-8 h-8 flex items-center justify-center rounded-full bg-white text-blue-600'>
                    <Icon className="text-xl" />
                </div>
            </div>

            <h1>
                <span className='text-blue-50'>{count}</span>
            </h1>

            <div className='flex justify-start gap-x-2 text-white'>
                <span><Icon2 /> </span>
                <p>{subTitle}</p>
            </div>

        </div>
    );
};

export default HomeCard;