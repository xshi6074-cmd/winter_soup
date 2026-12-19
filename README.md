# 新雅冬至，开席！

清华大学新雅书院冬至节 · 新雅科协联络部摊位游戏。小衡与阿绫均为虚构角色。像素地图、角色、物品图标和音效由项目本地绘制与合成。

当前版本为 **1.0.2 正式版**，版本创建人为 **新雅科协**。现场共创以 1.0.0 正式版为起点，本版新增由 **OY** 共创的「耕耘收获」食物机制。

## 开席

Windows 上双击 **开始游戏.cmd**。装有 Node.js 18 或更高版本时，启动器会在本机打开游戏，请在游玩期间保留启动窗口。也可以把整个文件夹复制到另一台电脑，用浏览器直接打开 **index.html** 离线游玩。

右上角的 **版本更新** 只在点击时从 GitHub 拉取。现场电脑须装好 Git 和 Node.js，从 Git 仓库的 `codex/winter-solstice` 分支运行 **开始游戏.cmd**，并能访问该分支配置的同名远程上游。启动和游玩均无需联网。拉到新内容后可打完本局再点「进入新版」。如果启动器本身有更新，请按页面提示重开启动窗口。

按钮执行 `git pull --ff-only --no-rebase --no-autostash`。有冲突的本地改动或已分叉的历史会使拉取停止，工作人员可在启动窗口查看 Git 的具体提示。直接打开网页或使用没有 Git 历史的文件夹也能玩，更新功能需从克隆的仓库启动。

在准备画面选择单人或双人合作，点「换角色」决定 1P 的角色，再点「开始游戏」。右上角可以查看玩法、开启音效或切换全屏。

| 玩家 | 移动 | 主动技能 |
| --- | --- | --- |
| 1P | W / A / S / D | 空格 |
| 2P | 方向键 | Enter |

单人也可用方向键移动。Esc 暂停或继续，切走窗口会自动暂停。暂停后可返回准备画面更换模式，结算后可直接再开一席。

## 一局怎么玩

- 限时 4 分钟。世界比视口大，镜头会跟着角色滚动。走到摊位正前方的金色标记取菜，靠近任意一张餐桌即可上菜。每人可拿一份，双人可以同时携带不同的菜。
- 饺子开局可取，汤圆和桂花冬酿自然备好分别需要 55 秒、215 秒。中央会场、东南扩建区和西北扩建区各有三条柴火路线。每捆让所有在煮的菜提前 3 秒，拾取后 5 秒在同一路线另选一处刷新。
- 参观孝昌农场时，每位玩家每局可点击自己的领取按钮，获得一份食物道具「耕耘收获」。它单独携带，可与菜品同时运送。带到任一仍在备餐的摊位取菜点会自动消耗，让该摊位的剩余备餐时间减少 20 秒，最少为零；其他摊位不受影响。已经出锅的摊位和餐桌不会消耗它，也不计入三道菜的开席清单。双人时各自领取、各自运送，重新开局会重置领取次数。
- 进入寒风的浅蓝色区域会让移速降至 25%，持续 2.6 秒，触发后有短暂的重复碰撞保护。小衡可加倍疾行 3 秒，冷却 9 秒。阿绫可为自己和发动时附近的队友挡风 5 秒，冷却 12 秒。
- 第 38、108、178 秒触发「冬灯初上」，持续 20 秒。灯火亮起时寒风暂歇，全员移速提升 30%。右侧显示下次触发或效果剩余时间。
- 雅集、此处存疑、Stella Talk 在三个片区各有一处入口，拾取任一种可让所有在煮的菜提前 5 秒。同一种彩蛋的三个入口共用 95 秒刷新时间，其他种类可继续拾取。此处存疑还会短暂加速角色。阅读彩蛋时外场暂停。
- 沿汤圆摊向东可到冬至论道，沿东侧餐桌向南可到孝昌农场，无用剧场位于新街东段。靠近门前台阶即可参观。室内与田间画面有独立的 45 秒参观时间，点击「返回会场」或按 Esc 可提前离开。参观时两名玩家、锅中菜品、道具刷新与开席时钟一同暂停。
- 从西侧餐桌向北，过摊位街后沿石路走到北街，就是「心智探秘」的大教室。会场东南角尽头还有一间 meixx办公室，推门可见红色人物画像和办公桌上的显示器；不过 mcq 会拉着你聊天——拜访会让在煮的菜出餐时间增加 10 秒。
- 接近地图边缘时会看到「前面的区域，以后再来探索吧」，角色会停在边界以内。
- 三份物品全部上桌立即获胜，超时则打烊。获胜后点「自由探索」可留在本局，继续逛地图、拾彩蛋和参观地点。探索不限时，寒风停歇；按 Esc 可以暂停探索或返回准备画面。
- 右上角有悬浮小地图，金框实时圈出镜头视野；菱形是菜品（金色可取、灰色备餐、绿色已上桌），方块是餐桌，火焰是柴火，星光是彩蛋，小房子是可参观地点，蓝点是寒风，带圈色点是玩家。单击小地图展开全图标识视野（只显示标识的相对位置，不显示真实地图），再单击收回。

## 共创改哪里

