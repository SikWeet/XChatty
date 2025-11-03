const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    sendMessage: (username, text) => ipcRenderer.invoke('send-message', { username, text })
});