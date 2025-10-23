import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import ImageUploader from '../components/ImageUploader';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const CORRECT_DOB = '2012-06-06';
const CORRECT_COLOR = 'black';
const CORRECT_PLAYSCHOOL = "mother's pride";
const CORRECT_COUNTRIES = ['china', 'singapore', 'norway', 'thailand', 'dubai'];

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [profileImage, setProfileImage] = useLocalStorage<string | null>('fionaVerse_loginImage', null);
  const [answers, setAnswers] = useState({ dob: '', color: '', playschool: '', country: '' });
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      answers.dob === CORRECT_DOB &&
      answers.color === CORRECT_COLOR &&
      answers.playschool.trim().toLowerCase() === CORRECT_PLAYSCHOOL &&
      CORRECT_COUNTRIES.includes(answers.country.trim().toLowerCase())
    ) {
      onLoginSuccess();
    } else {
      setError('One or more answers are incorrect. Please try again.');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-lg text-center glassmorphism p-8 space-y-6">
        <h1 className="text-5xl font-display text-white tracking-wider" style={{ textShadow: '0 0 10px var(--glow-pink)' }}>
          FionaVerse
        </h1>
        
        <ImageUploader onImageUpload={setProfileImage}>
            <div className="mx-auto w-48 h-48 rounded-full border-4 border-dashed border-cyan-300 flex items-center justify-center transition-all hover:border-pink-500 hover:scale-105"
                 style={{ boxShadow: '0 0 20px var(--glow-cyan) inset, 0 0 20px var(--glow-cyan)' }}>
                {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full rounded-full object-cover" />
                ) : (
                    <span className="text-gray-300">Upload Photo</span>
                )}
            </div>
        </ImageUploader>

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-cyan-200">Fiona's Date of Birth?</label>
              <input type="date" name="dob" value={answers.dob} onChange={handleInputChange} className="mt-1 block w-full bg-transparent border-b-2 border-gray-500 focus:border-pink-400 focus:outline-none text-white p-1" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-cyan-200">Her Favourite Colour?</label>
              <select name="color" value={answers.color} onChange={handleInputChange} className="mt-1 block w-full bg-purple-900/50 border-b-2 border-gray-500 focus:border-pink-400 focus:outline-none text-white p-1" required>
                <option value="">Select a color</option>
                <option value="white">White</option>
                <option value="black">Black</option>
                <option value="red">Red</option>
                <option value="yellow">Yellow</option>
                <option value="purple">Purple</option>
                <option value="pink">Pink</option>
                <option value="orange">Orange</option>
                <option value="blue">Blue</option>
                <option value="lavender">Lavender</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-cyan-200">Her Playschool Name?</label>
              <input type="text" name="playschool" value={answers.playschool} onChange={handleInputChange} className="mt-1 block w-full bg-transparent border-b-2 border-gray-500 focus:border-pink-400 focus:outline-none text-white p-1" required />
            </div>
             <div>
              <label className="block text-sm font-medium text-cyan-200">A Country She Visited?</label>
              <input type="text" name="country" value={answers.country} onChange={handleInputChange} className="mt-1 block w-full bg-transparent border-b-2 border-gray-500 focus:border-pink-400 focus:outline-none text-white p-1" placeholder="e.g., China" required />
            </div>
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button type="submit" className="w-full py-3 mt-4 text-lg font-bold text-white rounded-lg holographic-btn">
            Welcome to Fiona's Universe
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;