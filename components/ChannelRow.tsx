import React, { useState } from 'react';
import { Music, Mic, Guitar, Piano, Drum, Volume2, Trash2, Edit3 } from 'lucide-react';

export type WorkflowState = 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready';

interface ChannelRowProps {
  id: string;
  name: string;
  instrumentType?: string;
  workflowState: WorkflowState;
  notes?: string;
  onStateChange: (channelId: string, newState: WorkflowState) => void;
  onDelete?: (channelId: string) => void;
  onEdit?: (channelId: string) => void;
}

const getInstrumentIcon = (instrumentType?: string) => {
  if (!instrumentType) return <Music className="w-5 h-5" />;
  
  const type = instrumentType.toLowerCase();
  
  if (type.includes('vocal') || type.includes('voice')) {
    return <Mic className="w-5 h-5" />;
  }
  if (type.includes('guitar')) {
    return <Guitar className="w-5 h-5" />;
  }
  if (type.includes('piano') || type.includes('keys')) {
    return <Piano className="w-5 h-5" />;
  }
  if (type.includes('kick') || type.includes('snare') || type.includes('drum') || type.includes('hat') || type.includes('perc')) {
    return <Drum className="w-5 h-5" />;
  }
  if (type.includes('bass') || type.includes('synth')) {
    return <Volume2 className="w-5 h-5" />;
  }
  
  return <Music className="w-5 h-5" />;
};

const workflowStates: WorkflowState[] = ['Idea', 'Writing', 'Recorded', 'Edited', 'Mix Ready'];

const getStateColor = (state: WorkflowState, isActive: boolean) => {
  if (!isActive) return 'bg-gray-700 border-gray-600';
  
  switch (state) {
    case 'Idea':
      return 'bg-red-600 border-red-500';
    case 'Writing':
      return 'bg-orange-600 border-orange-500';
    case 'Recorded':
      return 'bg-yellow-600 border-yellow-500';
    case 'Edited':
      return 'bg-blue-600 border-blue-500';
    case 'Mix Ready':
      return 'bg-green-600 border-green-500';
    default:
      return 'bg-gray-700 border-gray-600';
  }
};

const ChannelRow: React.FC<ChannelRowProps> = ({
  id,
  name,
  instrumentType,
  workflowState,
  notes,
  onStateChange,
  onDelete,
  onEdit
}) => {
  const currentStateIndex = workflowStates.indexOf(workflowState);
  
  const handleStateClick = (newState: WorkflowState) => {
    onStateChange(id, newState);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onDelete) {
      onDelete(id);
    }
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onEdit) {
      onEdit(id);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors group">
      {/* Channel Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="text-gray-400">
          {getInstrumentIcon(instrumentType)}
        </div>
        <div className="flex-1">
          <h3 className="text-white font-medium text-sm">{name}</h3>
          {notes && (
            <p className="text-gray-400 text-xs mt-1 truncate">{notes}</p>
          )}
        </div>
        
        {/* Action Buttons */}
        {(onDelete || onEdit) && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            {onEdit && (
              <button 
                className="p-1.5 hover:bg-gray-700 rounded transition-colors"
                onClick={handleEditClick}
                title="Edit Channel"
              >
                <Edit3 className="w-4 h-4 text-gray-400 hover:text-blue-400" />
              </button>
            )}
            {onDelete && (
              <button 
                className="p-1.5 hover:bg-gray-700 rounded transition-colors"
                onClick={handleDeleteClick}
                title="Delete Channel"
              >
                <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-400" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Workflow State Toggle */}
      <div className="flex items-center gap-2">
        <span className="text-gray-400 text-xs font-medium mr-2">Status:</span>
        <div className="flex gap-1">
          {workflowStates.map((state, index) => {
            const isActive = index <= currentStateIndex;
            const isCurrent = index === currentStateIndex;
            
            return (
              <button
                key={state}
                onClick={() => handleStateClick(state)}
                className={`
                  w-3 h-3 rounded-full border-2 transition-all duration-200 relative
                  ${getStateColor(state, isActive)}
                  ${isCurrent ? 'ring-2 ring-white ring-opacity-50' : ''}
                  hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400
                `}
                title={state}
                type="button"
              >
                {isActive && (
                  <div className="absolute inset-0 rounded-full bg-white bg-opacity-20"></div>
                )}
              </button>
            );
          })}
        </div>
        <span className="text-gray-300 text-xs ml-2 font-medium">
          {workflowState}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="w-full bg-gray-700 rounded-full h-1.5">
          <div 
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentStateIndex === workflowStates.length - 1 
                ? 'bg-green-500' 
                : 'bg-blue-500'
            }`}
            style={{ width: `${((currentStateIndex + 1) / workflowStates.length) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Progress</span>
          <span>{Math.round(((currentStateIndex + 1) / workflowStates.length) * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default ChannelRow;