
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Achievement, FrameType } from '../types';
import ImageUploader from '../components/ImageUploader';
import { Plus, Edit, Trash2 } from 'lucide-react';

const frames: FrameType[] = ['square', 'rectangle', 'circle', 'star', 'polaroid'];

const FrameWrapper: React.FC<{ frame: FrameType, children: React.ReactNode, className?: string }> = ({ frame, children, className }) => {
    const baseClasses = `p-2 bg-black/20 transition-all duration-300 ${className}`;
    switch (frame) {
        case 'circle': return <div className={`${baseClasses} rounded-full`}>{children}</div>;
        case 'star': return <div className={`${baseClasses}`} style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}>{children}</div>;
        case 'polaroid': return <div className="bg-white p-2 pb-8 shadow-lg">{children}<div className="h-6"></div></div>;
        case 'rectangle': return <div className={`${baseClasses} w-full aspect-[4/3]`}>{children}</div>;
        default: return <div className={`${baseClasses} aspect-square`}>{children}</div>;
    }
};

const AchievementModal: React.FC<{ achievement: Partial<Achievement> | null, onSave: (achievement: Achievement) => void, onClose: () => void }> = ({ achievement, onSave, onClose }) => {
    const [current, setCurrent] = useState<Partial<Achievement>>(achievement || { title: '', caption: '', image: '', frame: 'square' });
    
    const handleSave = () => {
        if (current.image && current.title) {
            onSave({
                id: current.id || new Date().toISOString(),
                ...current,
            } as Achievement);
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="glassmorphism w-full max-w-lg p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-2xl font-display text-white">{achievement?.id ? 'Edit' : 'Add'} Achievement</h2>
                <ImageUploader onImageUpload={(img) => setCurrent(p => ({...p, image: img}))}>
                    <div className="w-full h-48 border-2 border-dashed flex items-center justify-center rounded-md bg-black/20 text-gray-400">
                        {current.image ? <img src={current.image} className="w-full h-full object-contain"/> : 'Upload Image'}
                    </div>
                </ImageUploader>
                <input type="text" placeholder="Title" value={current.title || ''} onChange={(e) => setCurrent(p => ({...p, title: e.target.value}))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500" />
                <textarea placeholder="Caption" value={current.caption || ''} onChange={(e) => setCurrent(p => ({...p, caption: e.target.value}))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500 h-24" />
                <div>
                    <label className="text-cyan-200">Frame Style</label>
                    <div className="flex gap-2 mt-2">
                        {frames.map(f => <button key={f} onClick={() => setCurrent(p => ({...p, frame: f}))} className={`capitalize p-2 rounded ${current.frame === f ? 'bg-pink-500' : 'bg-gray-700'}`}>{f}</button>)}
                    </div>
                </div>
                <div className="flex justify-end gap-4">
                    <button onClick={onClose} className="holographic-btn py-2 px-4 rounded-md">Cancel</button>
                    <button onClick={handleSave} className="holographic-btn py-2 px-4 rounded-md bg-cyan-500/50">Save</button>
                </div>
            </div>
        </div>
    );
};

const AchievementsPage: React.FC = () => {
    const { data, setData } = useData();
    const [editing, setEditing] = useState<Partial<Achievement> | null>(null);

    const handleSave = (achievement: Achievement) => {
        const exists = data.achievements.some(a => a.id === achievement.id);
        const achievements = exists
            ? data.achievements.map(a => a.id === achievement.id ? achievement : a)
            : [...data.achievements, achievement];
        setData(p => ({ ...p, achievements }));
        setEditing(null);
    };

    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure you want to delete this achievement?")) {
            setData(p => ({ ...p, achievements: p.achievements.filter(a => a.id !== id) }));
        }
    };
    
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <h1 className="text-5xl md:text-6xl font-display text-white">My Achievements</h1>
                <button onClick={() => setEditing({})} className="holographic-btn p-3 rounded-full flex items-center gap-2">
                    <Plus/> <span className="hidden md:inline">Add New</span>
                </button>
            </header>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.achievements.map(ach => (
                    <div key={ach.id} className="glassmorphism p-4 group relative">
                        <FrameWrapper frame={ach.frame}>
                            <img src={ach.image} alt={ach.title} className="w-full h-full object-cover" />
                        </FrameWrapper>
                        <div className="mt-4">
                            <h3 className="text-xl font-bold text-white">{ach.title}</h3>
                            <p className="text-gray-300 text-sm">{ach.caption}</p>
                        </div>
                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => setEditing(ach)} className="bg-cyan-500/50 p-2 rounded-full"><Edit size={16}/></button>
                            <button onClick={() => handleDelete(ach.id)} className="bg-pink-500/50 p-2 rounded-full"><Trash2 size={16}/></button>
                        </div>
                    </div>
                ))}
            </div>

            {editing && <AchievementModal achievement={editing} onSave={handleSave} onClose={() => setEditing(null)} />}
        </div>
    );
};

export default AchievementsPage;
