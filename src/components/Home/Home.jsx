import React from 'react';

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-7xl bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
            {/* Hero Section */}
            <aside className="relative overflow-hidden text-black rounded-3xl sm:mx-16 mx-2 sm:py-16 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 shadow-2xl">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 max-w-screen-xl px-4 pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
                    <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
                        <div className="animate-fade-in-up">
                            <h2 className="text-4xl font-bold sm:text-6xl text-white drop-shadow-lg">
                                Download Now
                                <span className="hidden sm:block text-4xl bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                                    Your Next Adventure
                                </span>
                            </h2>
                            <p className="mt-4 text-lg text-white/90 font-medium">
                                Experience the future of digital innovation
                            </p>
                        </div>
                        
                        <div className="animate-fade-in-up-delay">
                            <a
                                className="inline-flex text-white items-center px-8 py-4 font-semibold bg-gradient-to-r from-orange-500 to-red-500 rounded-full hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group cursor-pointer"
                                href="#download"
                                aria-label="Download the application"
                            >
                                <svg
                                    fill="white"
                                    width="24"
                                    height="24"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    className="mr-3 group-hover:animate-bounce"
                                    aria-hidden="true"
                                >
                                    <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
                                </svg>
                                Download Now
                                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full flex items-center justify-start pl-8">
                    <div className="w-80 h-80 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-3xl border border-white/30 drop-shadow-2xl animate-float flex items-center justify-center">
                        <svg className="w-32 h-32 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                    </div>
                </div>
            </aside>

            {/* Features Section */}
            <div className="grid place-items-center sm:mt-20 mt-12">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                    <div className="sm:w-96 w-48 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center animate-pulse-slow">
                        <div className="text-center">
                            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 12l2 2 4-4" />
                            </svg>
                            <p className="text-gray-500 font-medium">Remote Control Features</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Title Section */}
            <div className="text-center py-16">
                <h1 className="text-2xl sm:text-6xl py-10 font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-gradient">
                    Revolutionary Remote Control
                </h1>
                <div className="max-w-2xl mx-auto px-4">
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Transform the way you interact with technology. Our cutting-edge remote solution 
                        brings seamless control to your fingertips with intuitive design and powerful features.
                    </p>
                </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-8 px-4 sm:px-16 pb-20">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 group">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">Lightning Fast</h3>
                    <p className="text-gray-600">Experience instant response times with our optimized performance engine.</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">Secure & Private</h3>
                    <p className="text-gray-600">Your data stays protected with enterprise-grade security protocols.</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 group">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">User Friendly</h3>
                    <p className="text-gray-600">Intuitive interface designed for users of all technical backgrounds.</p>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }

                @keyframes gradient {
                    0%, 100% {
                        background-size: 200% 200%;
                        background-position: left center;
                    }
                    50% {
                        background-size: 200% 200%;
                        background-position: right center;
                    }
                }

                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out;
                }

                .animate-fade-in-up-delay {
                    animation: fade-in-up 0.8s ease-out 0.2s both;
                }

                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }

                .animate-pulse-slow {
                    animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }

                .animate-gradient {
                    animation: gradient 3s ease infinite;
                }
            `}</style>
        </div>
    );
}