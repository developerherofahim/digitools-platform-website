import { Check } from 'lucide-react';
import React from 'react';

const PlanCard = ({ plan }) => {

    console.log(plan)

    return (
        <div className={`card w-96 ${plan.tag === 'Most Popular' ? 'bg-linear-to-r from-[#4F39F6] to-[#9514FA]' : 'bg-base-100'} shadow-sm h-full flex-1 rounded-2xl relative`}>
            {plan.tag === 'Most Popular' && (
                <span className="badge text-[14px] badge-warning rounded-full absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    {plan.tag}
                </span>
            )}
            <div className="card-body flex flex-col h-full gap-6">
                <div className="flex flex-col gap-4">
                    <h2 className={`text-2xl font-bold ${plan.tag === 'Most Popular' ? 'text-white' : ''} `}>{plan.name}</h2>
                    <p className={`${plan.tag === 'Most Popular' ? 'text-white' : ''}`}>{plan.description}</p>
                    <span className={`text-xl ${plan.tag === 'Most Popular' ? 'text-white' : ''} `}>${plan.price}/{plan.billing}</span>
                </div>
                <ul className="flex flex-col text-xs">
                    <li className='flex gap-2'>
                        <Check className={`${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#30B868]'}`} />
                        <span className={`text-[16px] font-medium ${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#627382]'}`}>{plan.features[0]}</span>
                    </li>
                    <li className='flex gap-2'>
                        <Check className={`${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#30B868]'}`} />
                        <span className={`text-[16px] font-medium ${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#627382]'}`} >{plan.features[1]}</span>
                    </li>
                    <li className='flex gap-2'>
                        <Check className={`${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#30B868]'}`} />
                        <span className={`text-[16px] font-medium ${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#627382]'}`} >{plan.features[2]}</span>
                    </li>
                    <li className='flex gap-2'>
                        <Check className={`${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#30B868]'}`} />
                        <span className={`text-[16px] font-medium ${plan.tag === 'Most Popular' ? 'text-white' : 'text-[#627382]'}`} >{plan.features[3]}</span>
                    </li>
                </ul>
                <div>
                    <button className={`btn btn-block rounded-full ${plan.tag === 'Most Popular' ? 'bg-white text-[#9514FA]' : 'bg-linear-to-r from-[#4F39F6] to-[#9514FA] text-white'}`}>{plan.buttonText}</button>
                </div>
            </div>
        </div>
    );
};

export default PlanCard;