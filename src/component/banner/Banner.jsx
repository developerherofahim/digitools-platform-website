import React from 'react';
import BannerImg from '../../assets/banner.png'
import { Play } from 'lucide-react';
import PlayIcon from '../../assets/Play.png'

const Banner = () => {
    return (
        <div className="bg-base-200 px-6 lg:px-40 min-h-screen grid w-100% bg-cover bg-center py-8">
            <div className="flex items-center justify-between gap-4 flex-col lg:flex-row-reverse">
                <img
                    src={BannerImg}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div className=''>
                    <h1 className="text-6xl md:text-7xl font-extrabold text-[#101727] leading-21">Supercharge Your <br className='hidden sm:flex' />Digital Workflow</h1>
                    <p className="py-6">
                        Access premium AI tools, design assets, templates, and productivity <br className='hidden md:flex'/>
                        software—all in one place. Start creating faster today. <br className='hidden md:flex'/>
                        Explore Products
                    </p>
                    <div className='flex gap-4'>
                        <button className="btn px-4 py-3 text-lg font-bold bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full text-white">Explore Product</button>
                        <button className="btn px-4 py-3 btn-outline rounded-full text-lg font-bold"><img src={PlayIcon} alt="" /> Watch Demo</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;