import { useState } from "react";
import { useForm } from "react-hook-form";
import { UploadIcon, DocumentTextIcon, CloseIcon, AddIcon } from "@solar-icons/react/linear";
import { Layout } from "@components/layout";
import {
  Button,
  Input,
  Badge,
  SuccessModal,
} from "@components/ui";
import { useAuth } from "@contexts/AuthContext";
import { NOTE_SUBJECTS } from "@constants/platform";
import { formatFileSize } from "@utils/formatters";
import apiService from "@services/api";

const UploadPage = () => {
  const { refreshUserData } = useAuth();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [pointsEarned, setPointsEarned] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const subjects = NOTE_SUBJECTS;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const onSubmit = async (data) => {
    if (!selectedFile) {
      setUploadError("Silakan pilih file terlebih dahulu");
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("title", data.title);
      formData.append("subject", data.subject);
      formData.append("description", data.description);
      formData.append("tags", JSON.stringify(tags));

      const response = await apiService.uploadNote(formData);

      if (response.success) {
        await refreshUserData();
        setPointsEarned(response.data.pointsAwarded || 15);
        setShowSuccessModal(true);
        reset();
        setSelectedFile(null);
        setTags([]);
      } else {
        throw new Error(response.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadError(
        error.message || "Terjadi kesalahan saat mengupload. Silakan coba lagi."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-['Hanken_Grotesk']">
        <div className="mb-6">
          <h1 className="text-2xl font-medium text-slate-900">Upload Catatan</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5">
            <h2 className="text-base font-medium text-slate-900 mb-3">
              File Catatan
            </h2>
            <div
              className={`relative border-2 border-dashed rounded-md p-6 text-center transition-colors ${
                dragActive
                  ? "border-blue-500 bg-blue-50"
                  : selectedFile
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-300 hover:border-slate-400"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {selectedFile ? (
                <div className="space-y-2">
                  <DocumentTextIcon className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div>
                    <p className="text-base font-medium text-slate-900">
                      {selectedFile.name}
                    </p>
                    <p className="text-base text-slate-500">
                      {formatFileSize(selectedFile.size)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedFile(null)}
                  >
                    Ganti File
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <UploadIcon className="w-8 h-8 text-slate-400 mx-auto" />
                  <div>
                    <p className="text-base font-medium text-slate-900">
                      Tarik file ke sini atau klik untuk memilih
                    </p>
                    <p className="text-base text-slate-500 mt-0.5">
                      PDF, DOC, DOCX, PPT, PPTX (Maks. 10MB)
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-4">
            <h2 className="text-base font-medium text-slate-900">
              Detail Catatan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Judul Catatan"
                {...register("title", { required: "Judul harus diisi" })}
                error={errors.title?.message}
                placeholder="Masukkan judul catatan..."
              />

              <div>
                <label className="block text-base font-medium text-slate-700 mb-1.5">
                  Mata Pelajaran
                </label>
                <select
                  {...register("subject", {
                    required: "Mata pelajaran harus dipilih",
                  })}
                  className="w-full px-3 py-2 text-base border border-slate-300 rounded-md focus:outline-none focus:border-blue-600 bg-white text-slate-900"
                >
                  <option value="" className="bg-white text-slate-900">Pilih mata pelajaran</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject} className="bg-white text-slate-900">
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p className="text-red-600 text-base mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-base font-medium text-slate-700 mb-1.5">
                Deskripsi
              </label>
              <textarea
                {...register("description", {
                  required: "Deskripsi harus diisi",
                })}
                rows={4}
                className="w-full px-3 py-2 text-base border border-slate-300 rounded-md focus:outline-none focus:border-blue-600 bg-white text-slate-900 placeholder-slate-400"
                placeholder="Berikan deskripsi singkat tentang catatan ini..."
              />
              {errors.description && (
                <p className="text-red-600 text-base mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-base font-medium text-slate-700 mb-1.5">
                Tag
              </label>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {tags.map((tag, index) => (
                    <Badge key={index} variant="primary" className="gap-1">
                      #{tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-red-600"
                      >
                        <CloseIcon className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Tambah tag..."
                  onKeyDown={(e) =>
                    e.key === "Enter" && (e.preventDefault(), addTag())
                  }
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={addTag}
                  disabled={!tagInput.trim()}
                >
                  <AddIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {uploadError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-base">{uploadError}</p>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                reset();
                setSelectedFile(null);
                setTags([]);
                setUploadError(null);
              }}
            >
              Reset
            </Button>
            <Button
              type="submit"
              loading={uploading}
              disabled={!selectedFile || uploading}
            >
              {uploading ? "Mengupload..." : "Upload Catatan"}
            </Button>
          </div>
        </form>

        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="Upload Berhasil"
          message="Catatan Anda telah berhasil diunggah dan siap dibagikan dengan komunitas."
          points={pointsEarned}
          actionText="Lihat Catatan"
          onAction={() => {
            window.location.href = "/notes";
          }}
        />
      </div>
    </Layout>
  );
};

export default UploadPage;
