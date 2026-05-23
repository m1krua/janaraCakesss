export function sendToWhatsApp(cart, total, phone = "996000000000") {
  const message = cart
    .map((item) => `🍰 ${item.name} (${item.filling || ""}) - ${item.price} сом`)
    .join("\n");

  const text = `Заказ:\n${message}\n\nИтого: ${total} сом`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
}

export function sendWhatsApp(phone, message) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
