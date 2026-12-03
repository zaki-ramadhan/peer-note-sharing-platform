import React from "react";
import { clsx } from "clsx";

const Input = React.forwardRef(
  (
    {
      className,
      type = "text",
      error,
      label,
      icon: Icon,
      disabled = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-base font-medium text-slate-700 mb-1.5 font-['Hanken_Grotesk']">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon className="h-4 w-4 text-slate-400" />
            </div>
          )}
          <input
            type={type}
            className={clsx(
              'block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder-slate-400 transition-colors duration-150 font-["Hanken_Grotesk"]',
              "focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600",
              "disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500",
              Icon && "pl-9",
              error &&
                "border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500",
              className
            )}
            ref={ref}
            disabled={disabled}
            {...props}
          />
        </div>
        {error && <p className="mt-1 text-base text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
