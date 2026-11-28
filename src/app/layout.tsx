import "./globals.css";
import Providers from "@/components/Providers";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
export const metadata = { title: "Madhusudan", description: "Full-stack developer. Builder." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-black antialiased dark:bg-black dark:text-white">
        <Providers>
          <Nav />
          <main className="mx-auto max-w-3xl px-4 pt-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
