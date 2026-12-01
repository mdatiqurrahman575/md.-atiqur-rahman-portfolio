import AiChatbot from "@/components/AiChatbot";
import "./globals.css";

export const metadata = {
  title: "Md. Atiqur Rahman | Junior Full-Stack Web Developer",
  description:
    "Portfolio of Md. Atiqur Rahman — Junior Full-Stack Web Developer skilled in Next.js, React, Express.js, MongoDB, and Stripe.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-white text-slate-900 dark:bg-slate-950 dark:text-white antialiased transition-colors">
        {children}
        <AiChatbot />
      </body>
    </html>
  );
}
