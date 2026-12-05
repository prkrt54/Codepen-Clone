import AuthForm from "../components/AuthForm";

const Login = ({ onAuthenticated, initialError }) => (
    <AuthForm
        mode="login"
        onAuthenticated={onAuthenticated}
        initialError={initialError}
    />
);

export default Login;
