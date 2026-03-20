const display = document.getElementById('display');

function  inserir (valor) {
    display.value += valor;
}

    function limpar() {
        display.value = "";
    }


function calcular() {
    try {
        if (display.value !== "") {
            display.value = eval(display.value);
            }
        }catch (error) {
        display.value = "Error";
        setTimeout(limpar, 1500);
    }
}