import React from 'react';
import { clsx } from 'clsx';

const Card = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={clsx(
            'rounded-lg overflow-hidden bg-white border border-slate-200 font-["Hanken_Grotesk"]',
            className
        )}
        {...props}
    >
        {children}
    </div>
));

const CardHeader = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={clsx('px-4 py-3 border-b border-slate-200', className)}
        {...props}
    >
        {children}
    </div>
));

const CardContent = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={clsx('p-4', className)}
        {...props}
    >
        {children}
    </div>
));

const CardFooter = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={clsx('px-4 py-3 border-t border-slate-200 bg-slate-50', className)}
        {...props}
    >
        {children}
    </div>
));

const CardTitle = React.forwardRef(({ className, children, ...props }, ref) => (
    <h3
        ref={ref}
        className={clsx('text-base font-medium text-slate-900 leading-snug', className)}
        {...props}
    >
        {children}
    </h3>
));

const CardDescription = React.forwardRef(({ className, children, ...props }, ref) => (
    <p
        ref={ref}
        className={clsx('text-base text-slate-600 mt-1 leading-relaxed', className)}
        {...props}
    >
        {children}
    </p>
));

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';
CardTitle.displayName = 'CardTitle';
CardDescription.displayName = 'CardDescription';

export { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription };
