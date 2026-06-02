import Chart from 'chart.js/auto';
import apiData from './data.json';

(function () {
  try {

    const sensorData = apiData.datasensorreport[0].sensordata;


    const dataLokasi1 = sensorData.filter(row => row.sensor_id === "1");
    const dataLokasi2 = sensorData.filter(row => row.sensor_id === "2");


    const labels = dataLokasi1.map(row => {

      const fixedTimestamp = row.timestamp.replace(/-(\d)T/, '-0$1T');
      const date = new Date(fixedTimestamp);


      if (isNaN(date)) return row.timestamp;

      return `${date.getDate()}/${date.getMonth() + 1} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
    });


    new Chart(document.getElementById('temperatureChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Suhu Lokasi 1 (°C)',
            data: dataLokasi1.map(row => row.temperature),
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            tension: 0.1,
            fill: true
          },
          {
            label: 'Suhu Lokasi 2 (°C)',
            data: dataLokasi2.map(row => row.temperature),
            borderColor: 'rgb(54, 162, 235)',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            tension: 0.1,
            fill: true
          }
        ]
      },
      options: { responsive: true }
    });


    new Chart(document.getElementById('humidityChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Kelembapan Lokasi 1 (%)',
            data: dataLokasi1.map(row => row.humidity),
            borderColor: 'rgb(255, 159, 64)',
            backgroundColor: 'rgba(255, 159, 64, 0.2)',
            tension: 0.1,
            fill: true
          },
          {
            label: 'Kelembapan Lokasi 2 (%)',
            data: dataLokasi2.map(row => row.humidity),
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.1,
            fill: true
          }
        ]
      },
      options: { responsive: true }
    });

    new Chart(document.getElementById('pressureChart'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Tekanan Lokasi 1 (hPa)',
            data: dataLokasi1.map(row => row.pressure),
            borderColor: 'rgb(153, 102, 255)',
            backgroundColor: 'rgba(153, 102, 255, 0.2)',
            tension: 0.1,
            fill: true
          },
          {
            label: 'Tekanan Lokasi 2 (hPa)',
            data: dataLokasi2.map(row => row.pressure),
            borderColor: 'rgb(201, 203, 207)',
            backgroundColor: 'rgba(201, 203, 207, 0.2)',
            tension: 0.1,
            fill: true
          }
        ]
      },
      options: { responsive: true }
    });

  } catch (error) {
    console.error("Gagal mengambil data API:", error);
    document.body.insertAdjacentHTML('beforeend', '<p style="color:red; text-align:center;">Gagal mengambil data dari API. Silakan cek koneksi internet.</p>');
  }
})();
