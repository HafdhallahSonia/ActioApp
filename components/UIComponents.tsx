import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }> = ({ 
  className = '', 
  variant = 'primary', 
  ...props 
}) => {
  const baseStyle = "w-full py-3.5 rounded-xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center";
  const variants = {
    primary: "bg-green-500 text-white hover:bg-green-600 shadow-md shadow-green-200",
    outline: "border-2 border-green-500 text-green-600 hover:bg-green-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 ${className} ${onClick ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''}`}>
    {children}
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }> = ({ icon, className = '', ...props }) => (
  <div className="relative">
    {icon && (
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        {icon}
      </div>
    )}
    <input 
      className={`w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 ${icon ? 'pl-11' : 'pl-4'} pr-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all ${className}`}
      {...props}
    />
  </div>
);

export const BadgePill: React.FC<{ children: React.ReactNode; color?: 'green' | 'blue' | 'orange' | 'purple' }> = ({ children, color = 'green' }) => {
  const colors = {
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
    purple: 'bg-purple-100 text-purple-700'
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${colors[color]}`}>
      {children}
    </span>
  );
};
