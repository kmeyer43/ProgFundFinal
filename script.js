// === DOM References ===
const orderAmountInput = document.getElementById('orderAmount');
const stateSelect = document.getElementById('stateSelect'); // Dropdown element
const calculateBtn = document.getElementById('calculateBtn');
const taxAmountSpan = document.getElementById('taxAmount');
const totalAmountSpan = document.getElementById('totalAmount');
const errorMessageParagraph = document.getElementById('errorMessage');
const ratePercentSpan = document.getElementById('ratePercent'); // To display the rate used
const resultsSection = document.getElementById('results');
const darkModeToggle = document.getElementById('darkModeToggle'); // Dark mode button
const bodyElement = document.body; // Reference to the body element
const clearBtn = document.getElementById('clearBtn'); // Clear Form button

// === Helper Functions ===

/**
 * Formats a number as US currency (e.g., $123.45).
 * @param {number|string} amount - The number or string to format.
 * @returns {string} The formatted currency string.
 */
function formatCurrency(amount) {
    const numberAmount = Number(amount);
    if (isNaN(numberAmount)) {
        return '$0.00'; // Return default or handle error appropriately
    }
    // Use toFixed(2) for 2 decimal places and prepend '$'
    return `$${numberAmount.toFixed(2)}`;
}

/**
 * Displays an error message in the designated paragraph
 * and clears the result fields.
 * @param {string} message - The error message to display.
 */
function displayError(message) {
    errorMessageParagraph.textContent = message;
    // Clear result values on error
    taxAmountSpan.textContent = '$0.00';
    totalAmountSpan.textContent = '$0.00';
    ratePercentSpan.textContent = '0.000%';
}

/**
 * Clears the output fields (tax amount, total amount, rate %)
 * and any existing error messages.
 */
function clearOutput() {
    taxAmountSpan.textContent = '$0.00';
    totalAmountSpan.textContent = '$0.00';
    errorMessageParagraph.textContent = '';
    // Update default rate display to include %
    ratePercentSpan.textContent = '0.000%';
}

/**
 * Gets the statewide sales tax rate for a given state abbreviation.
 * Does not include local taxes.
 * @param {string} stateAbbreviation - The two-letter state abbreviation (e.g., 'WI').
 * @returns {number|null} The tax rate as a decimal (e.g., 0.05) or null if state not found.
 */
function getTaxRateForState(stateAbbreviation) {
    let rate = null; // Use null to indicate not found initially
    switch (stateAbbreviation) {
        case 'AL': rate = 0.04; break;    // Alabama 4%
        case 'AK': rate = 0.00; break;    // Alaska 0% (allows local)
        case 'AZ': rate = 0.056; break;   // Arizona 5.6%
        case 'AR': rate = 0.065; break;   // Arkansas 6.5%
        case 'CA': rate = 0.0725; break;  // California 7.25%
        case 'CO': rate = 0.029; break;   // Colorado 2.9%
        case 'CT': rate = 0.0635; break;  // Connecticut 6.35%
        case 'DE': rate = 0.00; break;    // Delaware 0%
        case 'DC': rate = 0.06; break;    // District of Columbia 6%
        case 'FL': rate = 0.06; break;    // Florida 6%
        case 'GA': rate = 0.04; break;    // Georgia 4%
        case 'HI': rate = 0.04; break;    // Hawaii 4% (GET)
        case 'ID': rate = 0.06; break;    // Idaho 6%
        case 'IL': rate = 0.0625; break;  // Illinois 6.25%
        case 'IN': rate = 0.07; break;    // Indiana 7%
        case 'IA': rate = 0.06; break;    // Iowa 6%
        case 'KS': rate = 0.065; break;   // Kansas 6.5%
        case 'KY': rate = 0.06; break;    // Kentucky 6%
        case 'LA': rate = 0.0445; break;  // Louisiana 4.45%
        case 'ME': rate = 0.055; break;   // Maine 5.5%
        case 'MD': rate = 0.06; break;    // Maryland 6%
        case 'MA': rate = 0.0625; break;  // Massachusetts 6.25%
        case 'MI': rate = 0.06; break;    // Michigan 6%
        case 'MN': rate = 0.06875; break; // Minnesota 6.875%
        case 'MS': rate = 0.07; break;    // Mississippi 7%
        case 'MO': rate = 0.04225; break; // Missouri 4.225%
        case 'MT': rate = 0.00; break;    // Montana 0%
        case 'NE': rate = 0.055; break;   // Nebraska 5.5%
        case 'NV': rate = 0.0685; break;  // Nevada 6.85%
        case 'NH': rate = 0.00; break;    // New Hampshire 0%
        case 'NJ': rate = 0.06625; break; // New Jersey 6.625%
        case 'NM': rate = 0.05; break;    // New Mexico 5% (GRT)
        case 'NY': rate = 0.04; break;    // New York 4%
        case 'NC': rate = 0.0475; break;  // North Carolina 4.75%
        case 'ND': rate = 0.05; break;    // North Dakota 5%
        case 'OH': rate = 0.0575; break;  // Ohio 5.75%
        case 'OK': rate = 0.045; break;   // Oklahoma 4.5%
        case 'OR': rate = 0.00; break;    // Oregon 0%
        case 'PA': rate = 0.06; break;    // Pennsylvania 6%
        case 'RI': rate = 0.07; break;    // Rhode Island 7%
        case 'SC': rate = 0.06; break;    // South Carolina 6%
        case 'SD': rate = 0.042; break;   // South Dakota 4.2%
        case 'TN': rate = 0.07; break;    // Tennessee 7%
        case 'TX': rate = 0.0625; break;  // Texas 6.25%
        case 'UT': rate = 0.0485; break;  // Utah 4.85%
        case 'VT': rate = 0.06; break;    // Vermont 6%
        case 'VA': rate = 0.053; break;   // Virginia 5.3% (base)
        case 'WA': rate = 0.065; break;   // Washington 6.5%
        case 'WV': rate = 0.06; break;    // West Virginia 6%
        case 'WI': rate = 0.05; break;    // Wisconsin 5%
        case 'WY': rate = 0.04; break;    // Wyoming 4%
        // default: // No default needed as we return null if no case matches
    }
    return rate;
}

