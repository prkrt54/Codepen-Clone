import AuthForm from "../components/AuthForm";

const Signup = ({ onAuthenticated, initialError }) => (
    <AuthForm
        mode="signup"
        onAuthenticated={onAuthenticated}
        initialError={initialError}
    />
);

export default Signup;
