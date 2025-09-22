const display=document.getElementById('display');

//function to get input 
function appendNumber(number){
    display.value += number;
}

function appendOperator(operator){
    const lastChar=display.value.slice(-1);

    if(['+','-','*','/'].includes(lastChar)){
        display.value+=display.value.slice(0,-1);
    }

    display.value += operator;
}

//function to add dot in input
function appendDot(){
    if (!display.value.includes('.')){
        display.value += '.';
    }
}

//function to clear input
function clearDisplay(){
    display.value = ' ';
}

function backspace() {
    display.value = display.value.slice(0, -1); // Remove the last character
}


//function to calculate expressions
function calculate(){
    try{
        display.value=eval(display.value);
    }
    catch{
        display.value='ERROR';
    }
}



