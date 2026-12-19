// Local launcher for the Windows booth computer. Uses only Node.js built-ins.
"use strict";
const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");
const { execFile, spawn } = require("node:child_process");
const { promisify } = require("node:util");
const run = promisify(execFile);
const root = __dirname;
const branch = "codex/winter-solstice";
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".png": "image/png" };
let origin;
let pulling = false;

async function git(...args) {
  const { stdout } = await run("git", args, {
    cwd: root, windowsHide: true, timeout: 90000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "Never" }
  });
  return stdout.trim();
}

async function pullUpdate() {
  if (await fs.realpath(await git("rev-parse", "--show-toplevel")) !== await fs.realpath(root))
    throw new Error("请从活动仓库的根目录启动游戏。");
  if (await git("branch", "--show-current") !== branch)
    throw new Error("请先切换到活动分支 " + branch + "。");
  const upstream = await git("for-each-ref", "--format=%(upstream:remoteref)", "refs/heads/" + branch);
  if (upstream !== "refs/heads/" + branch)
    throw new Error("请先为活动分支配置 GitHub 上的同名上游分支。");
  const before = await git("rev-parse", "HEAD");
  await git("pull", "--ff-only", "--no-rebase", "--no-autostash");
  const after = await git("rev-parse", "HEAD");
  if (before === after) return { state: "current", message: "已包含远程分支的最新改动。" };
  const launcherChanged = await git("diff", "--name-only", before, after, "--", "launcher.cjs", "开始游戏.cmd");
  return launcherChanged
    ? { state: "restart", message: "启动器也已更新。请关闭启动窗口，再双击「开始游戏.cmd」进入新版。" }
    : { state: "updated", message: "新版已下载，点「进入新版」将重新打开游戏。" };
}

function reply(res, status, data, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store",
    "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff" });
  res.end(Buffer.isBuffer(data) ? data : JSON.stringify(data));
}

async function handle(req, res) {
  if ("http://" + req.headers.host !== origin) return reply(res, 403, {});
  if (req.url === "/update") {
    if (req.method !== "POST" || req.headers.origin !== origin || req.headers["x-feast-update"] !== "1")
      return reply(res, 403, {});
    if (pulling) return reply(res, 409, { message: "正在拉取更新，请稍候再试。" });
    pulling = true;
    try {
      return reply(res, 200, await pullUpdate());
    } catch (err) {
      console.error(err.stderr || err.message);
      const message = err.code === "ENOENT" ? "未找到 Git。请安装 Git 并重新打开启动器。"
        : err.killed ? "更新超时，请检查网络和 GitHub 连接后重试。"
        : err.stderr !== undefined ? "拉取失败，请查看启动窗口中的 Git 提示，检查网络、仓库权限或本地改动后重试。"
        : err.message;
      return reply(res, 409, { message });
    } finally {
      pulling = false;
    }
  }
  if (req.method !== "GET") return reply(res, 405, {});
  const file = req.url.split("?")[0];
  const relative = file === "/" || file === "/index.html" ? "index.html" : file.slice(1);
  if (relative !== "index.html" && !/^(?:js\/(?:[\w-]+\/)*[\w-]+\.js|css\/[\w-]+\.css|assets\/[\w.-]+\.png)$/.test(relative))
    return reply(res, 404, {});
  const actual = await fs.realpath(path.join(root, relative));
  const inside = path.relative(await fs.realpath(root), actual);
  if (path.isAbsolute(inside) || inside.split(path.sep)[0] === "..") return reply(res, 404, {});
  if (relative === "index.html") {
    const html = (await fs.readFile(actual, "utf8")).replace("<!-- local-launcher -->",
      '<meta name="feast-local-update" content="/update">');
    return reply(res, 200, Buffer.from(html), mime[".html"]);
  }
  return reply(res, 200, await fs.readFile(actual), mime[path.extname(relative)]);
}

const server = http.createServer((req, res) => handle(req, res).catch(err => {
  if (err.code !== "ENOENT") console.error(err.message);
  reply(res, err.code === "ENOENT" ? 404 : 500, {});
}));
server.listen(0, "127.0.0.1", () => {
  origin = "http://127.0.0.1:" + server.address().port;
  console.log("冬至会场 " + origin + "\n游戏期间请保留此窗口，关闭窗口即可退出启动器。");
  if (!process.argv.includes("--no-browser"))
    spawn("rundll32.exe", ["url.dll,FileProtocolHandler", origin + "/"], { windowsHide: true })
      .on("error", () => console.log("请在浏览器打开上方地址。"));
});
