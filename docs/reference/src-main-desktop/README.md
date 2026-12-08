# desktop.cjs

Owns the Electron window, protected IPC requests, SQLite row, external web views and file dialogs.

[Complete source](../../../src/main/desktop.cjs) · [All modules](../README.md)

![Representative today screen](../../images/today.png)

- [app.whenReady().then callback · line 15](001-app-whenready-then-callback.md)
- [win.webContents.on(will-navigate) callback · line 33](002-win-webcontents-on-will-navigate-callback.md)
- [win.webContents.setWindowOpenHandler callback · line 34](003-win-webcontents-setwindowopenhandler-callback.md)
- [app.on(window-all-closed) callback · line 37](004-app-on-window-all-closed-callback.md)
- [handle · line 38](005-handle.md)
- [ipcMain.handle callback · line 39](006-ipcmain-handle-callback.md)
- [require("./study-services.cjs") callback · line 48](007-require-study-services-cjs-callback.md)
- [handle(load) callback · line 50](008-handle-load-callback.md)
- [handle(save) callback · line 69](009-handle-save-callback.md)
- [handle(restoreWorkspace) callback · line 74](010-handle-restoreworkspace-callback.md)
- [handle(backup) callback · line 79](011-handle-backup-callback.md)
- [allowed · line 89](012-allowed.md)
- [handle(viewerMode) callback · line 99](013-handle-viewermode-callback.md)
- [loadPage · line 107](014-loadpage.md)
- [wc.on(before-input-event) callback · line 121](015-wc-on-before-input-event-callback.md)
- [wc.session.setPermissionRequestHandler callback · line 127](016-wc-session-setpermissionrequesthandler-callback.md)
- [wc.session.on(will-download) callback · line 128](017-wc-session-on-will-download-callback.md)
- [wc.setWindowOpenHandler callback · line 129](018-wc-setwindowopenhandler-callback.md)
- [wc.loadURL(url).catch callback · line 130](019-wc-loadurl-url-catch-callback.md)
- [wc.on callback · line 134](020-wc-on-callback.md)
- [wc.on(did-navigate) callback · line 137](021-wc-on-did-navigate-callback.md)
- [handle(platformLoad) callback · line 150](022-handle-platformload-callback.md)
- [handle(browserAction) callback · line 151](023-handle-browseraction-callback.md)
- [handle(lookup) callback · line 171](024-handle-lookup-callback.md)
- [(await response.json()).items.map callback · line 188](025--await-response-json-items-map-callback.md)
