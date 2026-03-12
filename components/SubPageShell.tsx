import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function SubPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-obsidian-950 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(82,227,255,0.08),transparent_22%),radial-gradient(circle_at_82%_10%,rgba(123,97,255,0.1),transparent_18%)]" />
      <Navbar />
      <div className="relative z-10 pt-28 md:pt-32">{children}</div>
      <Footer />
    </div>
  );
}

