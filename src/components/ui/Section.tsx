import React from 'react';
import { ContentSection } from '@/types/content';

interface SectionProps {
  section: ContentSection;
  level?: number;
}

export function Section({ section, level = 2 }: SectionProps) {
  const headingClasses: Record<number, string> = {
    2: 'text-2xl font-bold text-gray-900 mb-4',
    3: 'text-xl font-semibold text-gray-900 mb-3',
    4: 'text-lg font-semibold text-gray-900 mb-2',
    5: 'text-base font-semibold text-gray-900 mb-2',
    6: 'text-sm font-semibold text-gray-900 mb-2',
  };

  const headingClass = headingClasses[Math.min(level, 6)] || headingClasses[4];
  const HeadingComponent = `h${Math.min(level, 6)}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  return (
    <section id={section.id} className="scroll-mt-20">
      {React.createElement(
        HeadingComponent,
        { className: headingClass },
        section.title
      )}
      <div className="prose prose-gray max-w-none">
        <p className="text-gray-700 leading-relaxed">{section.content}</p>
      </div>
      {section.subsections && section.subsections.length > 0 && (
        <div className="mt-6 space-y-6 pl-4 border-l-2 border-gray-200">
          {section.subsections.map((subsection) => (
            <Section key={subsection.id} section={subsection} level={level + 1} />
          ))}
        </div>
      )}
    </section>
  );
}
