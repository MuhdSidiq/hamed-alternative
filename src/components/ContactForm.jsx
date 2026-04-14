import { useState } from "react";

// Step 0: form filling | Step 1: OTP verification | Step 2: success
export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  // Step 0 submit → send OTP
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      if (!res.ok) throw new Error("Failed to send verification code.");
      setStep(1);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 1 submit → verify OTP then send message
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Verify OTP
      const vRes = await fetch("/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp }),
      });
      if (!vRes.ok) {
        const d = await vRes.json().catch(() => ({}));
        throw new Error(d.error || "Invalid or expired code.");
      }
      // Send message
      const mRes = await fetch("/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!mRes.ok) throw new Error("Failed to send message.");
      setStep(2);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setError("");
    setLoading(true);
    try {
      await fetch("/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
    } catch {
      setError("Failed to resend code.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0);
    setFormData({ name: "", phone: "", email: "", message: "" });
    setOtp("");
    setError("");
  };

  return (
    <>
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
          <i className="fas fa-exclamation-circle" /> {error}
        </div>
      )}

      {/* Step 0 — Contact Form */}
      {step === 0 && (
        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="contact-name" className="font-semibold text-brand-navy">Full Name</label>
              <span className="text-xs text-gray-400">Required</span>
            </div>
            <input
              type="text" id="contact-name" name="name" required
              placeholder="Your name" value={formData.name} onChange={handleChange}
              className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="contact-phone" className="font-semibold text-brand-navy">Phone</label>
                <span className="text-xs text-gray-400">Required</span>
              </div>
              <div className="flex bg-[#f9fafb] rounded-lg overflow-hidden">
                <div className="bg-gray-100 px-3 py-3 flex items-center gap-2 border-r border-gray-200">
                  <img src="https://flagcdn.com/w20/my.png" width="20" alt="MY" />
                  <p className="text-lg text-gray-600 font-medium">+60</p>
                </div>
                <input
                  type="tel" id="contact-phone" name="phone" required
                  placeholder="(00) 000-0000" value={formData.phone} onChange={handleChange}
                  className="w-full bg-transparent border-none px-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-0 outline-none"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="contact-email" className="font-semibold text-brand-navy">Email</label>
                <span className="text-xs text-gray-400">Required</span>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <i className="far fa-envelope" />
                </span>
                <input
                  type="email" id="contact-email" name="email" required
                  placeholder="your@email.com" value={formData.email} onChange={handleChange}
                  className="w-full bg-[#f9fafb] border-none rounded-lg pl-10 pr-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="contact-message" className="font-semibold text-brand-navy">Your message</label>
              <span className="text-xs text-gray-400">Required</span>
            </div>
            <textarea
              id="contact-message" name="message" rows={5} required
              placeholder="Type your message here" value={formData.message} onChange={handleChange}
              className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none resize-none"
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-brand-purple text-white font-bold py-3 rounded-lg hover:bg-brand-purple-dark transition-colors active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed shadow-sm shadow-brand-purple/30"
          >
            {loading ? "Sending code…" : "Send Message"}
          </button>
          <p className="text-xs text-center text-gray-400">
            <i className="fas fa-shield-alt mr-1" />
            A verification code will be sent to your email before your message is submitted.
          </p>
        </form>
      )}

      {/* Step 1 — OTP */}
      {step === 1 && (
        <form onSubmit={handleOtpSubmit} className="space-y-6">
          <div className="text-center mb-4">
            <div className="w-16 h-16 rounded-full bg-brand-purple/10 flex items-center justify-center mx-auto mb-4">
              <i className="far fa-envelope-open text-brand-purple text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-brand-navy">Verify your email</h3>
            <p className="text-brand-gray text-sm mt-1">
              We sent a 6-digit code to <span className="font-semibold text-brand-navy">{formData.email}</span>
            </p>
          </div>

          <div>
            <label className="block font-semibold text-brand-navy mb-2 text-center">One-Time Code</label>
            <input
              type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6}
              placeholder="000000" required
              value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy text-center tracking-[0.5em] text-2xl placeholder-gray-300 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
            />
          </div>

          <p className="text-xs text-center text-gray-400">
            Didn't receive it?{" "}
            <button type="button" onClick={resendOtp} disabled={loading} className="text-brand-purple underline">
              Resend code
            </button>
          </p>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(0)} className="px-5 py-3 border border-gray-200 rounded-lg text-brand-navy font-semibold hover:bg-gray-50 transition">
              Back
            </button>
            <button
              type="submit" disabled={loading || otp.length < 6}
              className="flex-1 bg-brand-purple text-white font-bold py-3 rounded-lg hover:bg-brand-purple-dark transition-colors disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying…" : "Verify & Send"}
            </button>
          </div>
        </form>
      )}

      {/* Step 2 — Success */}
      {step === 2 && (
        <div className="text-center space-y-6 py-8">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <i className="fas fa-check text-green-600 text-3xl" />
          </div>
          <h3 className="text-2xl font-semibold text-brand-navy">Message Sent!</h3>
          <p className="text-brand-gray leading-relaxed">
            Thank you for reaching out. We'll get back to you at{" "}
            <span className="font-semibold text-brand-navy">{formData.email}</span> shortly.
          </p>
          <button onClick={reset} className="px-6 py-2 border border-brand-purple text-brand-purple font-semibold rounded-lg hover:bg-brand-purple/5 transition">
            Send another message
          </button>
        </div>
      )}
    </>
  );
}
