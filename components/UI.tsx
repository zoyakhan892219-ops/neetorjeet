import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-4 px-6 rounded-[20px] font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95";
  
  const variants = {
    primary: "bg-gradient-to-r from-primary to-accent text-white shadow-premium hover:shadow-glow border-0",
    outline: "bg-white border-2 border-gray-100 text-gray-600 hover:bg-gray-50 hover:border-gray-200",
    ghost: "bg-transparent text-primary hover:bg-primary/5",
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

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, icon, type = 'text', className = '', ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-500 ml-1">{label}</label>}
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            {icon}
          </div>
        )}
        <input
          type={isPassword && showPassword ? 'text' : type}
          className={`
            w-full bg-white border border-gray-100 
            rounded-[20px] py-4 
            ${icon ? 'pl-12' : 'pl-5'} ${isPassword ? 'pr-12' : 'pr-5'}
            text-dark font-medium placeholder-gray-300
            shadow-sm focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10
            transition-all duration-300
          `}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
};

// --- Social Button ---
export const SocialButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => {
  return (
    <button className="flex items-center justify-center gap-3 w-full bg-white border border-gray-100 rounded-[20px] py-3.5 text-gray-600 font-medium hover:bg-gray-50 transition-colors shadow-sm">
      {icon}
      <span>{label}</span>
    </button>
  );
};
