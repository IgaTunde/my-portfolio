import BackgroundFX from "@/components/shell/background-fx";
import Navbar from "@/components/shell/navbar";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background sits at z-0 */}
      <BackgroundFX />

      {/* Content sits above */}
      <div className="relative z-10 pt-[88px]">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
