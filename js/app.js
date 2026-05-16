document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Simulate skeleton loading
    const skeletonLoader = document.getElementById('skeleton-loader');
    const contentArea = document.getElementById('content-area');

    setTimeout(() => {
        if (skeletonLoader) skeletonLoader.classList.remove('active');
        if (contentArea) contentArea.classList.add('loaded');
        
        // Initialize charts after content is loaded and visible
        if (typeof initCharts === 'function' && !window.chartsInitialized) {
            initCharts();
            window.chartsInitialized = true;
        }
    }, 1500);

    // Reward points animation
    const rewardCounter = document.getElementById('reward-points-counter');
    let points = 3865;
    
    if (rewardCounter) {
        setInterval(() => {
            points += Math.floor(Math.random() * 5);
            // Format number with commas
            rewardCounter.innerHTML = `${points.toLocaleString()} <span style="color:var(--accent-secondary); font-size:0.8rem;">●</span>`;
        }, 3000);
    }

    // Upgrade Modal Logic
    const upgradeBtn = document.getElementById('btn-upgrade');
    const upgradeModal = document.getElementById('upgrade-modal');
    const closeUpgradeBtn = document.getElementById('close-upgrade-btn');

    if (upgradeBtn && upgradeModal && closeUpgradeBtn) {
        upgradeBtn.addEventListener('click', () => {
            upgradeModal.classList.add('active');
        });

        closeUpgradeBtn.addEventListener('click', () => {
            upgradeModal.classList.remove('active');
        });

        upgradeModal.addEventListener('click', (e) => {
            if (e.target === upgradeModal) {
                upgradeModal.classList.remove('active');
            }
        });
    }

    // Trainers Modal Logic
    const trainersCard = document.getElementById('trainers-card');
    const trainersModal = document.getElementById('trainers-modal');
    const closeTrainersBtn = document.getElementById('close-trainers-btn');

    if (trainersCard && trainersModal && closeTrainersBtn) {
        trainersCard.addEventListener('click', () => {
            trainersModal.classList.add('active');
        });

        closeTrainersBtn.addEventListener('click', () => {
            trainersModal.classList.remove('active');
        });

        trainersModal.addEventListener('click', (e) => {
            if (e.target === trainersModal) {
                trainersModal.classList.remove('active');
            }
        });
    }

    // Auth Modal Logic
    const authModal = document.getElementById('auth-modal');
    if (authModal) {
        // Auto trigger after 12 seconds
        setTimeout(() => {
            authModal.classList.add('active');
        }, 12000);

        const btnAuthClose = document.getElementById('btn-auth-close');
        if (btnAuthClose) {
            btnAuthClose.addEventListener('click', () => {
                authModal.classList.remove('active');
            });
        }

        const btnShowRegister = document.getElementById('btn-show-register');
        const btnGetStarted = document.getElementById('btn-get-started');
        const btnOtpNext = document.getElementById('btn-otp-next');
        const btnAuthSave = document.getElementById('btn-auth-save');
        const btnAuthLogin = document.getElementById('btn-auth-login');
        const headerLoginBtn = document.getElementById('header-login-btn');
        const headerLogoutBtn = document.getElementById('header-logout-btn');

        if (headerLoginBtn) {
            headerLoginBtn.addEventListener('click', () => {
                authModal.classList.add('active');
            });
        }

        if (headerLogoutBtn) {
            headerLogoutBtn.addEventListener('click', () => {
                headerLogoutBtn.style.display = 'none';
                if (headerLoginBtn) headerLoginBtn.style.display = 'inline-block';
                
                const navLanding = document.getElementById('nav-landing');
                if (navLanding) navLanding.style.display = '';

                const authHiddenItems = document.querySelectorAll('.auth-hidden');
                authHiddenItems.forEach(item => {
                    item.style.display = 'none';
                });

                const landingTabBtn = document.querySelector('.nav-btn[data-tab="landing"]');
                if (landingTabBtn) landingTabBtn.click();
            });
        }


        const step1 = document.getElementById('auth-step-1');
        const step2 = document.getElementById('auth-step-2');
        const step3 = document.getElementById('auth-step-3');
        const step4 = document.getElementById('auth-step-4');

        const completeLogin = () => {
            authModal.classList.remove('active');
            
            if (headerLoginBtn) headerLoginBtn.style.display = 'none';
            if (headerLogoutBtn) headerLogoutBtn.style.display = 'inline-block';

            // Hide landing page nav item
            const navLanding = document.getElementById('nav-landing');
            if (navLanding) navLanding.style.display = 'none';

            // Show hidden nav items
            const authHiddenItems = document.querySelectorAll('.auth-hidden');
            authHiddenItems.forEach(item => {
                item.style.display = '';
            });

            // Route to overview
            const overviewTabBtn = document.querySelector('.nav-btn[data-tab="overview"]');
            if (overviewTabBtn) {
                overviewTabBtn.click();
            }
        };

        if (btnAuthLogin) {
            btnAuthLogin.addEventListener('click', completeLogin);
        }

        if (btnShowRegister) {
            btnShowRegister.addEventListener('click', () => {
                step1.classList.remove('active');
                step2.classList.add('active');
            });
        }

        if (btnGetStarted) {
            btnGetStarted.addEventListener('click', () => {
                step2.classList.remove('active');
                step3.classList.add('active');
            });
        }

        if (btnOtpNext) {
            btnOtpNext.addEventListener('click', () => {
                step3.classList.remove('active');
                step4.classList.add('active');
            });
        }

        if (btnAuthSave) {
            btnAuthSave.addEventListener('click', completeLogin);
        }
    }

    // Dark Mode Toggle Logic
    const darkModeToggle = document.getElementById('settings-dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.body.classList.add('dark-theme');
            } else {
                document.body.classList.remove('dark-theme');
            }
        });
    }
});
