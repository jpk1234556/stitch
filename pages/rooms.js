import { roomUtils } from '../../utils.js';

// Initialize rooms page
export function initRooms() {
    console.log('Initializing rooms page');
    
    // Load rooms data
    loadRoomsData();
    
    // Set up event listeners
    setupRoomsEventListeners();
}

async function loadRoomsData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Get all rooms
        const roomsResult = await roomUtils.getRooms();
        if (roomsResult.success) {
            updateRoomsList(roomsResult.data);
        } else {
            console.error('Error getting rooms:', roomsResult.error);
        }
        
        // Hide loading state
        hideLoadingState();
    } catch (error) {
        console.error('Error loading rooms data:', error);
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

function updateRoomsList(rooms) {
    // Get the container for the room list
    const roomsContainer = document.querySelector('div.flex.flex-col.gap-4.p-4.pb-24');
    if (!roomsContainer) return;
    
    // Clear existing rooms
    roomsContainer.innerHTML = '';
    
    // Add rooms to the list
    rooms.forEach(room => {
        const roomCard = createRoomCard(room);
        roomsContainer.appendChild(roomCard);
    });
}

function createRoomCard(room) {
    // Create the room card element
    const roomCard = document.createElement('div');
    roomCard.className = 'group relative flex flex-col gap-0 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all overflow-hidden';
    
    // Determine status class
    let statusClass = '';
    let statusText = '';
    switch (room.status) {
        case 'available':
            statusClass = 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 ring-green-600/20 dark:ring-green-500/30';
            statusText = 'Available';
            break;
        case 'occupied':
            statusClass = 'bg-primary/10 text-primary ring-primary/20';
            statusText = 'Occupied';
            break;
        case 'cleaning':
            statusClass = 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 ring-orange-600/20 dark:ring-orange-500/30';
            statusText = 'Cleaning';
            break;
        case 'maintenance':
            statusClass = 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 ring-red-600/20 dark:ring-red-500/30';
            statusText = 'Out of Service';
            break;
        default:
            statusClass = 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 ring-slate-600/20 dark:ring-slate-500/30';
            statusText = room.status;
    }
    
    // Determine bed occupancy text
    const occupancyText = room.bed_count ? `${room.occupancy_count || 0}/${room.bed_count} Beds` : 'N/A';
    
    // Create the card HTML
    roomCard.innerHTML = `
        <div class="flex p-3 gap-4">
            <!-- Image -->
            <div class="relative shrink-0 overflow-hidden rounded-lg size-[80px]">
                <img alt="Room ${room.room_number} image" class="h-full w-full object-cover" 
                     src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=200&h=200" 
                     data-alt="Room ${room.room_number} interior">
            </div>
            <!-- Content -->
            <div class="flex flex-1 flex-col justify-between py-0.5">
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="text-slate-900 dark:text-white text-base font-bold leading-tight">Room ${room.room_number}</h3>
                        <p class="text-slate-500 dark:text-slate-400 text-xs font-medium mt-1">${room.room_type || 'N/A'}</p>
                    </div>
                    <button class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 more-options-btn" data-room-id="${room.id}">
                        <span class="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                </div>
                <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span class="material-symbols-outlined text-[16px]">group</span>
                        <span>${occupancyText}</span>
                    </div>
                    <span class="inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset ${statusClass}">
                        ${statusText}
                    </span>
                </div>
            </div>
        </div>
    `;
    
    // Add event listener for the more options button
    const moreOptionsBtn = roomCard.querySelector('.more-options-btn');
    if (moreOptionsBtn) {
        moreOptionsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showRoomOptions(room);
        });
    }
    
    // Add click event to the entire card for navigation to room details
    roomCard.addEventListener('click', (e) => {
        // Don't trigger if the more options button was clicked
        if (!e.target.closest('.more-options-btn')) {
            viewRoomDetails(room);
        }
    });
    
    return roomCard;
}

