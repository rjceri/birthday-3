const message = `
Hai Sayang... 

Aku cuma mau ngingetin kamu, 
kalau kamu pantas dapetin segala yang baik,

kesehatan, kebahagiaan, keberhasilan, dan cinta yang gaada habisnya.

Aku berdoa supaya langkahmu selalu dipermudah,
Mimpi-mimpi kamu makin deket satu persatu.

Semoga kamu selalu dikelilingi hal-hal yang buat kamu tersenyum.

– FROM Ghavic 💌
`;

const typingText = document.getElementById("typing-text");
let index = 0;

function typeText() {
  if (index < message.length) {
    typingText.innerHTML += message.charAt(index);
    index++;
    setTimeout(typeText, 50); // Kecepatan mengetik
  }
}

window.onload = typeText;
