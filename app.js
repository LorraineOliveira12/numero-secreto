// Lista de participantes
let participantes = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();
    
    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }
    
    if (participantes.includes(nome)) {
        alert('Este nome já foi adicionado!');
        return;
    }
    
    participantes.push(nome);
    input.value = '';
    atualizarListaAmigos();
}

// Função para atualizar a lista de amigos na interface
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    participantes.forEach((amigo, index) => {
        const item = document.createElement('li');
        item.textContent = `${index + 1}. ${amigo}`;
        item.style.marginBottom = '5px';
        lista.appendChild(item);
    });
}

// Função para embaralhar o array
function embaralhar(array) {
    const arrayCopia = [...array];
    for (let i = arrayCopia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arrayCopia[i], arrayCopia[j]] = [arrayCopia[j], arrayCopia[i]];
    }
    return arrayCopia;
}

// Função para sortear amigo secreto
function sortearAmigo() {
    if (participantes.length < 2) {
        alert('É necessário pelo menos 2 participantes para fazer o sorteio!');
        return;
    }
    
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    
    // Embaralhar a lista de participantes
    const participantesEmbaralhados = embaralhar(participantes);
    
    // Criar os pares de amigo secreto
    const pares = [];
    for (let i = 0; i < participantes.length; i++) {
        const atual = participantes[i];
        const sorteado = participantesEmbaralhados[i];
        
        // Verificar se não sorteou a si mesmo
        if (atual === sorteado) {
            // Se sorteou a si mesmo, trocar com o próximo
            const proximo = (i + 1) % participantes.length;
            [participantesEmbaralhados[i], participantesEmbaralhados[proximo]] = 
            [participantesEmbaralhados[proximo], participantesEmbaralhados[i]];
        }
    }
    
    // Exibir os resultados
    participantes.forEach((participante, index) => {
        const amigoSorteado = participantesEmbaralhados[index];
        const item = document.createElement('li');
        item.textContent = `${participante} → ${amigoSorteado}`;
        item.style.marginBottom = '10px';
        item.style.fontWeight = 'bold';
        resultado.appendChild(item);
    });
    
    // Adicionar mensagem de sucesso
    const mensagem = document.createElement('li');
    mensagem.textContent = '🎉 Sorteio realizado com sucesso! 🎉';
    mensagem.style.marginTop = '20px';
    mensagem.style.fontSize = '24px';
    resultado.appendChild(mensagem);
}

// Função para permitir adicionar amigos pressionando Enter
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('amigo');
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            adicionarAmigo();
        }
    });
});

