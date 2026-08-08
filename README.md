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

图片和 HTML 预览属于本地生成产物，不提交到 Git。

## 自动排版

在项目根目录运行：

```bash
node scripts/format-wechat.mjs \
  'articles/2026-08-08/照顾父母最累的不是端茶送水/article.md' \
  'articles/2026-08-08/照顾父母最累的不是端茶送水/preview.html'
```

浏览器打开生成的 `preview.html`，复制正文到微信公众号编辑器，再单独上传封面和未随复制内容带入的图片。

## 日常流程

1. 把对标文章放入 `references/articles/`。
2. 写作前按 Skill 完成用户画像、事实核验和风险检查。
3. 在 `articles/YYYY-MM-DD/文章标题/` 下保存 `article.md`。
4. 把封面和正文图放入同目录的 `images/`。
5. 运行 Node 脚本生成本地排版预览。

详细规范见 [每日工作流](docs/daily-workflow.md) 和 [写作 Skill](skills/write-senior-emotion-wechat/SKILL.md)。
