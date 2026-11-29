// "use client";

// import { useState } from "react";
// import { Menu, X, Download, Code2 } from "lucide-react";

// export default function Navbar() {
//   // মোবাইলে মেনু খোলা বা বন্ধ রাখার স্টেট
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: "About", href: "#about" },
//     { name: "Skills", href: "#skills" },
//     { name: "Projects", href: "#projects" },
//     { name: "Experience", href: "#experience" },
//     { name: "Contact", href: "#contact" },
//   ];

//   return (
//     <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
//         {/* বামপাশের ব্র্যান্ড লোগো ও নাম */}
//         <a
//           href="#"
//           className="flex items-center gap-2 text-xl font-bold text-white tracking-tight"
//         >
//           <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
//             <Code2 className="w-5 h-5" />
//           </span>
//           <span>
//             Atiqur<span className="text-emerald-400">.dev</span>
//           </span>
//         </a>

//         {/* ডেস্কটপ মেনু লিংক */}
//         <nav className="hidden md:flex items-center gap-8">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
//             >
//               {link.name}
//             </a>
//           ))}
//         </nav>

//         {/* ডানপাশের Resume ডাউনলোড বাটন */}
//         <div className="hidden md:flex items-center">
//           <a
//             href="/Atiqur_Rahman_Resume.pdf"
//             download
//             className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-lg shadow-emerald-500/20"
//           >
//             <Download className="w-4 h-4" />
//             Download Resume
//           </a>
//         </div>

//         {/* মোবাইল স্ক্রিনের হ্যামবার্গার বাটন */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="md:hidden p-2 text-slate-300 hover:text-white"
//           aria-label="Toggle Menu"
//         >
//           {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//         </button>
//       </div>

//       {/* মোবাইল ড্রপডাউন মেনু */}
//       {isOpen && (
//         <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               onClick={() => setIsOpen(false)}
//               className="block text-base font-medium text-slate-300 hover:text-emerald-400"
//             >
//               {link.name}
//             </a>
//           ))}
//           <a
//             href="/Atiqur_Rahman_Resume.pdf"
//             download
//             className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 text-sm font-semibold text-slate-950 bg-emerald-400 rounded-lg"
//           >
//             <Download className="w-4 h-4" />
//             Download Resume
//           </a>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download, Code2, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white tracking-tight"
        >
          <span className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg border border-emerald-500/20">
            <Code2 className="w-5 h-5" />
          </span>
          <span>
            Atiqur
            <span className="text-emerald-600 dark:text-emerald-400">.dev</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800 transition-all"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <a
            href="/Atiqur_Rahman_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-lg shadow-emerald-500/20"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-700 dark:text-slate-300"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Atiqur_Rahman_Resume.pdf"
            download
            className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 text-sm font-semibold text-slate-950 bg-emerald-400 rounded-lg"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
