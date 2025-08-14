document.addEventListener('DOMContentLoaded', () => {
    const battery = document.getElementById('battery');
    const batteryLevel = 75; // finto
    battery.textContent = `🔋 ${batteryLevel}%`;
    if (batteryLevel <= 20) battery.style.color = 'red';
});