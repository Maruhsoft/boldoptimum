import React, { useEffect } from 'react';
import CheckCircleIcon from './icons/CheckCircleIcon';
import CloseIcon from './icons/CloseIcon';
import XCircleIcon from './icons/XCircleIcon';

interface ToastProps {
  show: boolean;
  onClose: () => void;
  message: string;
  subtitle?: string;
  type?: 'success' | 'error';
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ show, onClose, message, subtitle, type = 'success', duration = 3000 }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  const Icon = type === 'success' ? <CheckCircleIcon /> : <XCircleIcon />;

  return (
    <div
      aria-live="assertive"
      className={`fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-[70] transition-all duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="w-full flex flex-col items-center space-y-4 sm:items-end">
        <div className={`transform transition-all duration-300 ${show ? 'translate-y-0 opacity-100 sm:translate-x-0' : 'translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2'}`}>
          <div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
            <div className="p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {Icon}
                </div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                  <p className="text-sm font-medium text-gray-900">{message}</p>
                  {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
                </div>
                <div className="ml-4 flex-shrink-0 flex">
                  <button
                    onClick={onClose}
                    className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                  >
                    <span className="sr-only">Close</span>
                    <CloseIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;