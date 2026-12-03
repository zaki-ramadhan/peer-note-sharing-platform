import { useState } from "react";
import {
  DownloadIcon,
  EyeIcon,
  HeartIcon,
  ShareIcon,
  LikeIcon,
} from "@solar-icons/react/linear";
import { HeartIcon as HeartBoldIcon } from "@solar-icons/react/bold";
import { Button, Rating, Badge, Avatar } from "@ui";
import { formatRelativeTime } from "@utils/formatters";
import { useFavorites } from "@hooks/useFavorites";
import RatingModal from "./RatingModal";
import {
  showDownloadStartToast,
  showDownloadSuccessToast,
  showDownloadErrorToast,
  showRatingSuccessToast,
  showRatingErrorToast,
  showShareSuccessToast,
  showCopySuccessToast,
  showShareErrorToast,
  showGenericErrorToast,
} from "@utils/toastUtils";

const NoteCard = ({
  note,
  onDownload,
  onRate,
  onViewDetails,
  compact = false,
  mini = false,
  showFavoriteButton = true,
}) => {
  const { toggleFavorite, isFavorite, loading: favLoading } = useFavorites();
  const [showRatingModal, setShowRatingModal] = useState(false);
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
  } = note;

  const formatDate = (date) => formatRelativeTime(date);

  const handleFavorite = async () => {
    if (favLoading) return;
    try {
      await toggleFavorite(note.id);
    } catch {
      showGenericErrorToast("Gagal mengubah status favorit.");
    }
  };

  const handleDownload = async () => {
    try {
      showDownloadStartToast(note.title);
      if (onDownload) onDownload(note);
      setTimeout(() => showDownloadSuccessToast(note.title), 1000);
    } catch {
      showDownloadErrorToast();
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: note.title,
          text: `Lihat catatan ini: ${note.title}`,
          url: window.location.href,
        });
        showShareSuccessToast();
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showCopySuccessToast();
      }
    } catch {
      showShareErrorToast();
    }
  };

  const handleSubmitRating = async (targetNote, rating, comment) => {
    try {
      if (onRate) onRate(targetNote, rating, comment);
      showRatingSuccessToast(targetNote.title);
    } catch {
      showRatingErrorToast();
    }
  };

  const authorName = typeof author === "string" ? author : author?.name || "Anonim";
  const authorAvatar = typeof author === "object" ? author?.avatar : null;

  if (mini) {
    return (
      <div className="h-full flex flex-col bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors font-['Hanken_Grotesk']">
        <div className="flex items-center justify-between gap-2 mb-2">
          <Badge variant="primary" size="sm">{subject}</Badge>
          <span className="text-base text-slate-400">
            {fileType?.toUpperCase() || "PDF"}
          </span>
        </div>
        <button
          onClick={() => onViewDetails(note)}
          className="text-left mb-2"
        >
          <h3 className="text-base font-medium text-slate-900 hover:text-blue-600 line-clamp-2 leading-snug">
            {title}
          </h3>
        </button>
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-base text-slate-500">
          <Rating value={averageRating} readonly size="sm" />
          <span className="inline-flex items-center gap-1 tabular-nums">
            <DownloadIcon className="w-3.5 h-3.5" />
            {downloadCount}
          </span>
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="py-4 px-2 hover:bg-white rounded-md transition-colors font-['Hanken_Grotesk']">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="primary" size="sm">{subject}</Badge>
              <span className="text-base text-slate-400">
                {fileType?.toUpperCase() || "PDF"}
              </span>
              <span className="text-base text-slate-400">· {authorName}</span>
            </div>
            <button
              onClick={() => onViewDetails(note)}
              className="text-left"
            >
              <h3 className="text-base font-medium text-slate-900 hover:text-blue-600 line-clamp-1">
                {title}
              </h3>
            </button>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Rating value={averageRating} readonly size="sm" showValue />
            <span className="text-base text-slate-500 inline-flex items-center gap-1 tabular-nums">
              <DownloadIcon className="w-3.5 h-3.5" />
              {downloadCount}
            </span>
            <Button size="sm" onClick={handleDownload}>
              Unduh
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-300 transition-colors font-['Hanken_Grotesk']">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Badge variant="primary" size="sm">{subject}</Badge>
          <Badge variant="default" size="sm">
            {fileType?.toUpperCase() || "PDF"}
          </Badge>
        </div>
        <div className="flex items-center gap-1 text-base text-slate-600 shrink-0">
          <Rating value={averageRating} readonly size="sm" showValue />
          <span className="text-slate-400">({reviewCount})</span>
        </div>
      </div>

      <div className="mb-3 flex-1">
        <button
          onClick={() => onViewDetails(note)}
          className="text-left w-full"
        >
          <h3 className="text-base font-medium text-slate-900 hover:text-blue-600 line-clamp-2 leading-snug">
            {title}
          </h3>
        </button>
        <p className="text-base text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
          {description}
        </p>
      </div>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="text-base px-2 py-0.5 bg-slate-100 text-slate-600 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between py-3 border-t border-slate-100 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar
            src={authorAvatar}
            alt={authorName}
            size="xs"
            initials={authorName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          />
          <div className="min-w-0">
            <p className="text-base font-medium text-slate-900 truncate">
              {authorName}
            </p>
            <p className="text-base text-slate-400 truncate">
              {formatDate(uploadDate)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-base text-slate-500 shrink-0 tabular-nums">
          <span className="inline-flex items-center gap-1">
            <DownloadIcon className="w-3.5 h-3.5" />
            {downloadCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <EyeIcon className="w-3.5 h-3.5" />
            {downloadCount * 3}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-auto">
        <Button className="flex-1" size="sm" onClick={handleDownload}>
          Unduh
        </Button>
        {showFavoriteButton && (
          <Button
            variant="secondary"
            size="sm"
            onClick={handleFavorite}
            disabled={favLoading}
            aria-label="Favorit"
            className="px-2.5"
          >
            {isFavorite(note.id) ? (
              <HeartBoldIcon className="w-4 h-4 text-red-500" />
            ) : (
              <HeartIcon className="w-4 h-4 text-slate-500" />
            )}
          </Button>
        )}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowRatingModal(true)}
          aria-label="Beri rating"
          className="px-2.5"
        >
          <LikeIcon className="w-4 h-4 text-slate-500" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleShare}
          aria-label="Bagikan"
          className="px-2.5"
        >
          <ShareIcon className="w-4 h-4 text-slate-500" />
        </Button>
      </div>

      <RatingModal
        isOpen={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        note={note}
        onSubmitRating={handleSubmitRating}
      />
    </div>
  );
};

export default NoteCard;
