import { useState } from 'react';
import { MagnifierIcon, FilterIcon, Widget2Icon, ListIcon } from '@solar-icons/react/linear';
import { Button, Input } from '@ui';
import { NOTE_SUBJECTS } from '@constants/platform';

const NoteFilters = ({
    onFilterChange,
    onSortChange,
    onViewChange,
    currentView = 'grid',
    filters = {},
    className = ''
}) => {
    const [showFilters, setShowFilters] = useState(false);
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedSubject, setSelectedSubject] = useState(filters.subject || '');
    const [selectedSort, setSelectedSort] = useState(filters.sort || 'newest');

    const subjects = NOTE_SUBJECTS;

    const sortOptions = [
        { value: 'newest', label: 'Terbaru' },
        { value: 'oldest', label: 'Terlama' },
        { value: 'rating', label: 'Rating Tertinggi' },
        { value: 'downloads', label: 'Paling Banyak Diunduh' },
        { value: 'title', label: 'Judul (A-Z)' }
    ];

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onFilterChange?.({ ...filters, search: value });
    };

    const handleSubjectChange = (subject) => {
        const newSubject = selectedSubject === subject ? '' : subject;
        setSelectedSubject(newSubject);
        onFilterChange?.({ ...filters, subject: newSubject });
    };

    const handleSortChange = (sort) => {
        setSelectedSort(sort);
        onSortChange?.(sort);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedSubject('');
        setSelectedSort('newest');
        onFilterChange?.({ search: '', subject: '', sort: 'newest' });
        onSortChange?.('newest');
    };

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    return (
        <div className={`${className}`}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                    <Input
                        icon={MagnifierIcon}
                        placeholder="Cari catatan, judul, atau deskripsi..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex rounded-md border border-slate-200 overflow-hidden">
                        <button
                            type="button"
                            onClick={() => onViewChange?.('grid')}
                            className={`p-2 ${currentView === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                            aria-label="Tampilan Grid"
                        >
                            <Widget2Icon className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onViewChange?.('list')}
                            className={`p-2 border-l border-slate-200 ${currentView === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                            aria-label="Tampilan List"
                        >
                            <ListIcon className="w-4 h-4" />
                        </button>
                    </div>

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <FilterIcon className="w-4 h-4" />
                        <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
                    </Button>
                </div>
            </div>

            {showFilters && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                    <div>
                        <label className="block text-base font-medium  text-slate-500 mb-2">
                            Mata Pelajaran
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                            {subjects.map((subject) => (
                                <button
                                    key={subject}
                                    type="button"
                                    onClick={() => handleSubjectChange(subject)}
                                    className={`px-2.5 py-1 text-base font-medium rounded-md border transition-colors ${selectedSubject === subject
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                        }`}
                                >
                                    {subject}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <label className="text-base font-medium text-slate-600">Urutkan:</label>
                            <select
                                value={selectedSort}
                                onChange={(e) => handleSortChange(e.target.value)}
                                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none"
                            >
                                {sortOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value} className="bg-white text-slate-900">
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                            Reset Filter
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NoteFilters;
