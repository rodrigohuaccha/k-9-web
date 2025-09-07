// Inicializar el mapa centrado en una ubicación por defecto (ejemplo: Lima, Perú)
const map = L.map("map").setView([-12.0464, -77.0428], 13);

// Cargar tiles de OpenStreetMap (gratis)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// Marcador fijo del collar GPS (ejemplo)
const collarMarker = L.marker([-12.0464, -77.0428])
  .addTo(map)
  .bindPopup("🐾 Collar GPS - Ubicación actual")
  .openPopup();

// Botón "Mi ubicación"
document.getElementById("btnMiUbicacion").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        // Mover mapa y agregar marcador
        map.setView([lat, lon], 15);
        L.marker([lat, lon])
          .addTo(map)
          .bindPopup("📍 Tú estás aquí")
          .openPopup();
      },
      () => {
        alert("No se pudo obtener tu ubicación 😢");
      }
    );
  } else {
    alert("Tu navegador no soporta geolocalización.");
  }
});
// Mostrar coordenadas del collar GPS