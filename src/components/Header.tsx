import Image from "next/image";
import { Menu, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 pt-12 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
      <Menu className="text-gray-700" size={28} />
      <div className="flex flex-col items-center">
        <Image
          src="/assets/logo.png"
          alt="VIA BOON Logo"
          width={48}
          height={48}
        />
      </div>
      <Bell className="text-gray-700" size={28} />
    </header>
  );
}