/**
 * Validates inputs, calculates sales tax and total amount,
 * and updates the UI to display the results or errors.
 */
function calculateAndDisplayTotal() {
    // Clear previous results and errors
    clearOutput();

    // Get input values
    const orderAmountValue = orderAmountInput.value;
    const selectedState = stateSelect.value;

    // Validate inputs
    // Check state selection
    if (!selectedState) {
        displayError('Please select a state.');
        return;
    }
    // Check if order amount is empty
    if (orderAmountValue.trim() === '') {
        displayError('Please enter an order amount.');
        return;
    }

    // Convert order amount to number
    const orderAmount = parseFloat(orderAmountValue);

    // Check if conversion resulted in NaN (Not a Number)
    if (isNaN(orderAmount)) {
        displayError('Invalid input. Please enter a valid number for the order amount.');
        return;
    }
    // Check if the number is negative
    if (orderAmount < 0) {
        displayError('Order amount cannot be negative.');
        return;
    }

    // Get the tax rate for the selected state
    const currentTaxRate = getTaxRateForState(selectedState);

    // Check if a valid rate was found
    if (currentTaxRate === null) {
        // This case should ideally not happen if the dropdown is correctly populated
        displayError('Could not determine tax rate for the selected state.');
        return;
    }

    // Perform calculations
    const calculatedTax = orderAmount * currentTaxRate;
    const totalAmount = orderAmount + calculatedTax;

    // Update the UI with formatted results and the rate used
    // Append '%' directly to the formatted number string
    ratePercentSpan.textContent = (currentTaxRate * 100).toFixed(3) + '%';
    taxAmountSpan.textContent = formatCurrency(calculatedTax);
    totalAmountSpan.textContent = formatCurrency(totalAmount);
}


// === Dark Mode Logic ===

/**
 * Applies the theme (light/dark) to the body and updates the toggle button text.
 * @param {boolean} isDark - True to apply dark mode, false for light mode.
 */
function applyTheme(isDark) {
    if (isDark) {
        bodyElement.classList.add('dark-mode');
        darkModeToggle.textContent = 'Switch to Light Mode';
    } else {
        bodyElement.classList.remove('dark-mode');
        darkModeToggle.textContent = 'Switch to Dark Mode';
    }
}

/**
 * Checks localStorage and OS preference to set the initial theme on page load.
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    // Check OS preference only if no theme is explicitly saved
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    // Apply dark mode if saved as 'dark', or if nothing is saved AND OS prefers dark
    const isDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);

    applyTheme(isDark);
}


// === Event Listeners ===

// Calculate Button Click
calculateBtn.addEventListener('click', calculateAndDisplayTotal);

// Enter Key in Amount Field triggers calculation
orderAmountInput.addEventListener('keypress', function(event) {
    // Check if the key pressed was 'Enter'
    if (event.key === 'Enter') {
        event.preventDefault(); 
        calculateBtn.click(); 
    }
});

// State Select Change triggers recalculation (if amount is valid)
stateSelect.addEventListener('change', () => {
    const currentOrderAmount = orderAmountInput.value.trim();
    // Recalculate only if a valid, non-negative number is already entered
    if (currentOrderAmount !== '' && !isNaN(parseFloat(currentOrderAmount)) && parseFloat(currentOrderAmount) >= 0) {
         calculateAndDisplayTotal();
    } else {
         // Otherwise, just clear the results area
         clearOutput();
    }
});

// Dark Mode Toggle Button Click
darkModeToggle.addEventListener('click', () => {
    // Check if body *currently* has dark-mode class
    const isCurrentlyDark = bodyElement.classList.contains('dark-mode');
    // Set the theme to the opposite state
    applyTheme(!isCurrentlyDark);
    // Save the *new* preference to localStorage
    localStorage.setItem('theme', !isCurrentlyDark ? 'dark' : 'light');
});

// Clear Form Button Click
clearBtn.addEventListener('click', () => {
    // Reloads the current page from the server, resetting everything
    location.reload();
});


// === Initialize Page ===
clearOutput(); // Ensure output fields start clean and formatted
initializeTheme(); // Set the theme based on saved preference or OS setting