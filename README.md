# Jason Shang · 尚家璇

首页视觉和交互改编自 [Duong Phu Dong 的 Brutalist Portfolio](https://github.com/DongDuong2001/brutalist-portfolio-dong/tree/5a34e79f8c4c3db82e3e843c51ae3090cd37cf32)，沿用其黑红网格、档案式首屏、切角组件和斜纹分隔线。保留 [Techfolio](https://github.com/brittnebaila/techfolio) 的 Next.js App Router、项目数据模型及静态详情路由。两份上游 MIT 版权声明均见 LICENSE。个人资料、插画和简历为本网站专用内容。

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
| app/page.tsx | 首页 `/`，单屏展示全栈工程师介绍和工作入口 |
| app/features.json | 项目栏目暂时关闭。将 `projectsEnabled` 改为 `true` 并重新构建，可恢复导航、项目列表和详情页。 |
| app/work/page.tsx | 工作页 `/work/`，展示工作与实习经历 |
| app/projects/page.tsx | 项目页 `/projects/`，展示精选项目并链接到详情页 |
| app/profile.ts | 联系方式、年龄、工作与实习经历、技能、教育和荣誉 |
| app/projects/project-data.ts | 项目列表与详情，visible 设为 false 可以隐藏某项 |
| app/ui.tsx | 主题、导航、生活相册、联系窗口与头像交互 |
| public/album/ | 首页的 FINCH 和 JEFF 分别打开相册前两张照片。用自己的 WebP 照片替换 life.webp 和 pet.webp，在 app/ui.tsx 的 photos 里更新图片说明或追加照片，然后重新构建。 |
| public/companies/ | 工作页标志由 app/profile.ts 中每条经历的 logo 字段指定，随明暗主题呈现单色。 |
| public/avatar-placeholder.svg | 首页临时头像。换照片时将正方形图片放在 public 下，修改 app/ui.tsx 中 Portrait 的图片路径和替代文本，并同步修改头像测试。 |
| public/ | 站内插画与 resume.pdf |
| scripts/sync-cv.mjs | 根据网站资料生成打印稿 resume.html 和黑白预览数据 references/cv.js |
| scripts/print-cv.mjs | 用本机 Chrome 将打印稿导出为 public/resume.pdf |

相册暂用 Unsplash 的[湖畔风景](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)和[猫咪](https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba)作为示例，遵循 [Unsplash License](https://unsplash.com/license)。

工作页标志取自 [CSDN](https://csdnimg.cn/release/cmsfe/public/img/lazyLogo2.1882d7f4.png)、[中国科学院大学招生信息网](https://admission.ucas.ac.cn/stylelib/index_img/logo_01.png)、[美的](https://cn-res.midea.com/etc.clientlibs/mideacn-aem/clientlibs/clientlib-site/resources/img/common/favicon.ico)和[牛卡福](https://nucarf.com/favicon.ico)。研究所一项使用中国科学院大学校徽。

## 简历与黑白预览

- 改动简历后先运行 `npm run resume` 更新 PDF，再运行 `npm run build` 更新静态站。构建时会同步生成打印稿和黑白预览数据。
- 黑白版使用 `python3 -m http.server 4318 --bind 127.0.0.1 --directory references` 启动，在 http://127.0.0.1:4318/jason.html 查看。主站需同时运行以提供插画、详情和简历。
- 主站和黑白版均保留手机号、邮箱和年龄。年龄在 app/profile.ts 中手动维护。Word 原件不放入公开目录。
- 两站同时启动后可使用 `CHECK_PREVIEW=1 npm run test:browser` 检查两版的履历与移动布局。

浏览器回归测试需要本机安装 Chrome，预览启动后执行 `npm run test:browser`。使用 `UPDATE_PREVIEW=1 npm run test:browser` 可同时更新桌面和手机截图。
