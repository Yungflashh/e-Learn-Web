import React from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../stores/auth";


export default function SignUp() {
  const { signup } = useAuth();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const nav = useNavigate();

  return (
    <div className="bg-[#bdbdbd] min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="w-full max-w-md">
        <AuthForm
          title="Create an account"
          fields={[
            { name: "name", placeholder: "Full name" },
            { name: "email", type: "email" },
            { name: "password", type: "password" },
          ]}
          onSubmit={async (data) => {
            setError(null);
            setLoading(true);
            try {
              await signup(data.email, data.password, data.name);
              nav("/modules");
            } catch (err: any) {
              setError(err.message ?? "Signup failed");
            } finally {
              setLoading(false);
            }
          }}
          submitLabel="Sign up"
          error={error}
          loading={loading}
          link="login"
          text="Already have an Account?"
          loginText="login"
        />
      </div>
    </div>
  );
}