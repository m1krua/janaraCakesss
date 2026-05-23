import { useState } from "react";

export default function AutoReply() {
  const [message, setMessage] = useState("");

  const reply = (text) => {
    if (text.includes("торт")) {
      return "Да, вы можете выбрать торт и оформить заказ 🍰";
    }
    return "Спасибо за обращение! Мы свяжемся с вами 💬";
  };

  return (
    <div className="p-4 bg-pink-50 rounded-xl">
      <input
        className="border p-2 w-full"
        placeholder="Напишите вопрос..."
        onChange={(e) => setMessage(e.target.value)}
      />
      <p className="mt-2 text-sm">{reply(message)}</p>
    </div>
  );
}