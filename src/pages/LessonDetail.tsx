import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getModuleById, getProgress, postProgress, sendHelpRequest } from "../services/mockApi";
import type { ModuleItem } from "../types/types";
import { useAuth } from "../stores/auth";
import ProgressBar from "../components/ProgressBar";
import { toast } from "react-toastify";

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  const [module, setModule] = useState<ModuleItem | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      if (!id) return;
      const m = await getModuleById(id);
      if (mounted) setModule(m);
      if (user) {
        const p = getProgress(user.id);
        setProgress(p[id] ?? 0);
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [id, user]);

  useEffect(() => {
    setCompletedLessons(new Set());
  }, [id]);

  if (!id) return <div className="p-6">No module selected</div>;

  const isCurrentLessonComplete = completedLessons.has(currentLessonIndex);

  async function handleMarkComplete() {
    if (!user || !module) return;
    const total = module.lessons.length;
    const newPercent = Math.min(100, Math.round(((currentLessonIndex + 1) / total) * 100));
    await postProgress(user.id, module.id, newPercent);
    setProgress(newPercent);
    setCompletedLessons(prev => new Set(prev).add(currentLessonIndex));
  }

  async function handleGetHelp() {
    if (!user) return;
    await sendHelpRequest(user.id, `Help requested for module ${id} at lesson ${currentLessonIndex + 1}`);
    toast.success("Help request sent. Support will respond soon");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <Link 
            to="/modules" 
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors mb-3 sm:mb-4 group"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Modules
          </Link>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 border border-slate-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="flex-1 min-w-0 w-full sm:w-auto">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-1 sm:mb-2 break-words">
                  {module?.title ?? "Module"}
                </h1>
                {module && (
                  <p className="text-xs sm:text-sm text-slate-600">
                    Lesson {currentLessonIndex + 1} of {module.lessons.length}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-md flex-shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-bold text-base sm:text-lg">{progress}%</span>
              </div>
            </div>

            <div className="relative">
              <ProgressBar percent={progress} />
              <p className="text-xs text-slate-500 mt-2">{progress}% complete</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12 sm:py-16 lg:py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-4 border-indigo-200 border-t-indigo-600 mb-3 sm:mb-4"></div>
              <p className="text-sm sm:text-base text-slate-600">Loading lesson...</p>
            </div>
          </div>
        ) : module ? (
          <>
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-4 sm:mb-5 lg:mb-6">
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-8">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3 break-words">
                  {module.lessons[currentLessonIndex].title}
                </h2>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur-sm">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    Interactive
                  </span>
                  <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur-sm">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    15 min
                  </span>
                  {isCurrentLessonComplete && (
                    <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-emerald-500 text-white">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Completed
                    </span>
                  )}
                </div>
              </div>

              <div className="px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-8 space-y-5 sm:space-y-6 lg:space-y-8">
                <div>
                  <p className="text-sm sm:text-base lg:text-lg text-slate-700 leading-relaxed">
                    {module.lessons[currentLessonIndex].content}
                  </p>
                </div>

                {module.lessons[currentLessonIndex].objectives?.length > 0 && (
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border-l-4 border-blue-500 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Learning Objectives</h3>
                    </div>
                    <ul className="space-y-2 sm:space-y-3">
                      {module.lessons[currentLessonIndex].objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs sm:text-sm lg:text-base text-slate-700 font-medium">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {module.lessons[currentLessonIndex].keyConcepts?.length > 0 && (
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border-l-4 border-purple-500 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Key Concepts</h3>
                    </div>
                    <ul className="space-y-2 sm:space-y-3">
                      {module.lessons[currentLessonIndex].keyConcepts.map((concept, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                          <span className="text-xs sm:text-sm lg:text-base text-slate-700 font-medium">{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {module.lessons[currentLessonIndex].examples?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Code Examples</h3>
                    </div>
                    <div className="bg-slate-900 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-lg overflow-x-auto">
                      <div className="space-y-2 sm:space-y-3">
                        {module.lessons[currentLessonIndex].examples.map((ex, idx) => (
                          <pre key={idx} className="text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed">{ex}</pre>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {module.lessons[currentLessonIndex].resources?.length > 0 && (
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Additional Resources</h3>
                    </div>
                    <ul className="space-y-2">
                      {module.lessons[currentLessonIndex].resources.map((res, idx) => (
                        <li key={idx}>
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs sm:text-sm text-amber-700 hover:text-amber-800 font-medium transition-colors group break-words"
                          >
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                            </svg>
                            {res.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {module.lessons[currentLessonIndex].quiz?.questions?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4 sm:mb-5 lg:mb-6">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Knowledge Check</h3>
                    </div>
                    <ul className="space-y-4 sm:space-y-5 lg:space-y-6">
                      {module.lessons[currentLessonIndex].quiz.questions.map((q, qIdx) => (
                        <li key={qIdx} className="bg-slate-50 rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-slate-200 shadow-sm">
                          <p className="font-bold text-slate-900 mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg break-words">
                            Question {qIdx + 1}: {q.question}
                          </p>
                          <ul className="space-y-2">
                            {q.options.map((opt, oIdx) => (
                              <li
                                key={oIdx}
                                className={`p-3 sm:p-4 rounded-lg border-2 transition-all ${
                                  q.answer === oIdx
                                    ? "border-emerald-500 bg-emerald-50"
                                    : "border-slate-200 bg-white hover:border-slate-300"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs sm:text-sm text-slate-700 font-medium break-words flex-1">{opt}</span>
                                  {q.answer === oIdx && (
                                    <span className="inline-flex items-center gap-1 text-emerald-600 text-xs sm:text-sm font-semibold flex-shrink-0">
                                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                      </svg>
                                      <span className="hidden sm:inline">Correct</span>
                                    </span>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-slate-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <button
                  onClick={() => setCurrentLessonIndex((i) => Math.max(0, i - 1))}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border-2 border-slate-300 hover:border-indigo-500 hover:bg-indigo-50 active:bg-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-300 disabled:hover:bg-transparent transition-all font-semibold text-sm sm:text-base text-slate-700"
                  disabled={currentLessonIndex === 0}
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                  <button
                    onClick={async () => {
                      await handleMarkComplete();
                      toast.success("Progress saved.");
                    }}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 active:from-emerald-700 active:to-green-700 text-white font-semibold text-xs sm:text-sm lg:text-base transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-emerald-500 disabled:hover:to-green-500"
                    disabled={isCurrentLessonComplete}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{isCurrentLessonComplete ? "Completed" : "Complete"}</span>
                  </button>

                  <button
                    onClick={handleGetHelp}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 active:from-rose-700 active:to-red-700 text-white font-semibold text-xs sm:text-sm lg:text-base transition-all shadow-md hover:shadow-lg"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <span>Help</span>
                  </button>
                </div>

                <button
                  onClick={() => setCurrentLessonIndex((i) => Math.min(module.lessons.length - 1, i + 1))}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-semibold text-sm sm:text-base disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                  disabled={currentLessonIndex === module.lessons.length - 1 || !isCurrentLessonComplete}
                >
                  Next
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-8 sm:p-10 lg:p-12 text-center">
            <svg className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto text-slate-400 mb-3 sm:mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg sm:text-xl font-semibold text-slate-700">Module not found</p>
            <p className="text-sm sm:text-base text-slate-500 mt-2">The lesson you're looking for doesn't exist.</p>
          </div>
        )}
      </div>
    </div>
  );
}