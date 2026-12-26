import React from 'react';
import type { ConceptProject } from '../data/advybeData';

interface ConceptMockupProps {
  project: ConceptProject;
}

export const ConceptMockup: React.FC<ConceptMockupProps> = ({ project }) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080E38]">
      <img
        src={project.imageUrl}
        alt={`${project.title} — ${project.industry} visual`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,40,0.22)_0%,transparent_40%,rgba(6,10,40,0.45)_100%)]"
      />
    </div>
  );
};
