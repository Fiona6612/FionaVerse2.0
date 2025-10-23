
import React from 'react';
import { useData } from '../context/DataContext';
import ImageUploader from '../components/ImageUploader';
import { FamilyMember } from '../types';

const FamilyMemberNode: React.FC<{ memberKey: string; member: FamilyMember; onUpdate: (key: string, name: string, image: string | null) => void; }> = ({ memberKey, member, onUpdate }) => {
    return (
        <div className="flex flex-col items-center space-y-2">
            <ImageUploader onImageUpload={(base64) => onUpdate(memberKey, member.name, base64)}>
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-300 flex items-center justify-center hover:border-pink-500 transition-all bg-black/20">
                    {member.image ? (
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover rounded-full" />
                    ) : (
                        <span className="text-xs text-center text-gray-400">Upload Photo</span>
                    )}
                </div>
            </ImageUploader>
            <input 
                type="text"
                value={member.name}
                onChange={(e) => onUpdate(memberKey, e.target.value, member.image)}
                className="bg-transparent text-white text-center w-28 border-b border-gray-600 focus:outline-none focus:border-cyan-400 p-1"
            />
        </div>
    );
};

const AboutPage: React.FC = () => {
    const { data, setData } = useData();

    const handleDetailChange = (key: string, value: string) => {
        setData(prev => ({
            ...prev,
            about: {
                ...prev.about,
                details: { ...prev.about.details, [key]: value }
            }
        }));
    };

    const handleImageUpload = (base64: string) => {
        setData(prev => ({
            ...prev,
            about: { ...prev.about, image: base64 }
        }));
    };

    const handleFamilyUpdate = (key: string, name: string, image: string | null) => {
        setData(prev => ({
            ...prev,
            about: {
                ...prev.about,
                familyTree: {
                    ...prev.about.familyTree,
                    [key]: { name, image }
                }
            }
        }));
    };

    return (
        <div className="space-y-12">
            <header className="text-center">
                <h1 className="text-5xl md:text-6xl font-display text-white mb-4">All About Me</h1>
            </header>

            <div className="glassmorphism p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                     <ImageUploader onImageUpload={handleImageUpload}>
                        <div className="relative aspect-square group rounded-full overflow-hidden border-2 border-dashed border-purple-400 hover:border-pink-500 transition-all">
                          {data.about.image ? (
                            <img src={data.about.image} alt="About Me" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-black/30 flex items-center justify-center">
                              <span className="text-gray-300">Upload Photo</span>
                            </div>
                          )}
                        </div>
                    </ImageUploader>
                </div>
                <div className="md:col-span-2 space-y-4">
                    {Object.entries(data.about.details).map(([key, value], index) => (
                        <div key={key} className={`flex flex-col sm:flex-row sm:items-center gap-4 ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}>
                            <label className="sm:w-1/3 font-semibold text-cyan-200 text-right">{key}:</label>
                            <input
                                type="text"
                                value={value}
                                onChange={(e) => handleDetailChange(key, e.target.value)}
                                className="sm:w-2/3 bg-transparent border-b-2 border-gray-500 focus:border-pink-400 focus:outline-none text-white p-2"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="glassmorphism p-8">
                <h2 className="text-3xl font-display text-white text-center mb-8">Fiona's Lifelines</h2>
                <div className="space-y-8 flex flex-col items-center">
                    {/* Grandparents */}
                    <div className="flex gap-8 md:gap-16">
                        <FamilyMemberNode memberKey="grandmother1" member={data.about.familyTree.grandmother1} onUpdate={handleFamilyUpdate} />
                        <FamilyMemberNode memberKey="grandfather1" member={data.about.familyTree.grandfather1} onUpdate={handleFamilyUpdate} />
                    </div>

                    {/* Parents & Aunt/Uncle */}
                    <div className="w-full flex justify-center gap-8 md:gap-32">
                        <div className="flex gap-8">
                            <FamilyMemberNode memberKey="father" member={data.about.familyTree.father} onUpdate={handleFamilyUpdate} />
                            <FamilyMemberNode memberKey="mother" member={data.about.familyTree.mother} onUpdate={handleFamilyUpdate} />
                        </div>
                         <div className="flex gap-8">
                            <FamilyMemberNode memberKey="uncle" member={data.about.familyTree.uncle} onUpdate={handleFamilyUpdate} />
                            <FamilyMemberNode memberKey="aunt" member={data.about.familyTree.aunt} onUpdate={handleFamilyUpdate} />
                        </div>
                    </div>

                    {/* Siblings & Me */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 items-center">
                        <FamilyMemberNode memberKey="brother1" member={data.about.familyTree.brother1} onUpdate={handleFamilyUpdate} />
                         <FamilyMemberNode memberKey="brother2" member={data.about.familyTree.brother2} onUpdate={handleFamilyUpdate} />
                        <FamilyMemberNode memberKey="sister1" member={data.about.familyTree.sister1} onUpdate={handleFamilyUpdate} />
                        <div className="transform scale-125 mx-4">
                            <FamilyMemberNode memberKey="me" member={data.about.familyTree.me} onUpdate={handleFamilyUpdate} />
                        </div>
                        <FamilyMemberNode memberKey="sister2" member={data.about.familyTree.sister2} onUpdate={handleFamilyUpdate} />
                        <FamilyMemberNode memberKey="sister3" member={data.about.familyTree.sister3} onUpdate={handleFamilyUpdate} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
