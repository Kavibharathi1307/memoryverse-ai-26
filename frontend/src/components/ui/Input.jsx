import { forwardRef } from 'react';

const Input = forwardRef(({ icon: Icon, error, className = '', ...props }, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <Icon size={16} />
        </div>
      )}
      <input
        ref={ref}
        className={`w-full bg-white/[0.05] border text-sm rounded-xl px-4 py-3 text-white placeholder-gray-500
          transition-all duration-200 outline-none
          ${Icon ? 'pl-10' : ''}
          ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-white/[0.08] focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
