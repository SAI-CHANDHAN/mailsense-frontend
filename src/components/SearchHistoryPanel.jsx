const SearchHistoryPanel = ({ history, onSelectKeyword, loading }) => {
    if (loading) {
        return (
            <div className="flex items-center gap-2 text-teal-300 text-sm py-2">
                <span className="w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
                Loading history…
            </div>
        );
    }

    if (!history || history.length === 0) {
        return (
            <p className="text-gray-400 text-sm italic text-center">
                No search history yet. Try searching for a keyword!
            </p>
        );
    }

    return (
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-5 shadow-md">
            <h3 className="text-teal-300 uppercase tracking-wide text-sm mb-3">
                Recent Searches
            </h3>
            <div className="flex flex-wrap gap-2">
                {history.map((item) => (
                    <button
                        key={item._id}
                        onClick={() => onSelectKeyword(item.keyword)}
                        className="inline-flex items-center gap-1.5 bg-teal-600/10 hover:bg-teal-600/20 hover:text-teal-300 text-gray-300 text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-150 shadow-sm hover:shadow-md"
                    >
                        <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        {item.keyword}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SearchHistoryPanel;
