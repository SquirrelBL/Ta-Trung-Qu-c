import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { 
  Play, 
  Send, 
  Globe, 
  Code, 
  Youtube, 
  MessageSquare, 
  Database,
  Bolt,
  FileText
} from 'lucide-react';
import { NodeData } from '../types';

// Map n8n node types to icons and colors
const getIconAndColor = (type: string) => {
  if (type.includes('telegramTrigger') || type.includes('Trigger')) {
    return { icon: Bolt, color: 'text-yellow-600', bg: 'bg-yellow-50' };
  }
  if (type.includes('youTube')) {
    return { icon: Youtube, color: 'text-red-600', bg: 'bg-red-50' };
  }
  if (type.includes('telegram')) {
    return { icon: Send, color: 'text-blue-500', bg: 'bg-blue-50' };
  }
  if (type.includes('httpRequest')) {
    return { icon: Globe, color: 'text-green-600', bg: 'bg-green-50' };
  }
  if (type.includes('code')) {
    return { icon: Code, color: 'text-orange-600', bg: 'bg-orange-50' };
  }
  if (type.includes('set')) {
    return { icon: Database, color: 'text-blue-600', bg: 'bg-blue-50' };
  }
  return { icon: Play, color: 'text-gray-600', bg: 'bg-gray-50' };
};

export default memo(({ data, selected }: { data: NodeData, selected: boolean }) => {
  const { icon: Icon, color, bg } = getIconAndColor(data.type);

  return (
    <div 
      className={`
        px-4 py-3 shadow-md rounded-lg bg-white border-2 min-w-[180px]
        transition-all duration-200
        ${selected ? 'border-blue-500 shadow-lg scale-105' : 'border-gray-200 hover:border-gray-300'}
      `}
    >
      <Handle type="target" position={Position.Left} className="w-3 h-3 !bg-gray-400 !border-2 !border-white" />
      
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-md ${bg}`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <div>
          <div className="text-sm font-bold text-gray-800 line-clamp-1 max-w-[150px]">
            {data.label}
          </div>
          <div className="text-xs text-gray-500 font-mono mt-0.5">
            {data.subLabel}
          </div>
        </div>
      </div>
      
      {data.type.includes('Trigger') && (
         <div className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm">
           Start
         </div>
      )}

      <Handle type="source" position={Position.Right} className="w-3 h-3 !bg-gray-400 !border-2 !border-white" />
    </div>
  );
});
