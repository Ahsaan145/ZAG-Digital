const { app, BrowserWindow, dialog } = require("electron");
const { autoUpdater } = require("electron-updater");

let win;

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            webSecurity: false
        }
    });

    win.loadFile("index.html");

    // win.webContents.openDevTools();
}

app.whenReady().then(() => {

    createWindow();

    // Update check
    autoUpdater.checkForUpdates();

});

// Checking
autoUpdater.on("checking-for-update", () => {
    console.log("Checking for updates...");
});

// Update Available
autoUpdater.on("update-available", async () => {

    const result = await dialog.showMessageBox({
        type: "info",
        buttons: ["Update Now", "Later"],
        defaultId: 0,
        message: "New version available.\n\nDo you want to download it?"
    });

    if (result.response === 0) {
        autoUpdater.downloadUpdate();
    }

});

// No Update
autoUpdater.on("update-not-available", () => {

    console.log("Application is already latest version.");

});

// Download Progress
autoUpdater.on("download-progress", (progress) => {

    console.log(`Downloading: ${progress.percent.toFixed(2)} %`);

});

// Download Complete
autoUpdater.on("update-downloaded", async () => {

    const result = await dialog.showMessageBox({
        type: "question",
        buttons: ["Restart Now", "Later"],
        defaultId: 0,
        message: "Update downloaded successfully.\nRestart application now?"
    });

    if (result.response === 0) {
        autoUpdater.quitAndInstall();
    }

});

// Error
autoUpdater.on("error", (err) => {

    console.log("Update Error:", err);

    dialog.showErrorBox(
        "Update Error",
        err == null ? "Unknown Error" : err.toString()
    );

});