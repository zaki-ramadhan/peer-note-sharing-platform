import React from 'react';
import { clsx } from 'clsx';
import { RefreshIcon } from '@solar-icons/react/linear';

const Button = React.forwardRef(({
    className,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    children,
    ...props
}, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed font-["Hanken_Grotesk"]';

    const variants = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        secondary: 'bg-white text-slate-800 hover:bg-slate-50 focus:ring-slate-400 border border-slate-300',
        outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
        ghost: 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-400',
        danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
        warning: 'bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-500',
        success: 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-base',
        md: 'px-4 py-2 text-base',
        lg: 'px-5 py-2.5 text-base',
        xl: 'px-6 py-3 text-base'
    };

    return (
        <button
            className={clsx(
                baseClasses,
                variants[variant] || variants.primary,
                sizes[size] || sizes.md,
                loading && 'cursor-wait',
                className
            )}
            ref={ref}
            disabled={disabled || loading}
            {...props}
        >
            {loading && (
                <RefreshIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
            )}
            <span className="inline-flex items-center gap-1.5 text-nowrap">{children}</span>
        </button>
    );
});

Button.displayName = 'Button';

export default Button;
