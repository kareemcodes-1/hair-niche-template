'use client';

import React from 'react';
import { Toaster as HotToaster } from 'react-hot-toast';
import { Toaster as SonnerToaster } from 'sonner';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

const ToastProvider = () => {
  return (
    <>
      <HotToaster />
      <SonnerToaster
        position="top-center"
        offset={88}
        mobileOffset={80}
        icons={{
          success: <CheckCircle2 size={20} strokeWidth={1.8} className="text-[#FD3F92]" />,
          error: <XCircle size={20} strokeWidth={1.8} className="text-red-500" />,
          info: <Info size={20} strokeWidth={1.8} className="text-black/60" />,
        }}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              'flex w-full items-center gap-3 rounded-2xl border border-dashed border-[#FD3F92]/50 bg-white px-4 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.10)] sm:w-[360px]',
            icon: 'shrink-0',
            content: 'flex min-w-0 flex-col gap-0.5',
            title: 'text-[0.9rem] font-medium text-black',
            description: 'truncate text-[0.8rem] text-black/55',
            actionButton:
              'ml-auto shrink-0 rounded-full bg-[#FD3F92] px-3.5 py-1.5 text-[0.75rem] font-medium text-white',
            cancelButton: 'rounded-full bg-black/5 px-3 py-1.5 text-xs text-black',
          },
        }}
      />
    </>
  );
};

export default ToastProvider;