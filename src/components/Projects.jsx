// // import { ExternalLink, Github, Layers } from "lucide-react";
// // import GithubIcon from "./GithubIcon";

// // export default function Projects() {
// //   const projects = [
// //     {
// //       title: "WedPlan — Role-Based Wedding Planning Platform",
// //       badge: "Featured Full-Stack Project",
// //       description:
// //         "A complete wedding service marketplace featuring three separate role dashboards (Admin, Vendor, Customer), JWT-protected REST APIs, duplicate booking prevention, and automated Stripe subscription upgrades.",
// //       tech: [
// //         "Next.js",
// //         "Tailwind CSS",
// //         "Express.js",
// //         "MongoDB",
// //         "Better Auth",
// //         "JWT",
// //         "Stripe",
// //         "ImgBB",
// //       ],
// //       liveUrl: "https://vercel.app",
// //       clientRepo: "https://github.com",
// //       serverRepo: "https://github.com",
// //     },
// //     {
// //       title: "BookNook — Online Library Management System",
// //       badge: "Full-Stack Web App",
// //       description:
// //         "An interactive digital library platform allowing users to browse, add, update, and borrow books with real-time copy tracking powered by MongoDB atomic operators and secure authentication.",
// //       tech: [
// //         "Next.js",
// //         "Tailwind CSS",
// //         "Express.js",
// //         "MongoDB",
// //         "Better Auth",
// //         "JWT",
// //       ],
// //       liveUrl: "",
// //       clientRepo: "https://github.com",
// //       serverRepo: "",
// //     },
// //   ];

// //   return (
// //     <section
// //       id="projects"
// //       className="py-20 bg-slate-900/50 text-white border-b border-slate-800/80"
// //     >
// //       <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
// //         <div className="max-w-2xl">
// //           <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
// //             Portfolio Showcase
// //           </p>
// //           <h2 className="text-3xl sm:text-4xl font-bold mt-2">
// //             Featured Web Development Projects
// //           </h2>
// //           <p className="text-slate-400 mt-3">
// //             Real-world full-stack applications built with clean architecture,
// //             authentication, and payment integration.
// //           </p>
// //         </div>

// //         {/* প্রজেক্ট কার্ডসমূহ */}
// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //           {projects.map((project) => (
// //             <div
// //               key={project.title}
// //               className="flex flex-col justify-between p-7 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all shadow-xl"
// //             >
// //               <div className="space-y-4">
// //                 <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
// //                   <Layers className="w-3.5 h-3.5" />
// //                   {project.badge}
// //                 </div>

// //                 <h3 className="text-2xl font-bold text-white">
// //                   {project.title}
// //                 </h3>

// //                 <p className="text-slate-400 text-sm leading-relaxed">
// //                   {project.description}
// //                 </p>

// //                 {/* ব্যবহৃত টেকনোলজি ট্যাগ */}
// //                 <div className="flex flex-wrap gap-2 pt-2">
// //                   {project.tech.map((item) => (
// //                     <span
// //                       key={item}
// //                       className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 text-slate-300 border border-slate-700"
// //                     >
// //                       {item}
// //                     </span>
// //                   ))}
// //                 </div>
// //               </div>

// //               {/* লাইভ ও গিটহাব বাটনসমূহ */}
// //               <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-800">
// //                 {project.liveUrl && (
// //                   <a
// //                     href={project.liveUrl}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all"
// //                   >
// //                     <ExternalLink className="w-3.5 h-3.5" />
// //                     Live Site
// //                   </a>
// //                 )}

// //                 {project.clientRepo && (
// //                   <a
// //                     href={project.clientRepo}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
// //                   >
// //                     <GithubIcon className="w-3.5 h-3.5" />
// //                     Client Code
// //                   </a>
// //                 )}

// //                 {project.serverRepo && (
// //                   <a
// //                     href={project.serverRepo}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
// //                   >
// //                     <GithubIcon className="w-3.5 h-3.5" />
// //                     Server Code
// //                   </a>
// //                 )}
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// import { ExternalLink, Layers } from "lucide-react";
// import GithubIcon from "./GithubIcon";

