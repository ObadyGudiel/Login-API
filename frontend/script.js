const API_URL = "http://localhost:3000/login";
const mensaje = document.getElementById("mensaje");
const btnLogin = document.getElementById("btnLogin");

document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  if (token) {
    mostrarSesionActiva();
  }
});

btnLogin.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      mensaje.style.color = "green";
      mensaje.textContent = data.message;

      localStorage.setItem("token", data.token);

      setTimeout(mostrarSesionActiva, 1000);
    } else {
      mensaje.style.color = "red";
      mensaje.textContent = data.message;
    }
  } catch (error) {
    mensaje.style.color = "red";
    mensaje.textContent = "Error al conectar con el servidor.";
  }
});

function mostrarSesionActiva() {
  const token = localStorage.getItem("token");
  if (token) {
    document.body.innerHTML = `
      <div class="card">
        <h2>Bienvenido a localStorage</h2>
        <p>Tu sesión está activada.</p>
        <button id="btnLogout">Cerrar sesión</button>
      </div>
    `;

    document.getElementById("btnLogout").addEventListener("click", () => {
      localStorage.removeItem("token");
      location.reload();
    });
  }
}
