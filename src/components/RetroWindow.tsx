import React from 'react';

interface RetroWindowProps {
  title: string;
  icon?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  widthClass?: string;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({
  title,
  icon = '💻',
  isOpen,
  onClose,
  children,
  widthClass = 'max-w-md',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className={`w-full ${widthClass} retro-window animate-in fade-in zoom-in-95 duration-150`}>
        {/* Retro Win98 Header Bar */}
        <div className="window-title select-none">
          <div className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wide">
            <span>{icon}</span>
            <span>{title}</span>
          </div>

          {/* Window Control Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {}}
              className="btn-retro !px-1.5 !py-0 text-[10px]"
            >
              _
            </button>
            <button
              onClick={() => {}}
              className="btn-retro !px-1.5 !py-0 text-[10px]"
            >
              □
            </button>
            <button
              onClick={onClose}
              className="btn-retro !px-1.5 !py-0 text-[10px] !bg-red-600 !text-white hover:!bg-red-500"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Inner Window Content Area */}
        <div className="border border-t-gray-800 border-l-gray-800 border-r-white border-b-white bg-gray-100 p-3 text-gray-900 font-sans mt-1">
          {children}
        </div>
      </div>
    </div>
  );
};
