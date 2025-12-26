import { bookingUtils } from '../../utils.js';

// Initialize bookings page
export function initBookings() {
    console.log('Initializing bookings page');
    
    // Load booking data
    loadBookingData();
    
    // Set up event listeners
    setupBookingsEventListeners();
}

async function loadBookingData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Get all bookings
        const bookingsResult = await bookingUtils.getBookings();
        if (bookingsResult.success) {
            updateBookingsList(bookingsResult.data);
        } else {
            console.error('Error getting bookings:', bookingsResult.error);
        }
        
        // Hide loading state
        hideLoadingState();
    } catch (error) {
        console.error('Error loading bookings data:', error);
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

function updateBookingsList(bookings) {
    // Get the main content area
    const mainContent = document.querySelector('main.flex-1.overflow-y-auto.pb-24.px-4.pt-4.space-y-4');
    if (!mainContent) return;
    
    // Clear existing bookings
    mainContent.innerHTML = '';
    
    // Group bookings by date
    const groupedBookings = groupBookingsByDate(bookings);
    
    // Add grouped bookings to the page
    for (const [date, dateBookings] of Object.entries(groupedBookings)) {
        const dateSection = createBookingDateSection(date, dateBookings);
        mainContent.appendChild(dateSection);
    }
}

function groupBookingsByDate(bookings) {
    const grouped = {};
    
    bookings.forEach(booking => {
        const checkInDate = new Date(booking.check_in_date).toDateString();
        if (!grouped[checkInDate]) {
            grouped[checkInDate] = [];
        }
        grouped[checkInDate].push(booking);
    });
    
    return grouped;
}

function createBookingDateSection(date, bookings) {
    const section = document.createElement('div');
    
    // Format the date for display
    const formattedDate = formatDateLabel(new Date(date));
    
    section.innerHTML = `
        <div>
            <h3 class="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 ml-1">${formattedDate}</h3>
            <div class="space-y-3">
                ${bookings.map(booking => createBookingCard(booking)).join('')}
            </div>
        </div>
    `;
    
    return section;
}

function createBookingCard(booking) {
    const guest = booking.guests || {};
    const room = booking.rooms || {};
    
    // Determine status and styling
    let statusClass = '';
    let statusText = '';
    let leftBorderColor = '';
    let opacityClass = '';
    
    switch (booking.status) {
        case 'confirmed':
            statusClass = 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400';
            statusText = 'Check-in';
            leftBorderColor = 'bg-green-500';
            break;
        case 'checked_in':
            statusClass = 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
            statusText = 'Occupied';
            leftBorderColor = 'bg-primary';
            break;
        case 'checked_out':
            statusClass = 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300';
            statusText = 'Checked-out';
            leftBorderColor = 'bg-slate-300 dark:bg-slate-600';
            opacityClass = 'opacity-60';
            break;
        case 'cancelled':
            statusClass = 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300';
            statusText = 'Cancelled';
            leftBorderColor = 'bg-slate-300 dark:bg-slate-600';
            opacityClass = 'opacity-60';
            break;
        default:
            statusClass = 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400';
            statusText = 'Confirmed';
            leftBorderColor = 'bg-orange-400';
            break;
    }
    
    // Format dates
    const checkIn = formatDate(new Date(booking.check_in_date));
    const checkOut = formatDate(new Date(booking.check_out_date));
    
    // Create the card HTML
    return `
        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden active:scale-[0.98] transition-transform duration-150 ${opacityClass}" data-booking-id="${booking.id}">
            <div class="absolute left-0 top-0 bottom-0 w-1 ${leftBorderColor}"></div>
            <div class="flex items-start justify-between gap-3">
                <div class="flex gap-3">
                    <div class="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 shrink-0 border-2 border-white dark:border-surface-dark shadow-sm" 
                         style='background-image: url("https://ui-avatars.com/api/?name=${guest.first_name}+${guest.last_name}&background=0D8ABC&color=fff");'
                         data-alt="Portrait of ${guest.first_name} ${guest.last_name}">
                    </div>
                    <div class="flex flex-col">
                        <h4 class="text-slate-900 dark:text-white font-bold leading-tight">${guest.first_name} ${guest.last_name}</h4>
                        <div class="flex items-center gap-1.5 mt-1">
                            <span class="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/10">
                                ${room.room_number ? room.room_number : 'Unassigned'}
                            </span>
                            <span class="text-xs text-slate-400">•</span>
                            <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${room.room_type || 'N/A'}</span>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col items-end">
                    <span class="inline-flex items-center gap-1 rounded-full ${statusClass} px-2 py-1 text-xs font-medium">
                        ${statusText}
                    </span>
                    <span class="text-xs font-medium text-slate-400 mt-1">${checkIn} - ${checkOut}</span>
                </div>
            </div>
            ${createBookingActions(booking)}
        </div>
    `;
}

function createBookingActions(booking) {
    // Determine which actions to show based on booking status
    if (booking.status === 'confirmed') {
        return `
            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <span class="text-xs font-medium text-slate-500">
                    <span class="text-slate-900 dark:text-white font-bold">$${booking.total_amount || '0.00'}</span> due
                </span>
                <button class="text-primary text-sm font-semibold hover:text-blue-700 flex items-center gap-1 check-in-btn" data-booking-id="${booking.id}">
                    Check In
                    <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
                </button>
            </div>
        `;
    } else if (booking.status === 'checked_in') {
        return `
            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <span class="text-xs font-medium text-green-600 flex items-center gap-1">
                    <span class="material-symbols-outlined" style="font-size: 14px;">check_circle</span>
                    Paid
                </span>
                <div class="flex gap-3">
                    <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 message-btn" data-booking-id="${booking.id}">
                        <span class="material-symbols-outlined" style="font-size: 20px;">chat_bubble</span>
                    </button>
                    <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 more-options-btn" data-booking-id="${booking.id}">
                        <span class="material-symbols-outlined" style="font-size: 20px;">more_vert</span>
                    </button>
                </div>
            </div>
        `;
    } else if (booking.status === 'cancelled') {
        return '';
    } else {
        return `
            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <button class="text-primary text-xs font-semibold bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg transition-colors assign-room-btn" data-booking-id="${booking.id}">
                    Assign Room
                </button>
            </div>
        `;
    }
}

function formatDate(date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatDateLabel(date) {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today, ' + date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else if (date.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow, ' + date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else {
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    }
}

function setupBookingsEventListeners() {
    // Set up search functionality
    const searchInput = document.querySelector('input[placeholder="Search guest, room, or ID..."]');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterBookings(searchTerm);
        });
    }
    
    // Set up filter buttons
    const filterButtons = document.querySelectorAll('button.flex.shrink-0.items-center.justify-center.px-4.py-1\\.5.rounded-full');
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white', 'shadow-sm', 'shadow-primary/30');
                btn.classList.add('bg-white', 'dark:bg-surface-dark', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-700');
            });
            
            // Add active class to clicked button
            button.classList.remove('bg-white', 'dark:bg-surface-dark', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-700');
            button.classList.add('bg-primary', 'text-white', 'shadow-sm', 'shadow-primary/30');
            
            // Filter bookings based on selection
            const filterText = button.textContent.trim();
            applyBookingFilter(filterText);
        });
    });
    
    // Set up add booking button
    const addBookingButton = document.querySelector('button.w-10.h-10.rounded-full.bg-primary\\/10');
    if (addBookingButton) {
        addBookingButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open a form to add a new booking
            alert('Add new booking functionality would go here');
        });
    }
    
    // Set up floating action button
    const floatingAddButton = document.querySelector('button.absolute.bottom-20.right-4');
    if (floatingAddButton) {
        floatingAddButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open a form to add a new booking
            alert('Add new booking functionality would go here');
        });
    }
    
    // Set up check-in buttons (using event delegation)
    document.addEventListener('click', async (e) => {
        if (e.target.closest('.check-in-btn')) {
            e.preventDefault();
            const bookingId = e.target.closest('.check-in-btn').getAttribute('data-booking-id');
            await handleCheckIn(bookingId);
        }
        
        if (e.target.closest('.assign-room-btn')) {
            e.preventDefault();
            const bookingId = e.target.closest('.assign-room-btn').getAttribute('data-booking-id');
            handleAssignRoom(bookingId);
        }
        
        if (e.target.closest('.message-btn')) {
            e.preventDefault();
            const bookingId = e.target.closest('.message-btn').getAttribute('data-booking-id');
            handleMessageGuest(bookingId);
        }
        
        if (e.target.closest('.more-options-btn')) {
            e.preventDefault();
            const bookingId = e.target.closest('.more-options-btn').getAttribute('data-booking-id');
            showBookingOptions(bookingId);
        }
    });
}

async function handleCheckIn(bookingId) {
    if (window.confirm('Are you sure you want to check in this guest?')) {
        const result = await bookingUtils.updateBookingStatus(bookingId, 'checked_in');
        if (result.success) {
            // Refresh the bookings list
            loadBookingData();
        } else {
            console.error('Error checking in guest:', result.error);
            alert('Error checking in guest');
        }
    }
}

function handleAssignRoom(bookingId) {
    // For now, just show an alert
    // In a real application, this would open a room assignment form
    alert('Assign room functionality would go here');
}

function handleMessageGuest(bookingId) {
    // For now, just show an alert
    // In a real application, this would open a messaging interface
    alert('Message guest functionality would go here');
}

function showBookingOptions(bookingId) {
    // For now, just show an alert
    // In a real application, this would show a dropdown with booking options
    alert('Booking options would go here');
}

function filterBookings(searchTerm) {
    // This function would filter bookings based on the search term
    // For now, we'll just reload all bookings
    loadBookingData();
}

function applyBookingFilter(filterType) {
    // This function would filter bookings based on the selected type
    // For now, we'll just reload all bookings
    loadBookingData();
}