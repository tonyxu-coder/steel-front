# 钢铁战线

当前版本是一个纯前端试玩站，适合先部署成可分享网址的浏览器版。

## 现在已经能做什么

- 浏览器直接打开
- 本地双人对战
- 单人 AI 对战
- 首页支持一键开局和预设试玩入口
- 通过 URL 直接进入指定试玩配置

示例参数：

- `screen=home|decks|intel|battle`
- `mode=pve|pvp`
- `p1=north_armor_push`
- `p2=red_blitz_rush`
- `autostart=1`

示例：

```text
https://your-domain.example/kards-lite/?screen=battle&mode=pve&p1=north_armor_push&p2=red_blitz_rush&autostart=1
```

## 本地运行

```bash
cd kards-lite
python3 -m http.server 8766
```

然后打开 `http://127.0.0.1:8766`。

## 推荐的 4 小时上线目标

1. 先把当前纯前端版部署到一个静态站点
2. 确保首页、卡组页、AI 对战在手机浏览器能正常打开
3. 用分享链接把同学直接送进 AI 试玩
4. 收集试玩反馈，再决定是否进入真正联网对战

## 适合的部署方式

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

### Vercel 最快上线

仓库根目录已经补了 `vercel.json`。

如果你把代码推到 GitHub：

1. 登录 Vercel
2. Import 这个仓库
3. 不用写构建命令
4. 保持 Root Directory 为仓库根目录
5. 部署后直接访问域名

配置已经把站点入口重写到 `kards-lite/`，所以打开根域名就会进游戏站。

### Netlify 也可以

仓库根目录已经补了 `netlify.toml`。

如果你用 Netlify：

1. 导入仓库
2. 不用写 build command
3. Publish directory 用默认配置即可
4. 部署后直接访问生成域名

### 上线后推荐发的链接

默认试玩链接：

```text
https://你的域名/?screen=battle&mode=pve&p1=north_armor_push&p2=red_blitz_rush&autostart=1
```

如果你想给同学一个更像主页的入口，就直接发根域名；
如果你想让他们一点开就直接开打，就发上面这个链接。

这个阶段不建议先做实时联网对战。先把“能打开、能试玩、能转发”打通，才是最快的上线路径。
