const {app,BrowserWindow}=require('electron');
const path=require('node:path');
app.setName('Silvaria Alpha Preview');
function open(){const win=new BrowserWindow({width:1152,height:720,minWidth:800,minHeight:500,backgroundColor:'#263b32',title:'Silvaria • Alfa 0.1.2 Preview',webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});win.setMenuBarVisibility(false);win.loadFile(path.join(__dirname,'index.html'));win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault())}
app.whenReady().then(()=>{open();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)open()})});app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
