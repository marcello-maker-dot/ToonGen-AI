
import React from 'react';

interface ApiKeyGatewayProps {
  onProceed: () => void;
}

export const ApiKeyGateway: React.FC<ApiKeyGatewayProps> = ({ onProceed }) => {
  const handleSelectKey = async () => {
    try {
      // Assuming window.aistudio exists as per instructions
      // @ts-ignore
      await window.aistudio.openSelectKey();
      // Proceed immediately after triggering the dialog to avoid race conditions
      onProceed();
    } catch (err) {
      console.error("Failed to open key selector", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center border-4 border-sky-200">
        <div className="w-24 h-24 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 11-7.743-5.743L11 3l-1 1-1-1-1 1-1-1-1 1-1-1-1 1m4 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-sky-900 mb-4">Welcome to ToonGen!</h1>
        <p className="text-sky-700 mb-8 leading-relaxed">
          To generate high-quality cartoons using Veo models, you need to select a billing-enabled Google Cloud API key.
        </p>
        
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800 text-left">
          <p className="font-semibold mb-1">Important:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Requires a paid GCP project.</li>
            <li>See <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline font-bold">billing docs</a>.</li>
          </ul>
        </div>

        <button
          onClick={handleSelectKey}
          className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0"
        >
          Select API Key to Start
        </button>
      </div>
    </div>
  );
};
