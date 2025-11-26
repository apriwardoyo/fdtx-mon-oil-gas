// Konfigurasi Awal Harga (Simulasi)
const commodities = {
    brent: { price: 82.50, elementId: 'price-brent', changeId: 'change-brent', color: 'rgb(13, 110, 253)' },
    wti: { price: 78.20, elementId: 'price-wti', changeId: 'change-wti', color: 'rgb(102, 16, 242)' },
    gas: { price: 2.85, elementId: 'price-gas', changeId: 'change-gas', color: 'rgb(255, 193, 7)' }
};

// Inisialisasi Chart
let marketChart;

function initChart() {
    const ctx = document.getElementById('marketChart').getContext('2d');
    marketChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [], // Waktu
            datasets: [
                {
                    label: 'Brent Crude ($)',
                    data: [],
                    borderColor: commodities.brent.color,
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'WTI Crude ($)',
                    data: [],
                    borderColor: commodities.wti.color,
                    tension: 0.4,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: { display: true, title: { display: true, text: 'Time' } },
                y: { display: true, title: { display: true, text: 'Price (USD)' } }
            }
        }
    });
}

// Fungsi Simulasi Pergerakan Harga
function updateMarket() {
    const now = new Date();
    const timeLabel = now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();

    // Loop setiap komoditas
    for (const [key, item] of Object.entries(commodities)) {
        // Simulasi perubahan acak (-0.5% sampai +0.5%)
        const changePercent = (Math.random() * 1) - 0.5; 
        const changeAmount = item.price * (changePercent / 100);
        
        item.price += changeAmount; // Update harga asli

        // Update DOM (Tampilan HTML)
        document.getElementById(item.elementId).innerText = `$${item.price.toFixed(2)}`;
        
        const changeElem = document.getElementById(item.changeId);
        const percentStr = changePercent.toFixed(2) + '%';
        
        if (changePercent >= 0) {
            changeElem.innerHTML = `<i class="fas fa-arrow-up"></i> ${percentStr}`;
            changeElem.className = "mb-0 fw-bold price-up";
        } else {
            changeElem.innerHTML = `<i class="fas fa-arrow-down"></i> ${percentStr}`;
            changeElem.className = "mb-0 fw-bold price-down";
        }
    }

    // Update Chart Data (Hanya simpan 10 poin data terakhir agar chart rapi)
    if (marketChart) {
        if (marketChart.data.labels.length > 10) {
            marketChart.data.labels.shift();
            marketChart.data.datasets[0].data.shift();
            marketChart.data.datasets[1].data.shift();
        }
        
        marketChart.data.labels.push(timeLabel);
        marketChart.data.datasets[0].data.push(commodities.brent.price);
        marketChart.data.datasets[1].data.push(commodities.wti.price);
        marketChart.update();
    }
}

// Jalankan saat halaman load
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    updateMarket(); // Run sekali di awal
    setInterval(updateMarket, 3000); // Update setiap 3 detik
});