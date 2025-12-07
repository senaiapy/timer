const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 300,
        height: 300,
        transparent: true,
        frame: false,
        alwaysOnTop: true,
        hasShadow: false,
        resizable: false,
        vibrancy: 'fullscreen-ui', // macOS specific visual effect
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false, // For simple requirements as requested (CommonJS simple requires)
            devTools: true
        }
    });

    // Create the window in a location that is visible
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    mainWindow.setPosition(width - 320, 40); // Top right corner

    mainWindow.loadFile('index.html');

    // Critical window settings as requested
    mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    mainWindow.setAlwaysOnTop(true, 'screen-saver');

    // mainWindow.webContents.openDevTools({ mode: 'detach' });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

ipcMain.on('quit-app', () => {
    app.exit(0);
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});
