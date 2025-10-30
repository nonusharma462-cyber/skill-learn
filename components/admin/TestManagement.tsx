
import React from 'react';
import { Skill } from '../../types';

interface TestManagementProps {
  skills: Skill[];
}

const TestManagement: React.FC<TestManagementProps> = ({ skills }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Test Management</h2>
      <div className="space-y-4">
        {skills.map(skill => (
          <div key={skill.id} className="bg-gray-50 p-4 rounded-lg border">
            <h3 className="font-bold text-primary mb-2">{skill.title}</h3>
            {skill.test && skill.test.questions.length > 0 ? (
                <div className="space-y-3">
                    {skill.test.questions.map((q, index) => (
                        <div key={index} className="pl-4 border-l-2 border-gray-200">
                            <p className="font-semibold text-gray-700">{index + 1}. {q.text}</p>
                            <ul className="list-disc list-inside mt-1 text-sm">
                                {q.options.map((opt, optIndex) => (
                                    <li key={optIndex} className={optIndex === q.correctOptionIndex ? 'text-green-600 font-medium' : 'text-gray-600'}>
                                        {opt} {optIndex === q.correctOptionIndex && '(Correct)'}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            ) : (
              <p className="text-sm text-gray-500">No test questions have been added for this skill yet.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestManagement;
