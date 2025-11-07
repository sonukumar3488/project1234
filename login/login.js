// Secure login for Harendra Sir portal
// Username: harendra
// Password: teacher123

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// Correct SHA-256 hash for "teacher123"
const storedHash = "cde383eee8ee7a4400adf7a15f716f179a2eb97646b37e089eb8d6d04e663416";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  // hash entered password
  const enteredHash = await hashPassword(password);

  if (username === "harendra" && enteredHash === storedHash) {
    // set login flag and redirect to dashboard
    localStorage.setItem("teacherLoggedIn", "true");
    window.location.href = "teacher-dashboard.html";
  } else {
    errorMsg.textContent = "❌ Invalid username or password!";
    errorMsg.style.color = "red";
    // optional: small visual feedback
    const box = document.querySelector(".login-box");
    box.classList.add("shake");
    setTimeout(() => box.classList.remove("shake"), 400);
  }
});

// Add small shake animation to the page for failed attempt
const style = document.createElement("style");
style.textContent = `
  .shake { animation: shake 0.3s ease-in-out; }
  @keyframes shake {
    0%,100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 50% { transform: translateX(6px); } 75% { transform: translateX(-6px); }
  }
`;
document.head.appendChild(style);
