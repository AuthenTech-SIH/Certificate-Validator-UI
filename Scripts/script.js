document.addEventListener('DOMContentLoaded', () => {
    // --- Modal Handling ---
    const modals = document.querySelectorAll('.modal');
    const spocModal = document.getElementById('spoc-modal');
    const loginModalCheckStatus = document.getElementById('login-modal-status-check');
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
    document.getElementById('check-status-btn').addEventListener('click', () => openModal(loginModalCheckStatus));
    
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
                        <input type="text" id="inst-id-login-form" placeholder="Institute ID" required>
                        <input type="password" id="password-login-form" placeholder="Password" required>
                        <button type="submit" class="btn-primary">Login & Continue</button>
                    </form>
                </div>
            `;
            document.body.appendChild(spocLoginModal);

            // --- SPOC Login ---
            const loginFormSPOC = document.getElementById('spoc-redirect-login-form');
            if(loginFormSPOC) {
                loginFormSPOC.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const universityID = document.getElementById('inst-id-login-form').value;
                    const password = document.getElementById('password-login-form').value;

                    // Backend Connection
                    const data = { universityID, password };

                    try 
                    {
                        const response = await fetch("http://localhost:5000/api/university/login", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(data),
                            credentials: "include"
                        });

                        const result = await response.json();
                        console.log("Response:", result);

                        if (result.success === false) 
                        {
                            alert(result.message || "Login failed. Please try again.");
                            return;
                        }

                        e.preventDefault();
                        window.location.href = 'registration.html';
                    } 
                    catch (error) 
                    {
                        console.error("Error:", error.message);
                        alert("Something went wrong. Please try again.");
                        return;
                    }
                });
            }

            spocLoginModal.querySelector('.close-btn').addEventListener('click', () => {
                spocLoginModal.remove();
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

    if (spocRegisterForm) {
        spocRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('spoc-email').value;
            const contact = document.getElementById('spoc-phone').value;
            
            // Backend Connection
            const data = { email, contact };

            try 
            {
                const response = await fetch("http://localhost:5000/api/university/SPOC-register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
                credentials: "include"
                }); 

                result = await response.json();
                console.log("Response:", result);

                if(result.success === false)
                {
                    alert(result.message || "Registration failed. Please try again.");
                    return;
                }

                document.querySelector("#step2-otp p").textContent = result.message || "An OTP has been sent to your email and phone.";
            } 
            catch (error) 
            {
                console.error("Error:", error.message);
                alert("Something went wrong. Please try again.");
                return;
            }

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
        otpVerifyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let otp = '';
            otpBoxes.forEach(box => { otp += box.value; });
            
            // Backend Connection       
            const data = { otp };

            try
            {
                const response = await fetch("http://localhost:5000/api/university/SPOC-verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
                credentials: "include"
                });

                result = await response.json();
                console.log("Response:", result);

                if(result.success === false)
                {
                    alert(result.message || "OTP verification failed. Please try again.");
                    return;
                }

                const institutionIdDisplay = document.getElementById("institution-id-display");
                institutionIdDisplay.textContent = result.data.universityID;
            }
            catch (error)
            {
                console.error("Error:", error.message);
                alert("Something went wrong. Please try again.");
                return;
            }

            step2.style.display = 'none';
            step3.style.display = 'block';
        });
    }
    
    if (passwordCreateForm) {
        passwordCreateForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = document.getElementById('spoc-password').value;
            const confirmPassword = document.getElementById('spoc-confirm-password').value;

            // Backend Connection
            const data = { password, confirmPassword };

            try 
            {
                const response = await fetch("http://localhost:5000/api/university/create-password", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                    credentials: "include"
                });

                result = await response.json();
                console.log("Response:", result);

                if(result.success === false)
                {
                    alert(result.message || "Password creation failed. Please try again.");
                    return;
                }
            } 
            catch (error) 
            {
                console.error("Error:", error.message);
                alert("Something went wrong. Please try again.");
                return;
            }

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
    const loginFormCheckStatus = document.getElementById('login-form-status-check');
    const statusDisplay = document.getElementById('status-display');
    if (loginFormCheckStatus) {           
        loginFormCheckStatus.addEventListener('submit', async (e) => {
            e.preventDefault();
            const universityID = document.getElementById('login-inst-id-status-check').value;
            const password = document.getElementById('login-password-status-check').value;

            // Backend Connection
            const data = { universityID, password };

            try
            {
                const response = await fetch("http://localhost:5000/api/university/check-status", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                    credentials: "include"
                });

                const result = await response.json();
                console.log("Response:", result);

                if(result.success === false)
                {
                    alert(result.message || "Login failed. Please try again.");
                }

                statusDisplay.innerHTML = `
                <table class="status-table">
                    <thead><tr><th>Sr No</th><th>Application ID</th><th>Date Submitted</th><th>Status</th></tr></thead>
                    <tbody><tr><td>1</td><td>${result.data.institute_id}</td><td>${result.data.createdAt}</td><td>${result.data.status}</td></tr></tbody>
                </table>`;
            }
            catch (error)
            {
                console.error("Error:", error.message);
                alert("Something went wrong. Please try again.");
                return;
            }
            
            closeModal(loginModalCheckStatus);
            openModal(statusModal);
            loginFormCheckStatus.reset();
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