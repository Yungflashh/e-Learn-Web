import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getModules, getProgress } from "../services/mockApi";
import type { ModuleItem } from "../types/types";
import { useAuth } from "../stores/auth";
import ProgressBar from "../components/ProgressBar";

export default function ModulesList() {
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const m = await getModules();
      if (!mounted) return;
      setModules(m);
      if (user) {
        const p = getProgress(user.id);
        setProgressMap(p);
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <header className="mb-6 sm:mb-8 lg:mb-12">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div className="w-full sm:w-auto">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-1 sm:mb-2">
                  Learning Modules
                </h1>
              </div>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-indigo-50 to-purple-50 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-indigo-200">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-md flex-shrink-0">
                    {user?.email?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-xs text-slate-500 font-medium">Welcome back</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate">{user?.email}</span>
                  </div>
                </div>

                <button
                  onClick={() => logout()}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 active:from-rose-700 active:to-red-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="hidden xs:inline">Log out</span>
                  <span className="xs:hidden">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-12 sm:py-16 lg:py-20">
            <div className="text-center px-4">
              <div className="inline-block animate-spin rounded-full h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 border-4 border-indigo-200 border-t-indigo-600 mb-4 sm:mb-6"></div>
              <p className="text-base sm:text-lg text-slate-600 font-medium">Loading modules...</p>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">Please wait while we fetch your content</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {modules.map((m) => {
              const progress = progressMap[m.id] ?? 0;
              const isStarted = progress > 0;
              const isComplete = progress === 100;
              
              return (
                <div
                  key={m.id}
                  className="group bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col"
                >
                  <div className="relative bg-gradient-to-br from-blue-500 via-blue-400 px-4 sm:px-5 lg:px-6 py-5 sm:py-6 lg:py-8">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        {isComplete ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full shadow-md">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Completed
                          </span>
                        ) : isStarted ? (
                          <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full shadow-md">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            In Progress
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Not Started
                          </span>
                        )}
                        <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                          </svg>
                        </div>
                      </div>
                      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 line-clamp-2 group-hover:scale-[1.02] transition-transform">
                        {m.title}
                      </h2>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 px-4 sm:px-5 lg:px-6 py-4 sm:py-5 lg:py-6 flex flex-col">
                    <p className="text-xs sm:text-sm text-slate-600 mb-4 sm:mb-5 lg:mb-6 line-clamp-3 leading-relaxed flex-1">
                      {m.description}
                    </p>

                    <div className="mb-4 sm:mb-5 lg:mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-700">Progress</span>
                        <span className="text-xs font-bold text-indigo-600">{progress}%</span>
                      </div>
                      <ProgressBar percent={progress} />
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-slate-500">
                          {isComplete ? "🎉 Module completed!" : isStarted ? "Keep going!" : "Start learning"}
                        </span>
                        {progress > 0 && !isComplete && (
                          <span className="text-xs text-slate-500">{100 - progress}% remaining</span>
                        )}
                      </div>
                    </div>

                    <Link
                      to={`/modules/${m.id}`}
                      className="group/btn relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-xl overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isComplete ? (
                          <>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden xs:inline">Review Module</span>
                            <span className="xs:hidden">Review</span>
                          </>
                        ) : isStarted ? (
                          <>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden xs:inline">Continue Learning</span>
                            <span className="xs:hidden">Continue</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden xs:inline">Start Module</span>
                            <span className="xs:hidden">Start</span>
                          </>
                        )}
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                    </Link>
                  </div>

                  <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && modules.length === 0 && (
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-slate-200 p-8 sm:p-10 lg:p-12 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">No Modules Available</h3>
            <p className="text-sm sm:text-base text-slate-600">Check back soon for new learning content!</p>
          </div>
        )}
      </div>
    </div>
  );
}