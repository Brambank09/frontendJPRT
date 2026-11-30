import { useEffect, useRef, useState } from "react";
import { ChevronRight, CheckCircle2, X } from "lucide-react";
import { submitRecruitment } from "../api";
import { wantedDriver } from "../mock";

const initialForm = () => ({
  fullName: "",
  racingExperience: "",
  discordUsername: "",
  email: "",
});

export default function RecruitmentModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";

    const modal = dialogRef.current;
    const focusables = modal
      ? [...modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      : [];
    const first = focusables[0];
    if (first) first.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !modal) return;
      const list = [...modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (list.length === 0) return;
      const head = list[0];
      const tail = list[list.length - 1];
      if (e.shiftKey && document.activeElement === head) {
        e.preventDefault();
        tail.focus();
      } else if (!e.shiftKey && document.activeElement === tail) {
        e.preventDefault();
        head.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setError("");
    setSubmitted(false);
    setForm(initialForm());
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      fullName: form.fullName.trim(),
      racingExperience: form.racingExperience.trim(),
      discordUsername: form.discordUsername.trim(),
      email: form.email.trim(),
    };
    if (!payload.fullName || !payload.racingExperience || !payload.discordUsername || !payload.email) {
      setError("Please complete all required fields before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      await submitRecruitment(payload);
      setSubmitted(true);
      setForm(initialForm());
    } catch (err) {
      setError(err.message || "Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruit-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-[100] bg-black/80 p-3 md:p-6 flex items-center justify-center"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto border-[3px] border-black bg-[#f5f2ec] shadow-[10px_10px_0_0_#ff5b1f]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-black text-white border-b-[3px] border-black">
          <div>
            <div className="mono-font text-[11px] uppercase text-[#ff5b1f]">// Driver recruitment</div>
            <h2 id="recruit-modal-title" className="display-font text-2xl md:text-3xl leading-none mt-1">
              APPLY TO JOIN JPRT
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close application modal"
            className="min-h-[44px] min-w-[44px] bg-[#ff5b1f] text-black border-[3px] border-white inline-flex items-center justify-center hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 md:p-7">
          {submitted ? (
            <div className="border-[3px] border-black bg-white p-6 md:p-8 text-center">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#ff5b1f]" aria-hidden="true" />
              <h3 className="display-font text-3xl mt-4">APPLICATION SUBMITTED</h3>
              <p className="mt-3 text-neutral-800 max-w-md mx-auto leading-relaxed">
                Thank you for your submission. Our team will review your application and contact you with further updates via Discord or email.
              </p>
              <button type="button" onClick={handleClose} className="brut-btn mt-6">
                CLOSE
              </button>
            </div>
          ) : (
            <>
              <div className="border-[3px] border-black bg-[#fecfb8] p-4 md:p-5 mb-6">
                <p className="text-sm md:text-base text-black font-medium leading-snug">
                  {wantedDriver.intro}
                </p>
                <ul className="mt-3 space-y-2">
                  {wantedDriver.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-black">
                      <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-black" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {error && (
                <div role="alert" className="mb-4 p-3 border-[3px] border-red-700 bg-red-100 text-red-900 text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="recruit-full-name" className="block mono-font text-[11px] uppercase text-neutral-800 mb-1">
                    Full Name
                  </label>
                  <input
                    id="recruit-full-name"
                    type="text"
                    required
                    maxLength={255}
                    placeholder="Your full name"
                    className="w-full min-h-[44px] px-3 py-2 border-[3px] border-black bg-white focus:bg-[#fff4ec]"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="recruit-experience" className="block mono-font text-[11px] uppercase text-neutral-800 mb-1">
                    Competitive Racing Experience (especially Assetto Corsa)
                  </label>
                  <textarea
                    id="recruit-experience"
                    required
                    rows={4}
                    maxLength={10000}
                    placeholder="Describe leagues, championships, endurance events, and Assetto Corsa experience"
                    className="w-full px-3 py-2 border-[3px] border-black bg-white focus:bg-[#fff4ec]"
                    value={form.racingExperience}
                    onChange={(e) => setForm({ ...form, racingExperience: e.target.value })}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="recruit-discord" className="block mono-font text-[11px] uppercase text-neutral-800 mb-1">
                      Discord Username
                    </label>
                    <input
                      id="recruit-discord"
                      type="text"
                      required
                      maxLength={255}
                      placeholder="username"
                      className="w-full min-h-[44px] px-3 py-2 border-[3px] border-black bg-white focus:bg-[#fff4ec]"
                      value={form.discordUsername}
                      onChange={(e) => setForm({ ...form, discordUsername: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="recruit-email" className="block mono-font text-[11px] uppercase text-neutral-800 mb-1">
                      Email Address
                    </label>
                    <input
                      id="recruit-email"
                      type="email"
                      required
                      maxLength={255}
                      placeholder="name@example.com"
                      className="w-full min-h-[44px] px-3 py-2 border-[3px] border-black bg-white focus:bg-[#fff4ec]"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" disabled={submitting} className="brut-btn flex-1 justify-center">
                    {submitting ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                  </button>
                  <button type="button" onClick={handleClose} className="brut-btn-outline bg-white">
                    CANCEL
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
