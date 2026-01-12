import React, { memo } from 'react';
import { NodeData } from '../types';

// Map n8n color codes (1-7) to Tailwind classes
const getColorClass = (colorCode: number) => {
  const colors: Record<number, string> = {
    1: 'bg-gray-100 border-gray-200 text-gray-800',
    2: 'bg-red-100 border-red-200 text-red-900',
    3: 'bg-orange-100 border-orange-200 text-orange-900', // Typically yellow/orange
    4: 'bg-green-100 border-green-200 text-green-900',
    5: 'bg-blue-100 border-blue-200 text-blue-900',
    6: 'bg-purple-100 border-purple-200 text-purple-900',
    7: 'bg-pink-100 border-pink-200 text-pink-900',
  };
  return colors[colorCode] || colors[3]; // Default to yellow/orange-ish
};

export default memo(({ data }: { data: NodeData }) => {
  const colorCode = data.parameters.color || 1;
  const styleClass = getColorClass(colorCode);
  const width = data.parameters.width ? `${data.parameters.width}px` : '300px';
  const height = data.parameters.height ? `${data.parameters.height}px` : 'auto';

  // Basic Markdown-ish rendering for the demo
  const content = data.parameters.content || '';
  const titleMatch = content.match(/^###\s+(.*)$/m);
  const title = titleMatch ? titleMatch[1] : null;
  const body = content.replace(/^###\s+.*$/m, '').trim();

  return (
    <div 
      className={`p-4 rounded-lg shadow-sm border ${styleClass}`}
      style={{ width, height }}
    >
      {title && (
        <div className="font-bold text-lg mb-2 border-b border-black/10 pb-1">
          {title}
        </div>
      )}
      <div className="text-sm whitespace-pre-wrap font-sans opacity-90 leading-relaxed">
        {body}
      </div>
    </div>
  );
});
