// DOM Elements
const categoryTabs = document.querySelectorAll('.category-tab');
const categoryContents = document.querySelectorAll('.category-content');
const toolDetailsModal = document.getElementById('tool-details');
const closeBtn = document.getElementById('close-btn');
const detailsTitle = document.getElementById('details-title');
const detailsLogo = document.getElementById('details-logo');
const detailsCategory = document.getElementById('details-category');
const detailsBody = document.getElementById('details-body');

// Function to get all tools in ascending order by ID
function getAllToolsAscending() {
    const allTools = [];
    
    for (const [category, tools] of Object.entries(devopsTools)) {
        allTools.push(...tools);
    }
    
    // Sort by ID in ascending order
    return allTools.sort((a, b) => a.id - b.id);
}

// Function to render all tools in ascending order
function renderAllTools() {
    const allToolsGrid = document.getElementById('all-tools');
    if (!allToolsGrid) return;
    
    allToolsGrid.innerHTML = '';
    
    const allTools = getAllToolsAscending();
    
    allTools.forEach(tool => {
        const toolCard = document.createElement('div');
        toolCard.className = 'tool-card';
        toolCard.innerHTML = `
            <div class="tool-card-header">
                <img src="${tool.logo}" alt="${tool.name} Logo" class="tool-logo">
                <h3>${tool.name}</h3>
                <div class="tool-type">${tool.type}</div>
            </div>
            <div class="tool-card-content">
                <p>${tool.description}</p>
                <button class="learn-more-btn" data-id="${tool.id}">
                    <i class="fas fa-info-circle"></i> Learn More
                </button>
            </div>
        `;
        
        allToolsGrid.appendChild(toolCard);
    });
    
    // Add event listeners to "Learn More" buttons
    document.querySelectorAll('#all-tools .learn-more-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const toolId = parseInt(this.getAttribute('data-id'));
            showToolDetails(toolId);
        });
    });
}

// Function to render tools for a specific category
function renderToolsForCategory(categoryId) {
    const toolsGrid = document.getElementById(`${categoryId}-tools`);
    if (!toolsGrid) return;
    
    toolsGrid.innerHTML = '';
    
    const tools = devopsTools[categoryId];
    if (!tools) return;
    
    tools.forEach(tool => {
        const toolCard = document.createElement('div');
        toolCard.className = 'tool-card';
        toolCard.innerHTML = `
            <div class="tool-card-header">
                <img src="${tool.logo}" alt="${tool.name} Logo" class="tool-logo">
                <h3>${tool.name}</h3>
                <div class="tool-type">${tool.type}</div>
            </div>
            <div class="tool-card-content">
                <p>${tool.description}</p>
                <button class="learn-more-btn" data-id="${tool.id}">
                    <i class="fas fa-info-circle"></i> Learn More
                </button>
            </div>
        `;
        
        toolsGrid.appendChild(toolCard);
    });
    
    // Add event listeners to "Learn More" buttons
    document.querySelectorAll(`#${categoryId}-tools .learn-more-btn`).forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const toolId = parseInt(this.getAttribute('data-id'));
            showToolDetails(toolId);
        });
    });
}

// Function to show tool details
function showToolDetails(toolId) {
    let foundTool = null;
    
    // Search for tool in all categories
    for (const [category, tools] of Object.entries(devopsTools)) {
        const tool = tools.find(t => t.id === toolId);
        if (tool) {
            foundTool = tool;
            break;
        }
    }
    
    if (foundTool && toolDetails[toolId]) {
        detailsTitle.textContent = foundTool.name;
        detailsLogo.src = foundTool.logo;
        detailsLogo.alt = `${foundTool.name} Logo`;
        detailsCategory.textContent = ''; // Remove category display
        detailsBody.innerHTML = toolDetails[toolId];
        
        toolDetailsModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

// Function to close tool details modal
function closeToolDetails() {
    toolDetailsModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Render all tools in ascending order
    renderAllTools();
    
    // Render tools for all categories
    for (const category in devopsTools) {
        if (category !== 'all') {
            renderToolsForCategory(category);
        }
    }
    
    // Set up category tab switching
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const categoryId = this.getAttribute('data-category');
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            categoryContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === categoryId) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Event Listeners
    closeBtn.addEventListener('click', closeToolDetails);
    
    // Close modal when clicking outside the content
    toolDetailsModal.addEventListener('click', function(e) {
        if (e.target === toolDetailsModal) {
            closeToolDetails();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && toolDetailsModal.classList.contains('active')) {
            closeToolDetails();
        }
    });
});