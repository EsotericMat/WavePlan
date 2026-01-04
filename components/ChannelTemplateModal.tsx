import React, { useState } from 'react'
import { X, Music, Users, Zap, Guitar, Mic, Radio } from 'lucide-react'
import { channelTemplates, ChannelTemplate } from '../lib/channelTemplates'

interface ChannelTemplateModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectTemplate: (template: ChannelTemplate) => void
}

const getTemplateIcon = (templateId: string) => {
  switch (templateId) {
    case 'band-basic':
      return <Users className="w-6 h-6" />
    case 'singer-songwriter':
      return <Guitar className="w-6 h-6" />
    case 'electronic':
      return <Zap className="w-6 h-6" />
    case 'rock-full':
      return <Radio className="w-6 h-6" />
    case 'hip-hop':
      return <Mic className="w-6 h-6" />
    case 'jazz-combo':
      return <Music className="w-6 h-6" />
    default:
      return <Music className="w-6 h-6" />
  }
}

const getTemplateColor = (templateId: string) => {
  switch (templateId) {
    case 'band-basic':
      return 'text-blue-500'
    case 'singer-songwriter':
      return 'text-green-500'
    case 'electronic':
      return 'text-purple-500'
    case 'rock-full':
      return 'text-red-500'
    case 'hip-hop':
      return 'text-orange-500'
    case 'jazz-combo':
      return 'text-yellow-500'
    default:
      return 'text-gray-500'
  }
}

const ChannelTemplateModal: React.FC<ChannelTemplateModalProps> = ({ 
  isOpen, 
  onClose, 
  onSelectTemplate 
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ChannelTemplate | null>(null)

  if (!isOpen) return null

  const handleTemplateSelect = (template: ChannelTemplate) => {
    setSelectedTemplate(template)
  }

  const handleConfirm = () => {
    if (selectedTemplate) {
      onSelectTemplate(selectedTemplate)
      setSelectedTemplate(null)
      onClose()
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-800 rounded-lg p-6 max-w-4xl w-full border border-gray-700 shadow-studio-lg max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Music className="w-6 h-6 text-purple-500" />
            <h3 className="text-xl font-semibold text-white">Add Channel Template</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Template List */}
          <div className="w-1/2 overflow-y-auto">
            <h4 className="text-lg font-medium text-white mb-4">Choose a Template</h4>
            <div className="space-y-3">
              {channelTemplates.map((template) => (
                <div
                  key={template.id}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    selectedTemplate?.id === template.id
                      ? 'border-purple-500 bg-purple-600 bg-opacity-20'
                      : 'border-gray-600 bg-gray-700 hover:border-gray-500 hover:bg-gray-650'
                  }`}
                  onClick={() => handleTemplateSelect(template)}
                >
                  <div className="flex items-start gap-3">
                    <div className={getTemplateColor(template.id)}>
                      {getTemplateIcon(template.id)}
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-white mb-1">{template.name}</h5>
                      <p className="text-sm text-gray-400 mb-2">{template.description}</p>
                      <p className="text-xs text-gray-500">
                        {template.channels.length} channels
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Template Preview */}
          <div className="w-1/2 overflow-y-auto">
            <h4 className="text-lg font-medium text-white mb-4">Preview</h4>
            {selectedTemplate ? (
              <div className="space-y-3">
                <div className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={getTemplateColor(selectedTemplate.id)}>
                      {getTemplateIcon(selectedTemplate.id)}
                    </div>
                    <div>
                      <h5 className="font-medium text-white">{selectedTemplate.name}</h5>
                      <p className="text-sm text-gray-400">{selectedTemplate.description}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h6 className="text-sm font-medium text-gray-300 mb-3">
                    Channels ({selectedTemplate.channels.length}):
                  </h6>
                  {selectedTemplate.channels.map((channel, index) => (
                    <div key={index} className="p-3 bg-gray-700 rounded border border-gray-600">
                      <div className="flex justify-between items-start">
                        <div>
                          <h6 className="text-sm font-medium text-white">{channel.name}</h6>
                          <p className="text-xs text-gray-400">{channel.instrumentType}</p>
                        </div>
                        {channel.isCustom && (
                          <span className="text-xs bg-purple-600 bg-opacity-30 text-purple-300 px-2 py-1 rounded">
                            Custom
                          </span>
                        )}
                      </div>
                      {channel.notes && (
                        <p className="text-xs text-gray-500 mt-1">{channel.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <Music className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Select a template to see preview</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end pt-6 border-t border-gray-700 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedTemplate}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add {selectedTemplate ? selectedTemplate.channels.length : ''} Channels
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChannelTemplateModal