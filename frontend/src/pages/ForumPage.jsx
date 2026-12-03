import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { MagnifierIcon, LikeIcon, ReplyIcon } from '@solar-icons/react/linear';
import { Layout } from '@components/layout';
import { Button, Input, Badge, Avatar } from '@components/ui';
import { FORUM_CATEGORIES } from '@constants/platform';
import { formatRelativeTime } from '@utils/formatters';
import { generateDummyForumPosts, currentUser } from '@data/dummyData';

const ForumPage = () => {
    const [posts, setPosts] = useState([]);
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('newest');

    const categories = FORUM_CATEGORIES;

    useEffect(() => {
        const forumPosts = [
            ...generateDummyForumPosts(),
            {
                id: '3',
                title: 'Tips Menghadapi Ujian Akhir Semester',
                content: 'Sharing strategi belajar yang efektif untuk persiapan UAS. Mulai dari schedule belajar sampai teknik mengingat...',
                author: { id: 'user3', name: 'Budi Santoso', avatar: null },
                subject: 'Tips Belajar',
                createdAt: '2025-07-12T16:20:00Z',
                replyCount: 18,
                likes: 15,
                tags: ['tips', 'ujian', 'belajar']
            },
            {
                id: '4',
                title: 'Diskusi: Algoritma Machine Learning untuk Pemula',
                content: 'Mari diskusi tentang algoritma ML yang mudah dipahami untuk pemula. Apa yang sebaiknya dipelajari dulu?',
                author: { id: 'user4', name: 'Diana Putri', avatar: null },
                subject: 'Komputer',
                createdAt: '2025-07-11T11:30:00Z',
                replyCount: 7,
                likes: 9,
                tags: ['machine learning', 'programming', 'pemula']
            }
        ];
        setPosts(forumPosts);
        setFilteredPosts(forumPosts);
    }, []);

    useEffect(() => {
        let filtered = [...posts];

        if (searchTerm) {
            const q = searchTerm.toLowerCase();
            filtered = filtered.filter(post =>
                post.title.toLowerCase().includes(q) ||
                post.content.toLowerCase().includes(q)
            );
        }

        if (selectedCategory) {
            filtered = filtered.filter(post => post.subject === selectedCategory);
        }

        switch (sortBy) {
            case 'newest':
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'popular':
                filtered.sort((a, b) => b.likes - a.likes);
                break;
            case 'replies':
                filtered.sort((a, b) => b.replyCount - a.replyCount);
                break;
            default:
                break;
        }

        setFilteredPosts(filtered);
    }, [posts, searchTerm, selectedCategory, sortBy]);

    const formatDate = (dateString) => formatRelativeTime(dateString);

    return (
        <Layout user={currentUser}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-['Hanken_Grotesk']">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-200 mb-8">
                    <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
                        Forum Diskusi
                    </h1>
                    <Link to="/forum/create">
                        <Button size="sm">Buat Post Baru</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <aside className="lg:col-span-3 space-y-6">
                        <div>
                            <h2 className="text-base font-medium  text-slate-500 mb-3">
                                Kategori
                            </h2>
                            <div className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
                                <button
                                    type="button"
                                    onClick={() => setSelectedCategory('')}
                                    className={`px-3 py-1.5 text-left text-base rounded-md whitespace-nowrap transition-colors ${
                                        selectedCategory === ''
                                            ? 'bg-slate-900 text-white font-medium'
                                            : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                >
                                    Semua Topik
                                </button>
                                {categories.map(category => (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => setSelectedCategory(category === selectedCategory ? '' : category)}
                                        className={`px-3 py-1.5 text-left text-base rounded-md whitespace-nowrap transition-colors ${
                                            selectedCategory === category
                                                ? 'bg-slate-900 text-white font-medium'
                                                : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="hidden lg:block pt-5 border-t border-slate-200">
                            <h2 className="text-base font-medium  text-slate-500 mb-3">
                                Ringkasan
                            </h2>
                            <div className="space-y-2 text-base">
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Total Diskusi</span>
                                    <span className="font-medium text-slate-900 tabular-nums">{posts.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Anggota Aktif</span>
                                    <span className="font-medium text-slate-900 tabular-nums">1,234</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Post Hari Ini</span>
                                    <span className="font-medium text-slate-900 tabular-nums">23</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="lg:col-span-9 space-y-5">
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1">
                                <Input
                                    icon={MagnifierIcon}
                                    placeholder="Cari diskusi..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-3 py-2 border border-slate-300 rounded-md text-base bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                            >
                                <option value="newest" className="bg-white text-slate-900">Terbaru</option>
                                <option value="popular" className="bg-white text-slate-900">Terpopuler</option>
                                <option value="replies" className="bg-white text-slate-900">Paling Dibalas</option>
                            </select>
                        </div>

                        {filteredPosts.length === 0 ? (
                            <div className="py-12 text-center border-t border-slate-200">
                                <p className="text-base text-slate-500">
                                    {searchTerm || selectedCategory
                                        ? 'Tidak ada diskusi yang sesuai dengan filter.'
                                        : 'Belum ada diskusi.'}
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                                {filteredPosts.map(post => (
                                    <article key={post.id} className="py-5">
                                        <div className="flex items-start gap-3.5">
                                            <Avatar
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                size="sm"
                                                initials={post.author.name?.split(' ').map(n => n[0]).join('')}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                                    <Badge variant="primary" size="sm">{post.subject}</Badge>
                                                    <span className="text-base text-slate-500">
                                                        {post.author.name} · {formatDate(post.createdAt)}
                                                    </span>
                                                </div>

                                                <h3 className="text-base font-medium text-slate-900 hover:text-blue-600 cursor-pointer mb-1.5">
                                                    {post.title}
                                                </h3>
                                                <p className="text-base text-slate-600 line-clamp-2 mb-3 leading-relaxed">
                                                    {post.content}
                                                </p>

                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <div className="flex items-center gap-5 text-base text-slate-500 tabular-nums">
                                                        <span className="inline-flex items-center gap-1.5">
                                                            <LikeIcon className="w-4 h-4" />
                                                            {post.likes}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1.5">
                                                            <ReplyIcon className="w-4 h-4" />
                                                            {post.replyCount} balasan
                                                        </span>
                                                    </div>
                                                    {post.tags && (
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {post.tags.map((tag, index) => (
                                                                <span key={index} className="text-base px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                                                                    #{tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ForumPage;
