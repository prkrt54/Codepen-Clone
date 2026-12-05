import { useCallback, useContext, useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import Editor from "./components/Editor"
import Result from "./components/Result"
import { DataContext } from "./context/DataProvider";
import { getCurrentUser, logout } from "./api/authApi";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const getCurrentPath = () => window.location.pathname.replace(/\/+$/, "") || "/";

const editorTabs = [
  { language: "html", label: "HTML", icon: "ri-code-s-slash-line", iconColor: "#E34F26" },
  { language: "css", label: "CSS", icon: "ri-hashtag", iconColor: "#264DE4" },
  { language: "javascript", label: "JavaScript", icon: "ri-javascript-fill", iconColor: "#F7DF1E" }
];

const App = () => {
  const {html, setHtml, css, setCss, js, setJs, defaultCode} = useContext(DataContext);
  const [path, setPath] = useState(getCurrentPath);
  const [activeLanguage, setActiveLanguage] = useState("html");
  const [autoRun, setAutoRun] = useState(true);
  const [runRequest, setRunRequest] = useState(0);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isSessionChecked, setIsSessionChecked] = useState(false);
  const [sessionError, setSessionError] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(null);
  const logoutInProgress = useRef(false);
  const resetTriggerRef = useRef(null);
  const resetCancelRef = useRef(null);
  const resetDialogRef = useRef(null);

  const navigate = useCallback((nextPath, replace = false) => {
    if (window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState(null, "", nextPath);
      } else {
        window.history.pushState(null, "", nextPath);
      }
    }
    setPath(nextPath);
  }, []);

  useEffect(() => {
    let isMounted = true;

    getCurrentUser()
      .then(({ user }) => {
        if (isMounted) {
          setCurrentUser(user);
          navigate("/", true);
        }
      })
      .catch((error) => {
        if (isMounted && error.status !== 401) {
          setSessionError(error.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsSessionChecked(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = getCurrentPath();
      if (currentUser && nextPath !== "/") {
        navigate("/", true);
        return;
      }
      setPath(nextPath);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [currentUser, navigate]);

  useEffect(() => {
    if (!isResetModalOpen) {
      return;
    }

    const trigger = resetTriggerRef.current;
    const handleModalKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsResetModalOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const buttons = resetDialogRef.current?.querySelectorAll("button:not([disabled])");
        if (!buttons?.length) {
          return;
        }

        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    window.addEventListener("keydown", handleModalKeyDown);
    resetCancelRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleModalKeyDown);
      if (trigger?.isConnected) {
        trigger.focus();
      }
    };
  }, [isResetModalOpen]);

  useEffect(() => {
    if (!downloadFeedback) {
      return;
    }

    const timeout = window.setTimeout(() => setDownloadFeedback(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [downloadFeedback]);

  const handleAuthenticated = (user) => {
    setCurrentUser(user);
    setSessionError(null);
    navigate("/", true);
  };

  const requestPreviewUpdate = () => {
    setRunRequest((currentRequest) => currentRequest + 1);
  };

  const handleReset = () => {
    setIsResetModalOpen(true);
  };

  const confirmReset = () => {
    setHtml(defaultCode.html);
    setCss(defaultCode.css);
    setJs(defaultCode.js);
    requestPreviewUpdate();
    setIsResetModalOpen(false);
  };

  const handleDownload = async () => {
    if (isDownloading) {
      return;
    }

    setIsDownloading(true);
    setDownloadFeedback(null);
    let downloadUrl;

    try {
      const projectZip = new JSZip();
      projectZip.file("index.html", `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CodeSpace Project</title>
  <link rel="stylesheet" href="./style.css">
</head>
<body>
${html}
<script src="./script.js"></script>
</body>
</html>
`);
      projectZip.file("style.css", css);
      projectZip.file("script.js", js);

      const zipBlob = await projectZip.generateAsync({ type: "blob" });
      downloadUrl = URL.createObjectURL(zipBlob);

      const downloadLink = document.createElement("a");
      try {
        downloadLink.href = downloadUrl;
        downloadLink.download = "codespace-project.zip";
        document.body.appendChild(downloadLink);
        downloadLink.click();
      } finally {
        downloadLink.remove();
      }

      setDownloadFeedback({
        type: "success",
        message: "Project ZIP downloaded."
      });
    } catch (error) {
      setDownloadFeedback({
        type: "error",
        message: `Download failed: ${error instanceof Error ? error.message : "Unable to create the ZIP file."}`
      });
    } finally {
      setIsDownloading(false);
      if (downloadUrl) {
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      }
    }
  };

  const handleLogout = async () => {
    if (logoutInProgress.current) {
      return;
    }

    logoutInProgress.current = true;
    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      await logout();
      setCurrentUser(null);
      navigate("/login", true);
    } catch (error) {
      setLogoutError(error.message);
    } finally {
      logoutInProgress.current = false;
      setIsLoggingOut(false);
    }
  };

  if (!isSessionChecked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-600" role="status">
          Checking your session...
        </p>
      </main>
    );
  }

  if (!currentUser) {
    const AuthPage = path === "/signup" ? Signup : Login;
    return (
      <AuthPage
        onAuthenticated={handleAuthenticated}
        initialError={sessionError}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#080b14] text-slate-200 lg:h-screen lg:overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-slate-800 bg-[#0d1220] px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-lg text-white">
            <i className="ri-code-s-slash-line" aria-hidden="true"></i>
          </div>
          <div>
            <h1 className="text-base font-semibold leading-5 text-white">CodeSpace</h1>
            <p className="text-xs text-slate-400">Real-Time Web Editor</p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <label className="flex h-9 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs text-slate-300 hover:text-white">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(event) => setAutoRun(event.target.checked)}
              className="h-4 w-4 cursor-pointer accent-violet-500 hover:accent-violet-400"
            />
            Auto Run
          </label>
          <button
            type="button"
            onClick={requestPreviewUpdate}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-violet-600 px-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed"
          >
            <i className="ri-play-fill" aria-hidden="true"></i>
            Run
          </button>
          <button
            type="button"
            onClick={handleReset}
            ref={resetTriggerRef}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700"
          >
            <i className="ri-refresh-line" aria-hidden="true"></i>
            Reset
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <i className="ri-download-line" aria-hidden="true"></i>
            {isDownloading ? "Preparing ZIP..." : "Download"}
          </button>
          <div className="mx-1 hidden h-7 border-l border-slate-700 sm:block" aria-hidden="true"></div>
          {logoutError && (
            <p className="text-xs text-red-300" role="alert">
              {logoutError}
            </p>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <i className="ri-logout-box-r-line" aria-hidden="true"></i>
            {isLoggingOut ? "Logging out..." : "Log out"}
          </button>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto p-3 lg:min-h-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:overflow-hidden">
        <section className="flex min-h-[440px] min-w-0 flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0e1422] lg:min-h-0">
          <div className="border-b border-slate-700/80 bg-[#111827]">
            <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-3">
              <h2 className="text-sm font-semibold text-slate-100">Code Editor</h2>
              <span className="hidden text-[11px] text-slate-500 sm:inline">
                HTML · CSS · JavaScript
              </span>
            </div>
            <div
              className="flex min-w-0 overflow-x-auto px-2"
              role="tablist"
              aria-label="Editor language"
            >
              {editorTabs.map((tab) => (
                <button
                  key={tab.language}
                  type="button"
                  role="tab"
                  aria-selected={activeLanguage === tab.language}
                  onClick={() => setActiveLanguage(tab.language)}
                  className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors hover:bg-slate-800/50 ${
                    activeLanguage === tab.language
                      ? "border-violet-500 text-violet-300"
                      : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <i className={`${tab.icon} text-sm`} style={{ color: tab.iconColor }} aria-hidden="true"></i>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-0 flex-1 bg-[#0b1020]">
            <div className={`absolute inset-0 ${activeLanguage === "html" ? "" : "hidden"}`}>
              <Editor language="html" value={html} onChange={setHtml} />
            </div>
            <div className={`absolute inset-0 ${activeLanguage === "css" ? "" : "hidden"}`}>
              <Editor language="css" value={css} onChange={setCss} />
            </div>
            <div className={`absolute inset-0 ${activeLanguage === "javascript" ? "" : "hidden"}`}>
              <Editor language="javascript" value={js} onChange={setJs} />
            </div>
          </div>
        </section>

        <section className="flex min-h-[360px] min-w-0 flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0e1422] lg:min-h-0">
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-700/80 bg-[#111827] px-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]"></span>
              Live Preview
            </h2>
            <span className="text-xs font-medium text-emerald-400">Live</span>
          </div>
          <div className="min-h-0 flex-1 bg-[#0b1020]">
            <Result autoRun={autoRun} runRequest={runRequest} />
          </div>
        </section>
      </main>

      <footer className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-800 bg-[#080b14] px-4 py-2 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          Saved locally
        </span>
        <span className="font-semibold uppercase tracking-wide text-violet-300">
          {activeLanguage}
        </span>
        <span className="hidden sm:inline">HTML · CSS · JavaScript</span>
      </footer>

      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4">
          <div
            ref={resetDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
            aria-describedby="reset-dialog-description"
            className="w-full max-w-md rounded-xl border border-slate-700 bg-[#0d1220] p-6 shadow-2xl"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-violet-500/10 text-xl text-violet-300">
              <i className="ri-error-warning-line" aria-hidden="true"></i>
            </div>
            <h2 id="reset-dialog-title" className="text-lg font-semibold text-white">
              Reset your code?
            </h2>
            <p id="reset-dialog-description" className="mt-2 text-sm leading-6 text-slate-300">
              Are you sure you want to reset all your code?
              <br />
              This action cannot be undone.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                ref={resetCancelRef}
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-violet-400"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmReset}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-violet-300"
              >
                Reset Code
              </button>
            </div>
          </div>
        </div>
      )}

      {downloadFeedback && (
        <p
          role={downloadFeedback.type === "error" ? "alert" : "status"}
          className={`fixed bottom-10 right-4 z-40 max-w-sm rounded-lg border px-4 py-3 text-sm shadow-lg ${
            downloadFeedback.type === "error"
              ? "border-red-500/40 bg-[#0d1220] text-red-300"
              : "border-emerald-500/40 bg-[#0d1220] text-emerald-300"
          }`}
        >
          {downloadFeedback.message}
        </p>
      )}
    </div>
  )
}

export default App
