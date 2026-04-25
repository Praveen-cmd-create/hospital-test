let hospitals = JSON.parse(localStorage.getItem("hospitals")) || [];

function saveData() {
  localStorage.setItem("hospitals", JSON.stringify(hospitals));
}

function addHospital() {
  const name = document.getElementById("hospitalName").value;
  const icu = parseInt(document.getElementById("icu").value);
  const general = parseInt(document.getElementById("general").value);
  const emergency = parseInt(document.getElementById("emergency").value);

  if (!name || isNaN(icu) || isNaN(general) || isNaN(emergency)) {
    alert("Fill all fields");
    return;
  }

  hospitals.push({ name, icu, general, emergency });
  saveData();
  displayHospitals();

  document.getElementById("hospitalName").value = "";
  document.getElementById("icu").value = "";
  document.getElementById("general").value = "";
  document.getElementById("emergency").value = "";
}

function displayHospitals() {
  const container = document.getElementById("hospitalList");
  if (!container) return;

  container.innerHTML = "";

  hospitals.forEach((h, index) => {
    const total = h.icu + h.general + h.emergency;

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${h.name}</h3>
      <p>Total Beds: ${total}</p>
      <p>ICU: ${h.icu}</p>
      <p>General: ${h.general}</p>
      <p>Emergency: ${h.emergency}</p>

      <select id="type${index}">
        <option value="icu">ICU</option>
        <option value="general">General</option>
        <option value="emergency">Emergency</option>
      </select>

      <br><br>

      <button onclick="admit(${index})">Admit</button>
      <button onclick="discharge(${index})">Discharge</button>
    `;

    container.appendChild(div);
  });
}

function admit(index) {
  let type = document.getElementById(`type${index}`).value;

  if (hospitals[index][type] > 0) {
    hospitals[index][type]--;
    saveData();
    displayHospitals();
  } else {
    alert("No beds available!");
  }
}

function discharge(index) {
  let type = document.getElementById(`type${index}`).value;

  hospitals[index][type]++;
  saveData();
  displayHospitals();
}

// Load on page open
displayHospitals();