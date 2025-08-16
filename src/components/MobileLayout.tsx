import Header from './Header'
import BottomNav from './BottomNav'

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-gray-200 flex justify-center items-center min-h-screen font-sans">
      <div className="w-full max-w-sm bg-[#F9FAFB] rounded-3xl shadow-lg flex flex-col h-[844px]">
        <Header />
        <main className="flex-grow overflow-y-auto p-4 no-scrollbar">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
