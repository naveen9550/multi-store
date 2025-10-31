document.addEventListener('DOMContentLoaded', () => {
    const paymentDetailsContainer = document.getElementById('payment-details');
    const payNowButton = document.getElementById('pay-now-button');

    const paymentForms = {
        'credit-card': `
            <h2>Credit/Debit Card Details</h2>
            <label for="card-number">Card Number:</label>
            <input type="text" id="card-number" name="card-number" required>
            
            <label for="expiry-date">Expiry Date:</label>
            <input type="text" id="expiry-date" name="expiry-date" placeholder="MM/YY" required>
            
            <label for="cvv">CVV:</label>
            <input type="text" id="cvv" name="cvv" required>
        `,
        'paypal': `
            <h2>PayPal Details</h2>
            <p>You will be redirected to PayPal to complete the payment.</p>
        `,
        'bank-transfer': `
            <h2>Bank Transfer Details</h2>
            <p>Bank account details will be provided after form submission.</p>
        `
    };

    // Function to update the payment details section based on the selected payment method
    function updatePaymentDetails() {
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
        paymentDetailsContainer.innerHTML = paymentForms[selectedMethod];
    }

    // Event listener for when the payment method changes
    document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
        radio.addEventListener('change', updatePaymentDetails);
    });

    // Initial display of payment details
    updatePaymentDetails();

    // Event listener for the Pay Now button
    payNowButton.addEventListener('click', () => {
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
        const formContent = paymentForms[selectedMethod];

        // Check if the form requires input fields (e.g., Credit Card)
        if (selectedMethod === 'credit-card') {
            alert('Please enter your credit card details.');
        } else {
            alert('You selected: ' + selectedMethod + '. ' + 'You will now be redirected to complete the payment.');
        }

        // Proceed with payment submission or redirect based on the method selected
    });
});
