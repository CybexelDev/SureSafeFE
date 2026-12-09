// import { useState } from "react";
// import { useNavigate, Navigate } from "react-router-dom";
// import { Eye, EyeOff, ShieldCheck, ArrowLeft } from "lucide-react";

// const BRASS = "#C9A04A";
// const INK = "#0D141B";
// const PANEL = "#16202A";
// const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

// const field =
//   "peer w-full rounded-lg border border-[#2C3A47] bg-[#0F1820] px-4 pb-2 pt-6 text-[15px] font-medium text-white outline-none transition placeholder:text-transparent focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";
// const floatLabel =
//   "pointer-events-none absolute left-4 top-1.5 text-[11px] font-semibold text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-[#C9A04A]";
// const primaryBtn =
//   "w-full rounded-lg py-3.5 text-sm font-bold transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50";
// const otpInput =
//   "w-full rounded-lg border border-[#2C3A47] bg-[#0F1820] py-4 text-center text-2xl font-bold tracking-[0.5em] text-white outline-none transition placeholder:text-slate-600 focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// /* Safe-dial emblem: spins while verifying, locks into place and glows when unlocked */
// function Dial({ phase }) {
//   const ticks = Array.from({ length: 60 }, (_, i) => i);
//   const cls = phase === "loading" ? "dial-spin" : phase === "open" ? "dial-open" : "";
//   return (
//     <svg viewBox="0 0 120 120" aria-hidden="true" className="dial-svg mx-auto block">
//       <g className={cls} style={{ transformOrigin: "60px 60px" }}>
//         <circle cx="60" cy="60" r="56" fill="none" stroke={BRASS} strokeWidth="1.5" />
//         <circle cx="60" cy="60" r="38" fill={PANEL} stroke={BRASS} strokeOpacity=".5" strokeWidth="1" />
//         {ticks.map((i) => {
//           const long = i % 5 === 0;
//           return (
//             <line key={i} x1="60" y1="6" x2="60" y2={long ? 14 : 10} stroke={BRASS}
//               strokeWidth={long ? 1.6 : 0.8} strokeOpacity={long ? 1 : 0.6} transform={`rotate(${i * 6} 60 60)`} />
//           );
//         })}
//         <circle cx="60" cy="60" r="5" fill={BRASS} />
//         <line x1="60" y1="60" x2="60" y2="32" stroke={BRASS} strokeWidth="2.5" strokeLinecap="round" />
//       </g>
//       <path d="M60 0 L55 -0 L60 7 L65 0 Z" fill={BRASS} transform="translate(0 1)" />
//     </svg>
//   );
// }

// function Field({ id, label, type = "text", value, onChange, autoComplete, onKeyUp, right }) {
//   return (
//     <div className="relative">
//       <input id={id} type={type} required autoComplete={autoComplete} placeholder=" " value={value}
//         onChange={onChange} onKeyUp={onKeyUp} className={field + (right ? " pr-12" : "")} />
//       <label htmlFor={id} className={floatLabel}>{label}</label>
//       {right}
//     </div>
//   );
// }

// const Back = ({ onClick }) => (
//   <button type="button" onClick={onClick} className="flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white">
//     <ArrowLeft size={15} /> Back
//   </button>
// );

// const Heading = ({ title, text }) => (
//   <div>
//     <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
//     <p className="mt-1.5 text-sm leading-6 text-slate-400">{text}</p>
//   </div>
// );

// export default function AdminLogin() {
//   const navigate = useNavigate();
//   // creds | forgot | resetOtp | newPw
//   const [step, setStep] = useState("creds");
//   const [username, setUsername] = useState("");
//   const [resetEmail, setResetEmail] = useState("");
//   const [pw, setPw] = useState("");
//   const [otp, setOtp] = useState("");
//   const [newPw, setNewPw] = useState("");
//   const [confirmPw, setConfirmPw] = useState("");
//   const [show, setShow] = useState(false);
//   const [caps, setCaps] = useState(false);
//   const [err, setErr] = useState("");
//   const [notice, setNotice] = useState("");
//   const [phase, setPhase] = useState("idle"); // idle | loading | open | error

//   const busy = phase === "loading" || phase === "open";

//   const fail = (msg) => {
//     setPhase("error");
//     setErr(msg);
//     setTimeout(() => setPhase("idle"), 400);
//   };

