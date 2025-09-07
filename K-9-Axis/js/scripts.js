// =====================
// Registrar usuario
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Verificar si ya existe el correo
    if (users.find(user => user.email === email)) {
      alert("Ya existe una cuenta con este correo.");
      return;
    }

    users.push({ nombre, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registro exitoso. Ahora inicia sesión.");
    window.location.href = "iniciosesion.html";
  });
}

// Iniciar sesión
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("loggedUser", JSON.stringify(user));
      alert("Bienvenido " + user.nombre);
      window.location.href = "perfil.html";
    } else {
      alert("Correo o contraseña incorrectos.");
    }
  });
}

// Mostrar datos del perfil
const perfilNombre = document.getElementById("perfilNombre");
const perfilEmail = document.getElementById("perfilEmail");
if (perfilNombre && perfilEmail) {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
  if (loggedUser) {
    perfilNombre.textContent = loggedUser.nombre;
    perfilEmail.textContent = loggedUser.email;
  } else {
    alert("Debes iniciar sesión primero.");
    window.location.href = "iniciosesion.html";
  }
}

// Cerrar sesión
function logout() {
  localStorage.removeItem("loggedUser");
  alert("Sesión cerrada.");
}

// =====================
// MANEJO DEL CARRITO
// =====================

function addToCart(producto) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(producto + " agregado al carrito.");
}

function vaciarCarrito() {
  localStorage.removeItem("carrito");
  mostrarCarrito();
}

function mostrarCarrito() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let contenedor = document.getElementById("carrito-items");
  let total = 0;

   if (!contenedor) return;

  contenedor.innerHTML = "";

  carrito.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
      <p>${item.nombre} - $${item.precio}</p>
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    contenedor.appendChild(div);
    total += item.precio;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

function eliminarDelCarrito(indice) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(indice, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

const btnVaciar = document.getElementById("vaciarCarrito");
if (btnVaciar) {
  btnVaciar.addEventListener("click", () => {
    localStorage.removeItem("carrito");
    mostrarCarrito();
  });
}

// Cargar carrito al iniciar
document.addEventListener("DOMContentLoaded", mostrarCarrito);


let slideIndex = 0;
const slides = document.querySelectorAll(".carousel img");

function showSlides() {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
  });
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].classList.add("active");
  setTimeout(showSlides, 3000); // cada 3s
}

if (slides.length > 0) {
  showSlides();
}


function filtrar(categoria) {
  let productos = document.querySelectorAll(".producto");

  productos.forEach(p => {
    if (categoria === "todos") {
      p.style.display = "block";
    } else {
      if (p.classList.contains(categoria)) {
        p.style.display = "block";
      } else {
        p.style.display = "none";
      }
    }
  });
}

function agregarAlCarrito(imagen, nombre, precio) {
  addToCart({ imagen, nombre, precio });
}
// =====================