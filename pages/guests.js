import { guestUtils, bookingUtils } from '../../utils.js';

// Initialize guests page
export function initGuests() {
    console.log('Initializing guests page');
    
    // Load guest data
    loadGuestData();
    
    // Set up event listeners
    setupGuestsEventListeners();
}

async function loadGuestData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Get all guests
        const guestsResult = await guestUtils.getGuests();
        if (guestsResult.success) {
            updateGuestsList(guestsResult.data);
        } else {
            console.error('Error getting guests:', guestsResult.error);
        }
        
        // Hide loading state
        hideLoadingState();
    } catch (error) {
        console.error('Error loading guests data:', error);
        hideLoadingState();
    }
}

function showLoadingState() {
    // You can add a loading overlay or spinner here
    const loadingElement = document.querySelector('.loading') || document.createElement('div');
    loadingElement.className = 'loading';
    loadingElement.textContent = 'Loading...';
    loadingElement.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1000; background: rgba(0,0,0,0.5); color: white; padding: 20px; border-radius: 5px;';
    document.body.appendChild(loadingElement);
}

function hideLoadingState() {
    const loadingElement = document.querySelector('.loading');
    if (loadingElement) {
        loadingElement.remove();
    }
}

function updateGuestsList(guests) {
    // This function would update the guest list page
    // For now, we'll just log the guests
    console.log('Updating guests list:', guests);
}

function setupGuestsEventListeners() {
    // Set up back button
    const backButton = document.querySelector('div.flex.size-10.shrink-0.items-center.justify-center.rounded-full');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }
    
    // Set up edit button
    const editButton = document.querySelector('div.flex.w-10.items-center.justify-center.cursor-pointer');
    if (editButton) {
        editButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would enable editing mode
            alert('Edit guest functionality would go here');
        });
    }
    
    // Set up action buttons
    setupActionButtons();
    
    // Set up record payment button
    const recordPaymentButton = document.querySelector('button.mt-4.w-full.bg-primary\\/10');
    if (recordPaymentButton) {
        recordPaymentButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open a payment form
            alert('Record payment functionality would go here');
        });
    }
    
    // Set up check out button
    const checkOutButton = document.querySelector('button.w-full.bg-primary');
    if (checkOutButton) {
        checkOutButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would process the check-out
            if (window.confirm('Are you sure you want to check out this guest?')) {
                alert('Guest checked out successfully');
            }
        });
    }
}

function setupActionButtons() {
    // Set up call button
    const callButton = document.querySelector('button').querySelectorAll('button')[0]; // First button in the grid
    if (callButton) {
        callButton.addEventListener('click', () => {
            alert('Call functionality would go here');
        });
    }
    
    // Set up email button
    const emailButton = document.querySelector('button').querySelectorAll('button')[1]; // Second button in the grid
    if (emailButton) {
        emailButton.addEventListener('click', () => {
            alert('Email functionality would go here');
        });
    }
    
    // Set up message button
    const messageButton = document.querySelector('button').querySelectorAll('button')[2]; // Third button in the grid
    if (messageButton) {
        messageButton.addEventListener('click', () => {
            alert('Message functionality would go here');
        });
    }
    
    // Set up add stay button
    const addStayButton = document.querySelector('button').querySelectorAll('button')[3]; // Fourth button in the grid
    if (addStayButton) {
        addStayButton.addEventListener('click', () => {
            alert('Add stay functionality would go here');
        });
    }
    
    // Set up view all bookings button
    const viewAllBookingsButton = document.querySelector('button.text-primary.text-sm.font-medium');
    if (viewAllBookingsButton) {
        viewAllBookingsButton.addEventListener('click', () => {
            alert('View all bookings functionality would go here');
        });
    }
}