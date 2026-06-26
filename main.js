const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,

        webPreferences: {
            webSecurity: false
        }
    });

    win.loadFile('index.html');

    win.webContents.openDevTools();
}

const { autoUpdater } = require("electron-updater");

app.whenReady().then(() => {
    autoUpdater.checkForUpdatesAndNotify();
});

const { dialog } = require("electron");

autoUpdater.on("update-available", () => {
    dialog.showMessageBox({
        type: "info",
        title: "Update",
        message: "New Update Available"
    });
});

autoUpdater.on("update-downloaded", () => {
    autoUpdater.quitAndInstall();
});

app.whenReady().then(createWindow);

