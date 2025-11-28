import type { Metadata } from "next";
import { Fira_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const firaMono = Fira_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SvelteKit App converted to React",
  description: "Svelte demo app converted to Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${firaMono.variable} antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 flex flex-col p-[1rem] w-full max-w-[64rem] mx-auto box-border">
            {children}
          </main>
          <footer className="flex flex-col justify-center items-center p-[12px] sm:py-[12px] sm:px-0">
            <p>
              visit{" "}
              <a
                href="https://svelte.dev/docs/kit"
                className="font-bold hover:underline text-[var(--color-theme-1)]"
              >
                svelte.dev/docs/kit
              </a>{" "}
              to learn about SvelteKit
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
