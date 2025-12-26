import { dashboardUtils, bookingUtils } from '../../utils.js';

// Initialize dashboard page
export function initDashboard() {
    console.log('Initializing dashboard page');
    
    // Load dashboard data
    loadDashboardData();
    
    // Set up event listeners
    setupDashboardEventListeners();
    
    // Set up automatic refresh
    setInterval(loadDashboardData, 30000); // Refresh every 30 seconds
}

async function loadDashboardData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Get dashboard metrics
        const metricsResult = await dashboardUtils.getDashboardMetrics();
        if (metricsResult.success) {
            updateDashboardMetrics(metricsResult.data);
        } else {
            console.error('Error getting dashboard metrics:', metricsResult.error);
        }
        
        // Get upcoming bookings for today
        const bookingsResult = await bookingUtils.getUpcomingBookings();
        if (bookingsResult.success) {
            updateTodayMovements(bookingsResult.data);
        } else {
            console.error('Error getting bookings:', bookingsResult.error);
        }
        
        // Hide loading state
        hideLoadingState();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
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

function updateDashboardMetrics(metrics) {
    // Update occupancy card
    if (metrics.occupancyRate !== undefined) {
        const occupancyElement = document.querySelector('span.text-4xl.font-bold');
        if (occupancyElement) {
            occupancyElement.textContent = `${metrics.occupancyRate}%`;
        }
        
        const occupancyRateElement = document.querySelector('span.text-sm.font-medium.text-blue-100.flex.items-center.gap-1.bg-white\\/20.px-2.py-0\\.5.rounded-full');
        if (occupancyRateElement) {
            occupancyRateElement.innerHTML = `<span class="material-symbols-outlined text-sm">trending_up</span> +12%`; // Keep the +12% as in original design
        }
        
        const bedsFilledElement = document.querySelector('div.space-y-2 > div.flex.justify-between.text-xs.font-medium.text-blue-100 > span:first-child');
        if (bedsFilledElement) {
            bedsFilledElement.textContent = `${metrics.occupiedRooms} Beds Filled`;
        }
        
        const totalBedsElement = document.querySelector('div.space-y-2 > div.flex.justify-between.text-xs.font-medium.text-blue-100 > span:last-child');
        if (totalBedsElement) {
            totalBedsElement.textContent = `${metrics.totalRooms} Total Beds`;
        }
        
        // Update progress bar width
        const progressBar = document.querySelector('div.h-full.bg-white.rounded-full');
        if (progressBar) {
            progressBar.style.width = `${metrics.occupancyRate}%`;
        }
    }
    
    // Update new bookings
    if (metrics.newBookings !== undefined) {
        // Find the card with "New Bookings" text and update its value
        const newBookingsCards = document.querySelectorAll('div.flex.flex-col.p-4.bg-white.dark.bg-surface-dark.rounded-xl.shadow-sm.border.border-slate-100.dark.border-slate-800');
        newBookingsCards.forEach(card => {
            const label = card.querySelector('span.text-xs.font-medium.text-slate-500.dark.text-slate-400');
            if (label && label.textContent.includes('New Bookings')) {
                const valueElement = card.querySelector('p.text-2xl.font-bold.text-slate-900.dark:text-white');
                if (valueElement) {
                    valueElement.textContent = metrics.newBookings;
                }
            }
        });
    }
    
    // Update revenue
    if (metrics.revenue !== undefined) {
        // Find the card with "Revenue" text and update its value
        const revenueCards = document.querySelectorAll('div.flex.flex-col.p-4.bg-white.dark.bg-surface-dark.rounded-xl.shadow-sm.border.border-slate-100.dark.border-slate-800');
        revenueCards.forEach(card => {
            const label = card.querySelector('span.text-xs.font-medium.text-slate-500.dark.text-slate-400');
            if (label && label.textContent.includes('Revenue')) {
                const valueElement = card.querySelector('p.text-2xl.font-bold.text-slate-900.dark:text-white');
                if (valueElement) {
                    valueElement.textContent = `$${metrics.revenue.toFixed(2)}`;
                }
            }
        });
    }
    
    // Update pending requests
    const pendingCard = Array.from(document.querySelectorAll('div.col-span-2.flex.flex-row.items-center.justify-between.p-4.bg-white.dark.bg-surface-dark.rounded-xl.shadow-sm.border.border-slate-100.dark.border-slate-800'))
        .find(card => card.querySelector('p.text-sm.font-medium.text-slate-500.dark.text-slate-400')?.textContent?.includes('Pending Requests'));
    
    if (pendingCard) {
        const valueElement = pendingCard.querySelector('p.text-xl.font-bold.text-slate-900.dark:text-white');
        if (valueElement) {
            valueElement.textContent = metrics.pendingRequests;
        }
    }
}

