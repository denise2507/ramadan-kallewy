const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

// Funzione per aggiungere un messaggio alla chat
function addMessage(content, isUserMessage) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUserMessage ? 'user-message' : 'bot-message'}`;
    
    const messageParagraph = document.createElement('p');
    messageParagraph.textContent = content;
    
    messageDiv.appendChild(messageParagraph);
    chatMessages.appendChild(messageDiv);
    
    // Scrolla in basso per mostrare il nuovo messaggio
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Funzione per inviare un messaggio
function sendMessage() {
    const message = messageInput.value.trim();
    
    if (message === '') {
        return;
    }
    
    // Aggiungi il messaggio dell'utente
    addMessage(message, true);
    messageInput.value = '';
    
    // Simula una risposta del bot con un piccolo ritardo
    setTimeout(() => {
        // Risposta generica "sensata" basata sul contenuto del messaggio
        let botReply;
        if (/\?$/.test(message)) {
            botReply = 'Mi sembra una domanda interessante.';
        } else if (/grazie|thanks|thank/i.test(message)) {
            botReply = 'Prego, sono qui per aiutarti!';
        } else {
            botReply = 'Capisco. Continua pure.';
        }
        // prefix each reply with 'capo '
        addMessage('capo ' + botReply, false);
    }, 500);
}

// Event listener per il pulsante Invia
sendBtn.addEventListener('click', sendMessage);

// Event listener per il tasto Enter
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Focus sull'input quando la pagina carica
messageInput.focus();