//   // check() returns an error message or "" ; next() runs when it passes
//   const run = (e, check, next) => {
//     e.preventDefault();
//     setErr("");
//     setNotice("");
//     setPhase("loading");
//     setTimeout(() => {
//       const msg = check();
//       if (msg) fail(msg);
//       else { setPhase("idle"); next(); }
//     }, 900);
//   };

//   const goTo = (s) => { setStep(s); setOtp(""); setErr(""); setNotice(""); };

//   // ---- sign in ----
//   // TODO: replace the demo checks below with real API calls
//   const submitCreds = (e) =>
//     run(e,
//       () => (username.trim() === "admin" && pw === "admin123" ? "" : "The username or password is incorrect. Demo login: admin / admin123."),
//       () => {
//         // Credentials are valid: unlock animation, then sign in directly (no verification step)
//         setPhase("open");
//         setTimeout(() => {
//           localStorage.setItem("adminToken", "demo-token"); // TODO: store the real token from your API
//           localStorage.setItem("adminUser", username.trim());
//           navigate("/admin/dashboard", { replace: true });
//         }, 900);
//       });

//   // ---- reset password ----
//   const submitForgot = (e) =>
//     run(e,
//       // TODO: ask your API to email a reset code to this address
//       () => (/^\S+@\S+\.\S+$/.test(resetEmail.trim()) ? "" : "Enter a valid email address."),
//       () => goTo("resetOtp"));

//   const submitResetOtp = (e) =>
//     run(e,
//       () => (otp === "123456" ? "" : "The code is not valid. Demo code: 123456."),
//       () => goTo("newPw"));

//   const submitNewPw = (e) =>
//     run(e,
//       () => (newPw.length < 8 ? "Use at least 8 characters." : newPw !== confirmPw ? "The two passwords do not match." : ""),
//       () => {
//         setPw(""); setNewPw(""); setConfirmPw("");
//         goTo("creds");
//         setNotice("Password updated. Sign in with your new password.");
//       });

//   const eye = (
//     <button type="button" onClick={() => setShow(!show)}
//       className="absolute right-3.5 top-4 rounded text-slate-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A04A]"
//       aria-label={show ? "Hide password" : "Show password"}>
//       {show ? <EyeOff size={18} /> : <Eye size={18} />}
//     </button>
//   );
//   const errBox = err && (
//     <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{err}</p>
//   );
//   const okBox = notice && (
//     <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">{notice}</p>
//   );
//   const btn = (label, loading, disabled = false) => (
//     <button disabled={busy || disabled} className={primaryBtn} style={{ background: BRASS, color: INK }}>
//       {phase === "loading" ? loading : label}
//     </button>
//   );

//   if (localStorage.getItem("adminToken")) return <Navigate to="/admin/dashboard" replace />;

//   return (
//     <div
//       className="relative flex h-screen flex-col items-center justify-center overflow-hidden px-4 py-4"
//       style={{ fontFamily: FONT, background: `radial-gradient(ellipse at 50% 0%, #1D2B38 0%, ${INK} 62%)` }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
//         @keyframes shake{0%,100%{transform:translateX(0)}25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}
//         @keyframes spin{to{transform:rotate(360deg)}}
//         @keyframes unlock{0%{transform:rotate(0)}100%{transform:rotate(-180deg)}}
//         html,body{margin:0;overflow:hidden}
//         .dial-svg{width:92px;height:92px}
//         @media (max-height:760px){.dial-svg{width:64px;height:64px}.tall-only{display:none}}
//         @media (max-height:600px){.dial-svg{display:none}}
//         .dial-spin{animation:spin 1.4s linear infinite}
//         .dial-open{animation:unlock .8s cubic-bezier(.2,.8,.2,1) forwards;filter:drop-shadow(0 0 8px ${BRASS})}
//         @media (prefers-reduced-motion: reduce){ .dial-spin,.dial-open,.shake{animation:none !important} }
//       `}</style>

//       <div className="w-full max-w-[26rem]">
//         <header className="mb-5 text-center">
//           <Dial phase={phase} />
//           <p className="mt-3 text-lg font-semibold tracking-tight text-white">Sure Safe</p>
//           <p className="tall-only mt-1 text-sm text-slate-400">Administration portal</p>
//         </header>

