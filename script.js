let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerText; // use innerText, not innerHTML

        if (value === '=') {
            try {
                string = eval(string); // evaluate the math expression
                input.value = string;
            } catch {
                input.value = "Error"; // invalid expression
                string = ""; // reset on error
            }
        } else if (value === 'C') {
            string = ""; // clear everything
            input.value = string;
        } else if (value === 'DEL') {
            string = string.slice(0, -1); // remove last character
            input.value = string;
        } else {
            string += value; // append button value
            input.value = string;
        }
    });
});