| 内容 | 文件 | 可改的内容 |
| --- | --- | --- |
| 角色 | `js/content/characters.js` | 名称、身份、像素形象、绑定技能、配色 |
| 技能 | `js/content/skills.js` | 冷却、持续效果、发动函数 |
| 开席物品 | `js/content/items.js` | 取菜坐标、标牌位置、图标、出锅时间 |
| 随机彩蛋 | `js/content/eastereggs.js` | 候选位置、刷新时间、图片、文案、备餐加速 |
| 交互地点 | `js/content/venues.js`、`js/art/venues.js` | 门口坐标、参观时间、场景插画 |
| 障碍 | `js/content/obstacles.js` | 寒风巡游轨迹、触发效果（减速/击退/自定义） |
| 冬至事件 | `js/content/events.js` | 触发时刻、时长、临时规则 |
| 任务目标 | `js/content/objectives.js` | 完成条件、胜负结算 |
| 关卡参数 | `js/content/level.js` | 局长、速度、出生点、餐桌、碰撞区域 |
| 加速道具 | `js/content/firewood.js` | 柴火路线、道具生成和统一的备餐加速逻辑 |
| 农场食物 | `js/content/harvest.js` | 耕耘收获的领取、单独携带与目标摊位加速 |
| 小地图 | `js/art/minimap.js` | 悬浮位置、标识符号与颜色、展开尺寸、全图标签 |

地图大小是 1856 × 1044，左上角的世界坐标为（−416，−144），视口画布是 512 × 312，相机自动跟随玩家。取菜点、彩蛋点应放在可走到的地面上。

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

**加一个随机彩蛋。** 在 `js/content/eastereggs.js` 的道具列表追加定义。`routes` 中每组坐标生成一个可拾取的入口，同一条定义的入口共享刷新时间。也可用 `spots` 设置单个入口的候选点。

```js
{...defaults, id:"winterNote", name:"冬夜笔记", routes:[central,south,north], image:"assets/note.png",
 lines:["你拾起了一页留在雪地上的笔记。"]}
```

**加一个固定彩蛋。** 原有的固定位置接口也可以使用：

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

农场食物机制的自动检查可运行 `node tests/harvest.cjs`，无需安装额外依赖。以下现场试玩仍需实际操作确认。

1. 刷新后切换两种模式及角色，打开、关闭玩法说明，确认进度从零开始。
2. 单人实际取菜、送菜到不同餐桌，再用双人分别移动、同时携带、交付，检查共享清单。
3. 尝试连续按技能键，观察冷却和恢复；让两人靠近施放暖灯，并碰一次寒风。
4. 等待时令开始及结束，检查效果和倒计时。暂停、切走窗口，确认时间及冷却冻结，回来可以继续。
5. 走近每一处彩蛋，确认弹窗图文正确、关闭后游戏继续；`once` 彩蛋离开再走近不会重复触发。
6. 跑一次胜利和超时失败，两种结算均能重新开始。确认拾柴、时令、彩蛋和携带状态已重置。
7. 把新机制设为关闭，再跑一次基础目标。投放前检查会场投屏的清晰度及现场键盘的多人组合键。

## 活动参考

- 心智探秘的大教室参考了同学在后排听课、与老师交流的课堂氛围。场景中的线段演示与冬至见闻为游戏原创。[教师访谈](https://mp.weixin.qq.com/s/Q3c0Wy8EgXPuI6dfyj-2gg) · [课堂报道](https://mp.weixin.qq.com/s/xe8goaDMmtnmA-XQa1LaOw)

- Stella Talk 本科生学术沙龙的活动背景。[活动回顾](https://mp.weixin.qq.com/s/b1zvOMBRCTfJ-0G8gEl73g) · [活动预告](https://mp.weixin.qq.com/s/Nk5JGYjilfWRUbz_o6-cEQ)
- 冬至论道场景参考科创海报展中的创意小巷和贴纸。[年度科创海报展](https://mp.weixin.qq.com/s/v_pfsbb7F7rcytYJmAEJvw?scene=1&click_id=752700098)
- 无用剧场的观影与同伴交流氛围。[活动推送](https://mp.weixin.qq.com/s/YpnBy2dPJuqKAeOodk5FCg)
- 孝昌农场场景参考高岗村丘陵与下田插秧实践。[孝昌乡村振兴项目](https://mp.weixin.qq.com/s/MPXDUjFPDR6Kaziyh-bH5w)

## 更新到 GitHub

每次发布时，在 `js/namespace.js` 更新 `Feast.release` 中的版本号和版本创建人，并在[更新记录.md](更新记录.md)追加对应条目。

在 Windows 上改完活动文件后，双击 **更新到GitHub.cmd**。脚本会提交目录里未被 Git 忽略的新增、修改和删除，再推送到当前分支跟踪的远程仓库。没有新改动时也会尝试推送，方便重试上次未成功的上传。

在另一台电脑上使用时，先安装 Git，配置有仓库写权限的 GitHub 账号，并克隆 `codex/winter-solstice` 分支。提交前把不应上传的本地文件移出项目目录，或加入 `.gitignore`。

如果 GitHub 提示远程分支已有新提交，在活动目录里运行 `git pull --rebase`，处理 Git 提示的冲突后，再双击更新脚本。

[在 GitHub 查看活动分支](https://github.com/xshi6074-cmd/winter_soup/tree/codex/winter-solstice)
