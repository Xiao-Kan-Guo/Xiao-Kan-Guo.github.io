# 郭肖侃 · 个人学术主页

`Xiao-Kan-Guo.github.io` 的网站源码。页面以纯静态 HTML、CSS 与少量原生 JavaScript 构建，不依赖 Jekyll、Node.js 或任何构建工具，可直接由 GitHub Pages 发布。

首页内容依据 `C:\Users\kanku\OneDrive\CV\ZZZ CV.tex` 及其导出的 PDF 整理，包含研究兴趣、22 篇期刊论文、12 篇预印本、2 篇学位论文、8 门课程、4 份公开讲义、工作与教育经历、学术服务及学术报告。

## 本地预览

在仓库目录运行：

```powershell
python -m http.server 8000
```

然后用浏览器打开 <http://localhost:8000/>。

## 文件结构

```text
.
├── index.html                    # 单页主页的全部内容
├── 404.html                      # 自定义 404 页
├── robots.txt / sitemap.xml      # 搜索引擎配置
├── .nojekyll                     # 跳过 GitHub Pages 的 Jekyll 构建
├── assets/
│   ├── css/style.css             # 全站样式、响应式与打印样式
│   ├── js/main.js                # 导航、筛选搜索、滚动显现、复制邮箱
│   └── images/                   # 肖像、站点图标、社交预览封面
└── files/
    └── Xiao-Kan-Guo-CV.pdf       # 可供下载的个人简历
```

## 如何更新

- **个人信息、经历、课程、报告**：直接编辑 `index.html` 中对应章节。
- **论文**：在 `#pub-list` 内新增或修改 `<article class="pub-item" data-type="journal|preprint|thesis">`。页面加载时会自动统计筛选按钮中的数量；首页顶部的三个总数与章节说明中的数字需手动同步。
- **简历 PDF**：用新版文件覆盖 `files/Xiao-Kan-Guo-CV.pdf`。
- **肖像**：替换 `assets/images/portrait.jpg`（900×1202）与 `portrait-sm.jpg`（450×601），并同步 `assets/images/og-cover.jpg`。
- **配色与字体**：修改 `assets/css/style.css` 顶部的 CSS 自定义属性即可。

## 链接说明

- 期刊论文的 DOI 已通过 Crossref 核对；标题与作者顺序按 CV 保留，通讯作者以 `*` 标注。
- 预印本链接指向对应 arXiv 摘要页；`Editor's Pick` 标注保留自 CV。
- 公开讲义链接指向 CV 中给出的 ResearchGate 地址。

## 部署

在仓库 **Settings → Pages** 中将来源设为 **Deploy from a branch**，选择 `master` 分支与 `/(root)` 目录，保存后即可发布至 <https://xiao-kan-guo.github.io/>。

公开页面仅展示学术与职业信息、办公地址及学术联系方式；CV 中的出生日期、电话、民族、政治面貌、籍贯及推荐人个人信息未在网页上公开。
