function atualizarRelogio () {
    //Formate a exibição
    // da hora com padStart() para garantir
    // que sempre apareçam dois digitos (por exemplo, "09" ao inves de "9").

    const agora = new Date()
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');

    document.getElementById('hora').textContent = `${horas}:${minutos}:${segundos}`;
    document.getElementById('data').textContent = agora.toLocaleDateString('pt-BR');
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio()