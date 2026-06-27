const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  saveDocx: (buffer, nombreSugerido) =>
    ipcRenderer.invoke('save-docx', { buffer, nombreSugerido }),
  getVersion: () =>
    ipcRenderer.invoke('get-app-version')
})
