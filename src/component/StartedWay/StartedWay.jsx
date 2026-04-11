import React from 'react';
import User from '../../assets/user.png'
import Package from '../../assets/package.png'
import Rocket from '../../assets/rocket.png'



const cardsData = [
    {
        id: 1,
        title: "Create Account",
        description: "Sign up for free in seconds. No credit card required to get started.",
        image: User
    },
    {
        id: 2,
        title: "Choose Product",
        description: "Browse our catalog and select the toolsthat fit your needs.",
        image: Package
    },
    {
        id: 3,
        title: "Start Creating",
        description: "Download and start using your premium tools immediately.",
        image: Rocket
    }
];




const StartedWay = () => {
    return (

        <div className='grid md:grid-cols-3 lg:grid-cols-3 gap-6'>
            {
                cardsData.map(cards => (
                    <div className='space-y-10 relative bg-gray-300 p-6 rounded-2xl'>
                        <div>
                            <div className='absolute top-5 right-5'>
                                <div className='flex justify-center items-center'>
                                    <div className='w-10 h-10 px-2 py-2 text-white inline-flex bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full justify-center items-center'>0{cards.id}</div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-6 bg-gray-300 rounded-2xl'>
                            <div className='flex justify-center items-center'>
                                <div className='px-6 py-6 inline-flex bg-linear-to-r from-[#4F39F6]/10 to-[#9514FA]/10 rounded-full justify-center items-center'>
                                    <img src={cards.image} />
                                </div>
                            </div>
                            <div className='flex flex-col gap-8 justify-center item-center'>
                                <h2 className='text-2xl font-bold text-center'>{cards.title}</h2>
                                <p className='font-normal leading-6 text-center'>{cards.description}</p>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div >

    );
};

export default StartedWay;
