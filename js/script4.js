const inputDec = document.getElementById('dec');
const inputBin = document.getElementById('bin');
const inputOct = document.getElementById('oct');
const inputHex = document.getElementById('hex');
const btnClear = document.getElementById('btnClear');

const regexPatterns = {
    dec: /^[0-9]*$/,
    bin: /^[0-1]*$/,
    oct: /^[0-7]*$/,
    hex: /^[0-9a-fA-F]*$/,
};

function convertir(e, baseOrigen) {
    const inputActual = e.target;
    const valor = inputActual.value.trim();
    const grupoElement = inputActual.closest('.input-group');

    if (valor === "") {
        limpiarCampos();
        return;
    }

    if (!regexPatterns[baseOrigen].test(valor)) {
        grupoElement.classList.add('invalid');
        return;
    } else {
        grupoElement.classList.remove('invalid');
    }

    let numeroDecimal;

    switch (baseOrigen) {
        case 'dec':
            numeroDecimal = parseInt(valor, 10);
            break;
        case 'bin':
            numeroDecimal = parseInt(valor, 2);
            break;
        case 'oct':
            numeroDecimal = parseInt(valor, 8);
            break;
        case 'hex':
            numeroDecimal = parseInt(valor, 16);
            break;
    }

    if (isNaN(numeroDecimal)) return;

    if (baseOrigen !== 'dec') inputDec.value = numeroDecimal.toString(10);
    if (baseOrigen !== 'bin') inputBin.value = numeroDecimal.toString(2);
    if (baseOrigen !== 'oct') inputOct.value = numeroDecimal.toString(8);
    if (baseOrigen !== 'hex') inputHex.value = numeroDecimal.toString(16).toUpperCase();
}

function limpiarCampos() {
    inputDec.value = "";
    inputBin.value = "";
    inputOct.value = "";
    inputHex.value = "";

    document.querySelectorAll('.input-group').forEach(group => {
        group.classList.remove('invalid');
    });
}

inputDec.addEventListener('input', (e) => convertir(e, 'dec'));
inputBin.addEventListener('input', (e) => convertir(e, 'bin'));
inputOct.addEventListener('input', (e) => convertir(e, 'oct'));
inputHex.addEventListener('input', (e) => convertir(e, 'hex'));

btnClear.addEventListener('click', limpiarCampos);