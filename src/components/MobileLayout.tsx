import Header from './Header';
import BottomNav from './BottomNav';

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-200 flex justify-center items-center min-h-screen font-sans">
      <div className="w-full max-w-sm bg-[#F9FAFB] rounded-3xl shadow-lg overflow-y-auto relative h-[844px] no-scrollbar">
        <Header />
        <main className="p-4">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
