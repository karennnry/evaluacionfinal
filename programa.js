document.getElementById('formularioAgua').addEventListener('submit', function(event) {
    event.preventDefault();

    const inputTemp = document.getElementById('tempCelsius').value;
    const tempC = parseFloat(inputTemp);
    const errorMsg = document.getElementById('errorMensaje');

    if (isNaN(tempC)) {
        errorMsg.style.display = 'block';
        document.getElementById('resultado').style.display = 'none';
        return;
    }
    errorMsg.style.display = 'none';

    const tempF = (tempC * 9 / 5) + 32;
    let estado = "";
    
    if (tempC < 0) {
        estado = "Sólido";
    } else if (tempC >= 0 && tempC < 100) {
        estado = "Líquido";
    } else {
        estado = "Gas";
    }

    document.getElementById('txtFahrenheit').innerHTML = `Temperatura en Fahrenheit: <strong>${tempF.toFixed(2)} °F</strong>`;
    document.getElementById('txtEstado').innerHTML = `Estado del agua: <br><span style="font-size: 28px; color: var(--blue-dark);">${estado}</span>`;
    
    document.getElementById('resultado').style.display = 'block';
});