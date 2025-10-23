
import React, { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import ImageUploader from '../components/ImageUploader';
import { generateIntro } from '../services/geminiService';
import { Youtube } from 'lucide-react';

const HomePage: React.FC = () => {
  const { data, setData } = useData();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchIntro = async () => {
      if (!data.home.description) {
        setIsLoading(true);
        const introText = await generateIntro();
        setData(prev => ({
          ...prev,
          home: { ...prev.home, description: introText },
        }));
        setIsLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchIntro();
  }, []);

  const handleUpdate = <K extends keyof typeof data.home,>(key: K, value: (typeof data.home)[K]) => {
    setData(prev => ({
      ...prev,
      home: { ...prev.home, [key]: value },
    }));
  };

  const handleImageUpload = (base64: string) => {
    handleUpdate('introImage', base64);
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      <header className="text-center">
        <h1 className="text-5xl md:text-6xl font-display text-white mb-4">Welcome to My Universe</h1>
        <p className="text-lg text-cyan-200">Where ideas take flight and stories unfold.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center glassmorphism p-8">
        <div className="lg:col-span-2">
          <ImageUploader onImageUpload={handleImageUpload}>
            <div className="relative aspect-w-3 aspect-h-4 group rounded-lg overflow-hidden border-2 border-dashed border-purple-400 hover:border-pink-500 transition-all">
              {data.home.introImage ? (
                <img src={data.home.introImage} alt="Intro" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-black/30 flex items-center justify-center">
                  <span className="text-gray-300">Upload Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white text-lg">Change Image</p>
              </div>
            </div>
          </ImageUploader>
        </div>
        <div className="lg:col-span-3 space-y-6">
          {isLoading ? (
            <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                <div className="h-4 bg-gray-600 rounded w-full"></div>
                <div className="h-4 bg-gray-600 rounded w-5/6"></div>
            </div>
          ) : (
            <textarea
              value={data.home.description}
              onChange={(e) => handleUpdate('description', e.target.value)}
              className="w-full h-40 bg-transparent text-gray-200 text-lg leading-relaxed p-2 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded-md"
              placeholder="Your introduction goes here..."
            />
          )}
          <div className="border-l-4 border-cyan-400 pl-4">
            <input 
              type="text"
              value={data.home.quote}
              onChange={(e) => handleUpdate('quote', e.target.value)}
              className="w-full bg-transparent text-xl italic text-white focus:outline-none"
              placeholder="Your favorite quote..."
            />
          </div>
        </div>
      </div>

      <div className="glassmorphism p-8 space-y-4">
        <h2 className="text-3xl font-display text-white flex items-center gap-3">
          <Youtube className="text-red-500" size={32} />
          My YouTube Channel
        </h2>
        <p className="text-gray-300">Check out my latest videos and creative content!</p>
        <input 
          type="url"
          value={data.home.youtubeUrl}
          onChange={(e) => handleUpdate('youtubeUrl', e.target.value)}
          className="w-full bg-purple-900/50 p-3 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white"
          placeholder="https://youtube.com/channel/..."
        />
        {data.home.youtubeUrl && (
          <a href={data.home.youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 holographic-btn py-2 px-6 rounded-lg text-white font-semibold">
            Visit Channel
          </a>
        )}
      </div>

    </div>
  );
};

export default HomePage;
