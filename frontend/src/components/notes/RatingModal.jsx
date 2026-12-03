import { useState } from 'react';
import { Modal, ModalHeader, ModalContent, ModalFooter } from '@ui/Modal';
import { Button, Rating } from '@ui';

const RatingModal = ({ isOpen, onClose, note, onSubmitRating }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (rating === 0) return;

        setLoading(true);
        try {
            await onSubmitRating?.(note, rating, comment);
            onClose();
            setRating(0);
            setComment('');
        } catch (error) {
            console.error('Error submitting rating:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        onClose();
        setRating(0);
        setComment('');
    };

    if (!note) return null;

    const ratingLabels = {
        1: 'Kurang',
        2: 'Cukup',
        3: 'Baik',
        4: 'Sangat Baik',
        5: 'Luar Biasa',
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} size="md">
            <ModalHeader onClose={handleClose}>
                <h3 className="text-base font-medium text-slate-900">Beri Rating Catatan</h3>
            </ModalHeader>

            <ModalContent className="space-y-4">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                    <h4 className="font-medium text-base text-slate-900">{note.title}</h4>
                    <p className="text-base text-slate-500 mt-0.5">
                        {note.subject} · oleh {note.author?.name || note.author}
                    </p>
                </div>

                <div className="text-center py-2">
                    <p className="text-base text-slate-600 mb-3">
                        Seberapa membantu catatan ini?
                    </p>
                    <Rating
                        value={rating}
                        onChange={setRating}
                        size="lg"
                        className="justify-center"
                    />
                    {rating > 0 && (
                        <p className="text-base font-medium text-slate-600 mt-2">
                            {ratingLabels[rating]}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-base font-medium text-slate-700 mb-1.5">
                        Komentar (opsional)
                    </label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Bagikan pendapat Anda tentang catatan ini..."
                        className="w-full px-3 py-2 text-base border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-600 focus:border-blue-600 focus:outline-none resize-none"
                        rows={3}
                        maxLength={500}
                    />
                    <p className="text-base text-slate-400 mt-1 text-right">
                        {comment.length}/500
                    </p>
                </div>
            </ModalContent>

            <ModalFooter>
                <Button variant="secondary" onClick={handleClose} disabled={loading}>
                    Batal
                </Button>
                <Button
                    onClick={handleSubmit}
                    disabled={rating === 0 || loading}
                    loading={loading}
                >
                    Kirim Rating
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default RatingModal;
