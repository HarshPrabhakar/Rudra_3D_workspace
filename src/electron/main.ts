import { app, BrowserWindow } from 'electron'
import { join } from 'node:path'
function createWindow(){const win=new BrowserWindow({width:1440,height:900,minWidth:1024,minHeight:680,backgroundColor:'#101714',webPreferences:{preload:join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});if(process.env.VITE_DEV_SERVER_URL)void win.loadURL(process.env.VITE_DEV_SERVER_URL);else void win.loadFile(join(__dirname,'../dist/index.html'))}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})})
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()})
