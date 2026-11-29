// import { Briefcase, GraduationCap, UserCheck } from "lucide-react";

// export default function About() {
//   return (
//     <section
//       id="about"
//       className="py-20 bg-slate-900/50 text-white border-b border-slate-800/80"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
//         {/* সেকশন শিরোনাম */}
//         <div className="max-w-2xl">
//           <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//             About & Background
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//             Turning Ideas into Functional Web Applications
//           </h2>
//           <p className="text-slate-400 mt-4 leading-relaxed">
//             I am a dedicated Junior Full-Stack Web Developer based in Mawna
//             Chowrasta, Gazipur. Before transitioning into full-stack software
//             development, I worked for 3.5 years in computer operations and
//             graphic design—giving me strong attention to detail, fast execution,
//             and a sharp eye for clean user interfaces.
//           </p>
//         </div>

//         {/* ৩টি তথ্য কার্ড: অভিজ্ঞতা, শিক্ষা ও মূল শক্তি */}
//         <div id="experience" className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* কার্ড ১: কাজের অভিজ্ঞতা */}
//           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-4">
//             <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Work Experience (3.5 Years)</h3>
//             <ul className="space-y-3 text-sm text-slate-400">
//               <li>
//                 <strong className="text-slate-200 block">
//                   Computer Operator — Sabuj Computer
//                 </strong>
//                 Uttara, Dhaka (2.5 Years) • Digital documentation, data entry &
//                 print design.
//               </li>
//               <li>
//                 <strong className="text-slate-200 block">
//                   Computer Operator — Friends Knitting Ltd.
//                 </strong>
//                 Salna, Gazipur (1 Year) • Production data sheets & MS Excel
//                 reporting.
//               </li>
//             </ul>
//           </div>

//           {/* কার্ড ২: শিক্ষা ও প্রশিক্ষণ */}
//           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-4">
//             <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
//               <GraduationCap className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Education & Training</h3>
//             <ul className="space-y-3 text-sm text-slate-400">
//               <li>
//                 <strong className="text-slate-200 block">
//                   Complete Web Development Course
//                 </strong>
//                 Programming Hero • Full-Stack Next.js, Express & MongoDB.
//               </li>
//               <li>
//                 <strong className="text-slate-200 block">
//                   Higher Secondary Certificate (H.S.C.)
//                 </strong>
//                 Dhanbari Govt. College (2016) • Business Studies (GPA 4.08).
//               </li>
//             </ul>
//           </div>

//           {/* কার্ড ৩: কেন আমাকে নির্বাচন করবেন */}
//           <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-4">
//             <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
//               <UserCheck className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Core Strengths</h3>
//             <ul className="space-y-2.5 text-sm text-slate-400">
//               <li>• Secure JWT & Role-Based Dashboard Architecture</li>
//               <li>• Stripe Payment Gateway & Webhook Automation</li>
//               <li>• UI/UX Design Sense with Photoshop & Illustrator</li>
//               <li>• Reliable Communication & Fast Problem Solving</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import { Briefcase, GraduationCap, UserCheck } from "lucide-react";

// export default function About() {
//   return (
//     <section
//       id="about"
//       className="py-20 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800/80 transition-colors"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
//         <div className="max-w-2xl">
//           <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//             About & Background
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//             Turning Ideas into Functional Web Applications
//           </h2>
//           <p className="text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
//             I am a dedicated Junior Full-Stack Web Developer based in Mawna
//             Chowrasta, Gazipur. Before transitioning into full-stack software
//             development, I worked for 3.5 years in computer operations and
//             graphic design—giving me strong attention to detail, fast execution,
//             and a sharp eye for clean user interfaces.
//           </p>
//         </div>

//         <div id="experience" className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* কার্ড ১: কাজের অভিজ্ঞতা */}
//           <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all space-y-4 shadow-sm dark:shadow-none">
//             <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Work Experience (3.5 Years)</h3>
//             <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
//               <li>
//                 <strong className="text-slate-900 dark:text-slate-200 block">
//                   Computer Operator — Sabuj Computer
//                 </strong>
//                 Uttara, Dhaka (2.5 Years) • Digital documentation, data entry &
//                 print design.
//               </li>
//               <li>
//                 <strong className="text-slate-900 dark:text-slate-200 block">
//                   Computer Operator — Friends Knitting Ltd.
//                 </strong>
//                 Salna, Gazipur (1 Year) • Production data sheets & MS Excel
//                 reporting.
//               </li>
//             </ul>
//           </div>

//           {/* কার্ড ২: শিক্ষা ও প্রশিক্ষণ */}
//           <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all space-y-4 shadow-sm dark:shadow-none">
//             <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
//               <GraduationCap className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Education & Training</h3>
//             <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
//               <li>
//                 <strong className="text-slate-900 dark:text-slate-200 block">
//                   Complete Web Development Course
//                 </strong>
//                 Programming Hero • Full-Stack Next.js, Express & MongoDB.
//               </li>
//               <li>
//                 <strong className="text-slate-900 dark:text-slate-200 block">
//                   Higher Secondary Certificate (H.S.C.)
//                 </strong>
//                 Dhanbari Govt. College (2016) • Business Studies (GPA 4.08).
//               </li>
//             </ul>
//           </div>

//           {/* কার্ড ৩: মূল শক্তি */}
//           <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all space-y-4 shadow-sm dark:shadow-none">
//             <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
//               <UserCheck className="w-5 h-5" />
//             </div>
//             <h3 className="text-lg font-bold">Core Strengths</h3>
//             <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
//               <li>• Secure JWT & Role-Based Dashboard Architecture</li>
//               <li>• Stripe Payment Gateway & Webhook Automation</li>
//               <li>• UI/UX Design Sense with Photoshop & Illustrator</li>
//               <li>• Reliable Communication & Fast Problem Solving</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Briefcase, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* সেকশন শিরোনাম */}
        <div>
          <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
            About & Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Experience & Education
          </h2>
        </div>

        {/* ২টি সমান কার্ড: অভিজ্ঞতা ও শিক্ষা */}
        <div id="experience" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* কার্ড ১: কাজের অভিজ্ঞতা */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all space-y-4 shadow-sm dark:shadow-none">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Work Experience (3.5 Years)</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <strong className="text-slate-900 dark:text-slate-200 block">
                  Computer Operator — Sabuj Computer
                </strong>
                Uttara, Dhaka (2.5 Years) • Documentation typing, data entry &
                Designing.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-200 block">
                  Computer Operator — Friends Knitting Ltd.
                </strong>
                Salna, Gazipur (1 Year) • Quality Department data sheets & MS Excel
                reporting.
              </li>
            </ul>
          </div>

          {/* কার্ড ২: শিক্ষা ও প্রশিক্ষণ */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all space-y-4 shadow-sm dark:shadow-none">
            <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold">Education & Training</h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <strong className="text-slate-900 dark:text-slate-200 block">
                  Complete Web Development Course
                </strong>
                Programming Hero • Full-Stack Next.js, Express & MongoDB.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-200 block">
                  Higher Secondary Certificate (H.S.C.)
                </strong>
                Dhanbari Govt. College (2016) • Business Studies (GPA 4.08).
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
