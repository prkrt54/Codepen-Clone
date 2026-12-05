import { useRef, useState } from "react";
import { login, register } from "../api/authApi";

const AuthForm = ({ mode, onAuthenticated, initialError }) => {
    const isSignup = mode === "signup";
    const [feedback, setFeedback] = useState(
        initialError ? { type: "error", message: initialError } : null
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const requestInProgress = useRef(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (requestInProgress.current) {
            return;
        }

        const formData = new FormData(event.currentTarget);
        const password = formData.get("password");

        if (isSignup && password !== formData.get("confirmPassword")) {
            setFeedback({ type: "error", message: "Passwords do not match." });
            return;
        }

        const credentials = {
            email: formData.get("email"),
            password
        };

        setFeedback(null);
        requestInProgress.current = true;
        setIsSubmitting(true);

        try {
            const response = isSignup
                ? await register({
                    name: formData.get("name"),
                    ...credentials
                })
                : await login(credentials);

            onAuthenticated(response.user);
        } catch (error) {
            setFeedback({ type: "error", message: error.message });
        } finally {
            requestInProgress.current = false;
            setIsSubmitting(false);
        }
    };

    const clearFeedback = () => setFeedback(null);

    return (
        <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
            <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <header className="mb-8">
                    <a href="/" className="cursor-pointer text-xl font-semibold tracking-tight text-violet-700 transition-colors hover:text-violet-900">
                        CodeSpace
                    </a>
                    <h1 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
                        {isSignup ? "Create your account" : "Welcome back"}
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        {isSignup
                            ? "Sign up to get started with CodeSpace."
                            : "Log in to continue to CodeSpace."}
                    </p>
                </header>

                <form className="space-y-5" onSubmit={handleSubmit} onChange={clearFeedback}>
                    <fieldset disabled={isSubmitting} className="space-y-5">
                        {isSignup && (
                            <div>
                                <label htmlFor="name" className="mb-2 block cursor-pointer text-sm font-medium text-slate-700 hover:text-slate-900">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed"
                                />
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="mb-2 block cursor-pointer text-sm font-medium text-slate-700 hover:text-slate-900">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block cursor-pointer text-sm font-medium text-slate-700 hover:text-slate-900">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete={isSignup ? "new-password" : "current-password"}
                                minLength={6}
                                required
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed"
                            />
                        </div>

                        {isSignup && (
                            <div>
                                <label htmlFor="confirmPassword" className="mb-2 block cursor-pointer text-sm font-medium text-slate-700 hover:text-slate-900">
                                    Confirm password
                                </label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    minLength={6}
                                    required
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed"
                                />
                            </div>
                        )}
                    </fieldset>

                    {feedback && (
                        <p
                            className={`text-sm ${feedback.type === "error" ? "text-red-700" : "text-slate-600"}`}
                            role="alert"
                        >
                            {feedback.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full cursor-pointer rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting
                            ? (isSignup ? "Creating account..." : "Logging in...")
                            : (isSignup ? "Create Account" : "Login")}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600">
                    {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
                    <a
                        href={isSignup ? "/login" : "/signup"}
                        className="cursor-pointer font-medium text-violet-700 underline underline-offset-4 transition-colors hover:text-violet-900"
                    >
                        {isSignup ? "Log in" : "Sign up"}
                    </a>
                </p>
            </section>
        </main>
    );
};

export default AuthForm;
