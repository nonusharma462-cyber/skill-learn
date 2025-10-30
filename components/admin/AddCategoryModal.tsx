
import React, { useState } from 'react';
import { XIcon } from '../icons/Icons';

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (categoryName: string) => void;
  existingCategories: string[];
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({ isOpen, onClose, onSubmit, existingCategories }) => {
  const [categoryName, setCategoryName] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = categoryName.trim();

    if (!trimmedName) {
      setError('Category name cannot be empty.');
      return;
    }

    if (existingCategories.some(cat => cat.toLowerCase() === trimmedName.toLowerCase())) {
      setError('This category already exists.');
      return;
    }

    onSubmit(trimmedName);
    setCategoryName('');
    setError(null);
  };

  const handleClose = () => {
    setCategoryName('');
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4" onClick={handleClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">Add New Category</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100">
            <XIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="category-name" className="block text-sm font-semibold text-gray-700 mb-1">
              Category Name
            </label>
            <input
              type="text"
              id="category-name"
              value={categoryName}
              onChange={(e) => {
                setCategoryName(e.target.value);
                setError(null);
              }}
              required
              autoFocus
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-shadow ${error ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-primary'}`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;
