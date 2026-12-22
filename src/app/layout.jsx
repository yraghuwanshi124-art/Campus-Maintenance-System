import { Suspense } from "react";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata = {
  title: "CampusFix - Campus Maintenance System",
  description: "Smart Campus Maintenance Management System",
  icons: {
    icon: "/favicon.svg",
  },
};

const themeInitScript = `
(function () {
  try {
    const theme = localStorage.getItem("campusfix_theme");
    const studentDark = localStorage.getItem("campusfix_student_dark_mode");
    if (theme === "dark" || studentDark === "true") {
      document.documentElement.classList.add("dark");
    } else if (theme === "light" || studentDark === "false") {
      document.documentElement.classList.remove("dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
