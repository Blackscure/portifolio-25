import React, { useState } from 'react';
import SkillBar from './SkillBar';

const skills = {
  frameworks: [
    { name: 'TypescriptScript - React', percentage: 100 },
    { name: 'Flutter - Dart', percentage: 100 },
    { name: 'Java - Spring', percentage: 100 },
  ],

  databases: [
    { name: 'PostgreSQL', percentage: 100 },
    { name: 'Redis', percentage: 100 },
  ],

  devops: [
    { name: 'Docker', percentage: 90 },
    { name: 'Kubernetes', percentage: 78 },
    { name: 'Jenkins', percentage: 82 },
    { name: 'Cloud - AWS', percentage: 89 },
  ],

  monitoring: [
    { name: 'Prometheus', percentage: 100 },
    { name: 'Sentry', percentage: 100 },
    { name: 'Locust', percentage: 100 },
  ],
};

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Show only frameworks by default */}
      <div>
        <h3 className="text-lg font-semibold capitalize mb-2 text-lightGreen">Frameworks</h3>
        <div className="space-y-2">
          {skills.frameworks.map((skill) => (
            <SkillBar key={skill.name} {...skill} />
          ))}
        </div>
      </div>

      {/* Conditionally show other categories */}
      {showAll && (
        <>
          <div>
            <h3 className="text-lg font-semibold capitalize mb-2 text-lightGreen">Databases</h3>
            <div className="space-y-2">
              {skills.databases.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold capitalize mb-2 text-lightGreen">DevOps</h3>
            <div className="space-y-2">
              {skills.devops.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold capitalize mb-2 text-lightGreen">Monitoring</h3>
            <div className="space-y-2">
              {skills.monitoring.map((skill) => (
                <SkillBar key={skill.name} {...skill} />
              ))}
            </div>
          </div>
        </>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setShowAll(!showAll)}
        className="border border-lightGreen text-lightGreen px-4 py-2 rounded-full font-medium hover:bg-lightGreen hover:text-navy transition-colors duration-300 mt-4"
      >
        {showAll ? 'Show Less' : 'Show More'}
      </button>
    </div>
  );
};

export default Skills;
