// src/components/Footer.tsx
export default function Footer() {
    return (
      <footer className="w-full p-6 bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p>© {new Date().getFullYear()} My Next Project. Created by Boss.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Github</a>
            <a href="#" className="hover:text-white transition-colors">Telegram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    );
  }