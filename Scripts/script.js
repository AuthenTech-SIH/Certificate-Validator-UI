document.addEventListener('DOMContentLoaded', () => {
    // --- Modal Handling ---
    const modals = document.querySelectorAll('.modal');
    const spocModal = document.getElementById('spoc-modal');
    const loginModal = document.getElementById('login-modal');
    const statusModal = document.getElementById('status-modal');

    function openModal(modal) {
        if(modal) modal.style.display = 'flex';
    }

    function closeModal(modal) {
        if(modal) modal.style.display = 'none';
    }

    modals.forEach(modal => {
        if (modal) {
            const closeBtn = modal.querySelector('.close-btn');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => closeModal(modal));
            }
        }
    });

    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target == modal) {
                closeModal(modal);
            }
        });
    });

    // --- Button Event Listeners ---
    document.getElementById('apply-btn').addEventListener('click', () => openModal(spocModal));
    document.getElementById('check-status-btn').addEventListener('click', () => openModal(loginModal));
    
    const spocLoginNavBtn = document.getElementById('login-btn-nav');
    if (spocLoginNavBtn) {
        spocLoginNavBtn.addEventListener('click', () => {
            const spocLoginModal = document.createElement('div');
            spocLoginModal.className = 'modal';
            spocLoginModal.style.display = 'flex';
            spocLoginModal.innerHTML = `
                <div class="modal-content">
                    <span class="close-btn">&times;</span>
                    <h2>SPOC Login</h2>
                    <p>Enter your credentials to proceed to the application form.</p>
                    <form id="spoc-redirect-login-form">
                        <input type="text" placeholder="Institute ID" required>
                        <input type="password" placeholder="Password" required>
                        <button type="submit" class="btn-primary">Login & Continue</button>
                    </form>
                </div>
            `;
            document.body.appendChild(spocLoginModal);

            spocLoginModal.querySelector('.close-btn').addEventListener('click', () => {
                spocLoginModal.remove();
            });

            document.getElementById('spoc-redirect-login-form').addEventListener('submit', (e) => {
                e.preventDefault();
                window.location.href = 'registration.html';
            });
        });
    }

    // --- Institute Registration Workflow ---
    const spocRegisterForm = document.getElementById('spoc-register-form');
    const otpVerifyForm = document.getElementById('otp-verify-form');
    const passwordCreateForm = document.getElementById('password-create-form');
    const step1 = document.getElementById('step1-register');
    const step2 = document.getElementById('step2-otp');
    const step3 = document.getElementById('step3-password');
    const institutionIdDisplay = document.getElementById('institution-id-display');

    if (spocRegisterForm) {
        spocRegisterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const spocEmail = document.getElementById('spoc-email').value;
            const spocPhone = document.getElementById('spoc-phone').value;
            sessionStorage.setItem('spocEmail', spocEmail);
            sessionStorage.setItem('spocPhone', spocPhone);
            step1.style.display = 'none';
            step2.style.display = 'block';
            document.querySelector('.otp-box').focus();
        });
    }

    const otpBoxes = document.querySelectorAll('.otp-box');
    otpBoxes.forEach((box, index) => {
        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && box.value === '') {
                if (index > 0) { otpBoxes[index - 1].focus(); }
            }
        });
        box.addEventListener('input', () => {
            if (box.value.length === 1 && /^\d+$/.test(box.value)) {
                if (index < otpBoxes.length - 1) {
                    otpBoxes[index + 1].focus();
                } else {
                    otpVerifyForm.querySelector('button').focus();
                }
            }
        });
    });

    if (otpVerifyForm) {
        otpVerifyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let otp = '';
            otpBoxes.forEach(box => { otp += box.value; });
            const institutionId = 'INST' + Math.floor(Math.random() * 90000 + 10000);
            institutionIdDisplay.textContent = institutionId;
            step2.style.display = 'none';
            step3.style.display = 'block';
        });
    }
    
    if (passwordCreateForm) {
        passwordCreateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal(spocModal);
            showAccountCreatedModal();
            setTimeout(() => {
                step3.style.display = 'none';
                step1.style.display = 'block';
                spocRegisterForm.reset();
                otpVerifyForm.reset();
                passwordCreateForm.reset();
                otpBoxes.forEach(box => box.value = '');
            }, 500);
        });
    }
    
    function showAccountCreatedModal() {
        const accountCreatedModal = document.createElement('div');
        accountCreatedModal.className = 'modal';
        accountCreatedModal.style.display = 'flex';
        accountCreatedModal.innerHTML = `
            <div class="modal-content success-modal-content">
                 <div class="success-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" /></svg>
                </div>
                <h2>Account Created!</h2>
                <p>Your institution's account has been successfully created. Please log in to continue the registration process.</p>
                <button id="account-created-done-btn" class="btn-primary">Done</button>
            </div>
        `;
        document.body.appendChild(accountCreatedModal);
        document.getElementById('account-created-done-btn').addEventListener('click', () => {
            accountCreatedModal.remove();
        });
    }

    // --- Status Check ---
    const loginForm = document.getElementById('login-form');
    const statusDisplay = document.getElementById('status-display');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const loginId = document.getElementById('login-inst-id').value;
            const statuses = ['Under Review', 'Approved', 'Queued for Verification', 'Rejected'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            const submissionDate = new Date();
            submissionDate.setDate(submissionDate.getDate() - Math.floor(Math.random() * 30));
            statusDisplay.innerHTML = `
                <table class="status-table">
                    <thead><tr><th>Sr No</th><th>Application ID</th><th>Date Submitted</th><th>Status</th></tr></thead>
                    <tbody><tr><td>1</td><td>${loginId}</td><td>${submissionDate.toLocaleDateString('en-GB')}</td><td>${randomStatus}</td></tr></tbody>
                </table>`;
            closeModal(loginModal);
            openModal(statusModal);
            loginForm.reset();
        });
    }
    
    // --- Student Certificate Validation Workflow ---
    const studentForm = document.getElementById('student-validation-form');
    
    // =============================================================
    // --- NEW: LOGIC TO DISPLAY THE CERTIFICATE FILENAME ---
    // =============================================================
    const certificateUpload = document.getElementById('certificate-upload');
    const certificateFilename = document.getElementById('certificate-filename');
    if (certificateUpload) {
        certificateUpload.addEventListener('change', () => {
            if (certificateUpload.files.length > 0) {
                certificateFilename.textContent = `File selected: ${certificateUpload.files[0].name}`;      
            } else {
                certificateFilename.textContent = '';
            }
        });
    }

    if (studentForm) {
        studentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const shareableLink = `shareLink.html?certId=${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
            showValidationSuccessModal(shareableLink);
            studentForm.reset();
            if (certificateFilename) {
                certificateFilename.textContent = '';
            }
        });
    }

    function showValidationSuccessModal(shareableLink) {
        const validationModal = document.createElement('div');
        validationModal.className = 'modal';
        validationModal.style.display = 'flex';
        validationModal.innerHTML = `
            <div class="modal-content success-modal-content">
                 <div class="success-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" /></svg>
                </div>
                <h2>Validation Successful!</h2>
                <p>This certificate is authentic and has been verified by AuthenTech.</p>
                <div class="shareable-link-container">
                    <strong>Shareable Link:</strong>
                    <a href="${shareableLink}" target="_blank">${shareableLink}</a>
                </div>
                <button id="validation-done-btn" class="btn-primary">Done</button>
            </div>
        `;
        document.body.appendChild(validationModal);
        document.getElementById('validation-done-btn').addEventListener('click', () => {
            validationModal.remove();
        });
    }
});