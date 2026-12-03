import { useEffect } from "react";
import { CheckCircleIcon } from "@solar-icons/react/linear";
import { Modal, ModalContent, ModalHeader, ModalFooter } from "./Modal";
import Button from "./Button";

const SuccessModal = ({
  isOpen,
  onClose,
  title = "Berhasil!",
  message = "Operasi telah berhasil dilakukan",
  points = null,
  actionText = "Lanjutkan",
  onAction = null,
}) => {
  useEffect(() => {
    if (isOpen && !onAction) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onAction, onClose]);

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <ModalHeader onClose={onClose}>
        <div className="flex items-center gap-2.5">
          <CheckCircleIcon className="w-5 h-5 text-emerald-600 shrink-0" />
          <h3 className="text-base font-medium text-slate-900">{title}</h3>
        </div>
      </ModalHeader>

      <ModalContent>
        <p className="text-base text-slate-600 leading-relaxed">{message}</p>

        {points && (
          <div className="mt-3 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between">
            <span className="text-base text-slate-700 font-medium">Poin Reward</span>
            <span className="text-base font-medium text-blue-600">+{points} Poin</span>
          </div>
        )}

        {!onAction && (
          <p className="text-base text-slate-400 mt-3">
            Otomatis tertutup dalam 5 detik.
          </p>
        )}
      </ModalContent>

      <ModalFooter>
        <div className="flex flex-col-reverse sm:flex-row gap-2 w-full sm:w-auto sm:justify-end">
          <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">
            Tutup
          </Button>
          {onAction && (
            <Button
              onClick={() => {
                onAction();
                onClose();
              }}
              className="w-full sm:w-auto"
            >
              {actionText}
            </Button>
          )}
        </div>
      </ModalFooter>
    </Modal>
  );
};

export default SuccessModal;
