import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// 1. Skeleton Loader Component
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({ className = '', variant = 'rect' }) => {
  const shapeClass =
    variant === 'circle'
      ? 'rounded-full'
      : variant === 'text'
      ? 'rounded h-4 w-3/4'
      : 'rounded-xl h-24 w-full';

  return (
    <div
      className={`animate-pulse bg-surface-container dark:bg-inverse-surface ${shapeClass} ${className}`}
    />
  );
};

// 2. Animated Counter Component
interface CounterProps {
  value: number;
  duration?: number;
}

export const AnimatedCounter: React.FC<CounterProps> = ({ value, duration = 250 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end === 0) return;
    
    // Scale steps
    const stepTime = 16; // ~60fps
    const totalSteps = Math.max(1, Math.floor(duration / stepTime));
    const increment = end / totalSteps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      start = Math.floor(increment * currentStep);
      
      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
};

// 3. Toast/Alert component
interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgClass =
    type === 'success'
      ? 'bg-secondary-container text-on-secondary-container border-secondary'
      : type === 'error'
      ? 'bg-error-container text-on-error-container border-error'
      : 'bg-surface-container-high text-primary border-outline';

  const icon = type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info';

  return createPortal(
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-6 py-4 rounded-xl border-l-4 shadow-lg animate-in fade-in slide-in-from-bottom-5 duration-300 ${bgClass}`}
    >
      <span className="material-symbols-outlined">{icon}</span>
      <span className="font-label-lg text-label-lg font-medium">{message}</span>
      <button onClick={onClose} className="ml-4 text-sm font-bold opacity-60 hover:opacity-100 cursor-pointer">
        ✕
      </button>
    </div>,
    document.body
  );
};

// 4. Modal Container Component
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => {
  // Handle escape key closure
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClass =
    size === 'sm'
      ? 'max-w-md'
      : size === 'lg'
      ? 'max-w-3xl'
      : size === 'xl'
      ? 'max-w-5xl'
      : 'max-w-xl'; // md default

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/40 dark:bg-on-surface/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Modal Box */}
      <div
        className={`relative w-full max-h-[90vh] bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant dark:border-outline rounded-2xl shadow-xl flex flex-col p-6 overflow-hidden animate-in zoom-in-95 duration-200 ${sizeClass}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-outline-variant dark:border-outline mb-4">
          <h3 className="font-headline-md text-headline-md text-primary dark:text-on-primary-fixed">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="material-symbols-outlined text-on-surface-variant dark:text-surface-variant hover:text-error transition-colors cursor-pointer p-1 rounded-full hover:bg-surface-container-low dark:hover:bg-surface-container"
          >
            close
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto pr-1">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};
