'use client';

import * as React from 'react';
import { MorphButton } from '@/components/ui/morph-button';
import { Send, Trash2, Settings } from 'lucide-react';

export default function MorphButtonIconsDemo() {
  const [loadingId, setLoadingId] = React.useState<string | null>(null);

  const handleAction = (id: string) => {
    setLoadingId(id);
    setTimeout(() => setLoadingId(null), 2000);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6 p-8">
      {/* 
        NOTE: This layout uses container queries (@sm). 
        For this to work in your own application, the parent element of this component 
        must have the Tailwind CSS class "@container".
      */}
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-4 @sm:flex-row @container">
        <MorphButton
          text="Send Message"
          icon={<Send className="h-4 w-4" />}
          isLoading={loadingId === 'send'}
          onClick={() => handleAction('send')}
          className="w-full @sm:w-auto"
        />
        
        <MorphButton
          text="Delete"
          variant="secondary"
          icon={<Trash2 className="h-4 w-4 text-destructive" />}
          isLoading={loadingId === 'delete'}
          onClick={() => handleAction('delete')}
          className="w-full hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 @sm:w-auto"
        />

        <MorphButton
          text="Configure"
          variant="ghost"
          icon={<Settings className="h-4 w-4" />}
          isLoading={loadingId === 'config'}
          onClick={() => handleAction('config')}
          className="w-full @sm:w-auto"
        />
      </div>
      
      <div className="mt-8 rounded-xl overflow-hidden shadow-lg border border-slate-100">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
          alt="Abstract dynamic design placeholder" 
          className="w-full max-w-lg object-cover h-64 hover:scale-105 transition-transform duration-500"
        />
      </div>
    </div>
  );
}
