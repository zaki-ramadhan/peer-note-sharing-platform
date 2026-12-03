import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { ArrowLeftIcon } from '@solar-icons/react/linear';
import { Layout } from '@components/layout';
import { Button, Input, Badge } from '@components/ui';
import { FORUM_CATEGORIES } from '@constants/platform';
import { currentUser } from '@data/dummyData';
import { showSuccessToast } from '@utils/toastUtils';

const CreatePostPage = () => {
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const categories = FORUM_CATEGORIES;

    const addTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim()) && tags.length < 5) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const onSubmit = async () => {
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            showSuccessToast('Diskusi berhasil dibuat!');
            reset();
            setTags([]);
            navigate('/forum');
        }, 1200);
    };

    return (
        <Layout user={currentUser}>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-['Hanken_Grotesk']">
                <div className="mb-6">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate('/forum')}
                        className="mb-3"
                    >
                        <ArrowLeftIcon className="w-4 h-4" />
                        <span>Kembali ke Forum</span>
                    </Button>
                    <h1 className="text-2xl font-medium text-slate-900">Buat Diskusi Baru</h1>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-base font-medium text-slate-700 mb-1.5">
                                Judul Diskusi *
                            </label>
                            <Input
                                {...register('title', { required: 'Judul harus diisi' })}
                                placeholder="Masukkan judul diskusi..."
                            />
                            {errors.title && (
                                <p className="text-red-600 text-base mt-1">{errors.title.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-base font-medium text-slate-700 mb-1.5">
                                Kategori *
                            </label>
                            <select
                                {...register('category', { required: 'Kategori harus dipilih' })}
                                className="w-full px-3 py-2 text-base border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                            >
                                <option value="" className="bg-white text-slate-900">Pilih kategori</option>
                                {categories.map(category => (
                                    <option key={category} value={category} className="bg-white text-slate-900">{category}</option>
                                ))}
                            </select>
                            {errors.category && (
                                <p className="text-red-600 text-base mt-1">{errors.category.message}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-base font-medium text-slate-700 mb-1.5">
                            Konten Diskusi *
                        </label>
                        <textarea
                            {...register('content', {
                                required: 'Konten diskusi harus diisi',
                                minLength: { value: 20, message: 'Konten minimal 20 karakter' }
                            })}
                            rows={6}
                            className="w-full px-3 py-2 text-base border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
                            placeholder="Tuliskan pertanyaan atau topik diskusi Anda..."
                        />
                        {errors.content && (
                            <p className="text-red-600 text-base mt-1">{errors.content.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-base font-medium text-slate-700 mb-1.5">
                            Tag (Opsional, maks. 5)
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
                                            ×
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                        <div className="flex gap-2">
                            <Input
                                type="text"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                placeholder="Tambah tag..."
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                            />
                            <Button type="button" variant="secondary" onClick={addTag}>
                                Tambah
                            </Button>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                        <Button type="button" variant="secondary" onClick={() => navigate('/forum')}>
                            Batal
                        </Button>
                        <Button type="submit" loading={submitting}>
                            {submitting ? 'Memposting...' : 'Publikasikan'}
                        </Button>
                    </div>
                </form>
            </div>
        </Layout>
    );
};

export default CreatePostPage;
