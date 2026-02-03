import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, show, onClose }) => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (show) {
      setShouldRender(true);
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      // Wait for the fade-out animation to complete before stopping render
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 500); 
      return () => clearTimeout(timer);
    }
  }, [show, message, onClose]);

  if (!shouldRender) return null;

  return (
    <div 
      className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 transform ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <div className="bg-maroon-900 text-beige-50 px-4 py-3 md:px-6 md:py-4 shadow-2xl flex items-center gap-4 rounded-sm min-w-[280px] md:min-w-[320px] border-l-4 border-beige-300" style={{ backgroundColor: '#5D101D', color: '#FDFBF7' }}>
        <div className="bg-white/20 p-1.5 rounded-full flex-shrink-0">
            <Check size={16} className="text-beige-200" strokeWidth={3} />
        </div>
        <p className="flex-1 text-sm font-medium tracking-wide">{message}</p>
        <button 
            onClick={onClose} 
            className="text-beige-200 hover:text-beige-50 transition-colors p-1"
        >
            <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default Toast;