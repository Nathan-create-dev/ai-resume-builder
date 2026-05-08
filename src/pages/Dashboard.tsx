import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { resumes } from '../lib/api';

const Dashboard = () => {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const response = await resumes.list();
                setList(response.data);
            } catch (err) {
                console.error('Failed to fetch resumes', err);
                if (localStorage.getItem('token') === null) {
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchResumes();
    }, [navigate]);

    const handleCreate = async () => {
        const title = prompt('Enter resume title:');
        if (!title) return;
        try {
            const response = await resumes.create({ title });
            navigate(`/editor/${response.data.id}`);
        } catch (err) {
            alert('Failed to create resume');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold text-indigo-600">ResuMAI</Link>
                    <div className="flex items-center space-x-4">
                        <button onClick={handleLogout} className="text-gray-600 hover:text-indigo-600">Logout</button>
                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">U</div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Your Resumes</h1>
                    <button onClick={handleCreate} className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
                        Create New Resume
                    </button>
                </div>

                {list.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg">You don't have any resumes yet.</p>
                        <button onClick={handleCreate} className="mt-4 text-indigo-600 font-medium hover:underline">Create your first resume</button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-6">
                        {list.map((resume: any) => (
                            <div key={resume.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
                                <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                                    Resume Preview
                                </div>
                                <h3 className="text-lg font-bold mb-1">{resume.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">Last modified: {new Date(resume.updated_at || resume.created_at).toLocaleDateString()}</p>
                                <div className="flex space-x-3">
                                    <Link to={`/editor/${resume.id}`} className="text-indigo-600 hover:underline font-medium text-sm">Edit</Link>
                                    <button className="text-gray-400 hover:text-red-500 font-medium text-sm">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
