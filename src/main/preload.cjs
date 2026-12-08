const { contextBridge, ipcRenderer } = require("electron");
const api = {};
for (const name of ["load", "save", "backup", "browse", "browserAction","platformLoad","lookup","viewerMode","solution","statement","generateSolution","listModels","hardware","installOllama","ollamaDownloadPage","pullRecommended","runCode","tutor","stopTutor","readBackup","restoreWorkspace"])
  api[name] = (...args) => ipcRenderer.invoke(name, ...args);
api.onTutorText = fn => {const listener=(_,text)=>fn(text);ipcRenderer.on("tutor-text",listener);return ()=>ipcRenderer.removeListener("tutor-text",listener);};
api.onLeaveViewer = fn => ipcRenderer.on("leave-viewer",fn);
api.onAddress = (fn) => ipcRenderer.on("address", (_, url) => fn(url));
contextBridge.exposeInMainWorld("journey", api);

