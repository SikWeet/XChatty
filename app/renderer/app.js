const SERVER_URL = "https://path/to/site.com/";
const messagesEl = document.getElementById('messages');
const usernameInput = document.getElementById('username');
const msgInput = document.getElementById('msg');
const sendBtn = document.getElementById('send');
const loginBtn = document.getElementById('login');

// SSE подключение
let lastIndex = 0;
let username = sessionStorage.getItem('username') || null;

if (username) {
    usernameInput.value = username;
    document.getElementById('app').classList.remove('d-none');
    document.getElementById('app_login').classList.add('d-none');
}

function fetchMessages() {
    fetch(`${SERVER_URL}/messages?last_index=${lastIndex}`)
        .then(res => res.json())
        .then(data => {
            data.messages.forEach(msg => {
                const el = document.createElement('div');
                el.innerText = `[${msg.username}] ${msg.text}`;
                messagesEl.appendChild(el);
            });
            lastIndex = data.last_index;
        })
        .finally(() => setTimeout(fetchMessages, 1000));
}

fetchMessages();

loginBtn.onclick = () => {
    if (usernameInput.value === '') {
        usernameInput.focus();
        return;
    }
    console.log(sessionStorage.getItem('username'));
    console.log(usernameInput.value);
    sessionStorage.setItem('username', usernameInput.value);
    username = usernameInput.value;
    document.getElementById('app').classList.remove('d-none');
    document.getElementById('app_login').classList.add('d-none');
}

// Отправка сообщений через main
sendBtn.onclick = () => {
    const text = msgInput.value.trim();
    if (!text) return;

    window.api.sendMessage(username, text)
        .then(() => msgInput.value = '')
        .catch(err => console.error('Ошибка отправки:', err));
};

function exit() {
    document.getElementById('app').classList.add('d-none');
    document.getElementById('app_login').classList.remove('d-none');
}