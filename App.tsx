import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Settings, Video, UploadCloud, MessageCircle } from 'lucide-react';
import SettingsPanel from './components/SettingsPanel';
import ProcessRunner from './components/ProcessRunner';
import { AppSettings } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings'>('dashboard');
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('n8n-app-settings');
    return saved ? JSON.parse(saved) : {
      telegramBotToken: '',
      telegramChatId: '',
      youtubeClientId: '',
      youtubeClientSecret: '',
    };
  });

  const handleSaveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('n8n-app-settings', JSON.stringify(newSettings));
    alert('Settings saved!');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink-500 to-red-500 p-2 rounded-lg text-white shadow-md">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                    TikTok 2 YouTube
                </h1>
                <p className="text-xs text-gray-500 font-medium">Automated Workflow Engine</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'dashboard' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'settings' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Settings className="w-4 h-4" />
                Configuration
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'dashboard' ? (
          <div className="space-y-8 animate-in fade-in duration-500">
             {/* Stats / Info Banner */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-pink-50 rounded-lg text-pink-600">
                        <Video className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Source</p>
                        <p className="font-bold text-gray-800">TikTok Downloader</p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-red-50 rounded-lg text-red-600">
                        <UploadCloud className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Destination</p>
                        <p className="font-bold text-gray-800">YouTube Upload</p>
                    </div>
                </div>
                 <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Notification</p>
                        <p className="font-bold text-gray-800">Telegram Bot</p>
                    </div>
                </div>
             </div>

             <ProcessRunner settings={settings} />
          </div>
        ) : (
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-right-4 duration-300">
            <SettingsPanel settings={settings} onSave={handleSaveSettings} />
          </div>
        )}

      </main>
    </div>
  );
}
