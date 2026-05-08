import React from 'react';
import { Link } from 'react-router-dom';

const templates = [
    { id: 'modern', name: 'Modern Professional', description: 'Clean, minimalist design for corporate roles.', image: 'https://via.placeholder.com/200x280?text=Modern' },
    { id: 'creative', name: 'Creative Bold', description: 'Make a statement with vibrant colors and unique layout.', image: 'https://via.placeholder.com/200x280?text=Creative' },
    { id: 'executive', name: 'Executive Suite', description: 'Classic design focused on leadership and results.', image: 'https://via.placeholder.com/200x280?text=Executive' },
];

const TemplateSelector = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <Link to="/dashboard" className="text-xl font-bold text-indigo-600">ResuMAI</Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h1 className="text-3xl font-bold mb-4">Choose a Template</h1>
                <p className="text-gray-600 mb-12">Select a design that fits your industry and career level.</p>

                <div className="grid md:grid-cols-3 gap-8">
                    {templates.map(template => (
                        <div key={template.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col">
                            <img src={template.image} alt={template.name} className="w-full h-64 object-cover rounded-lg mb-6 bg-gray-100" />
                            <h3 className="text-lg font-bold mb-2">{template.name}</h3>
                            <p className="text-sm text-gray-500 mb-6 flex-grow">{template.description}</p>
                            <Link to="/dashboard" className="bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                                Use This Template
                            </Link>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default TemplateSelector;
