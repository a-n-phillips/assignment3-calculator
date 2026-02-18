// define table styling for consistent formatting
document.write(`
<style>
table {
    border-collapse: collapse;
    margin: 20px 0;
    width: 600px;
}
th, td {
    border: 1px solid black;
    padding: 8px;
    text-align: center;
}
th {
    background-color: #ff35bc;
}
.error {
    color: red;
    font-weight: bold;
}
</style>
`);

// create the main results table header
document.write("<table>");
document.write("<tr>");
document.write("<th>Number 1</th>");
document.write("<th>Operator</th>");
document.write("<th>Number 2</th>");
document.write("<th>Result</th>");
document.write("</tr>");

// store valid numeric results for summary calculations
let validResults = [];

// begin continuous input loop
while (true) {

    // prompt user for first number
    const xInput = prompt("Enter the first number (cancel to see all of your computations)");

    // exit loop if user cancels
    if (xInput === null) {
        break;
    }

    // prompt user for operator
    const operator = prompt("Enter an operator (+, -, *, /, %)");

    // exit loop if user cancels
    if (operator === null) {
        break;
    }

    // prompt user for second number
    const yInput = prompt("Enter the second number (cancel to see all of your computations)");

    // exit loop if user cancels
    if (yInput === null) {
        break;
    }

    // convert input values to numbers
    const x = Number(xInput);
    const y = Number(yInput);

    // initialize result variables
    let resultDisplay = "";
    let computedValue = null;

    // validate numeric inputs
    if (isNaN(x) || isNaN(y)) {

        // display error for invalid number input
        resultDisplay = "<span class='error'>Wrong input number! Try again.</span>";

    } else {

        // perform operation based on operator input
        switch (operator) {

            case "+":
                computedValue = x + y;
                break;

            case "-":
                computedValue = x - y;
                break;

            case "*":
                computedValue = x * y;
                break;

            case "/":

                // prevent division by zero
                if (y === 0) {
                    resultDisplay = "<span class='error'>Division by zero!</span>";
                } else {
                    computedValue = x / y;
                }
                break;

            case "%":

                // prevent modulus by zero
                if (y === 0) {
                    resultDisplay = "<span class='error'>Modulus by zero!</span>";
                } else {
                    computedValue = x % y;
                }
                break;

            default:

                // display error for invalid operator
                resultDisplay = "<span class='error'>Computation error!</span>";
        }
    }

    // store and display valid numeric results
    if (computedValue !== null && !isNaN(computedValue)) {

        validResults.push(computedValue);
        resultDisplay = computedValue;

    }

    // add a new row to the results table
    document.write("<tr>");
    document.write("<td>" + xInput + "</td>");
    document.write("<td>" + operator + "</td>");
    document.write("<td>" + yInput + "</td>");
    document.write("<td>" + resultDisplay + "</td>");
    document.write("</tr>");
}

// close main results table
document.write("</table>");

// create summary table header
document.write("<table>");
document.write("<tr>");
document.write("<th>Minimum</th>");
document.write("<th>Maximum</th>");
document.write("<th>Average</th>");
document.write("<th>Total</th>");
document.write("</tr>");

// compute summary statistics if valid results exist
if (validResults.length > 0) {

    let total = 0;
    let min = validResults[0];
    let max = validResults[0];

    for (let i = 0; i < validResults.length; i++) {

        total += validResults[i];

        if (validResults[i] < min) {
            min = validResults[i];
        }

        if (validResults[i] > max) {
            max = validResults[i];
        }
    }

    let average = total / validResults.length;

    document.write("<tr>");
    document.write("<td>" + min + "</td>");
    document.write("<td>" + max + "</td>");
    document.write("<td>" + average + "</td>");
    document.write("<td>" + total + "</td>");
    document.write("</tr>");

} else {

    // display message when no valid results were entered
    document.write("<tr>");
    document.write("<td colspan='4' class='error'>No valid results to summarize</td>");
    document.write("</tr>");
}

// close summary table
document.write("</table>");
