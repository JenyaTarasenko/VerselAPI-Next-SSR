// src/app/about/page.tsx
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Metadata } from "next";
export const metadata: Metadata = {
    title: "О проекте", // Вкладка в браузере будет: "О проекте | My App Boss"
    description: "На этой странице мы рассказываем, как создавался наш API шедевр.",
    keywords: ["Next.js", "разработка", "гуру", "обучение"],
  };

export default function AboutPage() {
  return (
    <>
    <Header />
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center">
      <h1 className="text-4xl font-extrabold text-blue-500 mb-4">
        О проекте 📖
      </h1>
      <p className="text-lg text-slate-600 max-w-md">
        Это страница "About". Если ты уже добавил Header в layout.tsx, 
        то ты увидишь его и здесь! Layout работает.
      </p>
      
      {/* Кнопка возврата на главную через специальный компонент Link */}
      <Link 
        href="/" 
        className="mt-8 px-6 py-2 bg-slate-800 text-white rounded-full hover:bg-slate-700 transition-all"
      >
        ← На главную
      </Link>
    <Footer />
    </div>
    </>
   
  );
}