
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Album, GalleryImage, FrameType } from '../types';
import ImageUploader from '../components/ImageUploader';
import { Plus, Edit, Trash2, Folder, Image as ImageIcon, Music, Music2 } from 'lucide-react';

const frames: FrameType[] = ['square', 'rectangle', 'circle', 'star', 'polaroid'];
const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; // Placeholder music

const FrameWrapper: React.FC<{ frame: FrameType; children: React.ReactNode; className?: string }> = ({ frame, children, className }) => {
    const baseClasses = `p-2 bg-black/20 transition-all duration-300 ${className}`;
    switch (frame) {
        case 'circle': return <div className={`${baseClasses} rounded-full aspect-square`}>{children}</div>;
        case 'star': return <div className={`${baseClasses} aspect-square`} style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}>{children}</div>;
        case 'polaroid': return <div className="bg-white p-2 pb-8 shadow-lg aspect-[3/4]">{children}<div className="h-6"></div></div>;
        case 'rectangle': return <div className={`${baseClasses} w-full aspect-[4/3]`}>{children}</div>;
        default: return <div className={`${baseClasses} aspect-square`}>{children}</div>;
    }
};

const ImageModal: React.FC<{ onSave: (image: GalleryImage) => void; onClose: () => void; image?: GalleryImage }> = ({ onSave, onClose, image }) => {
    const [current, setCurrent] = useState<Partial<GalleryImage>>(image || { caption: '', frame: 'square' });

    const handleSave = () => {
        if (current.url) {
            onSave({ id: current.id || Date.now().toString(), ...current } as GalleryImage);
        }
    };
    
    return (
      <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="glassmorphism w-full max-w-md p-6 space-y-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-display text-white">{image ? 'Edit' : 'Add'} Image</h2>
            <ImageUploader onImageUpload={url => setCurrent(p => ({ ...p, url }))}>
                <div className="w-full h-40 border-2 border-dashed flex items-center justify-center rounded-md bg-black/20 text-gray-400">
                    {current.url ? <img src={current.url} className="w-full h-full object-contain"/> : 'Upload Image'}
                </div>
            </ImageUploader>
            <input type="text" placeholder="Caption" value={current.caption || ''} onChange={e => setCurrent(p => ({ ...p, caption: e.target.value }))} className="w-full bg-transparent p-2 border-b focus:outline-none focus:border-pink-500"/>
            <div className="flex gap-2 mt-2">{frames.map(f => <button key={f} onClick={() => setCurrent(p => ({ ...p, frame: f }))} className={`capitalize p-2 rounded ${current.frame === f ? 'bg-pink-500' : 'bg-gray-700'}`}>{f}</button>)}</div>
            <div className="flex justify-end gap-4">
                <button onClick={onClose} className="holographic-btn py-2 px-4 rounded-md">Cancel</button>
                <button onClick={handleSave} className="holographic-btn py-2 px-4 rounded-md bg-cyan-500/50">Save</button>
            </div>
        </div>
      </div>
    );
};

