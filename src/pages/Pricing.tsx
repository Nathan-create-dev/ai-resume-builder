import React from 'react';
import { Link } from 'react-router-dom';

const plans = [
    { name: 'Free', price: '-bash', features: ['1 Resume', 'AI Generation (limited)', 'PDF Download'], cta: 'Get Started', highlighted: false },
    { name: 'Pro', price: '2', features: ['Unlimited Resumes', 'Full AI Optimization', 'Multiple Templates', 'Priority Support'], cta: 'Go Pro', highlighted: true },
    { name: 'Team', price: '9', features: ['Everything in Pro', 'Collaborative Editing', 'Team Dashboards', 'API Access'], cta: 'Contact Sales', highlighted: false },
];

const Pricing = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold text-indigo-600">ResuMAI</Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
                <p className="text-xl text-gray-600 mb-16">Invest in your career with the right tools.</p>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map(plan => (
                        <div key={plan.name} className={`bg-white p-10 rounded-2xl border ${plan.highlighted ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-gray-200'} shadow-sm flex flex-col`}>
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="text-4xl font-bold mb-6">{plan.price}<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                            <ul className="text-left space-y-4 mb-10 flex-grow">
                                {plan.features.map(f => (
                                    <li key={f} className="flex items-center text-gray-600">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-3 rounded-xl font-bold transition ${plan.highlighted ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Pricing;
