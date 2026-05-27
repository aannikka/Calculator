const result = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", ()=> {
        const value = button.dataset.value;
        switch(value) {

            case "C":
                expression = "";
                result.value = "";
                break;

            case "CE":
                expression = expression.replace(/[\d.]+$/, ''); 
                result.value = expression;
                break;
            
            case "backspace":
                expression = expression.slice(0,-1);
                result.value = expression;
                break;
            
            case "=":
                try {

                    if(expression === "") {
                        return;
                    }

                    const calculation = eval(expression);

                    if(!isFinite(calculation)) {
                        result.value = "Error";
                        expression = "";
                        return;
                    }

                    result.value = calculation;
                    expression = calculation.toString();

                } catch (error) {
                    result.value = "Error";
                    expression = "";
                } break;

            case "sign":
                if(expression !== "") {
                    if(expression.startsWith("-")) {
                        expression = expression.slice(1);
                    } else {
                        expression = "-" + expression;
                    }
                    result.value = expression;
                } break;

            case "sqrt":
                try {
                    const number = eval(expression);
                    if(number<0) {
                        result.value = "Error";
                        expression = "";
                        return;
                    }

                    const sqrtResult = Math.sqrt(number);
                    result.value = sqrtResult;
                    expression = sqrtResult.toString();
                } catch (error) {
                    result.value = "Error";
                    expression = "";
                } break;

            case "square":
                try {
                    const number = eval(expression);
                    const squareResult = number*number;
                    result.value = squareResult;
                    expression = squareResult.toString();
                } catch (error) {
                    result.value = "Error";
                    expression = "";
                } break;
            
            case "%":
                try {
                    const number = eval(expression);
                    const percentResult = number / 100;
                    result.value = percentResult;
                    expression = percentResult.toString();
                } catch (error) {
                    result.value = "Error";
                    expression = "";
                } break;

            case "factorial": 
                try {
                    let number = eval(expression);
                    
                    if(number<0 || !Number.isInteger(number)) {
                        result.value = "Error";
                        expression = "";
                        return;
                    } 
                    
                    let factorial = 1;
                    for (let i=1; i<=number; i++) {
                        factorial*=i;
                    }

                    result.value = factorial;
                    expression = factorial.toString();
                } catch (error) {
                    result.value = "Error";
                    expression = "";
                } break;

            default:
                const operators = ["+", "-", "*", "/", "."];
                const lastChar = expression.slice(-1);

                if (operators.includes(lastChar) && operators.includes(value)) {
                    return;
                }

                if (value === ".") {
                    const parts = expression.split(/[\+\-\*\/]/);
                    const lastNumber = parts[parts.length - 1];
                    if (lastNumber.includes(".")) {
                        return;
                    }
                }
                expression += value;
                result.value = expression;   
            }
    });
});