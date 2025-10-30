
import React, { useState, useMemo } from 'react';
import { Skill, Category } from '../types';
import SkillCard from '../components/SkillCard';

interface SkillsPageProps {
  skills: Skill[];
  onSelectSkill: (skill: Skill) => void;
  completedSkillIds: number[];
  categories: Category[];
}

const SkillsPage: React.FC<SkillsPageProps> = ({ skills, onSelectSkill, completedSkillIds, categories }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  const filterCategories: ('All' | Category)[] = ['All', ...categories];

  const filteredSkills = useMemo(() => {
    return skills.filter(skill => {
      const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesSearch = skill.title.toLowerCase().includes(searchTerm.toLowerCase()) || skill.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [skills, searchTerm, selectedCategory]);

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">Explore Skills</h1>

      <div className="mb-8 space-y-4">
        <input
          type="text"
          placeholder="Search for skills..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div className="flex flex-wrap gap-2">
          {filterCategories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredSkills.length > 0 ? (
          filteredSkills.map(skill => (
            <SkillCard 
              key={skill.id} 
              skill={skill} 
              onSelect={onSelectSkill}
              isCompleted={completedSkillIds.includes(skill.id)}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 md:col-span-2">No skills found. Try a different search or filter.</p>
        )}
      </div>
    </div>
  );
};

export default SkillsPage;