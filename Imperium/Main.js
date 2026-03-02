const dropdown = document.querySelector('.dropdown');
const selected = document.querySelector('.dropdown-selected');
const dropdownItems = document.querySelectorAll('.dropdown-item');

// Toggle dropdown visibility when the selected element is clicked
selected.addEventListener('click', () => {
    dropdown.classList.toggle('active');
});

// Close the dropdown if clicked outside
window.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

// Update the selected option when a dropdown item is clicked
dropdownItems.forEach(item => {
    item.addEventListener('click', () => {
        // Get the language and flag from the clicked item
        const selectedLang = item.getAttribute('data-lang');
        const selectedFlag = item.getAttribute('data-flag');

        // Update the selected element with the new values
        selected.querySelector('span').textContent = selectedLang;
        selected.querySelector('img').src = selectedFlag;

        // Close the dropdown
        dropdown.classList.remove('active');
    });
});
/* ^ SELECT LANGUAGE ^ */

const distanceButton = document.getElementById('distance');
const hourlyButton = document.getElementById('hourly');
function toggleButtonStyles(clickedButton, otherButton) {
    // Make the clicked button white with black text
    clickedButton.style.backgroundColor = 'white';
    clickedButton.style.color = 'black';
    clickedButton.style.border = '1px solid white';
    clickedButton.style.transition = 'all 0.5s ease';
    // Make the other button black with grey text
    otherButton.style.backgroundColor = 'black';
    otherButton.style.color = 'grey';
    otherButton.style.border = '1px solid black';
    clickedButton.style.transition = 'all 0.5s ease';
}

// Event listeners for the buttons
distanceButton.addEventListener('click', function() {
    toggleButtonStyles(distanceButton, hourlyButton);
});

hourlyButton.addEventListener('click', function() {
    toggleButtonStyles(hourlyButton, distanceButton);
});


/* ^ DISTANCE & HOURLY BUTTONS ^ */

const prevButton = document.querySelector('.carousel_buttonPrev');
const nextButton = document.querySelector('.carousel_buttonNext');
const itemsContainer = document.querySelector('.carousel_list_container_items');
const items = document.querySelectorAll('.carousel_list_container_item');

let currentIndex = 0;
const itemsPerPage = 3; // Number of items visible at a time
const totalItems = items.length;
const itemWidth = items[0].offsetWidth + 60; // Add gap width (60px)
const maxIndex = Math.floor(totalItems / itemsPerPage);

// Handle Next button click
nextButton.addEventListener('click', () => {
    if (currentIndex < maxIndex) {
        currentIndex++;
        itemsContainer.style.transform = `translateX(-${(itemWidth * 3) * currentIndex}px)`;
    }
});

// Handle Previous button click
prevButton.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        itemsContainer.style.transform = `translateX(-${(itemWidth * 3) * currentIndex}px)`;
    }
});

/* ^ CAROUSEL ^ */
