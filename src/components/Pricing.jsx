import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  
  const plans = [
    {
      name: "Starter",
      monthlyPrice: 0,
      annualPrice: 0,
      description: "Perfect for trying out MindForge AI",
      features: ["1,000 AI generations/month", "Basic templates", "Email support", "3 projects"],
      popular: false
    },
    {
      name: "Professional",
      monthlyPrice: 29,
      annualPrice: 24,
      description: "For individuals and small teams",
      features: ["25,000 AI generations/month", "Premium templates", "Priority support", "Unlimited projects", "Custom brand voice", "API access"],
      popular: true
    },
    {
      name: "Enterprise",
      monthlyPrice: 99,
      annualPrice: 79,
      description: "For large teams and organizations",
      features: ["Unlimited AI generations", "Custom integrations", "Dedicated support", "Advanced analytics", "Team collaboration", "SOC 2 compliance"],
      popular: false
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Choose the plan that scales with your needs. No hidden fees, no surprises.
          </p>
          
          {/* Toggle */}
          <div className="inline-flex items-center p-1 bg-white rounded-full shadow-lg">
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all ${!isAnnual ? 'bg-purple-600 text-white' : 'text-gray-600'}`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              className={`px-6 py-3 rounded-full font-semibold transition-all ${isAnnual ? 'bg-purple-600 text-white' : 'text-gray-600'}`}
              onClick={() => setIsAnnual(true)}
            >
              Annual
              <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-3xl bg-white shadow-lg transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-purple-500 scale-105' : 'hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="flex items-center justify-center mb-2">
                  <span className="text-5xl font-bold text-gray-900">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 px-6 rounded-full font-semibold transition-all duration-300 ${
                plan.popular 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-105' 
                  : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}>
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;