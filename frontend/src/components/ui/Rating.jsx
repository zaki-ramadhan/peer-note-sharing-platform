import { useState } from 'react';
import { StarIcon as StarOutline } from '@solar-icons/react/linear';
import { StarIcon as StarBold } from '@solar-icons/react/bold';

const Rating = ({
    value = 0,
    onChange,
    size = 'md',
    readonly = false,
    showValue = false,
    className = ''
}) => {
    const [hover, setHover] = useState(0);

    const sizeClasses = {
        sm: 'h-3.5 w-3.5',
        md: 'h-4 w-4',
        lg: 'h-5 w-5'
    };

    const currentRating = readonly ? value : (hover || value);

    return (
        <div className={`flex items-center gap-1 ${className}`}>
            <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => {
                    const isFilled = i <= currentRating;
                    const Icon = isFilled ? StarBold : StarOutline;
                    return (
                        <button
                            key={i}
                            type="button"
                            disabled={readonly}
                            className={`${sizeClasses[size]} ${readonly ? 'cursor-default' : 'cursor-pointer'} ${
                                isFilled ? 'text-amber-500' : 'text-slate-300'
                            }`}
                            onClick={() => !readonly && onChange?.(i)}
                            onMouseEnter={() => !readonly && setHover(i)}
                            onMouseLeave={() => !readonly && setHover(0)}
                        >
                            <Icon className="w-full h-full" />
                        </button>
                    );
                })}
            </div>
            {showValue && (
                <span className="text-base font-medium text-slate-700 ml-1">
                    {value.toFixed(1)}
                </span>
            )}
        </div>
    );
};

export default Rating;
