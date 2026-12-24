function calculate(operation) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const resultElement = document.getElementById('result');

    if (isNaN(n1) || isNaN(n2)) {
        resultElement.textContent = "Result: Please enter both numbers.";
        return;
    }

    let result;
    switch (operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'subtract':
            result = n1 - n2;
            break;
        case 'multiply':
            result = n1 * n2;
            break;
        case 'divide':
            if (n2 === 0) {
                resultElement.textContent = "Result: Cannot divide by zero.";
                return;
            }
            result = n1 / n2;
            break;
    }

    resultElement.textContent = "Result: " + result;
}