//         <div
//           className="shake rounded-2xl border p-6 sm:p-7"
//           style={{
//             background: PANEL,
//             borderColor: "#2A3846",
//             boxShadow: "0 30px 80px -30px rgba(0,0,0,.8), inset 0 1px 0 rgba(201,160,74,.25)",
//             animation: phase === "error" ? "shake .4s" : undefined,
//           }}
//         >
//           {step === "creds" && (
//             <form onSubmit={submitCreds} className="space-y-4">
//               <Heading title="Welcome back" text="Sign in with your administrator account." />
//               {okBox}
//               <Field id="un" label="Username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />
//               <Field id="pw" label="Password" type={show ? "text" : "password"} autoComplete="current-password"
//                 value={pw} onChange={(e) => setPw(e.target.value)} onKeyUp={(e) => setCaps(e.getModifierState("CapsLock"))} right={eye} />
//               {caps && <p className="text-xs font-medium text-amber-400">Caps Lock is on.</p>}
//               <div className="flex items-center justify-between text-sm">
//                 <label className="flex items-center gap-2 font-medium text-slate-300">
//                   <input type="checkbox" className="h-4 w-4 rounded accent-[#C9A04A]" /> Keep me signed in
//                 </label>
//                 <button type="button" onClick={() => goTo("forgot")} className="font-semibold hover:underline" style={{ color: BRASS }}>
//                   Reset password
//                 </button>
//               </div>
//               {errBox}
//               {btn(phase === "open" ? "Unlocked" : "Sign in", "Signing in…")}
//             </form>
//           )}

//           {step === "forgot" && (
//             <form onSubmit={submitForgot} className="space-y-4">
//               <Back onClick={() => goTo("creds")} />
//               <Heading title="Reset password" text="Enter the email address linked to your admin account and we will send a verification code to it." />
//               <Field id="re" label="Email address" type="email" autoComplete="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} />
//               {errBox}
//               {btn("Send code", "Sending…")}
//             </form>
//           )}

//           {step === "resetOtp" && (
//             <form onSubmit={submitResetOtp} className="space-y-4">
//               <Back onClick={() => goTo("forgot")} />
//               <Heading title="Check your email" text={<>Enter the 6-digit code we sent to <span className="font-semibold text-slate-200">{resetEmail.trim()}</span>.</>} />
//               <input autoFocus inputMode="numeric" maxLength={6} value={otp} placeholder="······" aria-label="Verification code"
//                 onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} className={otpInput} />
//               {errBox}
//               {btn("Verify code", "Verifying…", otp.length < 6)}
//             </form>
//           )}

//           {step === "newPw" && (
//             <form onSubmit={submitNewPw} className="space-y-4">
//               <Heading title="Set a new password" text="Use at least 8 characters." />
//               <Field id="np" label="New password" type={show ? "text" : "password"} autoComplete="new-password"
//                 value={newPw} onChange={(e) => setNewPw(e.target.value)} right={eye} />
//               <Field id="cp" label="Confirm password" type={show ? "text" : "password"} autoComplete="new-password"
//                 value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />
//               {errBox}
//               {btn("Update password", "Updating…")}
//             </form>
//           )}
//         </div>

//         <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
//           <ShieldCheck size={14} /> Encrypted connection. Authorised staff only.
//         </p>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { adminLogin } from "../../../Api/adminApi";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const PANEL = "#16202A";
const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const field =
  "peer w-full rounded-lg border border-[#2C3A47] bg-[#0F1820] px-4 pb-2 pt-6 text-[15px] font-medium text-white outline-none transition placeholder:text-transparent focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

const floatLabel =
  "pointer-events-none absolute left-4 top-1.5 text-[11px] font-semibold text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-[#C9A04A]";

const primaryBtn =
  "w-full rounded-lg py-3.5 text-sm font-bold transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50";

/* Safe dial animation */
function Dial({ phase }) {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  const cls = phase === "loading" ? "dial-spin" : phase === "open" ? "dial-open" : "";

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="dial-svg mx-auto block">
      <g className={cls} style={{ transformOrigin: "60px 60px" }}>
        <circle cx="60" cy="60" r="56" fill="none" stroke={BRASS} strokeWidth="1.5" />
        <circle cx="60" cy="60" r="38" fill={PANEL} stroke={BRASS} strokeOpacity=".5" strokeWidth="1" />
        {ticks.map((i) => {
          const long = i % 5 === 0;
          return (
            <line
              key={i}
              x1="60"
              y1="6"
              x2="60"
              y2={long ? 14 : 10}
              stroke={BRASS}
              strokeWidth={long ? 1.6 : 0.8}
              strokeOpacity={long ? 1 : 0.6}
              transform={`rotate(${i * 6} 60 60)`}
            />
          );
        })}
        <circle cx="60" cy="60" r="5" fill={BRASS} />
        <line x1="60" y1="60" x2="60" y2="32" stroke={BRASS} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <path d="M60 0 L55 -0 L60 7 L65 0 Z" fill={BRASS} transform="translate(0 1)" />
    </svg>
  );
}

