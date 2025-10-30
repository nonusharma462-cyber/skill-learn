
import React, { useState } from 'react';
import { Skill, Category } from '../../types';
import AddCategoryModal from './AddCategoryModal';

interface CourseManagementProps {
  skills: Skill[];
  categories: Category[];
  onCreateSkill: (skillData: Omit<Skill, 'id'>) => void;
  onAddCategory: (categoryName: string) => void;
}

const CourseManagement: React.FC<CourseManagementProps> = ({ skills, categories, onCreateSkill, onAddCategory }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [videoInputMethod, setVideoInputMethod] = useState<'upload' | 'link'>('upload');
  const [newSkill, setNewSkill] = useState({
    title: '',
    category: categories[0] || '',
    description: '',
    longDescription: '',
    videoUrl: '',
    challenge: '',
    coins: 10,
    thumbnailUrl: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewSkill(prev => ({ ...prev, [name]: name === 'coins' ? Number(value) : value }));
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const videoUrl = URL.createObjectURL(file);
        setNewSkill(prev => ({ ...prev, videoUrl }));
    }
  };

  const handleVideoInputMethodChange = (method: 'upload' | 'link') => {
    setVideoInputMethod(method);
    setNewSkill(prev => ({ ...prev, videoUrl: '' }));
  };
  
  const convertToEmbedUrl = (url: string): string => {
    if (!url) return '';
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/;
    const match = url.match(regex);

    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalVideoUrl = newSkill.videoUrl;
    if (videoInputMethod === 'link') {
        finalVideoUrl = convertToEmbedUrl(newSkill.videoUrl);
    }
    
    onCreateSkill({ ...newSkill, videoUrl: finalVideoUrl });
    
    setNewSkill({
        title: '', category: categories[0] || '', description: '', longDescription: '',
        videoUrl: '', challenge: '', coins: 10, thumbnailUrl: ''
    });
    setIsCreating(false);
  };

  const handleCategorySubmit = (newCategoryName: string) => {
    onAddCategory(newCategoryName);
    setIsCategoryModalOpen(false);
    // Set the new skill form to use the newly created category for better UX
    setNewSkill(prev => ({ ...prev, category: newCategoryName }));
    alert(`Category "${newCategoryName}" has been added!`);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Skill Management</h2>
        <div className="flex gap-2">
            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Add Category
            </button>
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors"
            >
              {isCreating ? 'Cancel' : 'Create New Skill'}
            </button>
        </div>
      </div>

      {isCreating && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg border mb-6 space-y-4">
            <h3 className="text-xl font-semibold mb-2">New Skill Details</h3>
            <input name="title" value={newSkill.title} onChange={handleInputChange} placeholder="Skill Title" className="w-full p-2 border rounded" required />
            <select name="category" value={newSkill.category} onChange={handleInputChange} className="w-full p-2 border rounded bg-white">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea name="description" value={newSkill.description} onChange={handleInputChange} placeholder="Short Description" className="w-full p-2 border rounded" required />
            <textarea name="longDescription" value={newSkill.longDescription} onChange={handleInputChange} placeholder="Long Description" className="w-full p-2 border rounded" rows={4} required/>
            <input name="thumbnailUrl" value={newSkill.thumbnailUrl} onChange={handleInputChange} placeholder="Thumbnail Image URL" className="w-full p-2 border rounded" required />
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Lesson Video</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <button type="button" onClick={() => handleVideoInputMethodChange('upload')} className={`relative inline-flex items-center space-x-2 rounded-l-md border px-4 py-2 text-sm font-medium ${videoInputMethod === 'upload' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>
                  <span>Upload File</span>
                </button>
                <button type="button" onClick={() => handleVideoInputMethodChange('link')} className={`relative -ml-px inline-flex items-center space-x-2 rounded-r-md border px-4 py-2 text-sm font-medium ${videoInputMethod === 'link' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>
                  <span>YouTube Link</span>
                </button>
              </div>
            </div>

            {videoInputMethod === 'upload' ? (
              <div>
                <label htmlFor="video-upload" className="sr-only">Video File</label>
                <input 
                  id="video-upload" 
                  name="videoUrl" 
                  type="file" 
                  accept="video/*" 
                  onChange={handleVideoUpload} 
                  className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark cursor-pointer" 
                  required={!newSkill.videoUrl}
                />
              </div>
            ) : (
              <div>
                <label htmlFor="youtube-link" className="sr-only">YouTube Link</label>
                <input 
                  id="youtube-link"
                  name="videoUrl"
                  type="text"
                  value={newSkill.videoUrl}
                  onChange={handleInputChange}
                  placeholder="e.g., https://www.youtube.com/watch?v=..."
                  className="w-full p-2 border rounded mt-2"
                  required={!newSkill.videoUrl}
                />
              </div>
            )}

            <input name="challenge" value={newSkill.challenge} onChange={handleInputChange} placeholder="Challenge" className="w-full p-2 border rounded" required />
            <input name="coins" type="number" value={newSkill.coins} onChange={handleInputChange} placeholder="Coins Reward" className="w-full p-2 border rounded" required />
            <button type="submit" className="w-full bg-secondary text-yellow-900 font-bold py-2 px-4 rounded-lg hover:bg-secondary-dark transition-colors">Publish Skill</button>
        </form>
      )}

      <div className="space-y-3">
        {skills.map(skill => (
          <div key={skill.id} className="bg-white p-4 rounded-lg border flex items-center">
            <img src={skill.thumbnailUrl} alt={skill.title} className="w-16 h-16 rounded-md object-cover mr-4" />
            <div>
              <h4 className="font-bold text-gray-800">{skill.title}</h4>
              <p className="text-sm text-gray-500">{skill.category}</p>
            </div>
          </div>
        ))}
      </div>
      <AddCategoryModal 
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onSubmit={handleCategorySubmit}
        existingCategories={categories}
      />
    </div>
  );
};

export default CourseManagement;
