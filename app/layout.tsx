import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Real-time collaborative system design workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider
          appearance={{
            baseTheme: dark,
            variables: {
              colorBackground: "var(--bg-base)",
              colorInputBackground: "var(--bg-surface)",
              colorText: "var(--text-primary)",
              colorTextSecondary: "var(--text-secondary)",
              colorTextPrimary: "var(--text-primary)",
              colorTextDanger: "var(--state-error)",
              colorTextSuccess: "var(--state-success)",
              colorTextWarning: "var(--state-warning)",
              colorTextAccent: "var(--accent-primary)",
              colorPrimary: "var(--accent-primary)",
              colorInputText: "var(--text-primary)",
              colorInputTextPlaceholder: "var(--text-muted)",
              colorTextOnPrimaryBackground: "var(--bg-base)",
              colorDanger: "var(--state-error)",
              colorSuccess: "var(--state-success)",
              colorWarning: "var(--state-warning)",
              colorBorder: "var(--border-default)",
              colorInputBorder: "var(--border-default)",
              colorInputBorderHover: "var(--border-subtle)",
              colorModalBackground: "var(--bg-elevated)",
              colorModalTextPrimary: "var(--text-primary)",
              colorModalTextSecondary: "var(--text-secondary)",
              colorModalTextTertiary: "var(--text-muted)",
              colorModalTextLink: "var(--accent-primary)",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
