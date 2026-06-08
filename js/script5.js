async function obtenerClima(){
    var ciudad = document.getElementById('ciudad').ariaValueMax;
    var apikey = "97d2d7c25782cbd0db792de68c1e3aaa";
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apikey}&units=metric`;
    try{
        var respuesta = await fetch(url);
        if(!respuesta.ok){
            throw new Error("Ciudad no encontrada");
        }
        var datos = await respuesta.json();
        document.getElementById("resultado").innerHTML = `El clima en ${ciudad} es ${datos.weather[0].description}
        con una temperatura de ${datos.main.temp}°C.`;
    }
    catch(error){
        document.getElementById("resultado").innerHTML = "Error al obtener el clima: " + error.message;
    }
}