function Field({ id, label, type = "text", value, onChange, autoComplete, onKeyUp, right }) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder=" "
        value={value}
        onChange={onChange}
        onKeyUp={onKeyUp}
        className={field + (right ? " pr-12" : "")}
      />
      <label htmlFor={id} className={floatLabel}>{label}</label>
      {right}
    </div>
  );
}

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const [err, setErr] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | loading | open | error

  const busy = phase === "loading" || phase === "open";

  const fail = (msg) => {
    setPhase("error");
    setErr(msg);
    setTimeout(() => setPhase("idle"), 400);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");
    setPhase("loading");

    try {
      const res = await adminLogin(email.trim(), pw);

      if (res.success) {
        setPhase("open");
        localStorage.setItem("adminToken", res.token);
        localStorage.setItem("admin", JSON.stringify(res.admin));
        setTimeout(() => navigate("/admin/dashboard", { replace: true }), 900);
      } else {
        fail(res.message || "Login failed");
      }
    } catch (error) {
      fail(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  // Already logged in
  if (localStorage.getItem("adminToken")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div
      className="relative flex h-screen flex-col items-center justify-center overflow-hidden px-4 py-4"
      style={{
        fontFamily: FONT,
        background: `radial-gradient(ellipse at 50% 0%, #1D2B38 0%, ${INK} 62%)`,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes shake { 0%,100% { transform: translateX(0) } 25%,75% { transform: translateX(-6px) } 50% { transform: translateX(6px) } }
        @keyframes spin { to { transform: rotate(360deg) } }
        @keyframes unlock { 0% { transform: rotate(0) } 100% { transform: rotate(-180deg) } }
        html,body { margin: 0; overflow: hidden; }
        .dial-svg { width: 92px; height: 92px; }
        @media (max-height:760px) { .dial-svg { width: 64px; height: 64px } .tall-only { display: none } }
        @media (max-height:600px) { .dial-svg { display: none } }
        .dial-spin { animation: spin 1.4s linear infinite; }
        .dial-open { animation: unlock .8s cubic-bezier(.2,.8,.2,1) forwards; filter: drop-shadow(0 0 8px ${BRASS}); }
        @media (prefers-reduced-motion: reduce) { .dial-spin,.dial-open,.shake { animation: none !important; } }
      `}</style>

      <div className="w-full max-w-[26rem]">
        <header className="mb-5 text-center">
          <Dial phase={phase} />
          <p className="mt-3 text-lg font-semibold tracking-tight text-white">Sure Safe</p>
          <p className="tall-only mt-1 text-sm text-slate-400">Administration portal</p>
        </header>

        <div
          className="shake rounded-2xl border p-6 sm:p-7"
          style={{
            background: PANEL,
            borderColor: "#2A3846",
            boxShadow: "0 30px 80px -30px rgba(0,0,0,.8), inset 0 1px 0 rgba(201,160,74,.25)",
            animation: phase === "error" ? "shake .4s" : undefined,
          }}
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back</h1>
              <p className="mt-1.5 text-sm leading-6 text-slate-400">Sign in with your administrator account.</p>
            </div>

            <Field
              id="email"
              label="Email address"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Field
              id="pw"
              label="Password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              onKeyUp={(e) => setCaps(e.getModifierState("CapsLock"))}
              right={
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-4 rounded text-slate-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A04A]"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            {caps && <p className="text-xs font-medium text-amber-400">Caps Lock is on.</p>}

            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <input type="checkbox" className="h-4 w-4 rounded accent-[#C9A04A]" />
              Keep me signed in
            </label>

            {err && (
              <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                {err}
              </p>
            )}

            <button type="submit" disabled={busy} className={primaryBtn} style={{ background: BRASS, color: INK }}>
              {phase === "loading" ? "Signing in..." : phase === "open" ? "Unlocked" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={14} />
          Encrypted connection. Authorised staff only.
        </p>
      </div>
    </div>
  );
}