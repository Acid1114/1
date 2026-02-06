import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-center md:text-left">
          Hotel<span className="text-blue-600">Hehehe</span>
        </h1>

        {/* Nav */}
        <nav className="flex justify-center gap-6 text-sm md:text-base">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link href="/rooms" className="hover:text-blue-600 transition-colors">
            Room
          </Link>
          <Link href="/fasilitas" className="hover:text-blue-600 transition-colors">
            Fasilitas
          </Link>

          {/* Contact WA */}
          <a
            href="https://web.whatsapp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            Contact
          </a>
        </nav>

      </div>
    </header>
  );
}
