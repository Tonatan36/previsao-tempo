const API_KEY = '8b823f0996b02cf7e13be1cab0b7ed93';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function getIcone(codigo) {
    if (codigo >= 200 && codigo < 300) return '⛈️';
    if (codigo >= 300 && codigo < 600) return '🌧️';
    if (codigo >= 600 && codigo < 700) return '❄️';
    if (codigo >= 700 && codigo < 800) return '🌫️';
    if (codigo === 800) return '☀️';
    if (codigo > 800) return '☁️';
    return '🌤️';
}

async function buscarClima() {
    const cidade = document.getElementById('inputCidade').value.trim();
    if (!cidade) return;

    const resultado = document.getElementById('resultado');
    const erro = document.getElementById('erro');
    resultado.classList.add('oculto');
    erro.classList.add('oculto');

    try {
        const resposta = await fetch(BASE_URL + '?q=' + cidade + '&appid=' + API_KEY + '&units=metric&lang=pt_br');
        const dados = await resposta.json();

        if (dados.cod !== 200) {
            erro.classList.remove('oculto');
            return;
        }

        document.getElementById('nomeCidade').textContent = dados.name;
        document.getElementById('pais').textContent = dados.sys.country;
        document.getElementById('temp').textContent = Math.round(dados.main.temp) + '°C';
        document.getElementById('sensacao').textContent = Math.round(dados.main.feels_like) + '°C';
        document.getElementById('umidade').textContent = dados.main.humidity + '%';
        document.getElementById('vento').textContent = Math.round(dados.wind.speed * 3.6) + ' km/h';
        document.getElementById('descricao').textContent = dados.weather[0].description;
        document.getElementById('icone').textContent = getIcone(dados.weather[0].id);

        resultado.classList.remove('oculto');
    } catch (e) {
        erro.classList.remove('oculto');
    }
}

document.getElementById('btnBuscar').addEventListener('click', buscarClima);
document.getElementById('inputCidade').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') buscarClima();
});
