async function getData() {
    const city = document.getElementById("search").value;
    const apiKey = "d3472505b6109c165d8072a0c1b4d2d3"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const result = await response.json();
        console.log(result);

        if (result.cod === 200) { 
            document.getElementById("temp").innerHTML = 
                result.main.temp + "<sup>o</sup>";
            document.getElementById("ws").innerText = result.wind.speed;
            document.getElementById("hmdty").innerText = result.main.humidity;
        } else {
            
            document.getElementById("temp").innerHTML = "N/A";
            document.getElementById("ws").innerText = "-";
            document.getElementById("hmdty").innerText = "-";
            alert(result.message);
        }
    } catch (error) {
        console.error(error);
    }
}



