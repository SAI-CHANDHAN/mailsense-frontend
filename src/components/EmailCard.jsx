import { useState } from "react";

const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const parseSender = (from) => {
    // E.g. "John Doe <john@example.com>" -> { name: "John Doe", email: "john@example.com" }
    const match = from.match(/^(.*?)\s*<(.+)>$/);
    if (match) return { name: match[1].trim().replace(/"/g, ""), email: match[2] };
    return { name: from, email: from };
};

const EmailCard = ({ email, onReadMore, onReply }) => {
    const sender = parseSender(email.from);

    return (
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-5 shadow-md hover:shadow-xl hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all duration-300 animate-slide-up group">
            <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                    {sender.name[0]?.toUpperCase() || "?"}
                </div>

                <div className="flex-1 min-w-0">
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                            <p className="text-white font-semibold text-sm truncate max-w-xs">{sender.name}</p>
                            <p className="text-gray-300 text-xs truncate">{sender.email}</p>
                        </div>
                        <span className="text-gray-400 text-xs flex-shrink-0">{formatDate(email.date)}</span>
                    </div>

                    {/* Subject */}
                    <h3 className="text-white font-medium text-sm mb-2 line-clamp-1">{email.subject}</h3>

                    {/* Preview / Snippet */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{email.snippet}</p>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => onReadMore(email)}
                            className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-4 py-2 transition flex items-center gap-1.5 text-sm font-medium group-hover:translate-x-0.5"
                        >
                            Read More
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <button
                            onClick={() => onReply(email)}
                            className="bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-4 py-2 transition flex items-center gap-1.5 text-sm font-medium"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                            </svg>
                            Reply
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmailCard;
