import React from 'react';
import Card from '../../UI/Card';

import writingIcon from '../../../assets/products/writing_2327400 1.png';
import designIcon from '../../../assets/products/design-tool.png';
import cameraIcon from '../../../assets/products/camera_8775444 1.png';
import operationIcon from '../../../assets/products/operation.png';
import portfolioIcon from '../../../assets/products/portfolio.png';
import socialIcon from '../../../assets/products/social-media.png';

const products = [
  {
    id: 1,
    name: "AI Writing Pro",
    description: "Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.",
    price: 29,
    period: "monthly",
    tag: "Best Seller",
    tagType: "best-seller",
    features: [
      "Unlimited AI generation",
      "50+ writing templates",
      "Grammar Checker"
    ],
    icon: writingIcon
  },
  {
    id: 2,
    name: "Design Templates Pack",
    description: "2000+ premium templates for social media, presentations, and marketing materials.",
    price: 49,
    period: "one-time",
    tag: "Popular",
    tagType: "popular",
    features: [
      "2000+ templates",
      "Monthly updates",
      "Commercial license"
    ],
    icon: designIcon
  },
  {
    id: 3,
    name: "Premium Stock Assets",
    description: "Access millions of royalty-free photos, videos, and graphics for your projects.",
    price: 19,
    period: "monthly",
    tag: "New",
    tagType: "new",
    features: [
      "10M+ assets",
      "Commercial use",
      "No attribution",
      "Tax support"
    ],
    icon: cameraIcon
  },
  {
    id: 4,
    name: "Automation Toolkit",
    description: "Automate repetitive tasks and streamline your workflow with powerful tools.",
    price: 79,
    period: "monthly",
    tag: "Popular",
    tagType: "popular",
    features: [
      "50+ automatons",
      "API access",
      "Custom workflows"
    ],
    icon: operationIcon
  },
  {
    id: 5,
    name: "Resume Builder Pro",
    description: "Create professional resumes and cover letters that land interviews.",
    price: 15,
    period: "one-time",
    tag: "New",
    tagType: "new",
    features: [
      "100+ templates",
      "ATS optimization",
      "Export to PDF"
    ],
    icon: portfolioIcon
  },
  {
    id: 6,
    name: "Social Media Content Kit",
    description: "Complete toolkit for creating engaging social media content across all platforms.",
    price: 39,
    period: "monthly",
    tag: "Best Seller",
    tagType: "best-seller",
    features: [
      "5000+ assets",
      "Scheduler included",
      "Analytics dashboard"
    ],
    icon: socialIcon
  }
];

const AllProduct = ({ cart,setCart, price, setPrice }) => {

    console.log(products)

    return (
        <div className='grid md:grid-cols-2 md:gap-3 lg:grid-cols-3 lg:gap-4 items-center mt-10'>
            {
                products.map((product) => {
                    return <Card  price={price} setPrice={setPrice} cart={cart} setCart={setCart} product={product}></Card>
                })
            }
        </div>
    );
};

export default AllProduct;