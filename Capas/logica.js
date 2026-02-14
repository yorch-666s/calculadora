/* Esta es la  capa logica de negocio*/ 
function sumar (){
    let a = parseInt (document.getElementById("num1").value);
    let b = parseInt (document.getElementById("num2").value);

    let resultado = ObtenerResultado(a,b);

    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

/*Definimos el algoritmo  con el que se realiza el funcionamiento 
de la intergfaz de usuario  al transformar y calcular los datos
introducidos*/ 