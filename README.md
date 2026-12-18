# 新雅冬至，开席！

清华大学新雅书院冬至节 · 新雅科协联络部摊位游戏。小衡与阿绫均为虚构角色。像素地图、角色、物品图标和音效由项目本地绘制与合成。

## 开席

Windows 上双击 **开始游戏.cmd**，也可以直接用 Edge、Chrome 或 Firefox 打开 **index.html**。整个文件夹可以复制到另一台电脑。无需安装依赖、构建、账号或网络连接。

在准备画面选择单人或双人合作，点「换角色」决定 1P 的角色，再点「开始游戏」。右上角可以查看玩法、开启音效或切换全屏。

| 玩家 | 移动 | 主动技能 |
| --- | --- | --- |
| 1P | W / A / S / D | 空格 |
| 2P | 方向键 | Enter |

单人也可用方向键移动。Esc 暂停或继续，切走窗口会自动暂停。暂停后可返回准备画面更换模式，结算后可直接再开一席。

## 一局怎么玩

- 限时 4 分钟。世界比视口大，镜头会跟着角色滚动。走到摊位正前方的金色标记取菜，靠近任意一张餐桌即可上菜。每人可拿一份，双人可以同时携带不同的菜。
- 饺子开局可取，汤圆和桂花冬酿分别在第 55 秒、第 205 秒备好。拾取发光柴火让所有正在准备的菜提前 3 秒，5 秒后下一处出现柴火。
- 进入寒风的浅蓝色区域会让移速降至 25%，持续 2.6 秒，触发后有短暂的重复碰撞保护。小衡可加倍疾行 3 秒，冷却 9 秒。阿绫可为自己和发动时附近的队友挡风 5 秒，冷却 12 秒。
- 第 38、108、178 秒触发「冬灯初上」，持续 20 秒。灯火亮起时寒风暂歇，全员移速提升 30%。右侧显示下次触发或效果剩余时间。
- 会场里散落着发光的石碑，走近会触发彩蛋：展示一幅图、一段话，有时还附带效果。触发时游戏自动暂停，读完关掉弹窗即可继续。
- 接近地图边缘时会看到「前面的区域，以后再来探索吧」，角色会停在边界以内。
- 三份物品全部上桌立即获胜，超时则打烊。

## 共创改哪里

| 内容 | 文件 | 可改的内容 |
| --- | --- | --- |
| 角色 | `js/content/characters.js` | 名称、身份、像素形象、绑定技能、配色 |
| 技能 | `js/content/skills.js` | 冷却、持续效果、发动函数 |
| 开席物品 | `js/content/items.js` | 取菜坐标、标牌位置、图标、出锅时间 |
| 彩蛋 | `js/content/eastereggs.js` | 位置、触发半径、图片、文案、附加效果 |
| 障碍 | `js/content/obstacles.js` | 寒风巡游轨迹、触发效果（减速/击退/自定义） |
| 冬至事件 | `js/content/events.js` | 触发时刻、时长、临时规则 |
| 任务目标 | `js/content/objectives.js` | 完成条件、胜负结算 |
| 关卡参数 | `js/content/level.js` | 局长、速度、出生点、餐桌、碰撞区域 |
| 独立机制 | `js/content/firewood.js` | 通过事件接入的拾柴催菜示例 |

世界坐标是 1024 × 640，视口画布是 512 × 312，相机自动跟随玩家。取菜点、彩蛋点应放在可走到的地面上。

**加一名角色。** 在 `Feast.characters` 追加一条记录，给它唯一的 `id`、`name`、`role`、已有的 `skill` 和 `art`。可先复用 `gear` 或 `envoy` 形象。角色会自动加入「换角色」轮选；双人模式给 2P 分配下一名角色。

**给角色换皮肤。** 在角色记录里加 `palette`，覆盖 `dark`、`hair`、`coat`、`light`、`scarf` 中任意几项即可，不需要碰绘制代码：

```js
{id:"newYear",name:"小衡·新岁",role:"科协巧匠",skill:"dash",art:"gear",enabled:true,
 palette:{coat:"#8a3b3b",scarf:"#f3d295"}}
```

**加一种技能。** 在 `Feast.skills` 增加一个键，填写 `name`、`hint`、`cooldown` 和 `activate(game, player)`，让角色的 `skill` 指向它。例如在发动函数中调用 `game.buff(player, "haste", 4, 1.5)`，可加速至 1.5 倍并持续 4 秒。引擎统一处理冷却和限时状态。技能说明应和实际数值一同更新。

**加一道菜。** 在 `js/content/items.js` 追加一条记录。`art` 可以用内置图标名（`dumplings`、`riceballs`、`wine`），也可以直接给一个在 48 × 44 网格上绘制的函数：

```js
Feast.items.push({
  id:"tangyuan2",name:"芝麻汤圆",x:300,y:470,labelY:430,readyAt:90,enabled:true,
  art(g){g.e(24,24,10,8,"#f3e6c8");g.e(24,21,7,5,"#fff6e0");}
});
```

`g` 是 `Feast.art.Pixels`，提供 `r`（矩形）、`l`（直线）、`p`（多边形）、`e`（椭圆）四种基元。清单和默认胜利条件会自动包含所有启用的物品。

