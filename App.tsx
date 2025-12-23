
import React, { useState, useEffect, useCallback } from 'react';
import { ApiKeyGateway } from './components/ApiKeyGateway';
import { Header } from './components/Header';
import { VideoCard } from './components/VideoCard';
import { generateCartoonVideo } from './services/geminiService';
import { VideoGeneration, AppStage } from './types';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('key-selection');
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [resolution, setResolution] = useState<'720p' | '1080p'>('720p');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<VideoGeneration[]>([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
        setStage('studio');
      }
    };
    checkKey();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setStatusMessage('Connecting to the studio...');

    const newGen: VideoGeneration = {
      id: Date.now().toString(),
      prompt,
      aspectRatio,
      resolution,
      status: 'pending',
      videoUrl: null,
      timestamp: Date.now(),
    };

    setGenerations(prev => [newGen, ...prev]);

    try {
      const videoUrl = await generateCartoonVideo(
        prompt, 
        { aspectRatio, resolution },
        (msg) => setStatusMessage(msg)
      );

      setGenerations(prev => 
        prev.map(g => g.id === newGen.id ? { ...g, status: 'completed', videoUrl } : g)
      );
      setPrompt('');
    } catch (err: any) {
      console.error(err);
      if (err.message === "ENTITY_NOT_FOUND") {
        setError("API Key verification failed. Please re-select your key.");
        setStage('key-selection');
      } else {
        setError("Oops! Animation studio hit a snag. Please try again.");
      }
      setGenerations(prev => 
        prev.map(g => g.id === newGen.id ? { ...g, status: 'failed' } : g)
      );
    } finally {
      setIsGenerating(false);
      setStatusMessage('');
    }
  };

  if (stage === 'key-selection') {
    return <ApiKeyGateway onProceed={() => setStage('studio')} />;
  }

  return (
    <div className="min-h-screen bg-sky-50 pb-20">
      <Header />
      
      {/* Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sky-200/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-300/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Creator Panel */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white rounded-[2rem] shadow-xl p-8 border border-sky-100 sticky top-24">
              <h2 className="text-2xl font-extrabold text-sky-900 mb-6 flex items-center gap-2">
                Create a Cartoon
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-sky-800 mb-2 px-1 uppercase tracking-wider">
                    The Story / Scene
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your cartoon... (e.g., A funny blue cat chasing its tail in a futuristic kitchen)"
                    className="w-full h-40 bg-sky-50/50 border-2 border-sky-100 rounded-2xl p-4 text-sky-900 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 transition-all resize-none placeholder:text-sky-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-sky-500 mb-2 px-1 uppercase">
                      Aspect Ratio
                    </label>
                    <select 
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value as any)}
                      className="w-full bg-sky-50 border border-sky-100 rounded-xl p-3 text-sm font-semibold text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option value="16:9">Widescreen (16:9)</option>
                      <option value="9:16">Portrait (9:16)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-sky-500 mb-2 px-1 uppercase">
                      Resolution
                    </label>
                    <select 
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value as any)}
                      className="w-full bg-sky-50 border border-sky-100 rounded-xl p-3 text-sm font-semibold text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option value="720p">HD (720p)</option>
                      <option value="1080p">FHD (1080p)</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className={`w-full py-5 rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-3 ${
                    isGenerating || !prompt.trim()
                      ? 'bg-sky-200 text-white cursor-not-allowed'
                      : 'bg-sky-500 hover:bg-sky-600 text-white transform hover:-translate-y-1 active:translate-y-0 shadow-sky-200 hover:shadow-xl'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Action!</span>
                    </>
                  )}
                </button>
                
                {statusMessage && (
                   <p className="text-center text-xs font-bold text-sky-400 animate-pulse uppercase tracking-widest mt-4">
                     {statusMessage}
                   </p>
                )}
              </div>
            </div>
          </div>

          {/* Library Panel */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-black text-sky-900">Your <span className="text-sky-500">Toon</span> Library</h3>
              <div className="text-sky-400 font-bold text-sm bg-white border border-sky-100 px-4 py-2 rounded-2xl shadow-sm">
                {generations.length} {generations.length === 1 ? 'Cartoon' : 'Cartoons'}
              </div>
            </div>

            {generations.length === 0 ? (
              <div className="bg-white/50 backdrop-blur-sm rounded-[2rem] border-4 border-dashed border-sky-100 flex flex-col items-center justify-center p-20 text-center">
                <div className="w-20 h-20 bg-sky-100 rounded-3xl flex items-center justify-center mb-6 text-sky-300">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-sky-900 mb-2">The Studio is Quiet...</h4>
                <p className="text-sky-400 max-w-xs leading-relaxed">
                  Start your first production by typing a description in the panel on the left!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {generations.map((gen) => (
                  <VideoCard key={gen.id} generation={gen} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Floating Action Button (Mobile Only) */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 bg-sky-500 text-white rounded-full shadow-2xl flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
