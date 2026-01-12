let portfolio = [];
let chart;

const form = document.getElementById("assetForm");
const body = document.getElementById("portfolioBody");
const grandTotalEl = document.getElementById("grandTotal");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const coinName = document.getElementById("coinName").value;
  const currentPrice = parseFloat(document.getElementById("price").value);
  const amountOwned = parseFloat(document.getElementById("quantity").value);

  portfolio.push({ coinName, currentPrice, amountOwned });

  form.reset();
  renderPortfolio();
});

function renderPortfolio() {
  body.innerHTML = "";
  let grandTotal = 0;

  portfolio.forEach((asset, index) => {
    const totalValue = asset.currentPrice * asset.amountOwned;
    grandTotal += totalValue;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${asset.coinName}</td>
        <td>${asset.currentPrice.toFixed(2)}</td>
        <td>${asset.amountOwned}</td>
        <td>${totalValue.toFixed(2)}</td>
        <td>
          <button class="delete-btn" onclick="deleteAsset(${index})">Delete</button>
        </td>
      `;

    body.appendChild(row);
  });

  grandTotalEl.textContent = grandTotal.toFixed(2);
  updateChart();
}

function deleteAsset(index) {
  portfolio.splice(index, 1);
  renderPortfolio();
}

function updateChart() {
  const labels = portfolio.map((asset) => asset.coinName);
  const data = portfolio.map((asset) => asset.currentPrice * asset.amountOwned);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("portfolioChart"), {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
}