const GalleryPage: React.FC = () => {
    const { data, setData } = useData();
    const [addingImageTo, setAddingImageTo] = useState<string | null | 'individual'>(null);
    const audioRef = React.useRef<HTMLAudioElement>(null);

    const handleToggleMusic = () => {
        const musicOn = !data.gallery.backgroundMusic;
        setData(p => ({ ...p, gallery: { ...p.gallery, backgroundMusic: musicOn }}));
        if(musicOn) audioRef.current?.play();
        else audioRef.current?.pause();
    };

    const handleCreateAlbum = () => {
        const title = prompt("Enter album title:");
        if (title) {
            const newAlbum: Album = { id: Date.now().toString(), title, images: [] };
            setData(p => ({ ...p, gallery: { ...p.gallery, albums: [...p.gallery.albums, newAlbum] } }));
        }
    };

    const handleDeleteAlbum = (id: string) => {
        if(confirm('Delete this album and all its images?')) {
            setData(p => ({ ...p, gallery: { ...p.gallery, albums: p.gallery.albums.filter(a => a.id !== id) }}));
        }
    };

    const handleSaveImage = (image: GalleryImage) => {
        if (addingImageTo === 'individual') {
            setData(p => ({...p, gallery: {...p.gallery, individualImages: [...p.gallery.individualImages, image]}}));
        } else if (addingImageTo) {
            const albums = data.gallery.albums.map(a => 
                a.id === addingImageTo ? { ...a, images: [...a.images, image] } : a
            );
            setData(p => ({...p, gallery: {...p.gallery, albums}}));
        }
        setAddingImageTo(null);
    };

    const handleDeleteImage = (albumId: string | 'individual', imageId: string) => {
        if(!confirm('Delete this image?')) return;
        if(albumId === 'individual') {
            setData(p => ({...p, gallery: {...p.gallery, individualImages: p.gallery.individualImages.filter(i => i.id !== imageId)}}));
        } else {
             const albums = data.gallery.albums.map(a => 
                a.id === albumId ? { ...a, images: a.images.filter(i => i.id !== imageId) } : a
            );
            setData(p => ({...p, gallery: {...p.gallery, albums}}));
        }
    }

    return (
        <div className="space-y-8">
             <audio ref={audioRef} src={audioUrl} loop />
            {addingImageTo && <ImageModal onClose={() => setAddingImageTo(null)} onSave={handleSaveImage}/>}
            <header className="flex flex-wrap justify-between items-center gap-4">
                <h1 className="text-5xl md:text-6xl font-display text-white">Gallery & Memories</h1>
                <div className="flex gap-2">
                    <button onClick={handleToggleMusic} className="holographic-btn p-3 rounded-full">{data.gallery.backgroundMusic ? <Music2/> : <Music/>}</button>
                    <button onClick={handleCreateAlbum} className="holographic-btn p-3 rounded-full flex items-center gap-2"><Folder/> <span className="hidden md:inline">New Album</span></button>
                    <button onClick={() => setAddingImageTo('individual')} className="holographic-btn p-3 rounded-full flex items-center gap-2"><ImageIcon/> <span className="hidden md:inline">Add Image</span></button>
                </div>
            </header>
            
            {data.gallery.albums.map(album => (
                <div key={album.id} className="glassmorphism p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-3xl font-display text-white">{album.title}</h2>
                        <div className="flex gap-2">
                            <button onClick={() => setAddingImageTo(album.id)} className="holographic-btn p-2 rounded-full"><Plus size={16}/></button>
                            <button onClick={() => handleDeleteAlbum(album.id)} className="holographic-btn p-2 rounded-full"><Trash2 size={16}/></button>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {album.images.map(img => (
                            <div key={img.id} className="relative group">
                                <FrameWrapper frame={img.frame}><img src={img.url} className="w-full h-full object-cover"/></FrameWrapper>
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                                    <p className="text-xs text-white">{img.caption}</p>
                                    <button onClick={() => handleDeleteImage(album.id, img.id)} className="absolute top-1 right-1 bg-red-500/50 p-1 rounded-full"><Trash2 size={12}/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

             <div className="glassmorphism p-6">
                <h2 className="text-3xl font-display text-white mb-4">Individual Photos</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                     {data.gallery.individualImages.map(img => (
                        <div key={img.id} className="relative group">
                            <FrameWrapper frame={img.frame}><img src={img.url} className="w-full h-full object-cover"/></FrameWrapper>
                             <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                                <p className="text-xs text-white">{img.caption}</p>
                                <button onClick={() => handleDeleteImage('individual', img.id)} className="absolute top-1 right-1 bg-red-500/50 p-1 rounded-full"><Trash2 size={12}/></button>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
        </div>
    );
};

export default GalleryPage;
