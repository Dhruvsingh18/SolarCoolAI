// === PAGE-SPECIFIC CHARTS === //

function makeLiveMetricsChart() {
  const el = document.getElementById("liveTempChart");
  if (!el) return;
  new Chart(el, {
    type: "line",
    data: {
      labels: ["10AM","11AM","12PM","1PM","2PM","3PM"],
      datasets: [{
        label: "Temp (°C)",
        data: [3.1,3.2,3.3,3.6,3.7,3.4],
        borderWidth: 2
      }]
    }
  });
}

function makeEnergySavingsChart() {
  const el = document.getElementById("energyChart");
  if (!el) return;
  new Chart(el, {
    type: "bar",
    data: {
      labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
      datasets: [{
        label: "kWh Saved",
        data: [20,25,27,30,35,38,40],
        borderWidth: 2
      }]
    }
  });
}

function makeCoolingStatusChart() {
  const el = document.getElementById("coolingChart");
  if (!el) return;
  new Chart(el, {
    type: "doughnut",
    data: {
      labels: ["Running","Idle","Fault"],
      datasets: [{
        label: "Component Status %",
        data: [65,25,10],
        borderWidth: 2
      }]
    }
  });
}

function makeMaintenanceChart() {
  const el = document.getElementById("maintenanceChart");
  if (!el) return;
  new Chart(el, {
    type: "line",
    data: {
      labels: ["Oct","Nov","Dec","Jan","Feb"],
      datasets: [{
        label: "Tasks Completed",
        data: [3,4,6,5,2],
        borderWidth: 2
      }]
    }
  });
}

// Call them all — only their page's canvas will exist
makeLiveMetricsChart();
makeEnergySavingsChart();
makeCoolingStatusChart();
makeMaintenanceChart();
