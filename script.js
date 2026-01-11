// Create the map object and set initial view
var map = L.map('map').setView([1.5593, 103.6370], 15);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Your own study spot data
var studySpots = [
  {
    name: "Raja Zarith Sofiah Library (PRZS) Library",
    lat: 1.5637236264320182,
    lng: 103.65160454847013,
    type: "Library",
    facilities: "Toilet, WiFi, Power sockets"
  },
  {
    name: "Sultanah Zanariah Library (PSZ) Library",
    lat: 1.559542510291145,
    lng: 103.63696785204566,
    type: "Library",
    facilities: "Toilet, WiFi, Power socket"
  },
{
    name: "FABU Student Lounge",
    lat: 1.5595367739993575,
    lng: 103.6354966238551,
    type: "Student Lounge",
    facilities: "Toilet, WiFi, Power socket"
  }
];

// Loop through study spots and add markers
var markers = [];

studySpots.forEach(spot => {

  var iconEmoji = spot.type === "Library" ? "📘" : "🧑‍🎓";

  var marker = L.marker([spot.lat, spot.lng])
    .bindPopup(
      "<b>" + iconEmoji + " " + spot.name + "</b><br>" +
      "Type: " + spot.type + "<br>" +
      "Facilities: " + spot.facilities
    );

  marker.type = spot.type; // store type
  marker.addTo(map);
  markers.push(marker);
});

// ✅ FILTER FUNCTION (GLOBAL)
function filterSpots(type) {
  markers.forEach(marker => {
    if (type === "All" || marker.type === type) {
      map.addLayer(marker);
    } else {
      map.removeLayer(marker);
    }
  });
}

