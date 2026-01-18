// State Management
const state = {
    selectedPlan: 'single', // 'single' | 'double'
    selectedFragrance: 'original',
    prices: {
        'single': 99.99,
        'double': 169.99
    }
};

// Image Map for Placeholders
const productImages = {
    'original': 'assets/bottle_main.png',
    'lavender': 'assets/bottle_lavender.png',
    'rose': 'assets/bottle_rose.png',
    'citrus': 'assets/bottle_citrus.png'
};

function changeImage(element) {
    // Update main image
    const mainImg = document.getElementById('main-product-img');
    mainImg.src = element.src;

    // Update active thumb
    document.querySelectorAll('.thumb').forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

// Plan Selection Logic
function selectOption(planId) {
    state.selectedPlan = planId;

    // Update UI 
    document.querySelectorAll('.sub-card').forEach(card => card.classList.remove('active'));

    const card = document.getElementById(`card-${planId}`);
    if (card) {
        card.classList.add('active');
    }

    // Update Price Display
    const priceDisplay = document.getElementById('total-price');
    if (priceDisplay) {
        priceDisplay.textContent = `$${state.prices[planId]}`;
    }
}

// Fragrance Selection Logic
function selectFragrance(element, fragranceId) {
    // stopPropagation to prevent triggering the card click if nested
    event.stopPropagation();

    state.selectedFragrance = fragranceId;

    // Update UI visual selection
    document.querySelectorAll('.fragrance-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    console.log(`Selected fragrance: ${fragranceId}`);
}

// Accordion and Dynamic Interactions
document.addEventListener('DOMContentLoaded', () => {
    // Init default selection (Product Section)
    selectOption('single');

    // 1. Accordion Logic
    const accordions = document.querySelectorAll('.acc-item');
    accordions.forEach(item => {
        item.addEventListener('click', () => {
            accordions.forEach(other => {
                if (other !== item) {
                    other.classList.remove('open');
                    const head = other.querySelector('.acc-head span:last-child');
                    if (head) head.textContent = '+';
                }
            });
            const isOpen = item.classList.contains('open');
            const head = item.querySelector('.acc-head span:last-child');
            if (isOpen) {
                item.classList.remove('open');
                if (head) head.textContent = '+';
            } else {
                item.classList.add('open');
                if (head) head.textContent = '-';
            }
        });
    });

    // 2. Search Toggle Logic
    const searchBtn = document.querySelector('.search-btn');
    // Create container dynamically if it doesn't exist to avoid HTML clutter
    // but here we assume we might inject it or just use JS to toggle it if it exists.
    // For this plan, let's inject it into DOM or expect it in CSS structure.
    // CSS expected: .search-input-container in header-actions

    // Inject search input container
    const headerActions = document.querySelector('.header-actions');
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-input-container';
    searchContainer.innerHTML = '<input type="text" placeholder="Search...">';
    headerActions.insertBefore(searchContainer, headerActions.firstChild); // Insert before search btn or adjust pos

    searchBtn.addEventListener('click', () => {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchContainer.querySelector('input').focus();
        }
    });

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Ignore empty links

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
