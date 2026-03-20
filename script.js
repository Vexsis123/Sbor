document.getElementById("year").textContent = new Date().getFullYear();

function copyCard() {
  const cardNumber = "22331958219"; // 
  navigator.clipboard.writeText(cardNumber).then(() => {
    document.getElementById("copyMessage").textContent =
      "Номер карты скопирован.";
  }).catch(() => {
    document.getElementById("copyMessage").textContent =
      "Не удалось скопировать. Скопируйте вручную.";
  });
}