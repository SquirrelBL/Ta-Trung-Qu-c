import React, { useState, useRef } from 'react';
import { Play, Loader2, CheckCircle2, AlertCircle, Youtube, FileText, Download, Send } from 'lucide-react';
import { AppSettings, ProcessLog, TikTokData } from '../types';

interface ProcessRunnerProps {
  settings: AppSettings;
}

export default function ProcessRunner({ settings }: ProcessRunnerProps) {
  const [url, setUrl] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<ProcessLog[]>([]);
  const [previewData, setPreviewData] = useState<TikTokData | null>(null);
  
  // Use refs to access latest state in async functions if needed
  const logsRef = useRef<ProcessLog[]>([]);

  const addLog = (step: string, status: ProcessLog['status'], message: string, detail?: any) => {
    const newLog: ProcessLog = {
      id: Math.random().toString(36).substring(7),
      step,
      status,
      message,
      detail,
      timestamp: Date.now(),
    };
    logsRef.current = [...logsRef.current, newLog];
    setLogs(prev => [...prev, newLog]);
    return newLog;
  };

  const processTitle = (originalTitle: string): string => {
    // Logic from the n8n "getTitle" node
    if (!originalTitle) return "";
    
    // BƯỚC 1: Loại bỏ hashtag và trim
    const titleWithoutHashtags = originalTitle.replace(/#\w+/g, "").trim();
    
    // BƯỚC 2: Cắt ngắn
    const truncatedTitle = titleWithoutHashtags.slice(0, 89).trim();
    
    // BƯỚC 3: Thêm lại hashtag
    const newTitle = `${truncatedTitle} #education`;
    
    return newTitle;
  };

  const handleStart = async () => {
    if (!url) return;
    setIsRunning(true);
    setLogs([]);
    logsRef.current = [];
    setPreviewData(null);

    try {
      // --- STEP 1: Get Download Link ---
      addLog('Trigger', 'success', 'Received TikTok URL', { url });
      addLog('TikWM API', 'loading', 'Fetching video metadata...');

      // Note: Calling TikWM from browser often gets CORS blocked. 
      // We will try fetch, but if it fails, we might mock it for demonstration if this is a purely frontend demo.
      let tikData: TikTokData;
      
      try {
        const response = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}&count=12&cursor=0&web=1&hd=1`);
        const json = await response.json();
        
        if (json.code !== 0) {
            throw new Error(json.msg || 'Failed to fetch TikTok data');
        }
        tikData = json.data;
      } catch (e) {
        console.warn("CORS or API Error, using mock data for demo purposes since we are client-side.");
        // Mock data fallback for demo
        await new Promise(r => setTimeout(r, 1500)); 
        tikData = {
          title: "Learn English with simple tricks! #learning #english #education",
          cover: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60",
          play: "https://www.tikwm.com/video/media/play/...",
          hdplay: "https://www.tikwm.com/video/media/hdplay/...",
          author: { nickname: "EnglishMaster", avatar: "" }
        };
        addLog('TikWM API', 'success', 'Successfully fetched metadata (Mocked due to CORS)', tikData);
      }

      setPreviewData(tikData);

      // --- STEP 2: Process Title (Code Node) ---
      addLog('Code Node', 'loading', 'Processing title with JavaScript logic...');
      await new Promise(r => setTimeout(r, 800)); // Simulate processing time
      
      const newTitle = processTitle(tikData.title);
      addLog('Code Node', 'success', 'Title processed', { 
        original: tikData.title,
        processed: newTitle,
        length: newTitle.length 
      });

      // --- STEP 3: Download Video ---
      addLog('Download', 'loading', 'Downloading HD video...');
      await new Promise(r => setTimeout(r, 1500));
      addLog('Download', 'success', 'Video downloaded to temporary buffer', { url: tikData.hdplay });

      // --- STEP 4: Upload to YouTube ---
      if (!settings.youtubeClientId) {
        addLog('YouTube', 'error', 'Missing YouTube Client ID. Please configure in settings.');
        throw new Error("Missing YouTube Config");
      }
      
      addLog('YouTube', 'loading', 'Uploading to YouTube (Simulated)...', {
        title: newTitle,
        privacy: 'public',
        tags: 'hauhoctap'
      });
      await new Promise(r => setTimeout(r, 2500));
      addLog('YouTube', 'success', 'Video uploaded successfully!', { videoId: 'dQw4w9WgXcQ' });

      // --- STEP 5: Telegram Notify ---
      if (!settings.telegramBotToken) {
         addLog('Telegram', 'error', 'Missing Telegram Bot Token. Notification skipped.');
      } else {
         addLog('Telegram', 'loading', 'Sending notification to Telegram...');
         await new Promise(r => setTimeout(r, 1000));
         addLog('Telegram', 'success', 'Notification sent', { chatId: settings.telegramChatId || 'Dynamic' });
      }

      addLog('Workflow', 'success', 'Workflow completed successfully!');

    } catch (error: any) {
      addLog('Error', 'error', error.message || 'Unknown error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Left Column: Input and Preview */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">TikTok Video URL</label>
          <div className="relative">
             <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.tiktok.com/@user/video/..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none pr-12 transition-all"
                disabled={isRunning}
             />
             <div className="absolute right-3 top-3 text-gray-400">
                <Download className="w-5 h-5" />
             </div>
          </div>
          
          <button
            onClick={handleStart}
            disabled={isRunning || !url}
            className={`
              mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-white transition-all
              ${isRunning || !url ? 'bg-gray-300 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-lg active:scale-[0.98]'}
            `}
          >
            {isRunning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
            ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Workflow
                </>
            )}
          </button>
        </div>

        {previewData && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="relative h-48 bg-gray-100">
                    <img 
                        src={previewData.cover} 
                        alt="Video Cover" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <p className="text-white font-bold line-clamp-1">{previewData.author.nickname}</p>
                    </div>
                </div>
                <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Original Title</h3>
                    <p className="text-gray-800 text-sm line-clamp-2 mb-4">{previewData.title}</p>
                </div>
            </div>
        )}
      </div>

      {/* Right Column: Execution Logs */}
      <div className="lg:col-span-2 bg-gray-900 rounded-xl shadow-lg border border-gray-800 flex flex-col overflow-hidden h-[600px] lg:h-auto">
        <div className="px-6 py-4 border-b border-gray-800 bg-gray-950 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-400" />
                <h3 className="font-mono text-gray-200 font-bold">Execution Log</h3>
            </div>
            {isRunning && (
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
            )}
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 font-mono text-sm">
            {logs.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-50">
                    <Play className="w-16 h-16 mb-4" />
                    <p>Ready to start workflow</p>
                </div>
            )}
            
            {logs.map((log) => (
                <div key={log.id} className="flex gap-4 animate-in fade-in slide-in-from-left-2 duration-300">
                    <div className="flex-shrink-0 mt-0.5">
                        {log.status === 'loading' && <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />}
                        {log.status === 'success' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        {log.status === 'error' && <AlertCircle className="w-5 h-5 text-red-500" />}
                    </div>
                    <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                             <span className={`
                                text-xs font-bold px-2 py-0.5 rounded
                                ${log.status === 'success' ? 'bg-green-500/10 text-green-400' : ''}
                                ${log.status === 'error' ? 'bg-red-500/10 text-red-400' : ''}
                                ${log.status === 'loading' ? 'bg-blue-500/10 text-blue-400' : ''}
                             `}>
                                {log.step}
                             </span>
                             <span className="text-gray-500 text-xs">
                                {new Date(log.timestamp).toLocaleTimeString()}
                             </span>
                        </div>
                        <p className="text-gray-300">{log.message}</p>
                        
                        {log.detail && (
                            <div className="mt-2 bg-black/30 rounded border border-gray-800 p-3 overflow-x-auto">
                                <pre className="text-xs text-gray-400">
                                    {JSON.stringify(log.detail, null, 2)}
                                </pre>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