function showRoomOptions(room) {
    // Create a dropdown menu for room options
    const optionsMenu = document.createElement('div');
    optionsMenu.className = 'absolute right-4 top-12 z-50 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-2 w-48';
    
    // Options based on room status
    let optionsHTML = '';
    if (room.status === 'occupied') {
        optionsHTML = `
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="available">Mark as Available</button>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="cleaning">Mark as Cleaning</button>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="maintenance">Mark as Maintenance</button>
            <div class="border-t border-slate-200 dark:border-slate-700 my-1"></div>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 view-details" data-room-id="${room.id}">View Details</button>
        `;
    } else if (room.status === 'available') {
        optionsHTML = `
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="occupied">Mark as Occupied</button>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="cleaning">Mark as Cleaning</button>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="maintenance">Mark as Maintenance</button>
            <div class="border-t border-slate-200 dark:border-slate-700 my-1"></div>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 view-details" data-room-id="${room.id}">View Details</button>
        `;
    } else {
        optionsHTML = `
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="available">Mark as Available</button>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 status-option" data-room-id="${room.id}" data-status="occupied">Mark as Occupied</button>
            <div class="border-t border-slate-200 dark:border-slate-700 my-1"></div>
            <button class="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 view-details" data-room-id="${room.id}">View Details</button>
        `;
    }
    
    optionsMenu.innerHTML = optionsHTML;
    
    // Position the menu near the button
    const buttonRect = document.querySelector(`.more-options-btn[data-room-id="${room.id}"]`).getBoundingClientRect();
    optionsMenu.style.top = `${buttonRect.bottom + window.scrollY}px`;
    optionsMenu.style.right = `${window.innerWidth - buttonRect.right}px`;
    
    // Add the menu to the body
    document.body.appendChild(optionsMenu);
    
    // Add event listeners to the options
    optionsMenu.querySelectorAll('.status-option').forEach(option => {
        option.addEventListener('click', async (e) => {
            const roomId = e.target.getAttribute('data-room-id');
            const newStatus = e.target.getAttribute('data-status');
            
            // Update the room status in the database
            const result = await roomUtils.updateRoomStatus(roomId, newStatus);
            if (result.success) {
                // Refresh the room list
                loadRoomsData();
            } else {
                console.error('Error updating room status:', result.error);
                alert('Error updating room status');
            }
            
            // Remove the menu
            if (document.body.contains(optionsMenu)) {
                document.body.removeChild(optionsMenu);
            }
        });
    });
    
    // Add event listener for view details option
    optionsMenu.querySelector('.view-details')?.addEventListener('click', (e) => {
        const roomId = e.target.getAttribute('data-room-id');
        // Find the room object by ID
        roomUtils.getRoomById(roomId).then(result => {
            if (result.success) {
                viewRoomDetails(result.data);
            }
        });
        
        // Remove the menu
        if (document.body.contains(optionsMenu)) {
            document.body.removeChild(optionsMenu);
        }
    });
    
    // Close the menu when clicking outside
    const closeMenu = (e) => {
        if (!optionsMenu.contains(e.target) && !document.querySelector(`.more-options-btn[data-room-id="${room.id}"]`).contains(e.target)) {
            if (document.body.contains(optionsMenu)) {
                document.body.removeChild(optionsMenu);
                document.removeEventListener('click', closeMenu);
            }
        }
    };
    
    setTimeout(() => {
        document.addEventListener('click', closeMenu);
    }, 10);
}

function viewRoomDetails(room) {
    // For now, we'll just show an alert with the room details
    // In a real application, this would navigate to a room details page
    alert(`Room Details:

Room Number: ${room.room_number}
Type: ${room.room_type}
Status: ${room.status}
Beds: ${room.bed_count || 'N/A'}
Occupancy: ${room.occupancy_count || 0}/${room.bed_count || 'N/A'}`);
}

function setupRoomsEventListeners() {
    // Set up search functionality
    const searchInput = document.querySelector('input[placeholder="Search room number..."]');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterRooms(searchTerm);
        });
    }
    
    // Set up filter buttons
    const filterButtons = document.querySelectorAll('button.group.flex.h-9.shrink-0.items-center.justify-center.rounded-lg');
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'px-5', 'shadow-sm', 'shadow-primary/20');
                btn.classList.add('bg-white', 'dark:bg-slate-800', 'border', 'border-slate-200', 'dark:border-slate-700', 'px-5');
                const span = btn.querySelector('span');
                if (span) {
                    span.classList.remove('text-white');
                    span.classList.add('text-slate-600', 'dark:text-slate-300');
                }
            });
            
            // Add active class to clicked button
            button.classList.remove('bg-white', 'dark:bg-slate-800', 'border', 'border-slate-200', 'dark:border-slate-700');
            button.classList.add('bg-primary', 'shadow-sm', 'shadow-primary/20');
            const span = button.querySelector('span');
            if (span) {
                span.classList.remove('text-slate-600', 'dark:text-slate-300');
                span.classList.add('text-white');
            }
            
            // Filter rooms based on selection
            const filterText = button.textContent.trim();
            applyRoomFilter(filterText);
        });
    });
    
    // Set up add room button
    const addRoomButton = document.querySelector('button[size="10"]'); // The add button
    if (addRoomButton) {
        addRoomButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open a form to add a new room
            alert('Add new room functionality would go here');
        });
    }
    
    // Set up back button
    const backButton = document.querySelector('button.flex.size-10.items-center.justify-center.rounded-full');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }
}

function filterRooms(searchTerm) {
    // This function would filter rooms based on the search term
    // For now, we'll just reload all rooms
    loadRoomsData();
}

function applyRoomFilter(filterType) {
    // This function would filter rooms based on the selected type
    // For now, we'll just reload all rooms
    loadRoomsData();
}