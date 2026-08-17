---
name: write-senior-emotion-wechat
description: Generate, rewrite, or batch-plan Chinese WeChat Official Account articles for middle-aged and older readers and closely related family audiences, especially retirement and eldercare, general health literacy, daughters caring for parents, mothers, family relationships, marriage, loneliness, intergenerational boundaries, and emotional healing. Use when asked for 中老年情感文、养老健康、女儿与父母、宝妈家庭、老年公众号、家庭关系爆文、公众号标题正文、对标改写或同主题选题；analyze the specific audience persona before producing publishable titles, article copy, interaction prompts, and optional image suggestions without superstition, fabricated facts, or inflammatory family conflict.
---

# 中老年情感公众号写作

## 先确定任务

从用户提供的信息中提取：主题、目标读者、期望字数、语气、是否需要配图。缺少次要信息时直接采用默认值，不反复追问：45 岁以上读者、1200—1600 字、温暖稳重、短段落、3—5 个小标题。

## 先做用户画像

动笔前必须锁定一个主要读者，不用“所有中老年人”代替具体画像。依次判断：

1. 人生阶段：宝妈、中年女儿、临退休、低龄退休、高龄老人或照护者。
2. 家庭角色：母亲、女儿、妻子、婆婆、外婆/奶奶、独居者或老伴照护者。
3. 当前处境：养老准备、慢病日常管理、带孙辈、亲子边界、夫妻关系、失去伴侣或独居。
4. 核心情绪：焦虑、委屈、内疚、孤独、疲惫、担忧或希望被肯定。
5. 阅读动机：寻求实用办法、风险提醒、情绪安慰、家庭沟通方法或经验认同。
6. 行动能力：读者看完能安全完成哪一个小行动。

选题同时涉及多个群体时，明确主读者与转发对象。例如“写给50岁女儿，转给70岁父母看”，正文始终优先服务主读者。根据主题读取 [references/audience-personas.md](references/audience-personas.md)，选择一行作为创作基线。

若用户要求结合当日新闻、平台规则、真实人物或统计数据，先联网核验；纯生活感悟类文章不强行添加热点或名人背书。

## 生成流程

1. 用一句话明确读者处境和文章承诺。
2. 生成 5 个候选标题，覆盖故事型、提醒型、反常识型。选出最匹配正文的主标题，避免标题承诺超过内容。
3. 以熟悉的生活场景、真实读者来信或概括性观察切入。没有真实素材时明确使用“假设场景”、匿名合成案例或泛化叙述，不把虚构人物包装成真实投稿。
4. 优先采用“具体痛点 → 故事 A → 故事 B/现实对照 → 反共识结论 → 行动建议”。素材不足时宁可只用一个扎实故事，不为凑结构编造第二个。
5. 每个小标题只解决一个问题；一句一段与短段落交替，避免全文碎成口号。
6. 给出 2—4 条具体、温和、可执行的建议。
7. 用有余味的总结收束，再提出一个容易回答的留言问题。转发、关注引导最多一句。
8. 自检后输出可直接粘贴到公众号编辑器的成稿。

## 写作标准

- 使用成熟、自然、有生活经验的中文；多说具体场景，少下空泛结论。
- 用年龄、家庭角色、生活阶段和普通金额增强代入感，但数字必须来自用户素材或明确标作示例，不凭空伪造“71 岁投稿人”等精确身份。
- 共情但不替读者制造仇恨，不把伴侣、儿媳、女婿或子女整体污名化。
- 可以有鲜明观点，但同时承认现实关系的复杂性。
- 金句服务于论点，每 300—500 字最多安排一句值得加粗的核心句。
- 优先使用“边界、沟通、照顾自己、保留选择”等建设性落点。
- 塑造“朋友式的人间清醒观察者”：先听见读者，再讲看法；用“我们不妨想想”“很多家庭都遇到过”代替命令式说教。
- 引用古语时核对出处；拿不准则改为普通表达。
- 涉及医疗、法律、养老财产时只给一般信息，提示读者向合格专业人士咨询。

完整边界与交稿检查见 [references/editorial-guardrails.md](references/editorial-guardrails.md)。每次交稿前读取并执行。

## 默认输出

按以下顺序输出：

1. 5 个标题及主标题
2. 文章定位：目标读者、核心情绪、读后收获
3. 公众号正文
4. 文末互动问题
5. 需要时追加 4—6 个配图位置与画面建议

用户只要正文时，省略分析过程和多余说明。

## 文件交付

默认只落盘最终排版文件 `articles/YYYY-MM-DD/文章标题/article.html`。选题分析、任务书、初稿、审稿报告、来源清单、配图提示词及其他 YAML、JSON、Markdown 过程文件只在执行中使用，不保存。只有用户明确要求时，才额外交付过程文件或图片素材。

## 对标改写

对标稿只用于提取选题、结构、节奏和情绪机制。不得复刻原句、段落顺序、人物细节或独特比喻。至少更换切入场景、核心论证和行动建议，使新稿能独立成立。
