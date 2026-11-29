// "use client";

// import { useState } from "react";
// import { Mail, Phone, MapPin, Send, Github, CheckCircle } from "lucide-react";
// import GithubIcon from "./GithubIcon";

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const subject = encodeURIComponent(
//       `Portfolio Inquiry from ${formData.name}`,
//     );
//     const body = encodeURIComponent(
//       `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
//     );
//     window.location.href = `mailto:mdatiqurrahman575@://gmail.com{subject}&body=${body}`;
//     setSubmitted(true);
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <section id="contact" className="py-20 bg-slate-950 text-white">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
//         {/* বামপাশের যোগাযোগের তথ্য */}
//         <div className="lg:col-span-5 space-y-6">
//           <div>
//             <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//               Get In Touch
//             </p>
//             <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//               Let&apos;s Work Together
//             </h2>
//             <p className="text-slate-400 mt-3 leading-relaxed">
//               Looking for a dedicated Junior Full-Stack Web Developer or need a
//               modern website for your business? Feel free to reach out anytime.
//             </p>
//           </div>

//           <div className="space-y-4 pt-2">
//             <a
//               href="tel:+8801781845147"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
//                 <Phone className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-400">Phone / WhatsApp</p>
//                 <p className="text-sm font-semibold text-white">
//                   +880 1781-845147
//                 </p>
//               </div>
//             </a>

//             <a
//               href="mailto:mdatiqurrahman575@gmail.com"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
//                 <Mail className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-400">Email Address</p>
//                 <p className="text-sm font-semibold text-white">
//                   mdatiqurrahman575@gmail.com
//                 </p>
//               </div>
//             </a>

//             <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
//               <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
//                 <MapPin className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-400">Location</p>
//                 <p className="text-sm font-semibold text-white">
//                   Sreepur, Gazipur
//                 </p>
//               </div>
//             </div>

//             <a
//               href="https://github.com/mdatiqurrahman575"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-slate-800 text-white">
//                 <GithubIcon className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-400">GitHub Profile</p>
//                 <p className="text-sm font-semibold text-white">
//                   https://github.com/mdatiqurrahman575
//                 </p>
//               </div>
//             </a>
//           </div>
//         </div>

//         {/* ডানপাশের মেসেজ ফর্ম */}
//         <div className="lg:col-span-7">
//           <form
//             onSubmit={handleSubmit}
//             className="p-7 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-5"
//           >
//             <h3 className="text-xl font-bold text-white">Send a Message</h3>

//             {submitted && (
//               <div className="flex items-center gap-2 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
//                 <CheckCircle className="w-4 h-4 shrink-0" />
//                 <span>
//                   Your email client has been opened to send the message!
//                 </span>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-1.5">
//                 Your Name
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 placeholder="Enter your name"
//                 className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-1.5">
//                 Your Email
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={(e) =>
//                   setFormData({ ...formData, email: e.target.value })
//                 }
//                 placeholder="Enter your email"
//                 className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-1.5">
//                 Message
//               </label>
//               <textarea
//                 rows={4}
//                 required
//                 value={formData.message}
//                 onChange={(e) =>
//                   setFormData({ ...formData, message: e.target.value })
//                 }
//                 placeholder="Write your project details or job opportunity..."
//                 className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-emerald-400"
//               />
//             </div>

//             <button
//               type="submit"
//               className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
//             >
//               <Send className="w-4 h-4" />
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { useState } from "react";
// import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
// import GithubIcon from "./GithubIcon";

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const subject = encodeURIComponent(
//       `Portfolio Inquiry from ${formData.name}`,
//     );
//     const body = encodeURIComponent(
//       `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
//     );
//     window.location.href = `mailto:mdatiqurrahman575@://gmail.com{subject}&body=${body}`;
//     setSubmitted(true);
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <section
//       id="contact"
//       className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
//         <div className="lg:col-span-5 space-y-6">
//           <div>
//             <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//               Get In Touch
//             </p>
//             <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//               Let&apos;s Work Together
//             </h2>
//             <p className="text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
//               Looking for a dedicated Junior Full-Stack Web Developer or need a
//               modern website for your business? Feel free to reach out anytime.
//             </p>
//           </div>

//           <div className="space-y-4 pt-2">
//             <a
//               href="tel:+8801781845147"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
//                 <Phone className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Phone / WhatsApp
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   +880 1781-845147
//                 </p>
//               </div>
//             </a>

//             <a
//               href="mailto:mdatiqurrahman575@gmail.com"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                 <Mail className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Email Address
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   mdatiqurrahman575@gmail.com
//                 </p>
//               </div>
//             </a>

//             <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
//               <div className="p-3 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
//                 <MapPin className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Location
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   Sreepur, Gazipur
//                 </p>
//               </div>
//             </div>

//             <a
//               href="https://github.com/mdatiqurrahman575"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white">
//                 <GithubIcon className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   GitHub Profile
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   https://github.com/mdatiqurrahman575
//                 </p>
//               </div>
//             </a>
//           </div>
//         </div>

//         <div className="lg:col-span-7">
//           <form
//             onSubmit={handleSubmit}
//             className="p-7 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm dark:shadow-none"
//           >
//             <h3 className="text-xl font-bold text-slate-900 dark:text-white">
//               Send a Message
//             </h3>

//             {submitted && (
//               <div className="flex items-center gap-2 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm">
//                 <CheckCircle className="w-4 h-4 shrink-0" />
//                 <span>
//                   Your email client has been opened to send the message!
//                 </span>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Your Name
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 placeholder="Enter your name"
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Your Email
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={(e) =>
//                   setFormData({ ...formData, email: e.target.value })
//                 }
//                 placeholder="Enter your email"
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Message
//               </label>
//               <textarea
//                 rows={4}
//                 required
//                 value={formData.message}
//                 onChange={(e) =>
//                   setFormData({ ...formData, message: e.target.value })
//                 }
//                 placeholder="Write your project details or job opportunity..."
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <button
//               type="submit"
//               className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
//             >
//               <Send className="w-4 h-4" />
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { useState } from "react";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";
// import GithubIcon from "./GithubIcon";

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("idle"); // idle | loading | success | error

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus("loading");

//     try {
//       const response = await fetch("https://web3forms.com", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           access_key: "ea003a50-061e-4a01-b898-7f0fd7c86247",
//           name: formData.name,
//           email: formData.email,
//           message: formData.message,
//           subject: `New Portfolio Message from ${formData.name}`,
//         }),
//       });

//       const result = await response.json();
//       if (result.success) {
//         setStatus("success");
//         setFormData({ name: "", email: "", message: "" });
//       } else {
//         setStatus("error");
//       }
//     } catch {
//       setStatus("error");
//     }
//   };

//   return (
//     <section
//       id="contact"
//       className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
//         {/* বামপাশের যোগাযোগের তথ্য */}
//         <div className="lg:col-span-5 space-y-6">
//           <div>
//             <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//               Get In Touch
//             </p>
//             <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//               Let&apos;s Work Together
//             </h2>
//             <p className="text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
//               Looking for a dedicated Junior Full-Stack Web Developer or need a
//               modern website for your business? Feel free to reach out anytime.
//             </p>
//           </div>

//           <div className="space-y-4 pt-2">
//             <a
//               href="tel:+8801781845147"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
//                 <Phone className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Phone / WhatsApp
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   +880 1781-845147
//                 </p>
//               </div>
//             </a>

//             <a
//               href="mailto:mdatiqurrahman575@gmail.com"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                 <Mail className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Email Address
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   mdatiqurrahman575@gmail.com
//                 </p>
//               </div>
//             </a>

//             <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
//               <div className="p-3 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
//                 <MapPin className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   Location
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   Sreepur, Gazipur
//                 </p>
//               </div>
//             </div>

//             <a
//               href="https://github.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
//             >
//               <div className="p-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white">
//                 <GithubIcon className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">
//                   GitHub Profile
//                 </p>
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                   https://github.com/mdatiqurrahman575
//                 </p>
//               </div>
//             </a>
//           </div>
//         </div>

//         {/* ডানপাশের মেসেজ ফর্ম */}
//         <div className="lg:col-span-7">
//           <form
//             onSubmit={handleSubmit}
//             className="p-7 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm dark:shadow-none"
//           >
//             <h3 className="text-xl font-bold text-slate-900 dark:text-white">
//               Send a Message
//             </h3>

//             {status === "success" && (
//               <div className="flex items-center gap-2 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm">
//                 <CheckCircle className="w-4 h-4 shrink-0" />
//                 <span>
//                   Message sent successfully! I will get back to you soon.
//                 </span>
//               </div>
//             )}

//             {status === "error" && (
//               <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm">
//                 <AlertCircle className="w-4 h-4 shrink-0" />
//                 <span>
//                   Failed to send message. Please try again or email directly.
//                 </span>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Your Name
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 placeholder="Enter your name"
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Your Email
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={formData.email}
//                 onChange={(e) =>
//                   setFormData({ ...formData, email: e.target.value })
//                 }
//                 placeholder="Enter your email"
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
//                 Message
//               </label>
//               <textarea
//                 rows={4}
//                 required
//                 value={formData.message}
//                 onChange={(e) =>
//                   setFormData({ ...formData, message: e.target.value })
//                 }
//                 placeholder="Write your project details or job opportunity..."
//                 className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={status === "loading"}
//               className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
//             >
//               <Send className="w-4 h-4" />
//               {status === "loading" ? "Sending..." : "Send Message"}
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Failed to send message. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Let&apos;s Work Together
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              Looking for a dedicated Junior Full-Stack Web Developer or need a
              modern website for your business? Feel free to reach out anytime.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <a
              href="tel:+8801781845147"
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
            >
              <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Phone / WhatsApp
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  +880 1781-845147
                </p>
              </div>
            </a>

            <a
              href="mailto:mdatiqurrahman575@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
            >
              <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Email Address
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  mdatiqurrahman575@gmail.com
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="p-3 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Sreepur, Gazipur
                </p>
              </div>
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all"
            >
              <div className="p-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  GitHub Profile
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  https://github.com/mdatiqurrahman575
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-7 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm dark:shadow-none"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>

            {status === "success" && (
              <div className="flex items-center gap-2 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>
                  Message sent successfully! I will get back to you soon.
                </span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Your Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Write your project details or job opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
            >
              <Send className="w-4 h-4" />
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
