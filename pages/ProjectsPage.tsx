
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Project } from '../types';
import ImageUploader from '../components/ImageUploader';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';

const ProjectModal: React.FC<{ project: Partial<Project> | null, onSave: (project: Project) => void, onClose: () => void }> = ({ project, onSave, onClose }) => {
    const [current, setCurrent] = useState<Partial<Project>>(project || { title: '', caption: '', link: '', tags: '' });

    const handleSave = () => {
        if (current.title && current.link) {
            onSave({
                id: current.id || new Date().toISOString(),
                ...current,
            } as Project);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="glassmorphism w-full max-w-lg p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-2xl font-display text-white">{project?.id ? 'Edit' : 'Add'} Project</h2>
                <ImageUploader onImageUpload={(img) => setCurrent(p => ({ ...p, image: img }))}>
                    <div className="w-full h-48 border-2 border-dashed flex items-center justify-center rounded-md bg-black/20 text-gray-400">
                        {current.image ? <img src={current.image} className="w-full h-full object-contain" alt="Project Preview"/> : 'Upload Image (Optional)'}
                    </div>
                </ImageUploader>
                <input type="text" placeholder="Project Title" value={current.title || ''} onChange={(e) => setCurrent(p => ({ ...p, title: e.target.value }))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500" required />
                <textarea placeholder="Description" value={current.caption || ''} onChange={(e) => setCurrent(p => ({ ...p, caption: e.target.value }))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500 h-24" />
                <input type="url" placeholder="Project Link" value={current.link || ''} onChange={(e) => setCurrent(p => ({ ...p, link: e.target.value }))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500" required />
                <input type="text" placeholder="Tags (comma-separated)" value={current.tags || ''} onChange={(e) => setCurrent(p => ({ ...p, tags: e.target.value }))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500" />
                <div className="flex justify-end gap-4">
                    <button onClick={onClose} className="holographic-btn py-2 px-4 rounded-md">Cancel</button>
                    <button onClick={handleSave} className="holographic-btn py-2 px-4 rounded-md bg-cyan-500/50">Save</button>
                </div>
            </div>
        </div>
    );
};

const ProjectsPage: React.FC = () => {
    const { data, setData } = useData();
    const [editing, setEditing] = useState<Partial<Project> | null>(null);

    const handleSave = (project: Project) => {
        const exists = data.projects.some(p => p.id === project.id);
        const projects = exists
            ? data.projects.map(p => p.id === project.id ? project : p)
            : [...data.projects, project];
        setData(p => ({ ...p, projects }));
        setEditing(null);
    };

    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            setData(p => ({ ...p, projects: p.projects.filter(p => p.id !== id) }));
        }
    };
    
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <h1 className="text-5xl md:text-6xl font-display text-white">My Projects</h1>
                <button onClick={() => setEditing({})} className="holographic-btn p-3 rounded-full flex items-center gap-2">
                    <Plus /> <span className="hidden md:inline">Add Project</span>
                </button>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.projects.map(proj => (
                    <div key={proj.id} className="glassmorphism p-6 flex flex-col group">
                        {proj.image && (
                            <img src={proj.image} alt={proj.title} className="w-full h-40 object-cover rounded-md mb-4"/>
                        )}
                        <h3 className="text-2xl font-bold text-white font-display">{proj.title}</h3>
                        <p className="text-gray-300 mt-2 flex-grow">{proj.caption}</p>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {proj.tags?.split(',').map(tag => tag.trim() && <span key={tag} className="bg-cyan-900/50 text-cyan-200 text-xs px-2 py-1 rounded-full">{tag.trim()}</span>)}
                        </div>
                        <div className="flex justify-between items-center mt-6">
                           <a href={proj.link} target="_blank" rel="noopener noreferrer" className="holographic-btn py-2 px-4 rounded-lg text-white font-semibold flex items-center gap-2">
                                View Project <ExternalLink size={16}/>
                            </a>
                             <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => setEditing(proj)} className="bg-cyan-500/50 p-2 rounded-full"><Edit size={16}/></button>
                                <button onClick={() => handleDelete(proj.id)} className="bg-pink-500/50 p-2 rounded-full"><Trash2 size={16}/></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {editing && <ProjectModal project={editing} onSave={handleSave} onClose={() => setEditing(null)} />}
        </div>
    );
};

export default ProjectsPage;
