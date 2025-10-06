import React from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../stores/auth";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="bg-[#bdbdbd] h-screen flex items-center justify-center px-4">
      {" "}
      <AuthForm
        title="Welcome back"
        fields={[
          { name: "email", type: "email" },
          { name: "password", type: "password" },
        ]}
        onSubmit={async (data) => {
          setError(null);
          setLoading(true);
          try {
            await login(data.email, data.password);
            nav("/modules");
          } catch (err: any) {
            setError(err.message ?? "Login failed");
          } finally {
            setLoading(false);
          }
        }}
        submitLabel="Log in"
        error={error}
        loading={loading}
        link="signup"
        text="Don't have An Account"
        signupText="Create account"
      />
    </div>
  );
}
