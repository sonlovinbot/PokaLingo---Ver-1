import React from 'react';

interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'green' | 'blue' | 'red' | 'gray' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button3D: React.FC<Button3DProps> = ({ 
  variant = 'green', 
  fullWidth = false, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "uppercase font-bold py-3 px-6 rounded-2xl transition-all transform active:translate-y-1 active:shadow-none border-b-0 select-none flex items-center justify-center gap-2";
  
  const variants = {
    green: "bg-brand-green text-white shadow-btn-green hover:bg-brand-greenDark",
    blue: "bg-brand-blue text-white shadow-btn-blue hover:bg-brand-blueDark",
    red: "bg-brand-red text-white shadow-btn-red hover:bg-brand-redDark",
    gray: "bg-gray-200 text-gray-500 shadow-btn-gray hover:bg-gray-300",
    outline: "bg-transparent border-2 border-gray-200 text-gray-400 shadow-btn-gray hover:bg-gray-50"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
