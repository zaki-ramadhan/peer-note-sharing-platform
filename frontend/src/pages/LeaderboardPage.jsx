import { useState, useEffect } from 'react';
import { Layout } from '@components/layout';
import { Avatar, Badge } from '@components/ui';
import { POINT_RULES, LEVEL_TIERS } from '@constants/platform';
import { generateDummyUsers, currentUser } from '@data/dummyData';

const LeaderboardPage = () => {
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [timeframe, setTimeframe] = useState('all-time');
    const [category, setCategory] = useState('points');

    useEffect(() => {
        const users = generateDummyUsers();
        let sortedUsers = [];
        switch (category) {
            case 'uploads':
                sortedUsers = [...users].sort((a, b) => b.uploadCount - a.uploadCount);
                break;
            case 'downloads':
                sortedUsers = [...users].sort((a, b) => b.downloadCount - a.downloadCount);
                break;
            case 'points':
            default:
                sortedUsers = [...users].sort((a, b) => b.points - a.points);
        }

        setLeaderboardData(sortedUsers.map((user, index) => ({
            ...user,
            rank: index + 1,
        })));
    }, [category, timeframe]);

    return (
        <Layout user={currentUser}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-['Hanken_Grotesk']">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
                    <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
                        Papan Peringkat
                    </h1>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex gap-1 bg-slate-100 p-1 rounded-md">
                            {[
                                { id: 'all-time', label: 'Semua' },
                                { id: 'this-month', label: 'Bulan Ini' },
                                { id: 'this-week', label: 'Minggu Ini' },
                            ].map((period) => (
                                <button
                                    key={period.id}
                                    type="button"
                                    onClick={() => setTimeframe(period.id)}
                                    className={`px-3 py-1 rounded text-base font-medium transition-colors ${
                                        timeframe === period.id
                                            ? 'bg-white text-slate-900'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    {period.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-1 bg-slate-100 p-1 rounded-md">
                            {[
                                { id: 'points', label: 'Poin' },
                                { id: 'uploads', label: 'Upload' },
                                { id: 'downloads', label: 'Download' },
                            ].map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setCategory(cat.id)}
                                    className={`px-3 py-1 rounded text-base font-medium transition-colors ${
                                        category === cat.id
                                            ? 'bg-slate-900 text-white'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {leaderboardData.slice(0, 3).map((user) => {
                        const isFirst = user.rank === 1;
                        return (
                            <div
                                key={user.id}
                                className={`rounded-lg p-5 flex items-center gap-4 ${
                                    isFirst
                                        ? 'bg-slate-900 text-white'
                                        : 'bg-white border border-slate-200 text-slate-900'
                                }`}
                            >
                                <span
                                    className={`text-2xl font-medium tabular-nums shrink-0 ${
                                        isFirst ? 'text-blue-400' : 'text-slate-400'
                                    }`}
                                >
                                    0{user.rank}
                                </span>
                                <Avatar
                                    src={user.avatar}
                                    alt={user.name}
                                    size="md"
                                    initials={user.name?.split(' ').map(n => n[0]).join('')}
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="text-base font-medium truncate">{user.name}</p>
                                    <p className={`text-base truncate ${isFirst ? 'text-slate-400' : 'text-slate-500'}`}>
                                        {user.university}
                                    </p>
                                    <p className={`text-base font-medium mt-1 tabular-nums ${isFirst ? 'text-blue-300' : 'text-blue-600'}`}>
                                        {user.points} poin · {user.uploadCount} upload
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mb-10">
                    <h2 className="text-base font-medium text-slate-900 mb-3">Peringkat Lainnya</h2>
                    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                        {leaderboardData.slice(3).map((user) => (
                            <div
                                key={user.id}
                                className={`flex items-center justify-between gap-3 py-3.5 px-2 ${
                                    user.id === currentUser.id ? 'bg-blue-50/60' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <span className="w-7 text-base font-medium text-slate-500 shrink-0 tabular-nums">
                                        #{user.rank}
                                    </span>
                                    <Avatar
                                        src={user.avatar}
                                        alt={user.name}
                                        size="sm"
                                        initials={user.name?.split(' ').map(n => n[0]).join('')}
                                    />
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="text-base font-medium text-slate-900 truncate">{user.name}</p>
                                            {user.id === currentUser.id && (
                                                <Badge variant="primary" size="sm">Anda</Badge>
                                            )}
                                        </div>
                                        <p className="text-base text-slate-500 truncate">{user.university}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 text-right shrink-0 tabular-nums">
                                    <div>
                                        <p className="text-base font-medium text-slate-900">{user.points}</p>
                                        <p className="text-base text-slate-500">Poin</p>
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-base font-medium text-slate-900">{user.uploadCount}</p>
                                        <p className="text-base text-slate-500">Upload</p>
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-base font-medium text-slate-900">{user.downloadCount}</p>
                                        <p className="text-base text-slate-500">Download</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
                    <div>
                        <h2 className="text-base font-medium text-slate-900 mb-3">Cara Mendapat Poin</h2>
                        <div className="divide-y divide-slate-200 text-base">
                            {[
                                ['Upload catatan', `+${POINT_RULES.uploadNote} poin`],
                                ['Catatan diunduh', `+${POINT_RULES.downloadNote} poin`],
                                ['Review 5 bintang', `+${POINT_RULES.fiveStarReview} poin`],
                                ['Post di forum', `+${POINT_RULES.forumPost} poin`],
                            ].map(([label, pts]) => (
                                <div key={label} className="flex justify-between py-2.5">
                                    <span className="text-slate-600">{label}</span>
                                    <span className="font-medium text-emerald-700">{pts}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-base font-medium text-slate-900 mb-3">Tingkatan Level</h2>
                        <div className="divide-y divide-slate-200 text-base">
                            {LEVEL_TIERS.map((tier) => (
                                <div key={tier.name} className="flex justify-between py-2.5">
                                    <span className="font-medium text-slate-900">{`${tier.name} (${tier.range})`}</span>
                                    <span className="text-slate-500">{tier.role}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default LeaderboardPage;
