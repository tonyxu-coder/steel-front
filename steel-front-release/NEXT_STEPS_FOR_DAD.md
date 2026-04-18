# 钢铁战线上传与发布（极简版）

已准备好的内容：
- 发布目录：`/Users/patpat/Desktop/steel-front-release`
- 上传压缩包：`/Users/patpat/Desktop/steel-front-release-upload.zip`
- GitHub 仓库：`https://github.com/tonyxu-coder/steel-front`

## 方案 A：网页上传（最适合不会命令行）

1. 登录 GitHub，打开仓库：
   `https://github.com/tonyxu-coder/steel-front`
2. 如果仓库是空的，点 `uploading an existing file`
3. 把 `steel-front-release-upload.zip` 解压
4. 把解压后的文件全部拖进 GitHub 页面
5. 点击页面底部 `Commit changes`

应能看到这些文件：
- `index.html`
- `app.js`
- `styles.css`
- `README.md`
- `manifest.webmanifest`
- `vercel.json`
- `netlify.toml`
- `.gitignore`

## 方案 B：Vercel 发布

1. 登录 `https://vercel.com`
2. 选择 `Continue with GitHub`
3. 点 `Add New` -> `Project`
4. 选择仓库 `steel-front`
5. 直接部署

部署成功后，会得到一个网址。

推荐直接试玩链接格式：
`https://你的域名/?screen=battle&mode=pve&p1=north_armor_push&p2=red_blitz_rush&autostart=1`
