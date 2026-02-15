
import React from 'react';

interface InputGroupProps {
  label: string;
  value: number | string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  suffix?: string;
  type?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({ 
  label, 
  value, 
  onChange, 
  icon, 
  suffix,
  type = "number" 
}) => {
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-[#0A2A43] dark:text-gray-300">{label}</label>
      <div className="relative flex items-center group">
        {icon && (
          <div className="absolute left-3 text-gray-400 dark:text-gray-600 group-focus-within:text-[#1ABC9C] transition-colors">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          className={`w-full p-3 ${icon ? 'pl-10' : 'pl-4'} ${suffix ? 'pr-12' : 'pr-4'} border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-[#1ABC9C] focus:border-transparent outline-none transition-all font-medium text-[#0A2A43] dark:text-white bg-white dark:bg-[#05101a]`}
          placeholder="0"
        />
        {suffix && (
          <span className="absolute right-3 text-xs font-bold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/50 py-1 px-2 rounded">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

export default InputGroup;
