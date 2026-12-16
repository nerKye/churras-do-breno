// Próximo 15 de julho, às 12h (se a data deste ano já passou, conta para o ano que vem)
function proximaFesta() {
    const agora = new Date();
    let festa = new Date(agora.getFullYear(), 6, 15, 12, 0, 0); // mês 6 = julho

    if (festa < agora) {
        festa = new Date(agora.getFullYear() + 1, 6, 15, 12, 0, 0);
    }

    return festa;
}

const festa = proximaFesta();
const diasDaSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
document.getElementById('dia-semana').textContent = diasDaSemana[festa.getDay()];

function doisDigitos(numero) {
    return String(numero).padStart(2, '0');
}

function atualizaContagem() {
    const restante = festa - new Date();

    const dias = Math.floor(restante / (1000 * 60 * 60 * 24));
    const horas = Math.floor((restante / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((restante / (1000 * 60)) % 60);
    const segundos = Math.floor((restante / 1000) % 60);

    document.getElementById('dias').textContent = dias;
    document.getElementById('horas').textContent = doisDigitos(horas);
    document.getElementById('minutos').textContent = doisDigitos(minutos);
    document.getElementById('segundos').textContent = doisDigitos(segundos);
}

atualizaContagem();
setInterval(atualizaContagem, 1000);

// Confirmação de presença (só na tela, sem enviar para nenhum servidor)
const form = document.getElementById('form-presenca');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const pessoas = document.getElementById('pessoas').value;

    if (nome === '') {
        mensagem.textContent = 'Coloque seu nome para confirmar.';
        mensagem.className = 'mensagem mensagem--erro';
        document.getElementById('nome').focus();
        return;
    }

    const texto = pessoas === '1' ? '1 pessoa' : pessoas + ' pessoas';
    mensagem.textContent = 'Valeu, ' + nome + '! Presença confirmada para ' + texto + '. Até lá!';
    mensagem.className = 'mensagem mensagem--sucesso';
    form.reset();
});
