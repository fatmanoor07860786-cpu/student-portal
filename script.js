document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents the page from reloading on form submission

    // Selecting HTML elements using their IDs
    const nameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const trackInput = document.getElementById('track');
    const messageDiv = document.getElementById('form-message');

    // Extracting and trimming input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const track = trackInput.value;

    // Creating a new student object with registration timestamp
    const newStudent = {
        fullName: name,
        emailAddress: email,
        selectedTrack: track,
        time: new Date().toLocaleString() 
    };

    // Fetching existing data from LocalStorage or initializing an empty array
    let studentsList = JSON.parse(localStorage.getItem('eduHubStudents')) || [];

    // Pushing the new student object into the retrieved list
    studentsList.push(newStudent);

    // Saving the updated list back to LocalStorage permanently
    localStorage.setItem('eduHubStudents', JSON.stringify(studentsList));

    // Displaying the success message inside the HTML 'form-message' div
    messageDiv.innerHTML = `🎉 Badhai ho <strong>${name}</strong>! Aapka registration <strong>${track}</strong> ke liye safal raha aur data save ho gaya hai.`;
    messageDiv.classList.remove('hidden'); 
    
    // Styling the success message container
    messageDiv.style.color = "#28a745";
    messageDiv.style.backgroundColor = "#e8f5e9";
    messageDiv.style.padding = "10px";
    messageDiv.style.borderRadius = "4px";
    messageDiv.style.marginBottom = "15px";
    messageDiv.style.fontWeight = "bold";
    messageDiv.style.textAlign = "center";

    // Resetting all form input fields
    document.getElementById('registrationForm').reset();

    // Logging the total registered students data in the console
    console.log("Total Registered Students:", studentsList);
});

// Displaying all saved students in the console when the page loads
window.addEventListener('DOMContentLoaded', () => {
    let studentsList = JSON.parse(localStorage.getItem('eduHubStudents')) || [];
    console.log("Page loaded! Current Saved Students:", studentsList);
});
