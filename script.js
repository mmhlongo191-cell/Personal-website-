
function changeText() {
  const messages = [
    "Thanks for visiting my portfolio!",
    "Hope you enjoyed my projects!",
    "Feel free to contact me anytime!",
    "I’m learning and improving every day!",
    "Let’s build something amazing together!"
  ];

  const randomIndex = Math.floor(Math.random() * messages.length);

  document.getElementById("message").innerText = messages[randomIndex];
}