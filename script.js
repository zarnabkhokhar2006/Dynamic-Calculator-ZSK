let currentDisplay = '0';
        let previousDisplay = '';
        let operation = null;
        let resetScreen = false;
        
        const display = document.getElementById('display');
        
        function updateDisplay() {
            display.textContent = currentDisplay;
        }
        
        function appendToDisplay(number) {
            if (currentDisplay === '0' || resetScreen) {
                currentDisplay = '';
                resetScreen = false;
            }
            
            if (number === '.' && currentDisplay.includes('.')) return;
            
            currentDisplay += number;
            updateDisplay();
        }
        
        function clearDisplay() {
            currentDisplay = '0';
            previousDisplay = '';
            operation = null;
            updateDisplay();
        }
        
        function chooseOperation(op) {
            if (operation !== null) calculate();
            previousDisplay = currentDisplay;
            operation = op;
            resetScreen = true;
        }
        
        function calculate() {
            let result;
            const prev = parseFloat(previousDisplay);
            const current = parseFloat(currentDisplay);
            
            if (isNaN(prev) || isNaN(current)) return;
            
            switch (operation) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '*':
                    result = prev * current;
                    break;
                case '/':
                    result = prev / current;
                    break;
                default:
                    return;
            }
            
            currentDisplay = result.toString();
            operation = null;
            previousDisplay = '';
            updateDisplay();
            resetScreen = true;
        }
        
        // Add event listeners for keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9') appendToDisplay(e.key);
            else if (e.key === '.') appendToDisplay('.');
            else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
                chooseOperation(e.key);
            }
            else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                calculate();
            }
            else if (e.key === 'Escape') {
                clearDisplay();
            }
            else if (e.key === 'Backspace') {
                currentDisplay = currentDisplay.slice(0, -1);
                if (currentDisplay === '') currentDisplay = '0';
                updateDisplay();
            }
        });
        
        // Update operator buttons to use chooseOperation
        document.querySelectorAll('.operator').forEach(button => {
            button.addEventListener('click', () => {
                chooseOperation(button.textContent);
            });
        });