function updateTodayMovements(bookings) {
    // Filter bookings for today's check-ins and check-outs
    const today = new Date().toISOString().split('T')[0];
    const todaysCheckIns = bookings.filter(booking => 
        booking.check_in_date === today && booking.status === 'confirmed'
    );
    
    const todaysCheckOuts = bookings.filter(booking => 
        booking.check_out_date === today && booking.status === 'checked_in'
    );
    
    // Update check-ins section
    const checkInsContainers = document.querySelectorAll('div.space-y-2');
    // Find the first space-y-2 container which should be check-ins
    const checkInsContainer = checkInsContainers[0];
    if (checkInsContainer) {
        // Clear existing check-ins
        checkInsContainer.innerHTML = '';
        
        // Add check-ins
        if (todaysCheckIns.length > 0) {
            todaysCheckIns.forEach(booking => {
                const guest = booking.guests || {};
                const room = booking.rooms || {};
                
                const checkInCard = document.createElement('div');
                checkInCard.className = 'flex items-center p-3 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800';
                checkInCard.innerHTML = `
                    <div class="bg-center bg-cover rounded-full size-10 mr-3" style='background-image: url("https://ui-avatars.com/api/?name=${guest.first_name}+${guest.last_name}&background=0D8ABC&color=fff");'></div>
                    <div class="flex-1 min-w-0">
                        <h5 class="text-sm font-semibold text-slate-900 dark:text-white truncate">${guest.first_name} ${guest.last_name}</h5>
                        <p class="text-xs text-slate-500 dark:text-slate-400 truncate">${room.room_number ? room.room_number : 'Room TBD'} • ${room.room_type ? room.room_type : 'Type TBD'}</p>
                    </div>
                    <div class="text-right">
                        <div class="text-sm font-bold text-slate-900 dark:text-white">Today</div>
                        <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                            Paid
                        </span>
                    </div>
                `;
                
                checkInsContainer.appendChild(checkInCard);
            });
        } else {
            checkInsContainer.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400 p-2 text-center">No check-ins scheduled for today</p>';
        }
    }
    
    // Update check-outs section
    // Find the second space-y-2 container which should be check-outs
    const checkOutsContainer = checkInsContainers[1];
    if (checkOutsContainer && checkInsContainers.length > 1) {
        // Clear existing check-outs
        checkOutsContainer.innerHTML = '';
        
        // Add check-outs
        if (todaysCheckOuts.length > 0) {
            todaysCheckOuts.forEach(booking => {
                const guest = booking.guests || {};
                const room = booking.rooms || {};
                
                const checkOutCard = document.createElement('div');
                checkOutCard.className = 'flex items-center p-3 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800';
                checkOutCard.innerHTML = `
                    <div class="bg-center bg-cover rounded-full size-10 mr-3" style='background-image: url("https://ui-avatars.com/api/?name=${guest.first_name}+${guest.last_name}&background=0D8ABC&color=fff");'></div>
                    <div class="flex-1 min-w-0">
                        <h5 class="text-sm font-semibold text-slate-900 dark:text-white truncate">${guest.first_name} ${guest.last_name}</h5>
                        <p class="text-xs text-slate-500 dark:text-slate-400 truncate">${room.room_number ? room.room_number : 'Room TBD'} • ${room.room_type ? room.room_type : 'Type TBD'}</p>
                    </div>
                    <div class="text-right">
                        <div class="text-sm font-bold text-slate-900 dark:text-white">Today</div>
                        <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                            Checking out
                        </span>
                    </div>
                `;
                
                checkOutsContainer.appendChild(checkOutCard);
            });
        } else {
            checkOutsContainer.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400 p-2 text-center">No check-outs scheduled for today</p>';
        }
    }
    
    // Update the counts
    const checkInCount = document.querySelector('h4.text-xs.font-bold.uppercase.tracking-wider.text-slate-400.mb-2.pl-1');
    if (checkInCount) {
        checkInCount.textContent = `Upcoming Check-ins (${todaysCheckIns.length})`;
    }
    
    if (checkInsContainers.length > 1) {
        const checkOutCount = document.querySelectorAll('h4.text-xs.font-bold.uppercase.tracking-wider.text-slate-400.mb-2.pl-1')[1];
        if (checkOutCount) {
            checkOutCount.textContent = `Upcoming Check-outs (${todaysCheckOuts.length})`;
        }
    }
}

function setupDashboardEventListeners() {
    // Set up the logout button if it exists
    const logoutButton = document.createElement('button');
    logoutButton.className = 'flex items-center justify-center size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors relative';
    logoutButton.innerHTML = '<span class="material-symbols-outlined text-slate-600 dark:text-slate-300" style="font-size: 24px;">logout</span>';
    logoutButton.title = 'Logout';
    
    // Add event listener to the logout button
    logoutButton.addEventListener('click', async () => {
        if (window.confirm('Are you sure you want to log out?')) {
            const { signOut } = await import('../../utils.js').then(module => module.authUtils);
            const success = await signOut();
            if (success) {
                window.location.href = '/login/sign_up/code.html';
            }
        }
    });
    
    // Find the header and add the logout button after the existing notification button
    const header = document.querySelector('header');
    const existingButtons = header.querySelectorAll('button');
    if (header && existingButtons.length > 0) {
        // Add logout button after the last button
        header.appendChild(logoutButton);
    }
    
    // Set up refresh button
    const refreshButton = document.querySelector('button.fixed.bottom-24.right-5');
    if (refreshButton) {
        refreshButton.title = 'Refresh Data';
        refreshButton.addEventListener('click', loadDashboardData);
    }
}