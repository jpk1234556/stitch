import { initializeApp } from './app.js';
import '../supabaseClient.js';

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    // Initialize responsive features if available
    if (typeof window.initResponsiveFeatures === 'function') {
        window.initResponsiveFeatures();
    }
});

// Also initialize immediately in case DOM is already loaded
if (document.readyState === 'loading') {
    // Loading hasn't finished yet
} else {
    // DOM is already loaded
    initializeApp();
}