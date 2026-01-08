// let input = document.querySelector("input")
// function display(char){
//     input.value += char
// }

// function result(){
//     input.value = eval(input.value)
// }

// function remove(){
//     input.value = ""
// }



let input = document.getElementById("display");

function displayChar(char) {
    input.value += char;
}

function calculateResult() {
    try {
        input.value = eval(input.value);
    } catch (error) {
        input.value = "Error";
    }
}

function clearDisplay() {
    input.value = "";
}

function deleteLast() {
    input.value = input.value.slice(0, -1);
}
