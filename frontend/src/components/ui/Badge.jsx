import { clsx } from 'clsx';

const Badge = ({
    variant = 'default',
    size = 'md',
    className,
    children,
    ...props
}) => {
    const baseClasses = 'inline-flex items-center rounded-md font-medium font-["Hanken_Grotesk"]';

    const variants = {
        default: 'bg-slate-100 text-slate-700',
        primary: 'bg-blue-50 text-blue-700',
        success: 'bg-emerald-50 text-emerald-700',
        warning: 'bg-amber-50 text-amber-700',
        danger: 'bg-red-50 text-red-700',
        info: 'bg-slate-100 text-slate-700'
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-base',
        md: 'px-2.5 py-0.5 text-base',
        lg: 'px-3 py-1 text-base'
    };

    return (
        <span
            className={clsx(
                baseClasses,
                variants[variant] || variants.default,
                sizes[size] || sizes.md,
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
};

export default Badge;
