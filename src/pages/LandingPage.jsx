const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LandingPage = () => {
    const handleGoogleLogin = () => {
        window.location.href = `${API_URL}/api/auth/google`;
    };

    return (
        <div className="relative min-h-[85vh] bg-gradient-to-br from-[#020617] via-[#042f2e] to-[#0f766e] flex flex-col items-center justify-center text-center overflow-x-hidden">
            {/* Glow effect behind hero */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500 opacity-20 blur-3xl rounded-full pointer-events-none z-0" />

            {/* Navbar */}
            <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-6xl mx-auto w-full bg-black/30 backdrop-blur-md border-b border-white/10 rounded-xl mt-6">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-teal-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <span className="text-teal-400 font-semibold text-xl tracking-tight">MailSense</span>
                </div>
                <button
                    onClick={handleGoogleLogin}
                    className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-6 py-3 shadow-md hover:shadow-lg hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all duration-200"
                >
                    Sign In →
                </button>
            </header>

            {/* Hero */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-6xl mx-auto px-6 py-20 animate-fade-in">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-400/20 text-teal-300 text-sm font-medium px-4 py-2 rounded-full mb-8 animate-fade-in">
                    <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                    Gmail-powered email search
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white mb-6 animate-fade-in">
                    <span className="bg-gradient-to-r from-teal-400 to-emerald-400 text-transparent bg-clip-text">
                        Smarter Gmail search starts here.
                    </span>
                </h1>

                <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed mb-8 animate-fade-in">
                    MailSense helps you instantly find any email in your Gmail using powerful, fast, and secure search — all in one clean dashboard.
                </p>

                {/* CTA */}
                <button
                    onClick={handleGoogleLogin}
                    className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-6 py-3 shadow-md hover:shadow-lg hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all duration-200 flex items-center gap-3 text-lg font-semibold mx-auto animate-fade-in"
                >
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Sign in with Google
                </button>

                {/* Privacy note */}
                <p className="text-gray-400 text-sm mt-5 animate-fade-in">
                    🔒 We only request read-only access to your Gmail. Your emails stay private.
                </p>
            </main>

            {/* Features row */}
            <section className="relative z-10 mt-12 mb-10 px-6 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {[
                        { icon: "🔍", title: "Smart Search", desc: "Find any email by typing a keyword." },
                        { icon: "⚡", title: "Real-Time Results", desc: "Gmail API returns results in real time." },
                        { icon: "📜", title: "Search Insights", desc: "Your past searches saved automatically." },
                    ].map((f) => (
                        <div
                            key={f.title}
                            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5 shadow-md hover:shadow-xl hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all duration-300 text-left animate-fade-in"
                        >
                            <span className="text-2xl mb-3 block">{f.icon}</span>
                            <h3 className="text-white font-semibold text-lg mb-1">{f.title}</h3>
                            <p className="text-gray-400 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
