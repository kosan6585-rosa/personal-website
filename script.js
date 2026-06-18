document.addEventListener('DOMContentLoaded', () => {
    
    // Add event listeners for real-time calculations
    document.querySelectorAll('.calc-trigger').forEach(trigger => {
        if (trigger.tagName === 'INPUT') {
            trigger.addEventListener('input', calculate);
        } else if (trigger.tagName === 'SELECT') {
            trigger.addEventListener('change', calculate);
        }
    });

    function calculate(event) {
        const card = event.target.closest('.converter-card');
        if (!card) return;

        const inputField = card.querySelector('.amount-input');
        const fromSelect = card.querySelector('.from-unit');
        const resultText = card.querySelector('.result-text');

        const value = parseFloat(inputField.value);
        const fromUnit = fromSelect.value;
        
        // FIX: This ensures it works even if your ID is "local-weight-section"
        const cardId = card.id.replace('-section', ''); 

        if (isNaN(value)) {
            resultText.innerText = "Wait for input...";
            return;
        }

        let result = 0;
        let resultUnit = "";

        switch (cardId) {
            case 'local-weight':
                if (fromUnit === 'pait-thar') {
                    result = value * 100;
                    resultUnit = "Kyatt Thar (ကျပ်သား)";
                } else if (fromUnit === 'kyatt-thar') {
                    result = value / 100;
                    resultUnit = "Pait Thar (ပိတ်သာ)";
                }
                break;

            case 'intl-weight':
                if (fromUnit === 'kilogram') {
                    result = value * 2.20462;
                    resultUnit = "Pound (ပေါင်)";
                } else if (fromUnit === 'pound') {
                    result = value / 2.20462;
                    resultUnit = "Kilogram (ကီလိုဂရမ်)";
                }
                break;

            case 'liquid-volume':
                if (fromUnit === 'galan') {
                    result = value * 4.546;
                    resultUnit = "Litre (လီတာ)";
                } else if (fromUnit === 'litre') {
                    result = value / 4.546;
                    resultUnit = "Galan (ဂါလံ)";
                }
                break;

            case 'fine-weight':
                if (fromUnit === 'tical') {
                    result = value * 16.33;
                    resultUnit = "Gram (ဂရမ်)";
                } else if (fromUnit === 'gram') {
                    result = value / 16.33;
                    resultUnit = "Tical (ကျပ်သား)";
                }
                break;
        }

        resultText.innerText = `${formatResult(result)} ${resultUnit}`;
    }

    function formatResult(num) {
        return num % 1 === 0 ? num : Number(num.toFixed(4));
    }
});

// PWA: Offline Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered', reg))
            .catch(err => console.log('Service Worker failed', err));
    });
}