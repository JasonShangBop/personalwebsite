# Jason Shang · 尚家璇

基于 [Techfolio](https://github.com/brittnebaila/techfolio) 的中文个人网站，沿用其 Next.js App Router、项目数据模型及静态详情路由，保留上游 MIT 许可证。个人资料、插画和简历为本网站专用内容。

## 本地运行

使用 Node.js 22.22 或更高版本。首次安装运行 `npm ci`，开发使用 `npm run dev`。

- `npm test` 校验项目数据、路由与下载资源。
- `npm run lint` 运行 ESLint。
- `npm run build` 导出静态站到 `out/`。
- `npm start` 用 Python 3 在 http://127.0.0.1:4317/ 预览已构建的网站。开发中的页面修改需重新构建才会出现在此预览。
- 发布时将 `out/` 的内容放到支持目录索引的静态站点根目录。

## 内容维护

| 文件 | 用途 |
| --- | --- |
| app/page.tsx | 首屏、工作经历、教育与研究成果的展示 |
| app/profile.ts | 联系方式、年龄、工作与实习经历、技能、教育和荣誉 |
| app/projects/project-data.ts | 项目列表与详情，visible 设为 false 可以隐藏某项 |
| app/ui.tsx | 主题、导航、联系窗口、相册与技能键盘 |
| public/ | 站内插画与 resume.pdf |
| scripts/sync-cv.mjs | 根据网站资料生成打印稿 resume.html 和黑白预览数据 references/cv.js |
| scripts/print-cv.mjs | 用本机 Chrome 将打印稿导出为 public/resume.pdf |

## 简历与黑白预览

- 改动简历后先运行 `npm run resume` 更新 PDF，再运行 `npm run build` 更新静态站。构建时会同步生成打印稿和黑白预览数据。
- 黑白版使用 `python3 -m http.server 4318 --bind 127.0.0.1 --directory references` 启动，在 http://127.0.0.1:4318/jason.html 查看。主站需同时运行以提供插画、详情和简历。
- 主站和黑白版均保留手机号、邮箱和年龄。年龄在 app/profile.ts 中手动维护。Word 原件不放入公开目录。
- 两站同时启动后可使用 `CHECK_PREVIEW=1 npm run test:browser` 检查两版的履历与移动布局。

浏览器回归测试需要本机安装 Chrome，预览启动后执行 `npm run test:browser`。使用 `UPDATE_PREVIEW=1 npm run test:browser` 可同时更新桌面和手机截图。
