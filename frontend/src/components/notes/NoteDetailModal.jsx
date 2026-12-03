import { useState, useEffect } from "react";
import { DownloadIcon, StarIcon, EyeIcon, ChatRoundIcon } from "@solar-icons/react/linear";
import { Modal, ModalHeader, ModalContent, ModalFooter } from "@ui/Modal";
import Button from "@ui/Button";
import { Badge, Avatar } from "@ui";
import { formatFileSize, formatRelativeTime } from "@utils/formatters";

const NoteDetailModal = ({ isOpen, onClose, note, onDownload, onRate }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscapeKey);
      return () => document.removeEventListener("keydown", handleEscapeKey);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !note) return null;

  const {
    title,
    description,
    subject,
    author,
    uploadDate,
    downloadCount,
    averageRating,
    reviewCount,
    fileType,
    tags,
    fileName,
    fileSize,
  } = note;

  const getDisplayFileType = () => {
    if (fileType) return fileType.toUpperCase();
    if (fileName && fileName.includes(".")) {
      return fileName.split(".").pop().toUpperCase();
    }
    return "PDF";
  };

  const formattedDate = formatRelativeTime(uploadDate);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text: `Lihat catatan: ${title}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalHeader onClose={onClose}>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <Badge variant="primary" size="sm">{subject}</Badge>
          <Badge variant="default" size="sm">{getDisplayFileType()}</Badge>
          {formattedDate && (
            <span className="text-base text-slate-500">{formattedDate}</span>
          )}
        </div>
        <h2 className="text-lg font-medium text-slate-900 leading-snug">
          {title}
        </h2>
      </ModalHeader>

      <ModalContent className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Avatar
              size="sm"
              initials={
                typeof author === "string"
                  ? author.charAt(0).toUpperCase()
                  : author?.name?.charAt(0)?.toUpperCase() || "A"
              }
            />
            <div>
              <p className="text-base font-medium text-slate-900">
                {typeof author === "string" ? author : author?.name || "Anonim"}
              </p>
              <p className="text-base text-slate-500">Penulis Catatan</p>
            </div>
          </div>
          <div className="text-right text-base text-slate-500">
            <p>{fileName || "-"}</p>
            <p>{formatFileSize(fileSize)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border border-slate-200 rounded-md divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-slate-900 font-medium text-base">
              <DownloadIcon className="w-4 h-4 text-blue-600" />
              <span>{downloadCount || 0}</span>
            </div>
            <p className="text-base text-slate-500 mt-0.5">Unduhan</p>
          </div>
          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-slate-900 font-medium text-base">
              <StarIcon className="w-4 h-4 text-amber-500" />
              <span>{averageRating?.toFixed(1) || "0.0"}</span>
            </div>
            <p className="text-base text-slate-500 mt-0.5">Rating</p>
          </div>
          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-slate-900 font-medium text-base">
              <ChatRoundIcon className="w-4 h-4 text-slate-600" />
              <span>{reviewCount || 0}</span>
            </div>
            <p className="text-base text-slate-500 mt-0.5">Ulasan</p>
          </div>
          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-slate-900 font-medium text-base">
              <EyeIcon className="w-4 h-4 text-slate-600" />
              <span>{(downloadCount || 0) * 3}</span>
            </div>
            <p className="text-base text-slate-500 mt-0.5">Dilihat</p>
          </div>
        </div>

        <div>
          <h3 className="text-base font-medium  text-slate-500 mb-1.5">
            Deskripsi
          </h3>
          <p
            className={`text-base text-slate-700 leading-relaxed ${
              !showFullDescription ? "line-clamp-4" : ""
            }`}
          >
            {description || "Tidak ada deskripsi untuk catatan ini."}
          </p>
          {description && description.length > 200 && (
            <button
              type="button"
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-base font-medium text-blue-600 hover:underline mt-1"
            >
              {showFullDescription ? "Tampilkan lebih sedikit" : "Baca selengkapnya"}
            </button>
          )}
        </div>

        {tags && tags.length > 0 && (
          <div>
            <h3 className="text-base font-medium  text-slate-500 mb-1.5">
              Tag
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-base px-2 py-0.5 bg-slate-100 text-slate-700 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </ModalContent>

      <ModalFooter>
        <div className="flex flex-wrap items-center justify-end gap-2 w-full">
          <Button variant="secondary" size="sm" onClick={handleShare}>
            Bagikan
          </Button>
          <Button variant="outline" size="sm" onClick={() => onRate(note)}>
            Beri Rating
          </Button>
          <Button size="sm" onClick={() => onDownload(note)}>
            Unduh Catatan
          </Button>
        </div>
      </ModalFooter>
    </Modal>
  );
};

export default NoteDetailModal;
