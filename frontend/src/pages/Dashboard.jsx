import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  GraphNewUpIcon,
  Book2Icon,
  CupStarIcon,
  ChatRoundIcon,
  ArrowRightUpIcon,
} from "@solar-icons/react/linear";
import Layout from "@components/layout/Layout";
import { Avatar, Badge, Button } from "@components/ui";
import { useAuth } from "@contexts/AuthContext";
import { generateDummyUsers } from "@data/dummyData";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalNotes: 0,
    totalUsers: 0,
    totalDownloads: 0,
    userPoints: 0,
  });
  const [topUploaders, setTopUploaders] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    const users = generateDummyUsers();

    setStats({
      totalNotes: 1256,
      totalUsers: users.length,
      totalDownloads: 28470,
      userPoints: user?.points || 0,
    });

    setTopUploaders(
      users
        .sort((a, b) => b.points - a.points)
        .slice(0, 5)
        .map((u, index) => ({ ...u, rank: index + 1 }))
    );

    setRecentActivity([
      {
        id: 1,
        message: 'Berhasil mengunggah "Advanced Algorithms"',
        time: "2 jam yang lalu",
        points: "+15",
      },
      {
        id: 2,
        message: "Catatan Anda menerima 5 unduhan baru",
        time: "4 jam yang lalu",
        points: "+10",
      },
      {
        id: 3,
        message: 'Menerima ulasan 5 bintang pada "Data Structures"',
        time: "1 hari yang lalu",
        points: "+8",
      },
      {
        id: 4,
        message: 'Membuka lencana "Knowledge Sharer"',
        time: "2 hari yang lalu",
        points: "+25",
      },
    ]);
  }, [user]);

  const statItems = [
    { title: "Total Catatan", value: stats.totalNotes, change: "+12.5%" },
    { title: "Pengguna Aktif", value: stats.totalUsers, change: "+8.3%" },
    { title: "Total Unduhan", value: stats.totalDownloads, change: "+23.1%" },
    { title: "Poin Anda", value: stats.userPoints, change: "+45 pts" },
  ];

  const quickActions = [
    { title: "Unggah Catatan", icon: Book2Icon, href: "/upload" },
    { title: "Jelajahi Catatan", icon: GraphNewUpIcon, href: "/notes" },
    { title: "Forum Diskusi", icon: ChatRoundIcon, href: "/forum" },
    { title: "Papan Peringkat", icon: CupStarIcon, href: "/leaderboard" },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-['Hanken_Grotesk']">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-200 mb-8">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
            Halo, {user?.name || "Pengguna"}
          </h1>
          <div className="flex items-center gap-2">
            <Link to="/notes">
              <Button variant="secondary" size="sm">Jelajahi Catatan</Button>
            </Link>
            <Link to="/upload">
              <Button size="sm">Unggah Catatan</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-6 border-b border-slate-200">
              {statItems.map((item, idx) => (
                <div key={idx}>
                  <p className="text-base text-slate-500">{item.title}</p>
                  <p className="text-2xl font-medium text-slate-900 tabular-nums mt-1">
                    {item.value.toLocaleString()}
                  </p>
                  <p className="text-base text-emerald-600 mt-0.5">
                    {item.change}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-medium text-slate-900">
                  Aktivitas Terbaru
                </h2>
                <Badge variant="primary">Terbaru</Badge>
              </div>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">
                        {activity.message}
                      </p>
                      <p className="text-base text-slate-500 mt-0.5">
                        {activity.time}
                      </p>
                    </div>
                    <Badge variant="success" className="shrink-0">
                      {activity.points}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200">
                <h2 className="text-base font-medium text-slate-900">Aksi Cepat</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={index}
                      to={action.href}
                      className="group flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="text-base font-medium text-slate-900 truncate">
                          {action.title}
                        </span>
                      </div>
                      <ArrowRightUpIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-medium text-slate-900">
                  Kontributor Teratas
                </h2>
                <Link to="/leaderboard" className="text-base text-blue-600 hover:underline font-medium">
                  Semua
                </Link>
              </div>
              <div className="divide-y divide-slate-200">
                {topUploaders.map((uploader) => (
                  <div
                    key={uploader.id}
                    className="flex items-center gap-3 px-4 py-3"
                  >
                    <span className="w-5 text-base font-medium text-slate-500 shrink-0 tabular-nums">
                      #{uploader.rank}
                    </span>
                    <Avatar
                      src={uploader.avatar}
                      alt={uploader.name}
                      size="sm"
                      initials={uploader.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">
                        {uploader.name}
                      </p>
                      <p className="text-base text-slate-500 truncate">
                        {uploader.uploadCount} catatan · {uploader.university}
                      </p>
                    </div>
                    <span className="text-base font-medium text-blue-600 shrink-0 tabular-nums">
                      {uploader.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
