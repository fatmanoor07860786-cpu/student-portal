document.getElementById('registrationForm').addEventListener('submit', function(e) {
    // Form submit hone par page refresh na ho isliye
    e.preventDefault();

    // Form fields se values lena
    const studentName = document.getElementById('username').value;
    const selectedTrack = document.getElementById('track').value;
    const messageBox = document.getElementById('form-message');

    // Success message show karna aur hidden class hatana
    messageBox.className = "success"; 
    messageBox.innerHTML = `🎉 Badhai ho ${studentName}! Aapka registration <strong>${selectedTrack}</strong> ke liye safal raha.`;

    // Form ko blank/reset karne ke liye
    document.getElementById('registrationForm').reset();
});