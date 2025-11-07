const form = document.getElementById('formAgendamento');
const listaAgendamentos = document.getElementById('listaAgendamentos');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const profissional = document.getElementById('profissional').value;
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;

    if (!nome || !profissional || !data || !hora) {
        mensagem.textContent = 'Preencha todos os campos!';
        mensagem.style.color = 'red';
        return;
    }

    const item = document.createElement('li');
    item.textContent = `${data} às ${hora} - ${nome} com ${profissional}`;
    listaAgendamentos.appendChild(item);

    mensagem.textContent = 'Agendamento confirmado com sucesso!';
    mensagem.style.color = 'lightgreen';

    form.reset();
});
