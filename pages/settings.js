import { authUtils } from '../../utils.js';

// Initialize settings page
export function initSettings() {
    console.log('Initializing settings page');
    
    // Set up event listeners
    setupSettingsEventListeners();
    
    // Load initial settings
    loadSettings();
}

function setupSettingsEventListeners() {
    // Set up back button
    const backButton = document.querySelector('button.flex.items-center.justify-center.w-10.h-10.-ml-2.rounded-full.text-primary');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }
    
    // Set up profile section
    const profileSection = document.querySelector('div.group.relative.flex.items-center.gap-4.rounded-xl.bg-white.dark.bg-slate-800.p-4.shadow-sm.border.border-slate-100.dark.border-slate-700.active.scale-\\[0\\.99\\].transition-transform.cursor-pointer');
    if (profileSection) {
        profileSection.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would navigate to profile editing
            alert('Edit profile functionality would go here');
        });
    }
    
    // Set up language selection
    const languageSection = document.querySelector('div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer.border-b.border-slate-100.dark.border-slate-700');
    if (languageSection) {
        languageSection.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open language selection
            alert('Language selection functionality would go here');
        });
    }
    
    // Set up date format selection
    const dateFormatSection = document.querySelector('div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer.border-b.border-slate-100.dark.border-slate-700 + div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer');
    if (dateFormatSection) {
        dateFormatSection.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open date format selection
            alert('Date format selection functionality would go here');
        });
    }
    
    // Set up dark mode toggle
    const darkModeToggle = document.querySelector('input[type="checkbox"] + div.peer.h-\\[30px\\].w-\\[50px\\].rounded-full.bg-slate-200.dark.bg-slate-600.after.absolute.after.start-\\[2px\\].after.top-\\[2px\\].after.h-\\[26px\\].after.w-\\[26px\\].after.rounded-full.after.bg-white.after.shadow-sm.after.transition-all.peer-checked.bg-primary.peer-checked.after.translate-x-full.peer-focus.outline-none');
    if (darkModeToggle) {
        // Set initial state based on system preference
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        }
        
        // Add event listener to toggle dark mode
        darkModeToggle.parentElement.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
        });
    }
    
    // Set up push notifications toggle
    const pushNotificationsToggle = document.querySelector('div.flex.items-center.justify-between.p-4.border-b.border-slate-100.dark.border-slate-700 + div.flex.items-center.justify-between.p-4 input[type="checkbox"]');
    if (pushNotificationsToggle) {
        pushNotificationsToggle.addEventListener('change', () => {
            // For now, just log the change
            console.log('Push notifications:', pushNotificationsToggle.checked);
        });
    }
    
    // Set up email alerts toggle
    const emailAlertsToggle = document.querySelector('div.flex.items-center.justify-between.p-4.border-b.border-slate-100.dark.border-slate-700 + div.flex.items-center.justify-between.p-4 input[type="checkbox"] + div.peer.h-\\[30px\\].w-\\[50px\\].rounded-full.bg-slate-200.dark.bg-slate-600.after.absolute.after.start-\\[2px\\].after.top-\\[2px\\].after.h-\\[26px\\].after.w-\\[26px\\].after.rounded-full.after.bg-white.after.shadow-sm.after.transition-all.peer-checked.bg-primary.peer-checked.after.translate-x-full.peer-focus.outline-none');
    if (emailAlertsToggle) {
        emailAlertsToggle.parentElement.addEventListener('click', () => {
            const checkbox = emailAlertsToggle.previousElementSibling;
            checkbox.checked = !checkbox.checked;
            console.log('Email alerts:', checkbox.checked);
        });
    }
    
    // Set up change password
    const changePasswordSection = document.querySelector('div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer.border-b.border-slate-100.dark.border-slate-700');
    if (changePasswordSection) {
        changePasswordSection.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open password change form
            alert('Change password functionality would go here');
        });
    }
    
    // Set up biometric login toggle
    const biometricToggle = document.querySelector('div.flex.items-center.justify-between.p-4 input[type="checkbox"]');
    if (biometricToggle) {
        biometricToggle.addEventListener('change', () => {
            // For now, just log the change
            console.log('Biometric login:', biometricToggle.checked);
        });
    }
    
    // Set up privacy policy
    const privacyPolicySection = document.querySelector('div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer.border-b.border-slate-100.dark.border-slate-700 + div.flex.items-center.justify-between.p-4.active.bg-slate-50.dark.active.bg-slate-700\\/50.transition-colors.cursor-pointer');
    if (privacyPolicySection) {
        privacyPolicySection.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open privacy policy
            alert('Privacy policy would go here');
        });
    }
    
    // Set up logout button
    const logoutButton = document.querySelector('button.w-full.rounded-xl.bg-white.dark.bg-slate-800.p-4.text-center.font-semibold.text-red-500.shadow-sm.border.border-slate-100.dark.border-slate-700.active.bg-red-50.dark.active.bg-red-900\\/10.transition-colors');
    if (logoutButton) {
        logoutButton.addEventListener('click', async () => {
            if (window.confirm('Are you sure you want to log out?')) {
                const success = await authUtils.signOut();
                if (success) {
                    window.location.href = '/login/sign_up/code.html';
                }
            }
        });
    }
    
    // Set up navigation buttons
    setupNavigationButtons();
}

function setupNavigationButtons() {
    // Set up home navigation
    const homeNavButton = document.querySelectorAll('button.flex.flex-col.items-center.justify-center.w-full.h-full.text-slate-400.hover.text-primary.transition-colors.gap-1.pt-2')[0];
    if (homeNavButton) {
        homeNavButton.addEventListener('click', () => {
            window.location.href = '/dashboard/code.html';
        });
    }
    
    // Set up rooms navigation
    const roomsNavButton = document.querySelectorAll('button.flex.flex-col.items-center.justify-center.w-full.h-full.text-slate-400.hover.text-primary.transition-colors.gap-1.pt-2')[1];
    if (roomsNavButton) {
        roomsNavButton.addEventListener('click', () => {
            window.location.href = '/room_management/code.html';
        });
    }
    
    // Set up bookings navigation
    const bookingsNavButton = document.querySelectorAll('button.flex.flex-col.items-center.justify-center.w-full.h-full.text-slate-400.hover.text-primary.transition-colors.gap-1.pt-2')[2];
    if (bookingsNavButton) {
        bookingsNavButton.addEventListener('click', () => {
            window.location.href = '/booking_management/code.html';
        });
    }
}

function loadSettings() {
    // This function would load user settings from the database
    // For now, we'll just log that settings are being loaded
    console.log('Loading user settings...');
    
    // In a real application, this would fetch user settings from Supabase
    // and update the UI accordingly
}