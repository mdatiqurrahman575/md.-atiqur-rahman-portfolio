// import { CheckCircle2 } from "lucide-react";

// export default function Skills() {
//   // সবগুলো স্কিল একসাথে রাখা হয়েছে
//   const allSkills = [
//     "Next.js (App Router)",
//     "React.js",
//     "Node.js",
//     "Express.js",
//     "MongoDB",
//     "JavaScript (ES6+)",
//     "Tailwind CSS",
//     "HTML5 & CSS3",
//     "ShadCN UI & DaisyUI",
//     "RESTful APIs",
//     "Better Auth",
//     "JWT Authentication",
//     "Google OAuth",
//     "Role-Based Access (RBAC)",
//     "Stripe Checkout & Webhooks",
//     "ImgBB API",
//     "Git & GitHub",
//     "Vercel & Render",
//     "Adobe Photoshop",
//     "Adobe Illustrator",
//     "MS Word & Excel",
//   ];

//   return (
//     <section
//       id="skills"
//       className="py-20 bg-slate-950 text-white border-b border-slate-800/80"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
//         <div className="max-w-2xl">
//           <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//             Technical & Design Toolkit
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//             Skills & Technologies
//           </h2>
//           <p className="text-slate-400 mt-3">
//             Technologies and tools I use to design, build, secure, and deploy
//             full-stack web applications.
//           </p>
//         </div>

//         {/* স্কিল ব্যাজ গ্রিড */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
//           {allSkills.map((skill) => (
//             <div
//               key={skill}
//               className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-400/50 hover:bg-slate-900/80 transition-all"
//             >
//               <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
//               <span className="text-sm font-medium text-slate-200">
//                 {skill}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { CheckCircle2 } from "lucide-react";

export default function Skills() {
  const allSkills = [
    "Next.js (App Router)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "ShadCN UI & DaisyUI",
    "RESTful APIs",
    "Better Auth",
    "JWT Authentication",
    "Google OAuth",
    "Role-Based Access (RBAC)",
    "Stripe Checkout & Webhooks",
    "ImgBB API",
    "Git & GitHub",
    "Vercel & Render",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "MS Word & Excel",
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl">
          <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
            Technical & Design Toolkit
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Skills & Technologies
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            Technologies and tools I use to design, build, secure, and deploy
            full-stack web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {allSkills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
