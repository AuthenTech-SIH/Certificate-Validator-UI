document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Get all necessary elements from the page ---
    const registrationForm = document.getElementById('institute-registration-form');
    const affiliationProof = document.getElementById('affiliation-proof');
    const affiliationFilename = document.getElementById('affiliation-filename');
    
    // Success Modal elements
    const successModal = document.getElementById('success-modal');
    // Correctly get the buttons from the HTML using their IDs/classes
    const successCloseBtn = document.getElementById('success-close-btn'); // The main "Close" button
    const modalCloseX = successModal.querySelector('.close-btn');     // The 'X' button in the corner
    
    // Elements to display the SPOC's details
    const spocEmailDisplay = document.getElementById('spoc-email-display');
    const spocPhoneDisplay = document.getElementById('spoc-phone-display');

    // --- 2. Populate SPOC details from sessionStorage ---
    if (spocEmailDisplay && spocPhoneDisplay) {
        spocEmailDisplay.value = sessionStorage.getItem('spocEmail') || '';
        spocPhoneDisplay.value = sessionStorage.getItem('spocPhone') || '';
    }

    // --- 3. Display uploaded file name for affiliation proof ---
    if (affiliationProof) {
        affiliationProof.addEventListener('change', () => {
            if (affiliationProof.files.length > 0) {
                affiliationFilename.textContent = `File selected: ${affiliationProof.files[0].name}`;
            } else {
                affiliationFilename.textContent = '';
            }
        });
    }
    
    // --- 4. Handle form submission to show the success pop-up ---
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the form from reloading the page
            if (successModal) {
                successModal.style.display = 'flex'; // Show the success modal
            }
        });
    }

    // --- 5. Function to close the modal and redirect ---
    function closeModalAndRedirect() {
        if (successModal) {
            successModal.style.display = 'none';
        }
        // Redirecting to the home page after closing
        window.location.href = 'index.html';
    }

    // --- 6. Add event listeners to both close buttons ---
    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', closeModalAndRedirect);
    }
    if (modalCloseX) {
        modalCloseX.addEventListener('click', closeModalAndRedirect);
    }
});