// export default function Projects() {
//   const projects = [
//     {
//       title: "WedPlan — Role-Based Wedding Planning Platform",
//       badge: "Featured Full-Stack Project",
//       description:
//         "A complete wedding service marketplace featuring three separate role dashboards (Admin, Vendor, Customer), JWT-protected REST APIs, duplicate booking prevention, and automated Stripe subscription upgrades.",
//       tech: [
//         "Next.js",
//         "Tailwind CSS",
//         "Express.js",
//         "MongoDB",
//         "Better Auth",
//         "JWT",
//         "Stripe",
//         "ImgBB",
//       ],
//       liveUrl: "https://vercel.app",
//       clientRepo: "https://github.com",
//       serverRepo: "https://github.com",
//     },
//     {
//       title: "BookNook — Online Library Management System",
//       badge: "Full-Stack Web App",
//       description:
//         "An interactive digital library platform allowing users to browse, add, update, and borrow books with real-time copy tracking powered by MongoDB atomic operators and secure authentication.",
//       tech: [
//         "Next.js",
//         "Tailwind CSS",
//         "Express.js",
//         "MongoDB",
//         "Better Auth",
//         "JWT",
//       ],
//       liveUrl: "",
//       clientRepo: "https://github.com",
//       serverRepo: "",
//     },
//   ];

//   return (
//     <section
//       id="projects"
//       className="py-20 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800/80 transition-colors"
//     >
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
//         <div className="max-w-2xl">
//           <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
//             Portfolio Showcase
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-bold mt-2">
//             Featured Web Development Projects
//           </h2>
//           <p className="text-slate-600 dark:text-slate-400 mt-3">
//             Real-world full-stack applications built with clean architecture,
//             authentication, and payment integration.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {projects.map((project) => (
//             <div
//               key={project.title}
//               className="flex flex-col justify-between p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all shadow-md dark:shadow-xl"
//             >
//               <div className="space-y-4">
//                 <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
//                   <Layers className="w-3.5 h-3.5" />
//                   {project.badge}
//                 </div>

//                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
//                   {project.title}
//                 </h3>

//                 <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
//                   {project.description}
//                 </p>

//                 <div className="flex flex-wrap gap-2 pt-2">
//                   {project.tech.map((item) => (
//                     <span
//                       key={item}
//                       className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
//                     >
//                       {item}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
//                 {project.liveUrl && (
//                   <a
//                     href={project.liveUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all"
//                   >
//                     <ExternalLink className="w-3.5 h-3.5" />
//                     Live Site
//                   </a>
//                 )}

//                 {project.clientRepo && (
//                   <a
//                     href={project.clientRepo}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-all"
//                   >
//                     <GithubIcon className="w-3.5 h-3.5" />
//                     Client Code https://github.com/mdatiqurrahman575/wedplan-client
//                   </a>
//                 )}

//                 {project.serverRepo && (
//                   <a
//                     href={project.serverRepo}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-all"
//                   >
//                     <GithubIcon className="w-3.5 h-3.5" />
//                     Server Code
//                   </a>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { ExternalLink, Layers } from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Projects() {
  const projects = [
    {
      title: "WedPlan — Role-Based Wedding Planning Platform",
      badge: "Featured Full-Stack Project",
      description:
        "A complete wedding service marketplace featuring three separate role dashboards (Admin, Vendor, Customer), JWT-protected REST APIs, duplicate booking prevention, and automated Stripe subscription upgrades.",
      tech: [
        "Next.js",
        "Tailwind CSS",
        "Express.js",
        "MongoDB",
        "Better Auth",
        "JWT",
        "Stripe",
        "ImgBB",
      ],
      liveUrl: "https://wedplan-client-bay.vercel.app/",
      clientRepo: "https://github.com/mdatiqurrahman575/wedplan-client",
      serverRepo: "https://github.com/mdatiqurrahman575/wedplan-server",
    },
    {
      title: "BookNook — Online Library Management System",
      badge: "Full-Stack Web App",
      description:
        "An interactive digital library platform allowing users to browse, add, update, and borrow books with real-time copy tracking powered by MongoDB atomic operators and secure authentication.",
      tech: [
        "Next.js",
        "Tailwind CSS",
        "Express.js",
        "MongoDB",
        "Better Auth",
        "JWT",
      ],
      liveUrl: "https://onlinebook-client.vercel.app/",
      clientRepo: "https://github.com/mdatiqurrahman575/onlinebook-client",
      serverRepo: "https://github.com/mdatiqurrahman575/onlinebook-server",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl">
          <p className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold uppercase tracking-wider">
            Portfolio Showcase
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Featured Web Development Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            Real-world full-stack applications built with clean architecture,
            authentication, and payment integration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all shadow-md dark:shadow-xl"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
                  <Layers className="w-3.5 h-3.5" />
                  {project.badge}
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* নিচে পরিষ্কার ও সমান সাইজের বাটনগুলো */}
              <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Site
                  </a>
                )}

                {project.clientRepo && (
                  <a
                    href={project.clientRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    Client Code
                  </a>
                )}

                {project.serverRepo && (
                  <a
                    href={project.serverRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    Server Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
