import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { resumes } from '../lib/api';

const ResumeEditor = () => {
    const { id } = useParams();
    const [resume, setResume] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [promptText, setPromptText] = useState('');
    const [newSkill, setNewSkill] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const response = await resumes.get(id!);
                let data = response.data;
                if (data.content) {
                   try {
                       data.content = typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
                   } catch(e) {
                       console.error("Error parsing content", e);
                       data.content = { summary: '', experience: [], education: [], skills: [] };
                   }
                } else {
                    data.content = { summary: '', experience: [], education: [], skills: [] };
                }
                setResume(data);
            } catch (err) {
                console.error('Failed to fetch resume', err);
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchResume();
    }, [id, navigate]);

    const handleSave = async () => {
        try {
            await resumes.update(id!, { title: resume.title, content: resume.content });
            alert('Saved successfully!');
        } catch (err) {
            alert('Failed to save');
        }
    };

    const handleGenerate = async () => {
        if (!promptText) return alert('Please enter a prompt');
        setGenerating(true);
        try {
            const response = await resumes.generate(id!, promptText);
            setResume({ ...resume, content: response.data.content });
            alert('Generated successfully!');
        } catch (err) {
            alert('AI generation failed');
        } finally {
            setGenerating(false);
        }
    };

    const updateContent = (key: string, value: any) => {
        setResume({
            ...resume,
            content: {
                ...resume.content,
                [key]: value
            }
        });
    };

    const addExperience = () => {
        const exp = [...(resume.content.experience || []), { role: '', company: '', duration: '', description: '' }];
        updateContent('experience', exp);
    };

    const updateExperience = (index: number, field: string, value: string) => {
        const exp = [...resume.content.experience];
        exp[index] = { ...exp[index], [field]: value };
        updateContent('experience', exp);
    };

    const removeExperience = (index: number) => {
        const exp = resume.content.experience.filter((_: any, i: number) => i !== index);
        updateContent('experience', exp);
    };

    const addEducation = () => {
        const edu = [...(resume.content.education || []), { degree: '', school: '', duration: '' }];
        updateContent('education', edu);
    };

    const updateEducation = (index: number, field: string, value: string) => {
        const edu = [...resume.content.education];
        edu[index] = { ...edu[index], [field]: value };
        updateContent('education', edu);
    };

    const removeEducation = (index: number) => {
        const edu = resume.content.education.filter((_: any, i: number) => i !== index);
        updateContent('education', edu);
    };

    const addSkill = () => {
        if (!newSkill) return;
        const skills = [...(resume.content.skills || []), newSkill];
        updateContent('skills', skills);
        setNewSkill('');
    };

    const removeSkill = (index: number) => {
        const skills = resume.content.skills.filter((_: any, i: number) => i !== index);
        updateContent('skills', skills);
    };

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    const content = resume.content || {};

    return (
        <div className="h-screen flex flex-col bg-gray-100">
            <nav id="editor-nav" className="bg-white border-b border-gray-200 px-4 py-2 flex justify-between items-center print:hidden">
                <div className="flex items-center space-x-4">
                    <Link to="/dashboard" className="text-gray-500 hover:text-indigo-600 transition">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </Link>
                    <input 
                        type="text" 
                        className="font-bold text-lg text-gray-800 bg-transparent border-none focus:ring-0" 
                        value={resume.title}
                        onChange={(e) => setResume({ ...resume, title: e.target.value })}
                    />
                </div>
                <div className="flex items-center space-x-3">
                    <button onClick={handleSave} className="text-gray-600 font-medium hover:text-indigo-600">Save</button>
                    <button onClick={() => window.print()} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">Download PDF</button>
                </div>
            </nav>

            <div className="flex-grow flex overflow-hidden print:overflow-visible print:block">
                {/* Sidebar Form */}
                <aside id="editor-sidebar" className="w-1/3 bg-white border-r border-gray-200 overflow-y-auto p-6 print:hidden">
                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-4">AI Content Generator</h2>
                        <textarea 
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm h-24 mb-3"
                            placeholder="Describe your role, skills, and achievements..."
                            value={promptText}
                            onChange={(e) => setPromptText(e.target.value)}
                        ></textarea>
                        <button 
                            onClick={handleGenerate}
                            disabled={generating}
                            className="w-full bg-indigo-50 text-indigo-600 py-2 rounded-lg font-bold hover:bg-indigo-100 transition disabled:opacity-50"
                        >
                            {generating ? 'Generating...' : '✨ Generate with AI'}
                        </button>
                    </div>

                    <hr className="mb-8" />

                    <h2 className="text-xl font-bold mb-6">Personal Info</h2>
                    <div className="space-y-4 mb-10">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
                            <textarea 
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm h-32"
                                value={content.summary || ''}
                                onChange={(e) => updateContent('summary', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Experience</h2>
                        <button onClick={addExperience} className="text-indigo-600 text-sm font-bold">+ Add</button>
                    </div>
                    {content.experience?.map((exp: any, index: number) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-4 relative group">
                            <button onClick={() => removeExperience(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition">×</button>
                            <div className="space-y-3">
                                <input 
                                    type="text" 
                                    placeholder="Role" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-sm font-bold"
                                    value={exp.role || exp.title || ''}
                                    onChange={(e) => updateExperience(index, 'role', e.target.value)}
                                />
                                <input 
                                    type="text" 
                                    placeholder="Company" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-sm"
                                    value={exp.company || ''}
                                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                                />
                                <input 
                                    type="text" 
                                    placeholder="Duration (e.g. 2020 - Present)" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-xs text-gray-500"
                                    value={exp.duration || exp.years || ''}
                                    onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                                />
                                <textarea 
                                    placeholder="Description" 
                                    className="w-full bg-transparent border border-gray-200 rounded p-2 focus:border-indigo-600 outline-none text-xs h-20"
                                    value={exp.description || ''}
                                    onChange={(e) => updateExperience(index, 'description', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}

                    <div className="flex justify-between items-center mb-6 mt-10">
                        <h2 className="text-xl font-bold">Education</h2>
                        <button onClick={addEducation} className="text-indigo-600 text-sm font-bold">+ Add</button>
                    </div>
                    {content.education?.map((edu: any, index: number) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-4 relative group">
                             <button onClick={() => removeEducation(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition">×</button>
                             <div className="space-y-3">
                                <input 
                                    type="text" 
                                    placeholder="Degree" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-sm font-bold"
                                    value={edu.degree || ''}
                                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                                />
                                <input 
                                    type="text" 
                                    placeholder="School" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-sm"
                                    value={edu.school || edu.institution || ''}
                                    onChange={(e) => updateEducation(index, 'school', e.target.value)}
                                />
                                <input 
                                    type="text" 
                                    placeholder="Duration" 
                                    className="w-full bg-transparent border-b border-gray-200 focus:border-indigo-600 outline-none text-xs text-gray-500"
                                    value={edu.duration || edu.year || ''}
                                    onChange={(e) => updateEducation(index, 'duration', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}

                    <h2 className="text-xl font-bold mb-6 mt-10">Skills</h2>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {content.skills?.map((skill: string, index: number) => (
                            <span key={index} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded flex items-center">
                                {skill}
                                <button onClick={() => removeSkill(index)} className="ml-1 hover:text-indigo-900">×</button>
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            placeholder="Add skill..." 
                            className="border border-gray-300 rounded px-2 py-1 text-sm flex-grow" 
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                        />
                        <button onClick={addSkill} className="bg-indigo-600 text-white px-3 py-1 rounded text-sm font-medium">Add</button>
                    </div>
                </aside>

                {/* Resume Preview */}
                <main className="flex-grow bg-gray-500 p-8 overflow-y-auto flex justify-center">
                    <div className="bg-white w-[21cm] h-fit min-h-[29.7cm] shadow-2xl p-12 text-gray-800">
                        <div className="text-center mb-8">
                            <h1 className="text-4xl font-bold uppercase tracking-widest mb-2">
                                {localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).email.split('@')[0].toUpperCase() : 'YOUR NAME'}
                            </h1>
                            <p className="text-gray-600">{localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).email : 'email@example.com'}</p>
                        </div>

                        {content.summary && (
                            <section className="mb-8 text-sm leading-relaxed">
                                <h2 className="text-lg font-bold border-b border-gray-300 mb-3 pb-1 uppercase tracking-wider text-indigo-600">Professional Summary</h2>
                                <p>{content.summary}</p>
                            </section>
                        )}

                        {content.experience && content.experience.length > 0 && (
                            <section className="mb-8">
                                <h2 className="text-lg font-bold border-b border-gray-300 mb-4 pb-1 uppercase tracking-wider text-indigo-600">Work Experience</h2>
                                {content.experience.map((exp: any, index: number) => (
                                    <div key={index} className="mb-6">
                                        <div className="flex justify-between font-bold text-sm">
                                            <span>{exp.role || exp.title}</span>
                                            <span>{exp.duration || exp.years}</span>
                                        </div>
                                        <div className="italic text-sm mb-2 text-gray-700">{exp.company}</div>
                                        {exp.description && (
                                            <p className="text-xs text-gray-600 whitespace-pre-wrap">{exp.description}</p>
                                        )}
                                        {exp.responsibilities && Array.isArray(exp.responsibilities) && (
                                            <ul className="list-disc list-inside text-xs text-gray-600 space-y-1 mt-1">
                                                {exp.responsibilities.map((res: string, i: number) => (
                                                    <li key={i}>{res}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </section>
                        )}

                        {content.education && content.education.length > 0 && (
                            <section className="mb-8">
                                <h2 className="text-lg font-bold border-b border-gray-300 mb-3 pb-1 uppercase tracking-wider text-indigo-600">Education</h2>
                                {content.education.map((edu: any, index: number) => (
                                    <div key={index} className="mb-4">
                                        <div className="flex justify-between font-bold text-sm">
                                            <span>{edu.degree}</span>
                                            <span>{edu.duration || edu.year}</span>
                                        </div>
                                        <div className="italic text-sm text-gray-700">{edu.school || edu.institution}</div>
                                    </div>
                                ))}
                            </section>
                        )}

                        {content.skills && content.skills.length > 0 && (
                            <section className="mb-8">
                                <h2 className="text-lg font-bold border-b border-gray-300 mb-3 pb-1 uppercase tracking-wider text-indigo-600">Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {content.skills.map((skill: string, index: number) => (
                                        <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">{skill}</span>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ResumeEditor;
