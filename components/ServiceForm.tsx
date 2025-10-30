import React, { useState } from 'react';
import { Skill, Category, Service } from '../types';
import { XIcon } from './icons/Icons';

interface ServiceFormProps {
    userSkills: Skill[];
    onSubmit: (serviceData: Omit<Service, 'id' | 'sellerId'>) => void;
    onCancel: () => void;
}

const ServiceForm: React.FC<ServiceFormProps> = ({ userSkills, onSubmit, onCancel }) => {
    const availableCategories = [...new Set(userSkills.map(s => s.category))];
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    // FIX: Replaced `Category.Design` with the string literal `'Design'` for the initial state of the category, as `Category` is a type and not an enum.
    const [category, setCategory] = useState<Category>(availableCategories[0] || 'Design');
    const [price, setPrice] = useState('');
    const [portfolioImageUrls, setPortfolioImageUrls] = useState<string[]>([]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setPortfolioImageUrls(prev => [...prev, reader.result as string]);
            };
            reader.readAsDataURL(file);
        }
        e.target.value = ''; // Reset file input
    };
    
    const removeImage = (indexToRemove: number) => {
        setPortfolioImageUrls(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            title,
            description,
            category,
            price: price ? Number(price) : undefined,
            portfolioImageUrls,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
                <label htmlFor="service-title" className="block text-sm font-semibold text-gray-700 mb-1">
                    Service Title
                </label>
                <input
                    type="text"
                    id="service-title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="e.g., I will design a modern logo"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
             <div>
                <label htmlFor="service-category" className="block text-sm font-semibold text-gray-700 mb-1">
                    Relevant Skill Category
                </label>
                <select
                    id="service-category"
                    value={category}
                    onChange={e => setCategory(e.target.value as Category)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                    {availableCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="service-desc" className="block text-sm font-semibold text-gray-700 mb-1">
                    Description
                </label>
                <textarea
                    id="service-desc"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Describe your service in detail..."
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
            <div>
                <label htmlFor="service-price" className="block text-sm font-semibold text-gray-700 mb-1">
                    Price (USD) (Optional)
                </label>
                <input
                    type="number"
                    id="service-price"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    placeholder="e.g., 50"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>

            <div>
                <label htmlFor="service-portfolio" className="block text-sm font-semibold text-gray-700 mb-1">
                    Portfolio / Past Work Images
                </label>
                {portfolioImageUrls.length > 0 && (
                    <div className="mb-2 grid grid-cols-3 gap-4">
                        {portfolioImageUrls.map((url, index) => (
                            <div key={index} className="relative group">
                                <img src={url} alt={`Portfolio ${index + 1}`} className="h-24 w-full object-cover rounded-md" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                                <span>Upload an image</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
                            </label>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 pt-2">
                 <button
                    type="button"
                    onClick={onCancel}
                    className="w-full bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors"
                >
                    Submit Service
                </button>
            </div>
        </form>
    );
};

export default ServiceForm;