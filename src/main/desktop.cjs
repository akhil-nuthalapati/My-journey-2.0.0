const {
  app,
  BrowserWindow,
  WebContentsView,
  ipcMain,
  dialog,
} = require("electron");
const { DatabaseSync } = require("node:sqlite");
const path = require("node:path"),
  fs = require("node:fs");
let win, db, view;
app.setName("My Journey");
if (!app.requestSingleInstanceLock()) app.quit();
else
  app.whenReady().then(() => {
    db = new DatabaseSync(path.join(app.getPath("userData"), "journey.sqlite"));
    db.exec(
      "CREATE TABLE IF NOT EXISTS workspace (id INTEGER PRIMARY KEY, data TEXT NOT NULL)",
    );
    win = new BrowserWindow({
      width: 1380,
      icon: path.join(__dirname, "../../dist/journey.png"),
      height: 900,
      minWidth: 880,
      minHeight: 620,
      autoHideMenuBar: true,
      backgroundColor: "#f9faf6",
      webPreferences: {
        preload: path.join(__dirname, "preload.cjs"),
        sandbox: true,
      },
    });
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.loadFile(path.join(__dirname, "../../dist/index.html"));
  });
app.on("window-all-closed", () => app.quit());
function handle(name, fn) {
  ipcMain.handle(name, (event, ...args) => {
    if (
      event.sender !== win.webContents ||
      event.senderFrame !== win.webContents.mainFrame
    )
      throw Error("Unauthorized frame");
    return fn(...args);
  });
}
require("./study-services.cjs")(handle,()=>win,dialog);
require("./ollama-setup.cjs")(handle,require("electron").shell);
handle("load", () => {
  const raw = db.prepare("SELECT data FROM workspace WHERE id=1").get()?.data;
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (data.version === 1) {
    const backup = path.join(
      app.getPath("userData"),
      "workspace-before-1.1.json",
    );
    try {
      fs.writeFileSync(backup, raw, { flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
  }
  return data;
});
handle(
  "save",
  (data) =>
    db
      .prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)")
      .run(JSON.stringify(data)).changes,
);
handle("restoreWorkspace", data=>{
  const old=db.prepare("SELECT data FROM workspace WHERE id=1").get()?.data;
  if(old)fs.writeFileSync(path.join(app.getPath("userData"),"before-restore-"+Date.now()+".json"),old,{flag:"wx"});
  db.prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)").run(JSON.stringify(data));
});
handle("backup", async () => {
  const { filePath } = await dialog.showSaveDialog(win, {
    defaultPath: "my-journey-backup.json",
  });
  if (filePath)
    fs.writeFileSync(
      filePath,
      db.prepare("SELECT data FROM workspace WHERE id=1").get().data,
    );
});
function allowed(url) {
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}
const views = {};
let viewerMode = false,
  wasFull = false;
handle("viewerMode", (enabled) => {
  if (enabled === viewerMode) return;
  viewerMode = enabled;
  if (enabled) {
    wasFull = win.isFullScreen();
    win.setFullScreen(true);
  } else win.setFullScreen(wasFull);
});
async function loadPage(url, bounds, kind = "research") {
  if (!allowed(url)) throw Error("Enter an HTTP or HTTPS address");
  if (view && view !== views[kind]) win.contentView.removeChildView(view);
  view = views[kind];
  if (!view) {
    view = views[kind] = new WebContentsView({
      webPreferences: {
        partition: "research",
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    const wc = view.webContents;
    wc.on("before-input-event", (event, input) => {
      if (viewerMode && input.type === "keyDown" && input.key === "Escape") {
        event.preventDefault();
        win.webContents.send("leave-viewer");
      }
    });
    wc.session.setPermissionRequestHandler((w, p, cb) => cb(false));
    wc.session.on("will-download", (e) => e.preventDefault());
    wc.setWindowOpenHandler(({ url }) => {
      if (allowed(url)) wc.loadURL(url).catch(() => {});
      return { action: "deny" };
    });
    for (const ev of ["will-navigate", "will-redirect"])
      wc.on(ev, (e, url) => {
        if (!allowed(url)) e.preventDefault();
      });
    wc.on("did-navigate", (_, url) => {
      if (view?.webContents === wc) win.webContents.send("address", url);
    });
  }
  if (bounds) {
    win.contentView.addChildView(view);
    view.setBounds(bounds);
  } else {
    win.contentView.removeChildView(view);
  }
  await view.webContents.loadURL(url);
}
handle("browse", loadPage);
handle("platformLoad", (url) => loadPage(url, null, "platform"));
handle("browserAction", (action, bounds) => {
  if (action === "research" && views.research) {
    if (view) win.contentView.removeChildView(view);
    view = views.research;
    action = "show";
  }
  if (!view) return;
  const wc = view.webContents;
  if (action === "hide") win.contentView.removeChildView(view);
  if (action === "show") {
    win.contentView.addChildView(view);
    view.setBounds(bounds);
  }
  if (action === "resize") view.setBounds(bounds);
  if (action === "back" && wc.navigationHistory.canGoBack())
    wc.navigationHistory.goBack();
  if (action === "forward" && wc.navigationHistory.canGoForward())
    wc.navigationHistory.goForward();
  if (action === "reload") wc.reload();
});
handle("lookup", async (provider, input) => {
  const q = String(input).trim().slice(0, 120),
    options = { signal: AbortSignal.timeout(15000) };
  let response;
  if (provider === "GitHub") {
    response = await fetch(
      "https://api.github.com/search/repositories?per_page=10&q=" +
        encodeURIComponent(q),
      {
        ...options,
        headers: {
          "User-Agent": "My-Journey-Desktop",
          Accept: "application/vnd.github+json",
        },
      },
    );
    if (!response.ok) throw Error("GitHub returned HTTP " + response.status);
    return (await response.json()).items.map((r) => ({
      name: r.full_name,
      url: r.html_url,
    }));
  }
  if (provider !== "LeetCode" || !/^([a-z0-9]+-)*[a-z0-9]+$/.test(q))
    throw Error("Enter a LeetCode problem slug such as two-sum.");
  response = await fetch("https://leetcode.com/graphql/", {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query:
        "query StudyProblem($slug:String!){question(titleSlug:$slug){title titleSlug difficulty}}",
      variables: { slug: q },
    }),
  });
  if (!response.ok) throw Error("LeetCode returned HTTP " + response.status);
  const json = await response.json();
  if (json.errors) throw Error("LeetCode declined this request.");
  const p = json.data?.question;
  return p
    ? [
        {
          name: p.title + " · " + p.difficulty,
          url: "https://leetcode.com/problems/" + p.titleSlug + "/",
        },
      ]
    : [];
});
require("./solutions.cjs")(handle,app);
