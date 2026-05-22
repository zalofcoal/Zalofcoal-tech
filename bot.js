function updateClock() {
       const now = new Date(); // Get current date and time
       
       // Get hours, minutes, seconds
       let hours = now.getHours();
       const minutes = String(now.getMinutes()).padStart(2, '0');
       const seconds = String(now.getSeconds()).padStart(2, '0');
       
       // Optional: 12-hour format with AM/PM
       const period = hours >= 12 ? 'PM' : 'AM';
       hours = hours % 12 || 12; // Convert 0 (midnight) to 12
       hours = String(hours).padStart(2, '0');
       // Combine into time string
       const timeString = `${hours}:${minutes}:${seconds} ${period}`;
       
       // Display in the page
       document.getElementById('clock').textContent = timeString;
     }
     // Run once immediately
     updateClock();
     // Update every 1 second (1000ms)
     setInterval(updateClock, 1000);