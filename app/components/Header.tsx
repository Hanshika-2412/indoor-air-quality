import Link from "next/link";
import { Wind, BarChart3 } from "lucide-react"; // Changed Home to Wind for a logo feel

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-gray-900 to-gray-800 shadow-2xl border-b border-gray-700">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo-Style Branding: Clickable but looks like a logo, not a link */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-2xl font-bold text-white bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent hover:from-blue-300 hover:to-purple-400 transition-all duration-300 drop-shadow-lg rounded-lg px-3 py-1 hover:bg-gray-800/50 hover:shadow-lg hover:scale-105"
          style={{ textDecoration: 'none' }} // Ensures no underline
        >
          <Wind className="text-blue-400 drop-shadow-lg" size={28} /> {/* Icon as part of logo */}
          <span>IAQ Monitor</span>
        </Link>
        <div className="flex space-x-6">
          <Link href="/" className="flex items-center text-gray-300 hover:text-white transition-colors hover:scale-105">
            <Wind className="mr-1" size={18} />
            Home
          </Link>
          <Link href="/dashboard" className="flex items-center text-gray-300 hover:text-white transition-colors hover:scale-105">
            <BarChart3 className="mr-1" size={18} />
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
}