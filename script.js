document.addEventListener('DOMContentLoaded', () => {

    // --- Login Modal Functionality ---
    const loginModal = document.getElementById('loginModal');
    const loginForm = document.getElementById('loginForm');
    const showLoginBtn = document.querySelector('a[onclick="showLogin()"]');

    // Function to show the login modal
    window.showLogin = function() {
        loginModal.style.display = 'flex';
    };

    // Close the modal when the user clicks anywhere outside of it
    window.onclick = function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
    };

    // Handle form submission (prevents page refresh)
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        // Here you would typically handle user authentication
        alert('Login form submitted!');
        loginModal.style.display = 'none';
    });


    // --- "Add to Cart" Button Functionality ---
    const productGrid = document.querySelector('.product-grid');

    productGrid.addEventListener('click', (event) => {
        const target = event.target;

        // Check if the clicked element is an "Add to Cart" button
        if (target.tagName === 'BUTTON' && target.textContent === 'Add to Cart') {
            const productCard = target.closest('.product-card');

            // Find the button and replace its content
            const button = productCard.querySelector('button');

            // Create the new quantity control
            const quantityControl = document.createElement('div');
            quantityControl.className = 'quantity-control';
            
            quantityControl.innerHTML = `
                <button class="minus">-</button>
                <span class="count">1</span>
                <button class="plus">+</button>
            `;
            
            // Replace the original button with the new quantity control
            button.parentNode.replaceChild(quantityControl, button);
        }

        // Check if the clicked element is a plus button
        if (target.classList.contains('plus')) {
            const countSpan = target.parentNode.querySelector('.count');
            let currentCount = parseInt(countSpan.textContent, 10);
            countSpan.textContent = currentCount + 1;
        }

        // Check if the clicked element is a minus button
        if (target.classList.contains('minus')) {
            const countSpan = target.parentNode.querySelector('.count');
            let currentCount = parseInt(countSpan.textContent, 10);

            if (currentCount > 1) {
                countSpan.textContent = currentCount - 1;
            } else {
                // If count is 1, revert back to the original "Add to Cart" button
                const quantityControl = target.parentNode;
                const newButton = document.createElement('button');
                newButton.textContent = 'Add to Cart';
                quantityControl.parentNode.replaceChild(newButton, quantityControl);
            }
        }
    });
});