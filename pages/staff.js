import { staffUtils } from '../../utils.js';

// Initialize staff page
export function initStaff() {
    console.log('Initializing staff page');
    
    // Load staff data
    loadStaffData();
    
    // Set up event listeners
    setupStaffEventListeners();
}

async function loadStaffData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Get all staff
        const staffResult = await staffUtils.getStaff();
        if (staffResult.success) {
            updateStaffList(staffResult.data);
        } else {
            console.error('Error getting staff:', staffResult.error);
        }
        
        // Hide loading state
        hideLoadingState();
    } catch (error) {
        console.error('Error loading staff data:', error);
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

function updateStaffList(staff) {
    // Get the staff list container
    const staffContainer = document.querySelector('div.flex-1.overflow-y-auto.bg-background-light.dark.bg-background-dark.px-4.py-2.space-y-3.pb-24');
    if (!staffContainer) return;
    
    // Clear existing staff
    staffContainer.innerHTML = '';
    
    // Group staff by role
    const groupedStaff = groupStaffByRole(staff);
    
    // Add grouped staff to the page
    for (const [role, roleStaff] of Object.entries(groupedStaff)) {
        const roleSection = createStaffRoleSection(role, roleStaff);
        staffContainer.appendChild(roleSection);
    }
    
    // Add a spacer at the end
    const spacer = document.createElement('div');
    spacer.className = 'h-12';
    staffContainer.appendChild(spacer);
}

function groupStaffByRole(staff) {
    const grouped = {
        'Managers': [],
        'Staff': [],
        'Others': []
    };
    
    staff.forEach(person => {
        if (person.position && (person.position.toLowerCase().includes('manager') || person.position.toLowerCase().includes('admin'))) {
            grouped['Managers'].push(person);
        } else if (person.position) {
            grouped['Staff'].push(person);
        } else {
            grouped['Others'].push(person);
        }
    });
    
    return grouped;
}

function createStaffRoleSection(role, staff) {
    const section = document.createElement('div');
    
    // Only add the section title if there are staff in this role
    if (staff.length > 0) {
        const sectionTitle = document.createElement('div');
        sectionTitle.className = 'flex items-center justify-between pt-2 pb-1';
        sectionTitle.innerHTML = `
            <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">${role}</p>
        `;
        
        section.appendChild(sectionTitle);
        
        // Add staff items
        staff.forEach(person => {
            const staffItem = createStaffItem(person);
            section.appendChild(staffItem);
        });
    }
    
    return section;
}

function createStaffItem(person) {
    const staffItem = document.createElement('div');
    staffItem.className = 'bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-3 active:scale-[0.99] transition-transform cursor-pointer';
    staffItem.setAttribute('data-staff-id', person.id);
    
    // Determine status indicator
    const isActive = person.is_active !== false; // Default to true if not specified
    const statusIndicator = isActive ? 
        '<div class="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></div>' : 
        '<div class="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-slate-300 border-2 border-white dark:border-slate-800"></div>';
    
    // Determine avatar
    const avatar = person.first_name && person.last_name ? 
        `<div class="h-12 w-12 rounded-full bg-cover bg-center" 
             style="background-image: url('https://ui-avatars.com/api/?name=${person.first_name}+${person.last_name}&background=0D8ABC&color=fff');"
             data-alt="Portrait of ${person.first_name} ${person.last_name}">
         </div>` : 
        `<div class="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
            ${person.first_name ? person.first_name.charAt(0) : 'S'}${person.last_name ? person.last_name.charAt(0) : 'M'}
         </div>`;
    
    // Determine role badge
    let roleBadge = '';
    if (person.position && (person.position.toLowerCase().includes('admin') || person.position.toLowerCase().includes('manager'))) {
        roleBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                        ${person.position.includes('Admin') ? 'Admin' : 'Manager'}
                    </span>`;
    }
    
    // Determine status badge
    let statusBadge = '';
    if (!person.is_active) {
        statusBadge = `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        Inactive
                    </span>`;
    }
    
    // Set opacity for inactive staff
    const opacityClass = person.is_active === false ? 'opacity-75' : '';
    const grayscaleClass = person.is_active === false ? 'grayscale' : '';
    
    staffItem.innerHTML = `
        <div class="relative">
            <div class="h-12 w-12 rounded-full bg-cover bg-center ${grayscaleClass}" data-alt="Portrait of ${person.first_name} ${person.last_name}">
                ${avatar}
            </div>
            ${statusIndicator}
        </div>
        <div class="flex-1 min-w-0">
            <div class="flex justify-between items-start">
                <h3 class="text-sm font-semibold text-slate-900 dark:text-white truncate">${person.first_name} ${person.last_name}</h3>
                ${roleBadge}
            </div>
            <p class="text-sm text-slate-500 dark:text-slate-400 truncate">${person.position || 'Staff Member'}</p>
        </div>
        <span class="material-symbols-outlined text-slate-400">chevron_right</span>
    `;
    
    // Add click event to view staff details
    staffItem.addEventListener('click', () => {
        viewStaffDetails(person);
    });
    
    return staffItem;
}

function viewStaffDetails(staff) {
    // For now, we'll just show an alert with the staff details
    // In a real application, this would navigate to a staff details page
    alert(`Staff Details:

Name: ${staff.first_name} ${staff.last_name}
Position: ${staff.position || 'N/A'}
Email: ${staff.email || 'N/A'}
Department: ${staff.department || 'N/A'}
Active: ${staff.is_active ? 'Yes' : 'No'}`);
}

function setupStaffEventListeners() {
    // Set up back button
    const backButton = document.querySelector('button.flex.items-center.justify-center.p-2.rounded-full.text-slate-900');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }
    
    // Set up add staff button
    const addStaffButton = document.querySelector('button.flex.items-center.justify-center.p-2.rounded-full.text-primary');
    if (addStaffButton) {
        addStaffButton.addEventListener('click', () => {
            // For now, just show an alert
            // In a real application, this would open a form to add a new staff member
            alert('Add new staff functionality would go here');
        });
    }
    
    // Set up search functionality
    const searchInput = document.querySelector('input[placeholder="Search by name or role"]');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterStaff(searchTerm);
        });
    }
    
    // Set up filter buttons
    const filterButtons = document.querySelectorAll('button.flex-shrink-0.px-4.py-1\\.5.rounded-full');
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-white', 'shadow-sm');
                btn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-200', 'dark:hover:bg-slate-700');
            });
            
            // Add active class to clicked button
            button.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-200', 'dark:hover:bg-slate-700');
            button.classList.add('bg-primary', 'text-white', 'shadow-sm');
            
            // Filter staff based on selection
            const filterText = button.textContent.trim();
            applyStaffFilter(filterText);
        });
    });
}

function filterStaff(searchTerm) {
    // This function would filter staff based on the search term
    // For now, we'll just reload all staff
    loadStaffData();
}

function applyStaffFilter(filterType) {
    // This function would filter staff based on the selected type
    // For now, we'll just reload all staff
    loadStaffData();
}