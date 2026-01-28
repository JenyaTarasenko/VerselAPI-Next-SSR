// src/components/Header.tsx
import Link from 'next/link'; // Импортируем Link для быстрой навигации
export default function Header() {
    return (
      <header className="w-full p-4 bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">My Next Project</h1>
          <nav>
            <ul className="flex gap-4">
            <li>
              <Link href="/" className="hover:text-blue-200 transition-colors">
                Главная
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-200 transition-colors">
                О проекте
              </Link>
            </li>
            </ul>
          </nav>
        </div>
      </header>
    );
  }