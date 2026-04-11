import React, { use } from 'react';
import PlanCard from '../PlanCard/PlanCard';


const PricingCard = ({promisePriceCard}) => {

    const plans = use(promisePriceCard)
    console.log(plans);
    return (
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {
               plans.map((plan,index) => <PlanCard key={index} plan={plan}></PlanCard>)
            }
        </div>
    );
};

export default PricingCard;