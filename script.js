document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const originalPriceInput = document.getElementById('originalPrice');
    const discountPercentInput = document.getElementById('discountPercent');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultsDiv = document.getElementById('results');
    const discountAmountSpan = document.getElementById('discountAmount');
    const finalPriceSpan = document.getElementById('finalPrice');
    const savingsSpan = document.getElementById('savings');

    // Format currency
    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    // Calculate discount
    function calculateDiscount() {
        const originalPrice = parseFloat(originalPriceInput.value);
        const discountPercent = parseFloat(discountPercentInput.value);

        // Validate inputs
        if (isNaN(originalPrice) || isNaN(discountPercent) || originalPriceInput.value.trim() === '' || discountPercentInput.value.trim() === '') {
            showError('Please enter valid numbers for both fields.');
            return false; // Return false to indicate failure
        }

        if (originalPrice < 0) {
            showError('Original price cannot be negative.');
            return false; // Return false to indicate failure
        }

        if (discountPercent < 0 || discountPercent > 100) {
            showError('Discount percentage must be between 0 and 100.');
            return false; // Return false to indicate failure
        }

        // Calculate discount amount and final price
        const discountAmount = (originalPrice * discountPercent) / 100;
        const finalPrice = originalPrice - discountAmount;

        // Update results
        discountAmountSpan.textContent = formatCurrency(discountAmount);
        finalPriceSpan.textContent = formatCurrency(finalPrice);
        savingsSpan.textContent = formatCurrency(discountAmount);

        // Show results with animation
        resultsDiv.classList.add('show');
        resultsDiv.style.display = 'block';

        // Add success feedback
        showSuccess();
        
        return true; // Return true to indicate success
    }

    // Show error message
    function showError(message) {
        // Remove any existing error messages
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Create error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: #fed7d7;
            color: #c53030;
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 20px;
            border: 1px solid #feb2b2;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        errorDiv.textContent = message;

        // Insert error message after the calculate button
        const calculateBtn = document.getElementById('calculateBtn');
        calculateBtn.insertAdjacentElement('afterend', errorDiv);

        // Remove error after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    // Show success feedback
    function showSuccess() {
        // Remove any existing success messages
        const existingSuccess = document.querySelector('.success-message');
        if (existingSuccess) {
            existingSuccess.remove();
        }

        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: #c6f6d5;
            color: #2f855a;
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 20px;
            border: 1px solid #9ae6b4;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        successDiv.textContent = '✅ Discount calculated successfully!';

        // Insert success message
        const formGroup = document.querySelector('.form-group:last-of-type');
        formGroup.insertAdjacentElement('afterend', successDiv);

        // Remove success message after 3 seconds
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, 3000);
    }

    // Add loading state to button
    function setLoadingState(isLoading) {
        if (isLoading) {
            calculateBtn.classList.add('loading');
            calculateBtn.disabled = true;
            calculateBtn.querySelector('span').textContent = 'Calculating...';
        } else {
            calculateBtn.classList.remove('loading');
            calculateBtn.disabled = false;
            calculateBtn.querySelector('span').textContent = 'Calculate Discount';
        }
    }

    // Handle calculation with proper loading state management
    function handleCalculation() {
        // Prevent multiple clicks
        if (calculateBtn.disabled) return;
        
        setLoadingState(true);
        
        // Simulate a brief loading state for better UX
        setTimeout(() => {
            try {
                const success = calculateDiscount();
                // Success or failure, loading state will be turned off
            } catch (error) {
                console.error('Calculation error:', error);
                showError('An unexpected error occurred. Please try again.');
            } finally {
                // Always turn off loading state, regardless of what happened
                setLoadingState(false);
            }
        }, 500);
    }

    // Reset function
    function resetCalculator() {
        originalPriceInput.value = '';
        discountPercentInput.value = '';
        resultsDiv.style.display = 'none';
        resultsDiv.classList.remove('show');
        
        // Remove any error or success messages
        const existingError = document.querySelector('.error-message');
        const existingSuccess = document.querySelector('.success-message');
        if (existingError) existingError.remove();
        if (existingSuccess) existingSuccess.remove();
        
        // Reset results display
        discountAmountSpan.textContent = '$0.00';
        finalPriceSpan.textContent = '$0.00';
        savingsSpan.textContent = '$0.00';
    }

    // Event listeners
    calculateBtn.addEventListener('click', handleCalculation);
    resetBtn.addEventListener('click', resetCalculator);

    // Allow Enter key to trigger calculation
    [originalPriceInput, discountPercentInput].forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                // Use the same handler function
                handleCalculation();
            }
        });
    });

    // Real-time validation and formatting
    originalPriceInput.addEventListener('input', function() {
        // Remove any existing error messages when user starts typing
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Only format when user finishes typing (on blur, not on every keystroke)
        // This prevents interference with normal typing
    });

    discountPercentInput.addEventListener('input', function() {
        // Remove any existing error messages when user starts typing
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Limit percentage to 100% but don't interfere with typing
        let value = parseFloat(this.value);
        if (!isNaN(value) && value > 100) {
            this.value = 100;
        }
    });

    // Add input focus effects and formatting on blur
    [originalPriceInput, discountPercentInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
            
            // Format the original price input when user finishes typing
            if (this === originalPriceInput) {
                let value = this.value;
                if (value && !isNaN(value) && value !== '') {
                    // Format to 2 decimal places only when user leaves the field
                    value = parseFloat(value).toFixed(2);
                    this.value = value;
                }
            }
        });
    });

    // Initialize results as hidden
    resultsDiv.style.display = 'none';
});
