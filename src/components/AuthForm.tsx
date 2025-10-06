import React from "react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
  fields: { name: string; type?: string; placeholder?: string }[];
  onSubmit: (data: Record<string,string>) => void;
  submitLabel?: string;
  error?: string | null;
  loading?: boolean;
  loginText?: string;
  signupText?: string;
  link: string;
  text: string;
};

export default function AuthForm({ title, fields, onSubmit, submitLabel = "Submit", error, loading , loginText, link,  signupText, text}: Props) {
  const [state, setState] = React.useState<Record<string,string>>(
    fields.reduce((acc, f) => ({ ...acc, [f.name]: "" }), {} as Record<string,string>)
  );

  return (
    <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[50%] xl:w-[30%] mx-auto bg-white py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-8 lg:px-10 rounded-xl shadow-lg">
      <h2 className="text-xl sm:text-2xl md:text-3xl text-center font-semibold mb-4 sm:mb-6">{title}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(state);
        }}
      >
        {fields.map((f) => (
          <div key={f.name} className="mb-3 sm:mb-4">
            <input
              type={f.type ?? "text"}
              placeholder={f.placeholder ?? f.name}
              value={state[f.name]}
              onChange={(e) => setState((s) => ({ ...s, [f.name]: e.target.value }))}
              className="w-full border border-[#bdbdbd] rounded px-3 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        ))}
        {error && (
          <div className="text-red-600 text-sm sm:text-base mb-3 sm:mb-4 p-2 sm:p-3 bg-red-50 rounded border border-red-200">
            {error}
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2.5 sm:py-3 md:py-3.5 rounded text-sm sm:text-base font-medium hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
          disabled={loading}
        >
          {loading ? "Please wait..." : submitLabel}
        </button>
        <div className="mt-3 sm:mt-4 text-center">
          <Link 
            to={`/${link}`} 
            className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 transition-colors"
          >
            {text} <span className="text-blue-600 font-medium hover:text-blue-700 hover:underline">{loginText}{signupText}</span>
          </Link>
        </div>
      </form>
    </div>
  );
}