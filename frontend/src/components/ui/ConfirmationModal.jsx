import { Modal, ModalHeader, ModalContent, ModalFooter } from './Modal';
import Button from './Button';
import {
    DangerTriangleIcon,
    InfoCircleIcon,
    CheckCircleIcon,
    CloseCircleIcon
} from '@solar-icons/react/linear';

const ConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    type = 'warning',
    confirmText = 'Konfirmasi',
    cancelText = 'Batal',
    loading = false
}) => {
    const getIcon = () => {
        switch (type) {
            case 'danger':
                return <CloseCircleIcon className="w-5 h-5 text-red-600 shrink-0" />;
            case 'success':
                return <CheckCircleIcon className="w-5 h-5 text-emerald-600 shrink-0" />;
            case 'info':
                return <InfoCircleIcon className="w-5 h-5 text-blue-600 shrink-0" />;
            default:
                return <DangerTriangleIcon className="w-5 h-5 text-amber-600 shrink-0" />;
        }
    };

    const getButtonVariant = () => {
        switch (type) {
            case 'danger':
                return 'danger';
            case 'success':
            case 'info':
                return 'primary';
            default:
                return 'warning';
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="sm">
            <ModalHeader onClose={onClose}>
                <div className="flex items-center gap-2.5">
                    {getIcon()}
                    <h3 className="text-base font-medium text-slate-900">{title}</h3>
                </div>
            </ModalHeader>

            <ModalContent>
                <p className="text-base text-slate-700 leading-relaxed">{message}</p>
                {type === 'danger' && (
                    <p className="mt-3 text-base text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                        Tindakan ini tidak dapat dibatalkan.
                    </p>
                )}
            </ModalContent>

            <ModalFooter>
                <div className="flex flex-col-reverse sm:flex-row gap-2 w-full sm:w-auto sm:justify-end">
                    <Button
                        variant="secondary"
                        onClick={onClose}
                        disabled={loading}
                        className="w-full sm:w-auto"
                    >
                        {cancelText}
                    </Button>
                    <Button
                        variant={getButtonVariant()}
                        onClick={onConfirm}
                        loading={loading}
                        className="w-full sm:w-auto"
                    >
                        {confirmText}
                    </Button>
                </div>
            </ModalFooter>
        </Modal>
    );
};

export default ConfirmationModal;
