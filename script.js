/**
 * Net Dollar Retention Calculator
 * Pure JavaScript - Zero Dependencies
 * IIFE Pattern to prevent global scope pollution
 */
(function() {
    'use strict';

    /* ============================================
       CONFIGURATION
       ============================================ */
    const CURRENCIES = {
        EUR: { symbol: '€', name: 'Euro', position: 'suffix' },
        USD: { symbol: '$', name: 'US Dollar', position: 'prefix' },
        GBP: { symbol: '£', name: 'British Pound', position: 'prefix' },
        JPY: { symbol: '¥', name: 'Japanese Yen', position: 'prefix' },
        CAD: { symbol: 'C$', name: 'Canadian Dollar', position: 'prefix' },
        AUD: { symbol: 'A$', name: 'Australian Dollar', position: 'prefix' },
        CHF: { symbol: 'CHF', name: 'Swiss Franc', position: 'prefix' },
        CNY: { symbol: '¥', name: 'Chinese Yuan', position: 'prefix' },
        INR: { symbol: '₹', name: 'Indian Rupee', position: 'prefix' },
        BRL: { symbol: 'R$', name: 'Brazilian Real', position: 'prefix' },
        ZAR: { symbol: 'R', name: 'South African Rand', position: 'prefix' }
    };

    const NDR_THRESHOLDS = {
        EXCELLENT: 120,
        GOOD: 100,
        WARNING: 80
    };

    /* ============================================
       STATE MANAGEMENT
       ============================================ */
    const state = {
        currency: 'EUR',
        inputs: {
            startingMRR: '',
            expansion: '',
            contraction: '',
            churn: ''
        }
    };

    /* ============================================
       DOM ELEMENT REFERENCES
       ============================================ */
    let elements = {};

    /* ============================================
       UTILITY FUNCTIONS
       ============================================ */

    /**
     * Format number with thousand separators
     * @param {number} value - Number to format
     * @returns {string} Formatted number
     */
    function formatNumber(value) {
        return value.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
    }

    /**
     * Format currency value
     * @param {number} value - Numeric value
     * @param {string} currencyCode - Currency code (EUR, USD, etc.)
     * @returns {string} Formatted currency string
     */
    function formatCurrency(value, currencyCode) {
        const currency = CURRENCIES[currencyCode] || CURRENCIES.EUR;
        const formatted = formatNumber(value);

        if (currency.position === 'prefix') {
            return `${currency.symbol}${formatted}`;
        } else {
            return `${formatted} ${currency.symbol}`;
        }
    }

    /**
     * Parse input value to number
     * @param {string} value - Input string
     * @returns {number|null} Parsed number or null if invalid
     */
    function parseInputValue(value) {
        if (!value || value.trim() === '') {
            return null;
        }

        // Remove all non-numeric characters except decimal point and minus sign
        const cleaned = value.replace(/[^\d.-]/g, '');
        const parsed = parseFloat(cleaned);

        return isNaN(parsed) ? null : parsed;
    }

    /* ============================================
       VALIDATION FUNCTIONS
       ============================================ */

    /**
     * Validate all inputs
     * @returns {Object} Validation result { valid: boolean, error: string }
     */
    function validateInputs() {
        const startingMRR = parseInputValue(state.inputs.startingMRR);
        const expansion = parseInputValue(state.inputs.expansion);
        const contraction = parseInputValue(state.inputs.contraction);
        const churn = parseInputValue(state.inputs.churn);

        // Check if all fields are filled
        if (startingMRR === null || expansion === null || contraction === null || churn === null) {
            return {
                valid: false,
                error: 'Please fill in all fields with valid numbers'
            };
        }

        // Check if starting MRR is greater than 0
        if (startingMRR <= 0) {
            return {
                valid: false,
                error: 'Starting MRR must be greater than 0'
            };
        }

        // Check if expansion, contraction, and churn are non-negative
        if (expansion < 0 || contraction < 0 || churn < 0) {
            return {
                valid: false,
                error: 'Expansion, contraction, and churn values cannot be negative'
            };
        }

        return {
            valid: true,
            values: { startingMRR, expansion, contraction, churn }
        };
    }

    /* ============================================
       CALCULATION FUNCTIONS
       ============================================ */

    /**
     * Calculate Net Dollar Retention
     * @param {number} startingMRR - Starting MRR
     * @param {number} expansion - Expansion revenue
     * @param {number} contraction - Contraction revenue
     * @param {number} churn - Churn revenue
     * @returns {number} NDR percentage
     */
    function calculateNDR(startingMRR, expansion, contraction, churn) {
        const endingMRR = startingMRR + expansion - contraction - churn;
        const ndr = (endingMRR / startingMRR) * 100;
        return ndr;
    }

    /**
     * Interpret NDR value
     * @param {number} ndr - NDR percentage
     * @returns {Object} Interpretation { level: string, message: string, className: string }
     */
    function interpretNDR(ndr) {
        if (ndr >= NDR_THRESHOLDS.EXCELLENT) {
            return {
                level: 'Excellent',
                message: 'Hypergrowth! Your existing customers are driving significant revenue expansion.',
                className: 'ndr-calc-result--excellent'
            };
        } else if (ndr >= NDR_THRESHOLDS.GOOD) {
            return {
                level: 'Good',
                message: 'Positive growth! You\'re retaining and growing revenue from existing customers.',
                className: 'ndr-calc-result--good'
            };
        } else if (ndr >= NDR_THRESHOLDS.WARNING) {
            return {
                level: 'Warning',
                message: 'Declining revenue. Focus on reducing churn and increasing expansion.',
                className: 'ndr-calc-result--warning'
            };
        } else {
            return {
                level: 'Critical',
                message: 'Significant revenue loss. Immediate action needed to improve retention.',
                className: 'ndr-calc-result--critical'
            };
        }
    }

    /* ============================================
       UI UPDATE FUNCTIONS
       ============================================ */

    /**
     * Display error message
     * @param {string} message - Error message to display
     */
    function displayError(message) {
        if (elements.error) {
            elements.error.textContent = message;
        }
    }

    /**
     * Clear error message
     */
    function clearError() {
        if (elements.error) {
            elements.error.textContent = '';
        }
    }

    /**
     * Display calculation result
     * @param {number} ndr - NDR percentage
     * @param {Object} interpretation - Interpretation object
     */
    function displayResult(ndr, interpretation) {
        if (!elements.result) return;

        // Remove all result class modifiers
        elements.result.className = 'ndr-calc-result';

        // Add appropriate class based on interpretation
        elements.result.classList.add(interpretation.className);

        // Build result HTML
        const resultHTML = `
            <div class="ndr-calc-result-label">Net Dollar Retention</div>
            <div class="ndr-calc-result-value">${ndr.toFixed(1)}%</div>
            <div class="ndr-calc-result-interpretation">
                <strong>${interpretation.level}:</strong> ${interpretation.message}
            </div>
        `;

        elements.result.innerHTML = resultHTML;
    }

    /**
     * Show placeholder in result area
     */
    function showPlaceholder() {
        if (!elements.result) return;

        elements.result.className = 'ndr-calc-result';
        elements.result.innerHTML = `
            <div class="ndr-calc-result-placeholder">
                Enter your data above to calculate NDR
            </div>
        `;
    }

    /* ============================================
       MAIN CALCULATION HANDLER
       ============================================ */

    /**
     * Handle calculation and UI update
     */
    function handleCalculation() {
        clearError();

        // Validate inputs
        const validation = validateInputs();

        if (!validation.valid) {
            displayError(validation.error);
            showPlaceholder();
            return;
        }

        // Calculate NDR
        const { startingMRR, expansion, contraction, churn } = validation.values;
        const ndr = calculateNDR(startingMRR, expansion, contraction, churn);
        const interpretation = interpretNDR(ndr);

        // Display result
        displayResult(ndr, interpretation);
    }

    /* ============================================
       EVENT HANDLERS
       ============================================ */

    /**
     * Handle input change
     * @param {Event} event - Input event
     */
    function handleInputChange(event) {
        const inputId = event.target.id;
        const value = event.target.value;

        // Update state based on input ID
        switch (inputId) {
            case 'ndr-starting-mrr':
                state.inputs.startingMRR = value;
                break;
            case 'ndr-expansion':
                state.inputs.expansion = value;
                break;
            case 'ndr-contraction':
                state.inputs.contraction = value;
                break;
            case 'ndr-churn':
                state.inputs.churn = value;
                break;
        }

        // Trigger calculation
        handleCalculation();
    }

    /**
     * Handle currency change
     * @param {Event} event - Change event
     */
    function handleCurrencyChange(event) {
        state.currency = event.target.value;
        // Currency change doesn't affect calculation, only display
        // Re-calculate to update currency symbols if shown
        handleCalculation();
    }

    /* ============================================
       INITIALIZATION
       ============================================ */

    /**
     * Initialize calculator
     */
    function init() {
        // Get DOM elements
        elements = {
            currencySelect: document.getElementById('ndr-currency'),
            startingMRR: document.getElementById('ndr-starting-mrr'),
            expansion: document.getElementById('ndr-expansion'),
            contraction: document.getElementById('ndr-contraction'),
            churn: document.getElementById('ndr-churn'),
            error: document.getElementById('ndr-error'),
            result: document.getElementById('ndr-result')
        };

        // Verify all elements exist
        const missingElements = Object.entries(elements)
            .filter(([key, value]) => !value)
            .map(([key]) => key);

        if (missingElements.length > 0) {
            console.error('NDR Calculator: Missing DOM elements:', missingElements);
            return;
        }

        // Attach event listeners
        elements.currencySelect.addEventListener('change', handleCurrencyChange);
        elements.startingMRR.addEventListener('input', handleInputChange);
        elements.expansion.addEventListener('input', handleInputChange);
        elements.contraction.addEventListener('input', handleInputChange);
        elements.churn.addEventListener('input', handleInputChange);

        // Initialize default state
        state.currency = elements.currencySelect.value;

        // Show initial placeholder
        showPlaceholder();

        console.log('NDR Calculator initialized successfully');
    }

    /* ============================================
       AUTO-INITIALIZE
       ============================================ */

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM is already loaded
        init();
    }

})();
