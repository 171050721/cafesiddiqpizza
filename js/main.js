// toggle dark mode
function applySavedDarkMode() {
  const saved = localStorage.getItem("darkMode");
  if (saved === "on") document.body.classList.add("dark");
  else document.body.classList.remove("dark");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark") ? "on" : "off");
}

// show error
function showErr(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = show ? "block" : "none";
}

// locate us
function initMap() {
  const mahallahSiddiq = { lat: 3.247952806638355, lng: 101.73834845212285 };

  const mapEl = document.getElementById("map");
  if (!mapEl) return; // prevents errors on pages without map

  const map = new google.maps.Map(mapEl, {
    center: mahallahSiddiq,
    zoom: 17,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true
  });

  const marker = new google.maps.Marker({
    position: mahallahSiddiq,
    map: map,
    title: "Mahallah Siddiq Cafe"
  });

  const infoWindow = new google.maps.InfoWindow({
    content: `
      <div style="font-family: Arial; max-width:220px;">
        <strong>Mahallah Siddiq Cafe</strong><br/>
        <span style="font-size:13px;color:#555;">IIUM Gombak, Selangor</span>

        <div style="margin-top:8px; display:flex; gap:6px;">
          <img src="assets/siddiq1.jpg"
               style="width:100px;height:70px;object-fit:cover;border-radius:6px;">
        </div>
      </div>
    `
  });

  infoWindow.open(map, marker);
  marker.addListener("click", () => infoWindow.open(map, marker));
}

window.initMap = initMap;

document.addEventListener("DOMContentLoaded", () => {

  applySavedDarkMode();

  const darkToggle = document.getElementById("darkToggle");
  if (darkToggle) {

    darkToggle.checked = document.body.classList.contains("dark");

    darkToggle.addEventListener("change", () => {
      toggleDarkMode();
      darkToggle.checked = document.body.classList.contains("dark");
    });
  }

  // filter
  const filter = document.getElementById("filter");
  if (filter) {
    filter.addEventListener("change", () => {
      const value = filter.value;

      document.querySelectorAll(".menuItem").forEach(item => {
        const categories = item.getAttribute("data-category") || "";

        if (value === "all" || categories.includes(value)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  }

  // weather
  const box = document.getElementById("weatherBox");
  if (box) {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=3.2510&longitude=101.7340&current=temperature_2m&timezone=Asia%2FKuala_Lumpur")
      .then(res => res.json())
      .then(data => {
        const t = data.current.temperature_2m;
        box.innerHTML = "Current IIUM weather: <b>" + t + "°C</b> (Open-Meteo API)";
      })
      .catch(() => {
        box.innerHTML = "Weather cannot load (no internet).";
      });
  }

  // order validation
  const form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const pizza = document.getElementById("pizza").value;
      const time = document.getElementById("time").value;

      let ok = true;

      if (name.length < 3) { showErr("errorName", true); ok = false; }
      else showErr("errorName", false);

      if (!/^[0-9+\-\s]{9,15}$/.test(phone)) { showErr("errorPhone", true); ok = false; }
      else showErr("errorPhone", false);

      if (pizza === "") { showErr("errorPizza", true); ok = false; }
      else showErr("errorPizza", false);

      if (time === "") { showErr("errorTime", true); ok = false; }
      else showErr("errorTime", false);

      if (ok) {
        document.getElementById("success").innerHTML =
          "<div class='card'><b>Order submitted ✅</b><br/>Thank you, " + name +
          "! Please come at <b>" + time + "</b> to collect your pizza.</div>";
        form.reset();

        showErr("errorName", false);
        showErr("errorPhone", false);
        showErr("errorPizza", false);
        showErr("errorTime", false);
        
      }

    });
  }

});