**加一个彩蛋。** 把图片放进 `assets/`，在 `js/content/eastereggs.js` 追加一条记录：

```js
Feast.easterEggs.push({
  id:"snowmanSecret",name:"雪人的秘密",x:880,y:470,radius:24,
  image:"assets/snowman.png",title:"雪人的秘密",
  lines:["雪人眨了眨眼。"],
  once:true,enabled:true,
  effect(game,player){game.buff(player,"haste",3,1.5);}
});
```

`once:true` 每局只触发一次；`once:false` 离开后再次走近会重新触发。`effect` 可省略。触发时游戏暂停并弹出图文，新增钩子 `easter:found` 可供其他模块监听。

**改寒风的触发效果。** 在 `js/content/obstacles.js` 中用 `radius` 调整寒风范围，用 `effect` 设置效果。可用 `{type:"slow",seconds:2.6,factor:0.25}` 减速，`{type:"push",distance:26}` 击退，也可以写 `onContact(game, player, wind)` 自定义效果。修改效果时同步更新 `hint`、游戏内的玩法说明和本页数值。

**加一个冬至事件。** 把以下记录追加到 `js/content/events.js`。时刻和时长都以游戏内秒数计算。

```js
Feast.events.push({
  id:"warmBreeze", name:"暖风过廊", effect: "全员加速 15%",
  starts: [75], duration: 12, rules: { speed: 1.15 }, enabled: true
});
```

`speed` 是移动倍率，`calm: true` 会暂停寒风。持续时间结束后引擎移除该事件的规则。

### 在现有流程中加入规则

`js/engine/game.js` 管理 `game.state`。阶段依次为 `ready`、`playing`、`paused`、`won` 或 `lost`。每次开局都会重建玩家、物品、计时、彩蛋和事件队列。像素素材、地图布景和逐帧绘制分别在 `js/art/sprites.js`、`scenery.js`、`render.js`，玩家界面与按键在 `js/ui.js`。

照着 `firewood.js` 创建独立脚本，通过 `Feast.mechanisms.push({ id, enabled, on })` 注册，并在 `index.html` 中放在 `game.js` 之前加载。每个钩子收到 `(game, data)`。常用触发点如下。

| 钩子 | data 中的主要字段 |
| --- | --- |
| `round:setup` / `round:start` | 初始化本局数据 / 正式开始 |
| `item:picked` / `item:delivered` | `player`、`item` |
| `skill:used` | `player`、`skill` |
| `time:tick` | `previous`、`elapsed`、`dt`，用 `previous < t && elapsed >= t` 判断跨过某个时刻 |
| `obstacle:contact` | `player`、`obstacle`、`blocked` |
| `event:start` / `event:end` | `event` |
| `easter:found` | `player`、`egg` |
| `objective:complete` / `round:end` | 目标 `id` / 结果 `won` |

新规则可设置 `enabled: false` 并刷新页面来关闭。移除独立脚本时同步移除其加载标签。每局至少保留一名有可用技能的角色，以及一条可完成的胜利条件。可选模块的运行错误会记入浏览器控制台，出错模块在本局停用。工作人员直接编辑本地配置和 JavaScript，发布后刷新游戏即可。

### 每次换版后的试玩

1. 刷新后切换两种模式及角色，打开、关闭玩法说明，确认进度从零开始。
2. 单人实际取菜、送菜到不同餐桌，再用双人分别移动、同时携带、交付，检查共享清单。
3. 尝试连续按技能键，观察冷却和恢复；让两人靠近施放暖灯，并碰一次寒风。
4. 等待时令开始及结束，检查效果和倒计时。暂停、切走窗口，确认时间及冷却冻结，回来可以继续。
5. 走近每一处彩蛋，确认弹窗图文正确、关闭后游戏继续；`once` 彩蛋离开再走近不会重复触发。
6. 跑一次胜利和超时失败，两种结算均能重新开始。确认拾柴、时令、彩蛋和携带状态已重置。
7. 把新机制设为关闭，再跑一次基础目标。投放前检查会场投屏的清晰度及现场键盘的多人组合键。

## 更新到 GitHub

每次发布时，在 `js/namespace.js` 更新 `Feast.release` 中的版本号和版本创建人，并在[更新记录.md](更新记录.md)追加对应条目。

在 Windows 上改完活动文件后，双击 **更新到GitHub.cmd**。脚本会提交目录里未被 Git 忽略的新增、修改和删除，再推送到当前分支跟踪的远程仓库。没有新改动时也会尝试推送，方便重试上次未成功的上传。

在另一台电脑上使用时，先安装 Git，配置有仓库写权限的 GitHub 账号，并克隆 `codex/winter-solstice` 分支。提交前把不应上传的本地文件移出项目目录，或加入 `.gitignore`。

如果 GitHub 提示远程分支已有新提交，在活动目录里运行 `git pull --rebase`，处理 Git 提示的冲突后，再双击更新脚本。

[在 GitHub 查看活动分支](https://github.com/xshi6074-cmd/winter_soup/tree/codex/winter-solstice)
