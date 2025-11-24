import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar";
import Footer from "@/components/footer";

export const metadata = {
  title: "MaiKu",
  description: "App with responsive layout (navbar + sidebar + footer)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />

            <div className="flex flex-1 pt-14">
              <div className="hidden md:block">
                <Sidebar />
              </div>

              <main className="flex-1 md:ml-60 p-4 md:p-6 transition-all">
                {children}
              </main>
            </div>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
