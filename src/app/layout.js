import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "DriveFast",
  description: "Projeto Fullstack",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="h-screen overflow-hidden px-15 py-5 flex flex-col">
        <Navbar/>
        <main className="flex-1 overflow-y-auto pt-10 pb-20">
          {children}
        </main>
      </body>
    </html>
  );
}
