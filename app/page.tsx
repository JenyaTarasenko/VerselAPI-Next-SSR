import Image from "next/image";
import Header from "./components/Header";
import Footer from "./components/Footer";
// import hero from "../public/images/hero.jpg";
import ContactForm from "./components/ContactForm";


export default function Home() {
  return (
    <>
      <Header />
      <div className="relative w-full max-w-2xl h-[400px] overflow-hidden rounded-2xl shadow-2xl transition-transform hover:scale-[1.02]">
       <div className="flex flex-row ">
       <Image
          src="/images/hero.jpeg" // Путь начинается прямо от папки public
          alt="Hero Image"
          fill // Заполнит всю родительскую область
          className="object-cover" // Аналог background-size: cover
          priority // Указывает, что картинку нужно загрузить максимально быстро
          sizes="(max-width: 200px) 100vw, 800px" // Добавь это
        />
         <Image
          src="/images/stop.png" // Путь начинается прямо от папки public
          alt="Hero"
          fill // Заполнит всю родительскую область
          className="object-cover" // Аналог background-size: cover
          priority // Указывает, что картинку нужно загрузить максимально быстро
          sizes="(max-width: 200px) 100vw, 800px" // Добавь это
        />
      </div>

       </div>
      
      <div className="p-10">
        <h1 className="text-3xl font-bold">Привет, это моя главная страница!</h1>
      </div>
      <ContactForm />
      <Footer />
    </>
    
  );
}
