document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('weightChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
            datasets: [{
                label: 'Peso (kg)',
                data: [8, 9, 10, 9.5, 11, 10, 8.5],
                borderColor: 'blue',
                fill: false,
                tension: 0.1
            }]
        }
    });
});