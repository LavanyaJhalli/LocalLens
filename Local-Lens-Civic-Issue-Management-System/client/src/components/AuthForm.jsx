import { useState } from "react";

function AuthForm({
  title,
  onSubmit,
  includeName = false,
  submitLabel,
  errorMessage = "",
  helperText = ""
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="surface-card overflow-hidden p-6 sm:p-8">
        <div className="space-y-5">
          <div className="inline-flex rounded-full border border-civic-100 bg-civic-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-civic-700">
            Secure access
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {title}
            </h1>
            {helperText && <p className="section-copy">{helperText}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Reliable reporting", "Report local issues with rich location context."],
              ["Transparent tracking", "Watch updates move from review to resolution."]
            ].map(([heading, copy]) => (
              <div key={heading} className="rounded-2xl border border-slate-200/70 bg-white/80 p-4">
                <p className="text-sm font-semibold text-slate-900">{heading}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <form className="surface-card space-y-5 p-6 sm:p-8" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-400">
            Account details
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">{submitLabel}</h2>
        </div>
        {errorMessage && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMessage}
          </div>
        )}
        {includeName && (
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">Full name</span>
            <input
              className="input-field"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>
        )}
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Email address</span>
          <input
            className="input-field"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Password</span>
          <input
            className="input-field"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>
        <button className="primary-button w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : submitLabel}
        </button>
      </form>
    </section>
  );
}

export default AuthForm;
