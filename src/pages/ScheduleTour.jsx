import { useState } from "react";

// ---- constants ----
const TIME_SLOTS = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
];
const SAT_SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM"];

function isWeekend(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr + "T00:00:00");
  return d.getDay() === 0; // Sunday disabled; Sat still allowed
}

function isSaturday(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr + "T00:00:00");
  return d.getDay() === 6;
}

// ---- sub-components ----
function StepIndicator({ step }) {
  const steps = ["Select Date & Time", "Your Details", "Verify Email", "Confirmed"];
  return (
    <div className="flex items-center gap-1 mb-8">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center flex-1 gap-1">
          <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold transition-colors ${
            i < step ? "bg-brand-purple text-white" :
            i === step ? "bg-brand-purple text-white ring-2 ring-brand-purple/30" :
            "bg-gray-100 text-gray-400"
          }`}>
            {i < step ? <i className="fas fa-check text-[10px]" /> : i + 1}
          </div>
          {i < steps.length - 1 && (
            <div className={`h-0.5 flex-1 rounded transition-colors ${i < step ? "bg-brand-purple" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function ScheduleTour() {
  // multi-step state
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const slots = isSaturday(date) ? SAT_SLOTS : TIME_SLOTS;

  const handleFormChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  // Step 0 → 1
  const handleDateTimeNext = (e) => {
    e.preventDefault();
    if (!date || !time) { setError("Please select a date and time."); return; }
    setError("");
    setStep(1);
  };

  // Step 1 → 2: send OTP
  const handleDetailsNext = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
      if (!res.ok) throw new Error("Failed to send OTP.");
      setStep(2);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 → 3: verify OTP + book
  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Verify
      const vRes = await fetch("http://localhost:3000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, otp }),
      });
      if (!vRes.ok) {
        const d = await vRes.json().catch(() => ({}));
        throw new Error(d.error || "Invalid or expired OTP.");
      }
      // Book
      const bRes = await fetch("http://localhost:3000/book-tour", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date, time }),
      });
      if (!bRes.ok) throw new Error("Booking failed. Please try again.");
      setStep(3);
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
      await fetch("http://localhost:3000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
    } catch {
      setError("Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ---- render ----
  return (
    <>
      <section className="relative bg-brand-navy flex-grow flex items-center justify-center py-20 px-4 min-h-[90vh]">
        <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row">

          {/* Left info panel */}
          <div className="w-full md:w-5/12 p-10 md:p-12 flex flex-col justify-center bg-brand-light border-r border-gray-100">
            <h1 className="text-4xl font-semibold text-brand-navy mb-6">Schedule a Free Tour</h1>
            <p className="text-brand-gray leading-relaxed mb-8">
              Come visit us and see for yourself why Abedeen Academy is where brilliant minds and noble characters are nurtured.
            </p>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Campus</p>
                <p className="text-base font-medium text-brand-navy leading-relaxed">
                  Persiaran Garden Residence 2,<br />Cyberjaya, 63000 Cyberjaya, Selangor
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="text-base font-medium text-brand-navy">03-8687 6999 | 016-261 2846</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Visiting Hours</p>
                <p className="text-sm text-brand-gray">
                  Mon–Fri: 8:00 AM – 4:30 PM<br />
                  Saturday: 9:00 AM – 1:00 PM
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">What to expect</p>
                <ul className="text-sm text-brand-gray space-y-2 mt-2">
                  {["Campus walkthrough", "Meet the principal", "See classrooms & facilities", "Q&A with admissions team"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <i className="fas fa-check-circle text-brand-lime" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="w-full md:w-7/12 p-10 md:p-12 flex flex-col justify-center">
            <StepIndicator step={step} />

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                <i className="fas fa-exclamation-circle" /> {error}
              </div>
            )}

            {/* Step 0 — Date & Time */}
            {step === 0 && (
              <form onSubmit={handleDateTimeNext} className="space-y-6">
                <h2 className="text-2xl font-semibold text-brand-navy mb-2">Pick a date & time</h2>
                <div>
                  <label className="block font-semibold text-brand-navy mb-2">Preferred Date</label>
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => { setDate(e.target.value); setTime(""); }}
                    required
                    className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
                  />
                  {date && isWeekend(date) && (
                    <p className="text-red-500 text-xs mt-1">Sundays are not available. Please choose another day.</p>
                  )}
                </div>
                {date && !isWeekend(date) && (
                  <div>
                    <label className="block font-semibold text-brand-navy mb-2">Preferred Time</label>
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setTime(slot)}
                          className={`py-2 px-3 rounded-lg text-sm font-medium border transition ${
                            time === slot
                              ? "bg-brand-purple text-white border-brand-purple"
                              : "bg-white text-brand-navy border-gray-200 hover:border-brand-purple"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!date || !time || isWeekend(date)}
                  className="w-full bg-brand-purple text-white font-bold py-3 rounded-lg hover:bg-brand-purple-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue <i className="fas fa-arrow-right ml-2" />
                </button>
              </form>
            )}

            {/* Step 1 — Personal Details */}
            {step === 1 && (
              <form onSubmit={handleDetailsNext} className="space-y-5">
                <h2 className="text-2xl font-semibold text-brand-navy mb-2">Your details</h2>
                <p className="text-sm text-brand-gray mb-2">
                  Booking for <span className="font-semibold text-brand-navy">{date} at {time}</span> —{" "}
                  <button type="button" onClick={() => setStep(0)} className="text-brand-purple underline">Change</button>
                </p>
                <div>
                  <label className="block font-semibold text-brand-navy mb-2">Full Name</label>
                  <input
                    type="text" name="name" required placeholder="Your name"
                    value={form.name} onChange={handleFormChange}
                    className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-navy mb-2">Phone</label>
                  <div className="flex bg-[#f9fafb] rounded-lg overflow-hidden">
                    <div className="bg-gray-100 px-3 py-3 flex items-center gap-2 border-r border-gray-200">
                      <img src="https://flagcdn.com/w20/my.png" width="20" alt="MY" />
                      <p className="text-lg text-gray-600 font-medium">+60</p>
                    </div>
                    <input
                      type="tel" name="phone" required placeholder="(00) 000-0000"
                      value={form.phone} onChange={handleFormChange}
                      className="w-full bg-transparent border-none px-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-0 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-brand-navy mb-2">Email</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <i className="far fa-envelope" />
                    </span>
                    <input
                      type="email" name="email" required placeholder="your@email.com"
                      value={form.email} onChange={handleFormChange}
                      className="w-full bg-[#f9fafb] border-none rounded-lg pl-10 pr-4 py-3 text-brand-navy placeholder-gray-400 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">A verification code will be sent to this email.</p>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(0)} className="px-5 py-3 border border-gray-200 rounded-lg text-brand-navy font-semibold hover:bg-gray-50 transition">
                    Back
                  </button>
                  <button
                    type="submit" disabled={loading}
                    className="flex-1 bg-brand-purple text-white font-bold py-3 rounded-lg hover:bg-brand-purple-dark transition disabled:opacity-75"
                  >
                    {loading ? "Sending code…" : "Send verification code"}
                  </button>
                </div>
              </form>
            )}

            {/* Step 2 — OTP Verify */}
            {step === 2 && (
              <form onSubmit={handleVerify} className="space-y-5">
                <h2 className="text-2xl font-semibold text-brand-navy mb-2">Verify your email</h2>
                <p className="text-brand-gray text-sm">
                  We sent a 6-digit code to <span className="font-semibold text-brand-navy">{form.email}</span>.
                  Enter it below to confirm your appointment.
                </p>
                <div>
                  <label className="block font-semibold text-brand-navy mb-2">One-Time Code</label>
                  <input
                    type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6}
                    placeholder="000000" required
                    value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-[#f9fafb] border-none rounded-lg px-4 py-3 text-brand-navy text-center tracking-[0.5em] text-2xl placeholder-gray-300 focus:ring-2 focus:ring-brand-purple focus:bg-white transition-all outline-none"
                  />
                </div>
                <p className="text-xs text-gray-400">
                  Didn't receive it?{" "}
                  <button type="button" onClick={resendOtp} disabled={loading} className="text-brand-purple underline">
                    Resend code
                  </button>
                </p>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="px-5 py-3 border border-gray-200 rounded-lg text-brand-navy font-semibold hover:bg-gray-50 transition">
                    Back
                  </button>
                  <button
                    type="submit" disabled={loading || otp.length < 6}
                    className="flex-1 bg-brand-purple text-white font-bold py-3 rounded-lg hover:bg-brand-purple-dark transition disabled:opacity-75"
                  >
                    {loading ? "Confirming…" : "Confirm Booking"}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3 — Confirmed */}
            {step === 3 && (
              <div className="text-center space-y-6 py-6">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                  <i className="fas fa-check text-green-600 text-3xl" />
                </div>
                <h2 className="text-2xl font-semibold text-brand-navy">Booking Confirmed!</h2>
                <p className="text-brand-gray leading-relaxed">
                  Your tour is scheduled for <span className="font-semibold text-brand-navy">{date} at {time}</span>.<br />
                  A confirmation has been sent to <span className="font-semibold text-brand-navy">{form.email}</span>.
                </p>
                <p className="text-brand-gray text-sm">
                  Our admissions team will be in touch if anything changes. We look forward to welcoming you!
                </p>
                <button
                  onClick={() => { setStep(0); setDate(""); setTime(""); setForm({ name: "", phone: "", email: "" }); setOtp(""); }}
                  className="px-6 py-2 border border-brand-purple text-brand-purple font-semibold rounded-lg hover:bg-brand-purple/5 transition"
                >
                  Book another tour
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
