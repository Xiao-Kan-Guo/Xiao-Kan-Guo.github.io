# 郭肖侃 · 个人学术主页（简洁版）

这是 [xiao-kan-guo.github.io](https://xiao-kan-guo.github.io/) 的网站源码，使用 Academic Pages（Minimal Mistakes）主题，保持原来的简洁学术主页版式。

页面内容依据 `C:\Users\kanku\OneDrive\CV\ZZZ CV.tex` 及其导出的 PDF 整理：

- 首页：个人简介、研究兴趣与联系方式
- Publications：22 篇期刊论文、12 篇预印本、2 篇学位论文
- Teaching：8 门课程与 4 份公开讲义
- Other Writings：其他写作（含小说）
- CV：完整学术履历及 PDF 下载

## 本地预览

需要 Ruby、Bundler 和 Jekyll：

```powershell
bundle install
bundle exec jekyll serve
```

然后打开 <http://localhost:4000/>。

## 文件说明

- `_config.yml`：站点标题、作者资料、社交链接与主题设置
- `_data/navigation.yml`：顶部导航
- `_pages/about.md`：首页
- `_pages/publications.md`：论文与预印本列表
- `_pages/teaching.md`：教学与讲义
- `_pages/Other_Writings.md`：其他写作
- `_pages/cv.md`：完整履历
- `files/Xiao-Kan-Guo-CV.pdf`：可下载的简历 PDF
- `images/guo.jpg`：首页头像
- `assets/`、`_sass/`、`_includes/`、`_layouts/`：Academic Pages 主题资源

## 发布

推送到 `master` 分支后由 GitHub Pages 自动构建。不要添加 `.nojekyll`，否则该主题的 `_pages` 等目录不会被 Jekyll 处理。

页面只公开学术与职业信息、办公地址及学术联系方式；CV 中的出生日期、电话、民族、政治面貌、籍贯与推荐人信息未在网页上公开。
