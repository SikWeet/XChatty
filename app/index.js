const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            devTools: false,

        }
    });

    const emptyMenu = Menu.buildFromTemplate([]);
    Menu.setApplicationMenu(emptyMenu);

    win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

// Отправка сообщений с renderer в сервер через fetch
ipcMain.handle('send-message', async (event, { username, text }) => {
    return fetch(`https://path/to/site.com/send?username=${username}&text=${encodeURIComponent(text)}`)
        .then(res => res.json());
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
