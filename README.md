# WeChatOA Generator

“岁月家事”微信公众号的内容生产工作区，面向中老年读者及其家庭，聚焦养老、健康常识和家庭关系。

## 目录

```text
articles/    按日期保存文章；每篇文章拥有独立目录
docs/        运营流程与项目说明
references/  对标文章及本地参考素材
scripts/     Markdown 排版工具
skills/      中老年公众号写作 Skill
```

仓库只提交每篇文章的最终 `article.html`。Markdown 初稿、审稿记录、提示词、配置、图片和其他过程文件均保留在本地，不提交到 Git。

## 自动排版

在项目根目录运行：

```bash
node scripts/format-wechat.mjs \
  'articles/2026-08-08/照顾父母最累的不是端茶送水/article.md' \
  'articles/2026-08-08/照顾父母最累的不是端茶送水/article.html'
```

浏览器打开生成的 `article.html`，复制正文到微信公众号编辑器，再单独上传封面和未随复制内容带入的图片。

## 日常流程

1. 把对标文章放入 `references/articles/`。
2. 写作前按 Skill 完成用户画像、事实核验和风险检查。
3. 在本地完成写作、审稿、配图和排版过程。
4. 在 `articles/YYYY-MM-DD/文章标题/` 下生成唯一交付物 `article.html`。
5. Git 只提交 `article.html`；其他过程文件不提交。

详细规范见 [每日工作流](docs/daily-workflow.md) 和 [写作 Skill](skills/write-senior-emotion-wechat/SKILL.md)。
