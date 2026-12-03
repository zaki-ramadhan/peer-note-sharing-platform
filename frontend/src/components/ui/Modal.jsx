import { clsx } from 'clsx';
import { createPortal } from 'react-dom';

const Modal = ({
    isOpen,
    onClose,
    children,
    size = 'md',
    className
}) => {
    if (!isOpen) return null;

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-full mx-4'
    };

    const modalContent = (
        <div className="fixed inset-0 z-[9999] overflow-y-auto">
            <div className="fixed inset-0 bg-slate-900/50" onClick={onClose} />
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className={clsx(
                    'relative rounded-lg bg-white text-left border border-slate-200 font-["Hanken_Grotesk"] z-10',
                    sizes[size] || sizes.md,
                    'w-full max-h-[85vh] overflow-y-auto',
                    className
                )}>
                    {children}
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

const ModalHeader = ({ children, onClose, className }) => (
    <div className={clsx('flex items-center justify-between px-4 py-3 border-b border-slate-200', className)}>
        <div className="flex-1 min-w-0">
            {children}
        </div>
        {onClose && (
            <button
                onClick={onClose}
                className="ml-3 p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                aria-label="Tutup"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        )}
    </div>
);

const ModalContent = ({ children, className }) => (
    <div className={clsx('p-4', className)}>
        {children}
    </div>
);

const ModalFooter = ({ children, className }) => (
    <div className={clsx('flex items-center justify-end gap-2 px-4 py-3 border-t border-slate-200 bg-slate-50', className)}>
        {children}
    </div>
);

export { Modal, ModalHeader, ModalContent, ModalFooter };
