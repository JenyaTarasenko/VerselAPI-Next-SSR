// // my-app/app/api/send-tg/route.ts
// import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   const { name, phone } = await request.json();
//   // Добавь эти строки для теста:
//   console.log("ДАННЫЕ ИЗ ФОРМЫ:", { name, phone });
//   console.log("ТОКЕН ИЗ ENV:", process.env.TELEGRAM_BOT_TOKEN ? "ЕСТЬ" : "ПУСТО");

//   const token = process.env.TELEGRAM_BOT_TOKEN;
//   const chatId = process.env.TELEGRAM_CHAT_ID;

//   const message = `🚀 Новая заявка!\n👤 Имя: ${name}\n📞 Телефон: ${phone}`;

//   const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;

//   try {
//     const response = await fetch(url);
//     if (response.ok) {
//       return NextResponse.json({ success: true });
//     }
//     return NextResponse.json({ success: false }, { status: 500 });
//   } catch (error) {
//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, phone } = await request.json();
    // const token = "8030730219:AAGAvaYH-18WxGZ1pLbOgBMV79dZl6PdsgY"; 
    // const chatId = "7956980622";
    // console.log("ПРОБУЮ ОТПРАВИТЬ НА:", chatId);

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const message = `🚀 Новая заявка!\n👤 Имя: ${name}\n📞 Телефон: ${phone}`;

    // Отправляем POST запрос прямо в API Telegram
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML", // Позволяет делать текст жирным или добавлять ссылки
      }),
    });

    const result = await response.json();

    if (response.ok) {
      return NextResponse.json({ success: true });
    } else {
      // Если Телеграм вернул ошибку, мы увидим её в терминале
      console.error("Ошибка Telegram API:", result);
      return NextResponse.json({ success: false, error: result.description }, { status: 500 });
    }
  } catch (error) {
    console.error("Критическая ошибка:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}