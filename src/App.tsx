import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, Lock, Link2Off, Plus, Bookmark, FileText, Wand2, Shuffle, UploadCloud, Menu, Search, FilePlus, Clock, Folder, Settings, User, X, LayoutGrid, List, ArrowLeft, Check, MoreHorizontal, ExternalLink, Zap, Youtube, CheckCircle2, SlidersHorizontal, Pencil, Globe } from 'lucide-react';
import { SiXiaohongshu, SiBilibili, SiTiktok, SiX, SiWechat } from 'react-icons/si';
import { motion, AnimatePresence } from 'motion/react';

const PLATFORMS = [
  { id: 'xhs', name: '小红书', desc: '收藏 / 赞过', icon: '/icons/xiaohongshu.png' },
  { id: 'zhihu', name: '知乎', desc: '收藏夹', icon: '/icons/zhihu.png' },
  { id: 'jike', name: '即刻', desc: '点赞 / 收藏', icon: '/icons/jike.png' },
  { id: 'bilibili', name: '哔哩哔哩', desc: '稍后再看 / 收藏', icon: '/icons/bilibili.png' },
  { id: 'douyin', name: '抖音', desc: '喜欢 / 收藏', icon: '/icons/douyin.png' },
  { id: 'twitter', name: 'X (Twitter)', desc: 'Bookmarks', icon: '/icons/X.png' },
  { id: 'google', name: 'Google', desc: 'Saved Links', icon: '/icons/google.png' },
];

// --- Views ---
type ViewState = 'onboarding' | 'loading' | 'dashboard' | 'editor';

// --- Mock Data for Dashboard ---
const CATEGORIES = [
  { id: 'pm', name: '产品经理' },
  { id: 'ai', name: 'AI人工智能' },
  { id: 'cooking', name: '做饭美食' },
  { id: 'design', name: '设计/美术' },
  { id: 'read', name: '阅读思考' },
  { id: 'uncategorized', name: '待分类' },
];

const PLATFORM_TAGS: Record<string, { name: string, icon?: string }> = {
  xhs: { name: '小红书', icon: '/icons/xiaohongshu.png' },
  zhihu: { name: '知乎', icon: '/icons/zhihu.png' },
  jike: { name: '即刻', icon: '/icons/jike.png' },
  bilibili: { name: '哔哩哔哩', icon: '/icons/bilibili.png' },
  wechat: { name: '微信读书', icon: '/icons/weixindushu.png' },
  douyin: { name: '抖音', icon: '/icons/douyin.png' },
  twitter: { name: 'X', icon: '/icons/X.png' },
  google: { name: 'Google', icon: '/icons/google.png' },
  github: { name: 'Github', icon: '/icons/github.png' },
};

const MOCK_CARDS_DATA = [
  {
    id: '1',
    platform: 'github',
    title: '用户在想什么？',
    category: 'pm',
    image: '/images/pm1.jpg',
    link: 'https://github.com/wulujia/growing-in-cracks/blob/main/book/pitch.md',
    tags: ['用户在想什么'],
    summary: ' —— 丰田生产方式 The map is not the territory. 地图不是真实的领土',
    originalText: `用户在想什么？

---

# 现场

> 现地现物。
>
> —— 丰田生产方式
>
> The map is not the territory.
> 地图不是真实的领土。
>
> —— 阿尔弗雷德·科日布斯基

坐在办公室里，想不出好产品。

有一次拜访阳志平老师，聊了两个小时，我记下了将近三十个信息点。他提到知识星球信息密度低，建议引入分类。他建议有个带仪式感的“实名”过程，让用户更对自己的内容负责。他建议做外链监测，截图分发出去、访问量激增时，要有机制发现。

短短两个小时，信息点够足。这些东西，坐在办公室里想不出来。

后来阳老师又反馈：知识星球缺乏“仅自己可见”的功能。他说，我想把星球当朋友圈用，很多吐槽事后不得不删掉，很不方便。他的真实场景是：想拉朋友一家人来看星球，但吐槽朋友的那条，要不要屏蔽？

这个反馈让我们重新思考产品的默认假设。我们原来的逻辑是：所有信息在所有时间呈现给所有人。但这不符合人性。

创意是从一次次跟客户接触中长出来的。到现场去，和用户在一起，弄脏手。

## 为什么要在现场

Paul Graham 说 Do things that Don't Scale。早期创业公司应该做那些难以规模化的事情：一对一的精细化服务、手工制作产品、根据客户反馈定制化改进。忽视短期的效率，重视长期的影响。

为什么要做这些低效的事？因为只有在现场，才能看到真实的用户、真实的场景、真实的痛点。数据会骗人，用户嘴上说的会骗人，但你亲眼看到用户怎么用产品，看到他们皱眉、犹豫、放弃，这些不会骗人。

找真正的用户聊。不是一两个，是十个八个，甚至三十个五十个。给他们看原型，看他们怎么用。观察他们用不用。如果不用，问他们：是不是真的遇到问题？想不想解决？为什么现在不满足？然后再给原型，循环。

遇到问题，解决问题。解决问题之余，想想这件事是不是应该在产品上做点什么。

## 怎么到现场

### 主动找用户

知识星球有个传统：星主交流会。同事 Liurong 开始办起来的，到各个城市和星主们交流，组织 10 位左右的星主聚会讨论。2023 年北京的一场交流会，十几位星主分享运营心得，光笔记就记了十几页。

古典老师在会上分享了用户访谈的 5 个问题：你在什么情况下买的？买的时候关注什么？不买我们你会买什么？购前体验如何？购后感受如何？

他说，团队会议上，没有用户访谈，你就闭嘴，你代表不了任何人。用户的心智是客观事实，你的想法是妄念。

还有一种形式：星主吐槽会。邀请一位星主提意见，一群同事围着一位星主服务和沟通。

同事去开交流会时发现，提问的方式很重要。原来比较官方的问法是“请问您对知识星球的功能迭代有什么建议”，改进后接地气的问法是“你觉得知识星球最难用、最该吐槽的功能是啥”。前者让星主陷入停顿，气氛变得有“汇报感”；后者能更快切入真实场景。

参加用户组织的活动也是好机会。例如参加生财有术等大社群组织的用户线下会。不是带着产品介绍去的，而是带着耳朵去的。

我们对忠实用户——比如购买了多个星球、购买多年的用户——此前没太关注他们的体验。之前我的理解是，我们服务星主，星主服务用户。这部分我们也在尝试，比如组织用户交流会。

### 让用户找到你

我有公开的微信公众号、小红书、视频号。我的邮箱也是公开的：wulujia@gmail.com。用户的反馈，总有一部分会流到我这里来。

Build in Public，公开构建产品，让用户看到我们在做什么。好处至少有下面这些：

- 反馈互动。产品还在早期阶段时，有用户愿意使用是很珍贵的，他们还愿意给反馈，是求也求不来的。有了真实用户的体感，可以帮我们纠偏。
- 保持动力。用户的互动，能帮助我们持续迭代。
- 获得支持。形成好的社区文化后，用户愿意为我们做宣传，写内容。

### 建立反馈机制

知识星球有客户支持团队和运营团队，都是服务星主的。反馈从各种渠道涌进来：知识星球内的私信、微信、企业微信、邮件、客服系统。渠道多，信息就散，需要有人汇总、分类、跟进。

NPS 是收集反馈的另一种方式。NPS 全称 Net Promoter Score，净推荐值，用来衡量用户忠诚度。做法很简单：问用户一个问题，“你有多大可能向朋友推荐这个产品？”让用户打 0 到 10 分。

9-10 分是推荐者，7-8 分是中性者，0-6 分是批评者。用推荐者的百分比减去批评者的百分比，就是 NPS 得分，范围从 -100 到 100。得分 70 以上算高分，50 到 70 是中等，低于 50 说明有问题要解决。

知识星球在 v5.0 版本上线一周后，收集到了 3461 份反馈。整体 NPS 达到 77.6，星主打分 82.8，用户 76.9。收到文字建议 400 多条。做了分类后，查看文件、搜索、功能缺失的问题比较凸显，那之后，我们优先解决了用户集中反馈的问题。

我们长期保留了 NPS 调研的做法，把它作为产品迭代改进的一项重要工具和观察指标。

NPS 有几个需要注意的偏差：刚上线时可能只有重度用户先更新看得到调查；不满意的用户流失严重，没机会填写问卷；不满意的用户可能直接不填。要知道沉默用户的看法，只能用其他手段收集他们的反馈，比如给奖励，一对一联系。

美篇的做法可以参考。他们的客服团队规模不小，无论是 App 还是小程序，客服入口都非常醒目。他们要求客服团队做两项工作：整理问题，整理改进建议。这些问题和建议会经过分类制作成表格邮件，推送给公司全员。只有将用户反馈在全员面前持续亮相，才能让全公司始终达成共识：我们应该怎么服务用户。

客服团队还要为每个问题“打标签”，收录进用户反馈场景系统。目前美篇后台明确分层的咨询场景超过 1600 个。无论公司哪个部门想了解用户相关的问题，都能从日常咨询数据中给出明确的评估量级。

## 在现场会遇到什么

到现场去，不全是好消息。用户的反馈可能让人不舒服，遇到的问题可能超出预期，有些困境没有标准答案。但正是这些不舒服的时刻，藏着产品改进的线索。

### 激烈的反馈

一次星主在群里反馈问题，言辞激烈。运营同事担心误导其他星主，将他移除群聊。星主更加生气，发文吐槽。

复盘这件事，有几个教训。

用事实说话，不猜测动机。是不是我们的产品设计有问题？这是我们可以判断的事实，不应该猜测用户是不是有其他动机。

我们是服务者，不是管理者。要慎用“移除群聊”这样的方式，群是为群友服务的，不是仅为知识星球服务的。

诚实透明是最好的沟通策略，这才能得到用户真心的反馈。跟进并解决问题，给反馈者提供后续的信息。

还有一些词不要说：白嫖、带节奏、话术。这类词带情绪，有动机揣测。

### 复杂的问题

一位星主反馈：他的私人手机号被泄露，一天收到四五百个电话。

过程中，4 位同事接了他的微信语音，总计沟通超过一小时。但信息始终没对称，没有看到用户除了抱怨之外的增量信息。

复盘这件事，教训有几条：

- 对重要客户的服务，要明确责任人。运营、客服都在群里，反而都觉得有别人处理了。
- 安抚情绪的同时要解决问题。不能光安抚情绪不解决问题，就算用户认为问题解决了，也应该搞清楚究竟是怎么回事。
- 要提升解决问题的技能。换位思考，如果你是他，能提供什么供我们验证？
- 要识别问题的重要性。一天电话响几百次，究竟是为什么？是产品漏洞？是恶意攻击？是同事失职？

这件事最终的问题是：用户在微信支付里留下了自己的私人号码作为客服电话，他不知道微信支付会将这个电话号码对外展现。搞清楚了原因，还要想想产品上能做点什么来避免类似问题。

### 自己犯的错

2024 年 9 月，知识星球上架了一个有问题的版本，错误地将“预审判断可能存在风险”的内容直接放进了回收站，并给用户推送“内容违规”的消息。客服和运营很快遇到了压力，他们找产品反馈了，产品决定在下一个版本回退。

一个多月后，我轮值做内容合规判断时才发现这个问题还在。紧急请同事处理，大概 20 分钟后停止了这个推送。

这个问题发现之后，就应该马上解决，一分钟都不应该多存在。把没被删除的内容放进回收站，然后告诉用户“已经被删除了，以后要注意你发布的内容”，多发一条这样的消息，就伤害一个用户。

如果不在现场，这个问题可能继续存在。客户痛了，就有概率是我们错了。

### 两难的诉求

生财有术团队很珍惜他们的长期用户，希望给五年以上客户一年免单，希望知识星球减免相应的手续费。统计下来，涉及数千人，会影响我们几十万的收入。

我们内部讨论了很久。几十万不是小数字，但生财有术是长期合作伙伴，他们的用户也是我们的用户。最后我们决定：还是爱客户多一些是对的。价值观里写了客户第一，而不是公司第一。价值观如果停留在嘴上，一点用都没有。只有真的遇到利益冲突的时候，才会遇到挣扎。

客户对我们提出来的要求，如果是他们遇到的问题，可能就是我们的机会。客户永远不满足，永远会有更多要求，这些要求是逼着我们往前的动力。

但“客户第一”不等于“客户说什么就给什么”。Amazon 对客户第一的定义是：领导者从客户出发，倒推。关键词是 start with the customer and work backwards（从客户出发，倒推工作），而不是 start with whatever the customer asks for（客户要什么就给什么）。

遇到两难诉求时，问两个问题：这真的是痛点吗？挖掘根本原因，而不是停留在表面要求。我们能否用更可持续的方式解决？既满足客户，又符合公司长期利益。

当结论确实是不能满足原始要求时，有三步沟通模型。先共情，重述痛点，确认理解到位。给出可行替代，阐明为什么当前方案不可持续，并展示替代路径。再承诺持续改进，说明会收集反馈、监控实际效果，保留后续迭代空间。

客户第一，是先把客户的根本需求放在决策起点，再找到对双方都可持续的解决方案。

## 从现场到产品

在现场遇到的问题，有时候不只是当下要解决的问题，也是产品改进的机会。

批量购买邀请链接，是为了解决视频号、抖音直播中卖星球问题而设计的。视频号、抖音里不方便直接挂虚拟商品，只能星主先买一批链接，用户在直播间购买商品，星主发货。

星主反馈了一个问题：设置了七天无理由退货，涉及使用了星球链接又退货的情况，星主会有损失。

研发同事牵头提了方案，运营、产品、设计、研发一起开短会。快速说明问题是什么，用户在什么场景下使用，研发丢出思考和方案，产品和设计提出各自的观点，会后运营跟用户反馈了方案。这是前线、后端同事各自主动贡献才华，解决问题的例子。

2025 年底，同事去合肥、南京、武汉开了三场星主交流会。在合肥拜访珍大户团队，珍老师不讲个股、不建群、团队仅 6 人、不过度营销。内容上讲逻辑而非细节，不讲细枝末节，只讲框架逻辑。注重内容沉淀，方便新人挖掘过往内容，这样一个观点可以持续输出好几年。

同事回来后写了一段反思：最初我将交流会视为产品需求收集会，一心想带回大家对知识星球的具体反馈。但在现场我发现，专门讨论产品本身的环节并不多，知识星球只是星主们使用的工具之一。星主们真正期待的，是高质量的同行连接：资源的互换、行业信息差的弥补、面对面交流运营心得与行业思考。

她写道：这也让我更加明确，我们的角色不只是产品方，更是连接者与服务者。我们要做的，是持续营造并维护好这个值得信任的环境，让有价值的相遇在此发生。

北京星主交流会上，星主们分享了不少运营心得。

- 粥左罗说，服务提供的越少，口碑越好。管理用户期待是最好的口碑。他的星球会强调不支持一对一咨询，可以给嘉宾或者助教极大的背书，让用户去找其他人。
- 生财有术分享，群的交付是大问题，只有在星球有卓越贡献的人才能进群，进群要变成一个奖励，不能好的东西直接给。星友的微信都加上，但是不建群，不要轻易建群，只为活动建，群是奖励。
- 古典说，你是无法去服务好所有人的，也可能你在用功服务最没有价值的一群人，甚至是在用肉身去填人家原生家庭的坑。他建议设置门槛来识别铁粉，关注两年、买过五个产品、续费过两年、给我分销过至少 5 个人，这样的人才是铁粉。这 500 个人能养活你一辈子。

这些观察和反馈，坐在办公室里是得不到的。

到现场去，不只是收集需求，是理解用户真正在意什么。

张小龙说：一切以用户价值为依归。这句话让好产品和坏产品拉开了差距。大多数人只是把它当成了口头禅，微信是把它当成第一要旨。与外部谈合作，一般是你有什么资源，我有什么资源，做交换。对微信，合作的基础是：是不是对用户有价值，是不是用户喜欢和需要的。

贝索斯说：善良比聪明更重要。欺骗用户很容易获得流量获得点击，但最终会把用户赶跑。

到现场去，弄脏手。动脑、动手去试，通过小实验、小尝试，下水学游泳，找到新的突破口。好产品不是在办公室里想出来的，是在现场一点一点长出来的。`,
  },
  {
    id: '2',
    platform: 'bilibili',
    title: '产品设计',
    category: 'design',
    image: '/images/design2.jpg',
    link: 'https://www.bilibili.com/video/BV1Jt411Z7xP/',
    tags: ['产品设计', '设计课程', 'B端设计'],
    summary: '产品设计系列课程，探讨B端产品的设计方法与实践',
    originalText: `产品设计系列课程 Students of Product Design

这是一门专注于产品设计领域的系统性课程，涵盖从需求分析到方案设计的完整流程。

课程内容主要包括以下几个模块：

一、设计思维与方法论
- 用户研究的基本方法：访谈、问卷、观察
- 需求分析与优先级排序
- 竞品分析与差异化策略
- 信息架构与任务流程设计

二、设计执行
- 线框图绘制与高保真原型
- 交互设计与动效规范
- 设计系统与组件库建设
- 设计稿评审与迭代

三、设计沟通
- 如何向开发团队交付设计稿
- 设计文档的撰写规范
- 设计评审会议的主持技巧
- 从设计到落地的全流程把控

四、实战案例
通过真实项目案例，演示从需求到上线的完整设计过程，包括B端后台产品的设计特点、数据可视化仪表盘的设计、表单与流程类产品的优化。

课程特色：理论结合实践，每章节配有动手练习；包含大量真实设计案例分析；涵盖C端与B端两类产品设计思路。`,
  },
  {
    id: '3',
    platform: 'google',
    title: 'An Introduction to Evals',
    category: 'ai',
    image: '/images/ai3.jpg',
    link: 'https://vercel.com/kb/guide/an-introduction-to-evals',
    tags: ['AI', 'Evals', '评测', 'Vercel'],
    summary: '了解如何使用评估框架测试AI模型和智能体应用的表现',
    originalText: `An Introduction to Evals

评估（Evals）是系统性测试AI模型和智能体输出的方法，确保它们符合你设定的标准和要求。

为什么评估很重要？

对于许多AI应用，开发者通常只是运行几个例子，检查输出"感觉对不对"。这种基于"直觉"的方法无法规模化。当你要在生产环境中部署AI模型时，需要确保它们能一致且安全地运行。评估能帮助你：

1. 比较模型和提示词
应该用GPT-5还是Claude？加上更多示例会提高准确率吗？没有评估，这些决策只能靠猜测。有了一套完善的评估框架，你可以对不同配置运行相同的测试，用数据驱动决策。

2. 早期发现回归问题
AI系统在不断演进。更新提示词、切换模型或修改系统架构，每次变更都可能破坏之前正常的功能。评估作为安全网，自动标记性能下降。

3. 发现边缘案例
现实世界总会暴露无法预料的场景。完善的评估套件帮助发现系统在哪里出问题。

评估的核心组件：
- 数据集：测试用例的集合
- 运行器：执行测试的编排层
- 评分器：评估输出匹配程度

最佳实践：
- 数据集应反映真实使用情况
- 质量比数量更重要`,
  },
  {
    id: '4',
    platform: 'google',
    title: 'How to use AI for your next job interview',
    category: 'pm',
    image: '/images/pm4.jpg',
    link: 'https://www.lennysnewsletter.com/p/how-to-use-ai-in-your-next-job-interview',
    tags: ['How', 'to', 'use', 'AI'],
    summary: 'One of the most frequent questions I’ve seen bubbling up in this community is how AI is impacting the interview process,...',
    originalText: `One of the most frequent questions I’ve seen bubbling up in this community is how AI is impacting the interview process, both for interviewees and for hiring managers.

To find out, my Community Research Lead, Noam Segal, interviewed dozens of current and recent job seekers as well as hiring managers to learn how AI is transforming both sides of the hiring process.

Part 1 of the results from this research (below) focuses on job seekers—and the approach Noam took here is quite extraordinary. When he started analyzing what he’d learned, he realized the findings didn’t condense into tidy advice or tips. The best candidates had built interconnected systems to arm themselves for every step of the interview process. So Noam did something unique with this post: he encoded the results of his research—the successful techniques from over 30 participants—into a Claude Code–based coach you can plug-and-play into your interview process today.

Once you give it a go, if you have any feedback or suggestions to make this even more useful to you.

Let’s get into it.

For more from Noam, find him on LinkedIn. You can listen to this post in convenient podcast form: Spotify / Apple / YouTube.

Logan hadn’t interviewed for a new job in eight years. He’d been at one of the hottest companies in San Francisco, been promoted several times, and never felt the need to look elsewhere. When he decided to pursue a senior architect role at Anthropic, he hit a wall experienced engineers know well: interviewing is its own skill. Day-to-day, Logan solved architecture problems with full context and ample time. Interviews required him to grind LeetCode, whiteboard system designs on the spot, and compress years of expertise into rehearsed stories that fit a rubric.

Normally, preparing for senior engineering loops takes months. Logan had two weeks.

But Logan got the job. When I asked what mattered most, he pointed to his AI workflows as the primary reason he pulled it off.

He’s not alone. I interviewed over 30 tech professionals about how they use AI throughout the interview process. What I found went far beyond polishing resumes. People had built entire systems tailor-made for their own situations: ways to get feedback on what they actually said in interviews, methods to predict questions before walking in, workflows to surface stories they didn’t know they had. Each person I spoke with had figured out how to use AI for one or two pieces of the interviewing puzzle.

I started pulling together a research report from these conversations, but I quickly realized that most people on the job market are stressed and anxious enough. The best value I could offer wasn’t a list of tips but, instead, a way to plug-and-play the hard work these participants have already done. So I changed direction and took every interview AI technique that worked for these participants. Then I added a layer of professional coaching techniques and built a Claude Code–based coach that guides you through how to prepare for job interviews and reach your peak performance.

The Interview Coach I’m offering in this post will give you the critical feedback and real-world reps you need to confidently walk into your next interview room—and succeed.

But first, let’s talk about what’s broken about interview prep today, and how AI solves it.

Interviewing before AI
Interview prep hasn’t changed much in the past decade. You rehearse your stories, maybe run through a mock interview with a friend, and walk into the real thing, hoping everything clicks. But afterward, we’re left with nothing more than a vague sense of how it went, guessing at what to fix. Companies don’t tell you why they passed. Your friends and mentors don’t know what your interviewers were looking for. You’re prepping blind, and the post-interview experience is mostly confusing. There’s simply no usable feedback loop in the interview process.

Of the issues that participants raised in my conversations, three stood out (and all stem from a lack of feedback):

The impostor spiral. Lindsey, a senior PM who’d been at the same company for 10 years, sent out applications and heard nothing. “I started having creeping impostor syndrome,” she told me. “Am I actually a good PM? What’s going on?” Without feedback, you can’t tell if it’s your resume, your approach, your skills, or just bad luck.

The blind grind. Charles spent hours tailoring each resume, hoping to highlight the right experiences. Joan researched companies thoroughly but had no way to know if she was focusing on what interviewers actually cared about. Neither had any signal that their effort was pointed in the right direction.

The practice gap. You can’t get better at something you only do once every few years. And the common advice—to interview at companies you don’t care about to get your reps in—is bad for everyone.

How the most successful candidates used AI to close the feedback loop
Participants who landed roles at top companies all closed the feedback loop themselves by building AI tools.

Greg fed his interview transcripts to Claude, trained it on best practices, and got line-by-line feedback on answers he thought went well but didn’t. Ella built a workflow where she’d paste a job description alongside her resume and have ChatGPT surface the exact gaps a hiring manager would flag and then help her close them before the review. Sean stopped guessing which experiences to highlight. He’d simulate the interview beforehand, test which stories landed, and refine them before the real thing.

Some participants’ systems overlapped; some didn’t. All took real work to build. The problem: assembling those puzzle pieces for yourself would take weeks, and turning them into a successful system is a challenge most people can’t or won’t take on.

The tool you’ll find below pulls all that research together into an AI job interview coach that also leverages best-practice coaching techniques—self-reflection before feedback, powerful questions over prescriptions, co-creation over telling.

Until now, this level of coaching was reserved for those of us who could afford $300-an-hour career coaches. But even a great coach has limits: they can’t analyze a full interview transcript in minutes, track your weak spots across every session, or be there at 11 p.m. when you’re anxious about tomorrow. AI has no such limits, and it’s essentially free.

An AI job interview coach:

Is always on. An AI coach is free, instant, and omnipresent, whenever you need it.

Remembers everything. AI tracks your patterns across sessions, from your weak spots to your standout strengths.

Keeps it real. You can feed call transcripts of your interviews and get feedback on what you said, rather than what you think you said.

So let’s get you set up with an AI interview coach and help you land your next role.

The AI Interview Coach: a free tool to put all this into practice
The Interview Coach is a Claude Code project: a set of instruction files that turn Claude into a rigorous interview coach. You run it by opening the project folder, and it takes over from there.

The coach handles everything that the participants I interviewed were doing (and much more):

Scores your interview responses and tells you exactly what to fix, based on what you said, not what you think you said

Runs a quick company research brief (culture, interview style, and whether the role is a fit) before you even have an interview scheduled

Generates company-specific prep with predicted questions, story mapping against your story bank, interview format guidance, and likely concerns about your background

Runs full mock interviews (4-6 questions, no feedback until the end) and targeted drills that push back, interrupt you, and force you to think on your feet

Mines your experience for stories you didn’t know you had

Coaches you on standing out so you don’t sound like every other candidate who prepped with AI

Helps you strengthen weak stories and retire ones that aren’t landing

Debriefs rejections so you learn something from every no

Rewrites your weakest answers at interview-winning quality, side by side with the original, so the improvement is concrete—not just “add more detail”

Tracks your self-assessment accuracy over time—the gap between how you think you did and how you actually did

Coaches post-offer salary negotiation with exact scripts and fallback language

Let’s get it set up (5 minutes)
We’ll use the Claude desktop app to run our AI interviewing coach.

Here’s how to get started:

Install the Claude desktop app.

Download the project from GitHub (click Code → Download ZIP and unzip, or Git clone if you prefer).

Rename SKILL.md to CLAUDE.md (just right-click → Rename in your file browser).

Open the Claude desktop app. If you’re already using Claude or Claude Cowork on desktop, you’ve probably encountered Claude Code. Select the “Code” tab.

Open the relevant folder.

Type kickoff and your coach will load.

Claude walks you through the rest, one question at a time.

The whole setup takes about five minutes, and Claude writes a coaching_state.md file that tracks everything across sessions: your stories, scores, patterns, and progress.

Need help using the coach? Type help and you’ll get this:

Let’s take it for a spin!
Once you’ve run kickoff, everything else works through simple commands. Here’s how to use the coach for an upcoming interview.

Basic setup
Quick Prep vs. Full System: Decide if you want to quickly use it for an upcoming interview or want to spend a bit more time setting it up as a comprehensive interview system.

Role selection: Tell it what kind of job you’re looking for.

Feedback directness: Tell it how direct you want feedback to be (1-5 scale, default: 5).

Interview timeline: Share where you’re at in the interview process.

Interview history: Share whether you’ve been interviewing already, how many interviews you’ve done, and how they’ve gone.

Biggest concern: Finally, brain dump what’s stressing you out right now.

At this point, you’re done with the configuration, and Claude Code will ask to learn about your candidate context. Specifically:

Once you provide these details, Claude Code will write an update to its memory and share a summary:

Explore a company early
Interested in a company but don’t have an interview yet? Type research [company name]. Claude pulls together a quick brief on the company’s culture, interview reputation, and how your background maps to what they typically look for. It’s a lighter version of prep, useful when you’re still deciding where to apply or when you want a read on fit before investing in full prep.

Prepare for a specific interview
In the same conversation where you ran kickoff (or a new one):

You’ll be prompted to attach a job description if there is one and be asked some follow-ups.

Claude Code may request additional information from you. Insider intel is always helpful.

Claude generates a one-page prep brief with what this company optimizes for (based on the JD and their values), your unique positioning for this specific role, 7 to 10 predicted questions tagged by competency with story mapping (which of your stories to use for each, and where the gaps are), likely concerns about your background with one-sentence counters, a culture read on what this company rewards in interviews, and questions for you to ask them.

During prep, you can optionally share LinkedIn profile URLs for your interviewers. The coach needs actual LinkedIn URLs; names alone aren’t reliable enough due to false-match risk. You can include the URLs up front or provide them when the coach asks.

For each interviewer, the coach produces an “Interviewer Intelligence” card covering: their functional lens, career path signals, recent public interests, what you have in common, predicted focus areas, rapport hooks, and watch-for signals (likely interviewing style based on seniority and function). Each card includes a confidence rating so you know how much to rely on it.

If you have a story bank, the coach also maps specific stories to each interviewer—which story to deploy for which person and why. This interviewer intel then flows into other commands: mock calibrates its persona to match the interviewer, hype references their likely focus area, thankyou personalizes your notes, and questions tailors rapport-building questions.

Analyze an interview you just had
Record your interviews using a tool like Granola (available as part of Lenny’s Product Pass) or built-in transcription within Zoom or Google Meet. Then:

Paste your transcript into the chat

Type: analyze

Claude starts by asking how you think it went. Which answers felt strong? Which felt off? Then it scores each answer on five dimensions: substance, structure, relevance, credibility, and differentiation, on a 1-5 scale.

After scoring, it triages: identifies your primary bottleneck, diagnoses the root cause (narrative hoarding? conflict avoidance? status anxiety?), and branches the coaching accordingly. You get a delta sheet with what’s working, what to fix, and which stories to sharpen or retire. If you want, it’ll also give you a side-by-side rewrite of your weakest answer, bringing it up to a quality rating of 4-5.

Then it asks which growth area feels most within your control to change by the next interview. You pick what to work on. This builds the kind of self-awareness that actually shows up in the room.

Over time, it tracks the gap between your self-ratings and the coach’s scores. If you consistently rate your structure higher than it actually is, the coach names that pattern. This calibration—knowing where your blind spots are—is often more valuable than any individual score.

Go deeper: Build a system that compounds
The commands above handle one interview at a time. The commands below, which also come with the coach, build a system across your entire job search.

Build your story bank. Type stories. Claude uses reflective prompts to surface career stories you might overlook. Questions like “When were you at your best at work? What made it different?” and “What’s a decision you’d make differently with hindsight?” It indexes each story by skill, impact, and strength. Most people discover they have more usable material than they thought. Once you have at least 8 stories, you can run a rapid-retrieval drill: Claude throws 10 interview questions at you in rapid succession, and you have 10 seconds per question to name the right story and deliver your opening line. A well-organized story bank is useless if you can’t access it under pressure.

Practice under pressure. Type practice. Choose from eight drill types in progression order: constraint drills at 30 seconds, 60 seconds, 90 seconds, and 3 minutes (practice ladder), handle skepticism and “so what?” pressure (practice pushback), redirect when a question doesn’t match your prep (practice pivot), handle “I don’t have an example for that” moments (practice gap), face role-specific specialist scrutiny (practice role), manage multiple interviewer personas (practice panel), high-pressure simulation (practice stress), or rapid-fire story matching under time pressure (practice retrieval). Drills are gated: you advance when you hit scoring thresholds, not just when you feel ready. After each round, Claude asks what you’d rate yourself before sharing your scores—strengths first, then gaps, then one specific change for the next round.

Run mock interviews. Type mock behavioral Stripe (or whatever format and company you’re prepping for). Unlike drills, which build individual skills, mocks simulate a complete 4- to 6-question interview. Claude delivers questions one at a time with no feedback between them. At least one question targets a known gap in your story bank.

Afterward, you get holistic arc feedback: how your energy shifted across questions, whether you reused stories, how you adapted to interviewer cues, and where you were strongest and weakest across the full session. Individual drills build skills. Mocks test the whole package.

Please note that this is the most limited feature of the coach. Interview processes differ across companies, and interviews are changing. There’s no way to support all interview types. Therefore, the coach elicits as much information as possible from you and tries to be helpful, with clear caveats.

If you’re in product, I highly recommend reading Ben Erez’s product sense and analytical thinking articles, or check out his PM interview copilot.

Stand out. Type stories. Beyond building your story bank, Claude coaches you on differentiation so you don’t sound like every other candidate who prepped with AI. It extracts “earned secrets” from your experience (insights you can only claim because you lived them), sharpens your point of view, and helps you retire stories that aren’t landing.

Anticipate concerns. Type concerns. Claude asks what concerns you expect the interviewer to have, validates the ones you got right, and surfaces the ones you missed—each with counter-evidence and the best story from your story bank to deploy.

Prepare questions to ask. Type questions. Claude generates 5 tailored, non-generic questions—each with why it’s strong, who to ask it to, what the interviewer might ask back, and a prepared response for the reversal.

Track your progress. Type progress. Claude asks what patterns you’re noticing before showing you the data: which competencies are improving, where you’re stagnant, and what to drill next. It closes by asking what you’ve learned about yourself as a communicator, because that self-knowledge is what transfers to the interview room.

Before you walk in. Type hype. Claude generates a 60-second hype “reel” (your biggest wins and strongest metrics, formatted to read aloud), a 3x3 sheet (3 likely concerns with counters, plus 3 questions to ask), a 10-minute physical and mental warmup routine, and mid-interview recovery scripts for when you bomb an answer or get a question you have no story for.

Send a strong follow-up. Type thankyou after an interview. Give it context on what you discussed, and it drafts a thank-you note that reinforces your strongest moments from the conversation.

Negotiate your offer. Type negotiate after you get an offer. Share the details, your ideal outcome, and your walk-away point. Claude helps you interpret the market data you bring (from sources like Levels.fyi and Glassdoor), identifies the most negotiable components, and gives you exact scripts—not just strategy, but the specific words to say, including fallback language for when they push back.

After a rejection. Type debrief. Tell Claude what happened, and it runs a structured debrief to extract what you can learn and carry forward, including what proof points to reinforce and what questions to ask the recruiter.

Done with your job search? Type reflect. Whether you accepted an offer or decided to stay put, Claude runs a retrospective on your full journey: what improved, what patterns persisted, what you learned about yourself as a communicator, and what to carry into your next role when the time comes.`,
  },
  {
    id: '5',
    platform: 'jike',
    title: 'Agent时代CLI很难跑通商业模式',
    category: 'ai',
    image: '/images/ai1.jpg',
    link: 'https://web.okjike.com/u/28e960ee-9e3a-45bb-bee3-d859b34416c1/post/69bd63b9800201ac680d3e63',
    tags: [],
    summary: '因为 for agents 的述事成了硅谷的吹捧，同时确实有 agents 想通过 CLI 来调用工具，于是传统工具们纷纷穿上新衣服，希望被调用，来获取流量或资本关注',
    originalText: `CLI 这波热点，是流量逻辑。因为 for agents 的述事成了硅谷的吹捧，同时确实有 agents 想通过 CLI 来调用工具，于是传统工具们纷纷穿上新衣服，希望被调用，来获取流量或资本关注。

然而 CLI 化有很难解决的问题：

1. 参数爆炸问题。GUI 的功能远胜 CLI，要压缩成 CLI 参数，只能疯狂做减法。能敢于做减法的，已经是有认知的老板。没认知的老板，只会强压团队：所有功能都必须 CLI 化。可悲的是，用户根本不这么想。比如用户会在 IM 里按照自己对传统工具的 GUI 用法来描述需求，结果 agent 会发现：CLI 只能骗用户，或调调最基础的功能，稍微复杂的，还得是 computer use. 可用户已经急躁得骂娘了。

2. 更严重的问题上，CLI 化很难跑通商业模式。此处太敏感，省略一万字。

更好的解法，是别安装本地软件了，一切云端 API 化。Agent 也很擅长调用 API 的，而且很考验 API 的接口易用性和商业模式设计。越易用的 API，能有越多模型能调用成功。商业模式越好的 API，则越能更长久为用户提供性美价廉甚至免费的服务。

提供 API 最有经验的公司，就是 SaaS 公司。优秀 SaaS 公司最核心的资产，也是 API。并不是界面。

Agent 时代， 需要 CLI，然而更需要的，是优秀的 API 型 SaaS 服务。`,
  },
  {
    id: '6',
    platform: 'github',
    title: '前 100 个用户怎么来？',
    category: 'pm',
    image: '/images/pm1.jpg',
    link: 'https://github.com/wulujia/growing-in-cracks/blob/main/book/pitch.md',
    tags: ['100', '个用户怎么来'],
    summary: ' --- 第一批用户 There are no facts inside the building, so get outside. 办公室里没有事实，所以要走出去',
    originalText: `前 100 个用户怎么来？

---

# 第一批用户

> There are no facts inside the building, so get outside.
> 办公室里没有事实，所以要走出去。
>
> —— 史蒂夫·布兰克
>
> Build, Measure, Learn.
> 构建、测量、学习。
>
> —— 埃里克·莱斯

2010 年某个傍晚，旧金山一场创业聚会上，Patrick Collison 正在和一位开发者聊天。对方抱怨在线支付太麻烦，接入 PayPal 要填几十页表格，等上好几天。

Patrick 问：“你想试试我们正在做的东西吗？”

对方说好。

大多数创始人听到“好”会这样回应：“太好了，我回头发个链接给你。”然后双方交换名片，各自散去。链接可能发了，可能没发。发了对方也不一定会点开。点开也不一定会注册。注册了也不一定会用。“有兴趣”和“真的在用”之间，隔着一条死亡峡谷。

Patrick 没这么做。他说：“把你的电脑给我。”

对方愣了一下，把笔记本递过去。Patrick 打开终端，复制粘贴了 7 行代码，配置好密钥，跑了一个测试交易。整个过程不到 10 分钟。

“搞定了，”Patrick 把电脑还给他，“你现在可以收款了。”

这个手法后来在 Y Combinator 内部有了专属名字：Collison Installation——Collison 式安装。Patrick 和弟弟 John 用这种方式拿下了 Stripe 的前 20 个客户，全是 YC 圈子里的创业者。这些人又把 Stripe 推荐给自己的朋友。一年后 Stripe 公开发布时，已经有 100 个付费客户在用了。

这就是“手把手”的字面意思：拿过用户的电脑，亲手帮他装好。

这种做法看起来效率极低。一个下午最多搞定几个人，怎么可能规模化？但 YC 创始人 Paul Graham 说，这恰恰是早期创业最该做的事。他给这类事情起了个名字：Do Things That Don't Scale——做不可扩展的事。

## 为什么要做不可扩展的事

2009 年初，Airbnb 刚进入 Y Combinator。创始人 Brian Chesky 去见导师 Paul Graham，汇报进展。

Paul 问：你们的用户主要在哪？Brian 说纽约。Paul 又问：那你们人在哪？Brian 说硅谷。

Paul 说：你们还待在这干嘛？去纽约，去找你的用户。

Brian 反驳：可是这不可扩展啊。以后如果有几百万用户，我不可能一个个去见。

Paul 回了一句话，后来成了 YC 的经典教诲：这恰恰是你现在该做的。因为以后你再也没有机会了。现在你足够小，可以认识每一个用户，直接为他们做产品。

接下来三个月，Chesky 和联合创始人 Gebbia 每周末飞纽约，挨家挨户拜访房东。那年冬天特别冷，他们踩着雪，扛着相机，敲开一户又一户的门。他们发现房东不知道怎么定价，照片也拍得太差。于是开始免费帮房东拍专业照片，顺便收集反馈。有个房东拿出一个活页夹，里面几十页手写笔记，全是对产品的建议。这个活页夹后来成了 Airbnb 产品路线图的原型。

回到硅谷后，数据开始涨了。

Paul Graham 打过一个比方：早期获取用户就像用手摇启动老式汽车，启动时需要用力摇，但引擎一旦转起来，就自己跑了。

手工拉来的用户不是终点，而是点火器。这 100 个用户如果真的喜欢你的产品，会推荐给朋友。朋友再推荐给朋友。Stripe 的前 20 个客户就是这样扩散的——Patrick 亲手帮他们装好，他们用得爽，主动拉自己的朋友来用。飞轮开始转动，后面的增长就不再依赖手工了。

这是反直觉的。大部分创业者的第一反应是找可规模化的增长方式：投广告、做 SEO、搞病毒传播。手工一个个拉用户，ROI（投入产出比）太低了，花一天可能只搞定 5 个人。

但这个想法有个漏洞。如果某件事 ROI 明显、容易规模化，成熟公司比你更适合做。他们有钱、有人、有资源、有品牌。投广告他们出价更高，做 SEO 他们团队更大，铺渠道他们品牌更响。你在他们擅长的战场上打仗，赢不了。

初创公司的优势恰恰相反（图 16-1）。你能做那些大公司不屑于做、做不了、或者做了不划算的事。创始人亲自上门拜访用户，大公司的 CEO 不会干。手写感谢卡、一对一教用户操作、帮用户解决产品之外的问题——这些事无法规模化，正因如此，没人跟你抢。

![](img/firstusers-01.png)

图 16-1 做不可扩展的事：初创公司的优势

Paul Graham 说过，他从未见过一家公司因为太努力让早期用户开心而走入死胡同。

## 找到第一批用户

去用户在的地方，一个个找。

2010 年，黎万强接到雷军一个问题：能不能不花一分钱做到 100 万用户？

黎万强带着 6 个人的小团队开始泡论坛。他们注册了上百个账号，在各大安卓论坛里发帖、灌水、发广告。被封号就换一个，继续发。目标很明确：找到那些愿意折腾手机系统的发烧友。

几个月下来，他们拉来了 1000 个人。从中筛选出 100 个最活跃的，邀请他们参与 MIUI 系统的内测。这 100 个人后来被小米称为“100 个梦想赞助商”。

这 100 个人不是普通用户。他们愿意刷机、愿意尝试不稳定的系统、愿意写反馈。更重要的是，他们在论坛里有影响力，其他发烧友会听他们的推荐。

小米把 MIUI 第一版的开机画面设置成这 100 个人的名字。三年后的米粉节，小米专门做了一部微电影《100 个梦想的赞助商》，把这些名字投影在大屏幕上。据说，有人看到自己的名字时哭了。

雷军能记住这 100 个人的名字。黎万强亲自管理小米社区，要求产品、技术、客服每天在论坛里和用户直接沟通。到小米手机发布时，MIUI 论坛已经有 50 万用户。

找第一批用户，不是随便找 100 个人。而是找到那些真正在乎你做的事、愿意给反馈、能帮你传播的人。质量远比数量重要。

知识星球的第一批用户也是我的朋友。2015 年产品上线后，团队在网上做了些推广，响应者寥寥。我找了一圈朋友试用——有在传统企业做 IT 的，有野路子创业者，有活跃在社交媒体的内容创作者。大多数人下载、登录、测试，然后遗忘。

信息安全圈的朋友把它当论坛用，需求和产品对不上。直到和 Fenng 聊天，事情才有了转机。

Fenng 当时在做一个付费邮件列表叫“小道通讯”。他吐槽了一堆痛点：用户付款后他得手动做表格记录，有人付了钱没留邮箱，还得花时间“寻人”；邮件到达率很低，有些邮箱直接把邮件吞了；更离谱的是，某邮箱做安全检查时会自动点击邮件里的链接，而邮件列表服务商的退订链接是点击即生效的——用户莫名其妙就被退订了。

这些细节是坐在办公室里想不出来的。一对一聊完，团队意识到：知识星球可以不只是“微信群的替代品”，而是“创作者连接付费用户的工具”。方向调整后，Fenng 成了第一批试用者。他把星球分享到公众号和微博，前三次分享，都把服务器搞崩了。

之后雪球开始滚动：一位创作者试用后挣到了钱，有了正反馈，把这个正反馈分享出去。他的粉丝里也有创作者，看到后也开始尝试。一个拉一个，慢慢转起来了。

### 用人工代替系统

早期产品功能不完善，系统做不了的事，人工做。用户不需要知道背后是手工的。

2005 年，Reddit 刚上线时，网站空空荡荡，没人发帖。创始人 Steve Huffman 和 Alexis Ohanian 做了一件事：自己注册几百个假账号，用这些账号发帖。他们挑选自己想看的高质量文章，用不同的假账号提交，让网站看起来很热闹。这个办法用了好几个月，直到真实用户达到临界质量。Huffman 后来回忆：“早期你去 Reddit，会看到一堆用户在发帖——全是假的。”

冷启动时，一个空荡荡的社区没人愿意待，得先制造出热闹的样子，才能吸引真实用户进来。

Stripe 早期也用过类似的方法。Patrick 和 John Collison 做了一个漂亮的 API 和注册界面，用户点击“创建账号”后几分钟就能收到“审核通过”的通知。看起来是系统自动完成的。实际上呢？Patrick 打电话给一个在支付公司工作的朋友，让朋友手动为用户开设商家账号。Patrick 后来承认：“完全是手工的。那时候我们只有两个用户，都是好朋友。”

这种方法的思路是：前台是一个看起来功能完整的产品，后台全靠人工撑着。用户以为在和系统交互，其实是在和创始人交互。好处是：你可以在没有完整技术实现的情况下验证需求，同时收集第一手反馈。

### 给用户超预期体验

早期用户少，你有机会给每个人超预期的体验。这是大公司做不到的。

Wufoo 是一家做在线表单的公司，2006 年成立，2011 年被 SurveyMonkey 收购。他们有一个奇怪的规定：每周，所有工程师、设计师、开发者都要写手写感谢卡。公司写了一个小程序，随机抽取客户的名字和地址，每人每周写 10 张。

卡片很简单：厚卡纸，正面贴一张恐龙贴纸，手写一个“Thanks”，背面写几句话。恐龙贴纸是从中国批发的，成本几乎可以忽略。

第一年圣诞节，三个创始人给所有用户写了卡片。第二年用户多了，写不过来，只给高付费用户写。结果有个老用户发邮件来：“我知道你们没忘记我，我今年的卡片呢？”

后来他们统计了数据：收到手写卡的客户，流失率比没收到的低 50%。

有个客户收到卡片后，把它放在办公桌上好几年。他说，每天收到无数邮件和电子通知，没有一封会被摆在桌上。但这张手写卡片不一样。

超预期体验不需要花很多钱。它需要的是你愿意做那些“不划算”的事——手写一张卡片，打一个电话，记住用户的名字。大公司的 CEO 不会做这种事。但你可以。

### 先占领一个小圈子

不要一开始就想覆盖所有人。先拿下一个小圈子，站稳脚跟，再扩散。

2004 年 2 月 4 日，Mark Zuckerberg 在哈佛宿舍里上线了 thefacebook。这个网站只对哈佛学生开放，注册需要用哈佛的邮箱验证。

五天后，650 人注册。两周后，哈佛 6600 名本科生中有三分之二注册了。第一个月结束时，超过一半的哈佛本科生都在用。

然后 Facebook 才开始扩张：先是斯坦福、哥伦比亚、耶鲁，然后是其他常春藤学校，再然后是全美大学。每进入一个新学校，都要用 .edu 邮箱验证，保持排他性。

为什么不一开始就对所有人开放？因为社交网络有个冷启动问题：没人用的社交网络没人想用。如果一开始就面向全世界，用户分散在各地，彼此不认识，没有互动，网站就是一潭死水。

但如果只面向哈佛，情况就不一样了。用户都是同学，在食堂、图书馆、宿舍里天天见面。有人注册了，会告诉室友；室友注册了，会告诉同班同学。病毒传播在一个封闭的小圈子里效率最高。

先在一个小圈子里做到临界质量，让这个圈子里的人离不开你，再向外扩张。这比一开始就撒大网有效得多。

## 数量的幻觉

前面讲的都是慢功夫。有没有快的方式？

裂变是一种：分销、拼团、邀请奖励，让用户帮你拉用户。我们做过一次课程，低定价，分销裂变。数据很漂亮：12328 人订阅。但看完课率呢？第一课播放 2.5 万人次，第二课 1 万，第三四课 7 千。完整听完的不足 40%。

裂变带来的用户，很多不是目标用户。他们被低价或分销奖励吸引，对内容本身没有兴趣。传播路径是：你的用户分享给他的朋友，他的朋友再分享给他的朋友。每传一层，离目标用户就远一层。你以为找到了一万多个用户，其实大多数只是路过。

裂变还会透支未来。低价形成价格锚点，下次正价卖不出去。社交网络里能触达的人基本用完，短期内做不了第二轮。

补贴也是同样的逻辑。悟空问答启动时签约 2000 多位头部答主，每月补贴超千万，宣布要花 10 亿补贴用户。结果整个社区陷入为钱而来的氛围，钱少了人就走了。用钱换来的是流量，不是铁杆。

数量不等于质量。那怎么判断你找到的用户是不是对的？

## 如何判断进展

做了这些笨功夫之后，怎么知道自己走对了？

Tony 在跟我聊起做小产品时，提到过一个判断框架。他把早期用户的发展分成四个阶段，每个阶段都是一道关卡（图 16-2）。

![](img/firstusers-02.png)

图 16-2 早期用户发展：四阶段框架

第一阶段：自己。团队自己能不能成为产品的重度用户？如果你做的是自己不用的东西，能不能真正理解目标用户的需求？这是最基本的检验。很多产品死在这一步——创始人自己都不爱用。

第二阶段：亲友。把产品给身边的朋友用，他们能不能留下来？注意，不是“愿不愿意试”，而是“能不能留下来持续用”。亲友碍于面子会试用，但如果产品没价值，他们很快就会遗忘。如果连亲友都留不住，去市场上推广的机会很小。

第三阶段：早期外部用户。团队自己是重度用户，部分亲友也留存了，可以开始试水了。这时候的关键问题是：能不能吸引一批回头客？用户用过一次之后，会不会主动回来？

第四阶段：口碑传播。回头客能不能带来他们的朋友？如果带动极少，说明还没见到光。带动少许，有一点希望。带动有力，说明产品真的有价值了，飞轮开始转动。

这四个阶段是递进的。卡在哪个阶段，就集中精力解决那个阶段的问题。不要在第一阶段没过的时候就想着第四阶段的事。

我们做 EatVenture 时，就用了这个框架。EatVenture 是一款朋友点评餐厅的小工具，当时正在测试核心功能：创建餐厅清单（List）和推荐餐厅。

团队在公司内部搞了一个亲友推荐比赛。鼓励同事把产品推荐给身边的朋友，不只是发个链接，而是手把手教会他们用。拉着朋友装上 App，引导他们完成注册、登录、修改头像，推荐几家餐厅，再创建一个有趣的清单。于是朋友们创建了各种清单：“狮城牛马续命地图”、“香港消失的味道”、“月头败家系列”，写了介绍，配了漂亮的封面。

这就是在验证第二阶段。亲友碍于面子会装上 App，但关键不是装了多少人，而是装完之后发生了什么。他们会不会继续用？会不会自己再推荐给别人？卡在了哪一步？是注册流程太麻烦，还是不知道怎么创建清单，还是创建完之后觉得没意思？

观察这些数据，就能知道产品卡在了哪个阶段，该集中精力解决什么问题。

## 更新频率

早期用户需要更狂暴的更新频率。

《跨越鸿沟》里把用户分成几类，最早尝鲜的那批叫早期采用者（early adopter）。这群人和后面的大众用户不一样。他们愿意忍受 bug，愿意给反馈，但他们期待的回报是：看到自己的声音被听见。

如果你一个月才更新一次，他们会觉得这个产品没人管。如果你一周更新三次，他们会觉得自己在参与一件正在发生的事。

参与感是早期用户最重要的粘性来源。他们提了一个建议，第二天就看到上线了，这种感觉会让他们成为你的传教士。反过来，如果反馈石沉大海，他们很快就会离开。

所以早期不要追求完美再发布。小步快跑，让用户看到产品在动。哪怕每次只改一点点，频繁的更新本身就是一种沟通：我们在认真做这件事。

等用户基数大了，更新频率自然会降下来。但在早期，快就是态度。

## 难在哪里

找第一批用户，最难的是被拒绝。

你满怀热情地给朋友介绍产品，对方试了一下，说“挺好的”，然后再也没打开过。你在论坛里发帖，没人回复。你给潜在用户发邮件，石沉大海。

这是常态。

大多数人会在这个阶段放弃。不是因为产品不行，而是因为被拒绝的感觉太难受了。人天生害怕被拒绝，这是写在基因里的。

但换个角度看，每一次拒绝都是信息。对方为什么不感兴趣？是没听懂你在说什么？是不需要这个功能？是觉得太贵？还是单纯没时间？如果你能问出来，拒绝就变成了反馈。

前面讲的那些非常厉害的创始人——Patrick Collison、Brian Chesky、黎万强——他们都被拒绝过无数次。区别在于，他们把拒绝当成改进产品的信号，而不是对自己的否定。

被拒绝不是终点，是起点。

## 选一个渠道打透

找到第一批用户之后，下一个问题是：怎么让更多人知道你？

小团队做推广，最常见的错误是什么都想试。SEO 做一点，红人营销联系几个，私域建几个群，付费投放烧一点钱。结果哪个都没打透，资源分散，精力耗尽。

这不是执行力问题，是结构性约束。小团队的资源就这么多。同时做五个渠道，每个只能投入 20% 的精力，不如把 100% 投入一个渠道。大公司可以多线并进，小团队只能单点突破。

这是“大与小”矛盾在推广上的体现。大公司的“繁”是优势——铺得开。小团队的“简”也是优势——扎得深。

怎么选？用户在哪就去哪，你擅长什么就做什么，优先选有复利的渠道。SEO 是复利，内容是复利，优先选这类能积累的渠道。选定之后，日拱一卒，轻易不动摇。`,
  },
  {
    id: '7',
    platform: 'github',
    title: '语言的边界就是思想的边界',
    category: 'pm',
    image: '/images/pm2.jpg',
    link: 'https://github.com/wulujia/growing-in-cracks/blob/main/book/pitch.md',
    tags: ['语言的边界就是思想的边界'],
    summary: '今天让一个小朋友写会议纪要，ta 用飞书 AI 生成给了我一版',
    originalText: `今天让一个小朋友写会议纪要，ta 用飞书 AI 生成给了我一版。我一看说：怎么写这么泛、话还这么长，全删掉；然后一句一句带着 ta 过了一遍怎么写，包括有哪些事、优先级怎样、需要at谁，前后怎么铺垫。

过完一遍，ta 说：细节真多，学到了好多。
我说：以后再用 AI 写，就别发给我了（开玩笑

再次 echo 观察：需要给职场新人建立基础的思考/表达框架。无论用书面还是口语，表达背后的本质都是如何思考和想问题。

不由想到我喜欢的哲学家 —— 维特根斯坦在《逻辑哲学论》里的一句话：语言的边界就是思想的边界。`,
  },
  {
    id: '8',
    platform: 'github',
    title: '产品还很粗糙，能发布吗？',
    category: 'pm',
    image: '/images/pm3.jpg',
    link: 'https://github.com/wulujia/growing-in-cracks/blob/main/book/pitch.md',
    tags: ['产品还很粗糙', '能发布吗'],
    summary: ' --- 粗糙 如果你对第一版产品不感到尴尬，说明你发布得太晚了',
    originalText: `产品还很粗糙，能发布吗？

---

# 粗糙

> 如果你对第一版产品不感到尴尬，说明你发布得太晚了。
>
> —— 雷德·霍夫曼
>
> 简单是终极的复杂。
>
> —— 达·芬奇

读《小而美：持续盈利的经营法则》时，看到 Gumroad 创始人的一段话：

>整个软件是一份包含了 2700 行大部分是复制粘贴的代码的 Python 文件，存储在 Google 云端。（之后我已经将代码开源，链接见本章结尾。）但是它成功了！它解决了问题，所以我就推出了。当然，它还没有为大众“做好准备”。但是 10 年后，Gumroad 仍然感觉没有准备好，我认为它今后也不会。

>等等，没有付款功能？是的！我收集了每个人的 PayPal 信息。在每个月的月底，我会制作一份列出每个人邮件地址和他们账户余额的表单，然后一个一个地给他们付款。最后，我开始将流程一点一点地自动化。我写了一些代码来下载列表，而没有从数据库一行一行地复制粘贴。后来，我编写了一份指令，利用 PayPal 的 API（应用程序接口）发送付款。

Gumroad 这种粗糙的做法，让很多人不舒服。

在工作中，我经常遇到这样的场景：产品经理觉得功能不够完整，工程师觉得代码太丑陋，设计师觉得细节不够精致。大家对同一个问题需要解决到什么程度，有着完全不同的标准。

这种冲突的背后，是粗糙 vs 完美的争执。但问题不在于选边站，而在于：什么时候该粗糙，什么时候该完美。

粗糙不是粗制滥造。粗糙是在有限的时间和资源下，找到核心价值，先把它做出来的能力。关键在于知道什么是核心，什么可以暂时放下。

知道边界在哪里，比把每件事都做完美更重要。

## 开始可以粗糙一点

知识星球早期有不少粗糙的地方。

推出收费功能时，我们完全没考虑续费怎么办。当时的想法是：反正收费按年算，而且绝不做短期的，这样至少能再熬九个月才开始琢磨续费这事儿。

再比如并发。刚开始做的时候，就不太懂并发，于是 Fenng 每次发朋友圈、公众号、微博，召唤大家加他的圈子，我们就当机一次。三次之后，慢慢能力提升了。

糙有糙的好处。不要过早优化。超过 99% 的产品，可能都没能熬到有 100 个并发连接。

## 微信支付的减法

我听过一个故事：微信支付团队早期研究了当时所有的支付产品，发现非常复杂：近场支付和远程支付，背后资金来源包括余额、银行卡、电话卡、Q 币等，场景包括网页、短信、APP 内支付。于是一开始做了非常复杂的框架。

结果因为复杂，都不满意。

最后只做了一件事：绑定银行卡。

张小龙看到后说：你们终于做了不一样的东西。

第一个版本出来后，张小龙认为支付流程是通了，但不太完美。他提了两个需求：一是去掉短信验证，二是只要六位数字密码。然后说：如果这个需求你实现不了，就不要再找我谈这个需求了。

作为一个前信息安全工作者，我深深理解这里面的风控和安全压力有多大。但这就是“用最简单的方法解决一个实际问题”。

后来线下二维码支付的由来也是从实际问题开始的。团队有人春节坐大巴车回家，路上想用微信支付买东西，信号断断续续，支付失败。回来后团队针对弱网做了优化，拿去商场测试，发现地下商场完全没信号。在线支付再怎么优化，没网就是没网。怎么办？把支付信息编码成二维码，商家扫一下就能完成交易，不依赖用户的网络。这就是线下二维码支付的起点。

从实际问题出发，快速解决，不追求完美框架。

## 知识星球里粗糙的例子

前段时间跟同事聊起网页版改进。我提了个需求：能不能支持快捷键发表，比如 Command + Enter。

产品同事看到后，结合其他需求和网上产品的快捷键支持情况，整理出了一份清单：

- n 打开发表框
- Ctrl + Enter 或 Command + Enter 发表
- Space 向下滚动一屏
- 上下键滚动
- l 点赞
- c 评论
- j 下一条主题
- k 上一条主题
- o 打开主题里的图片、文件、视频
- / 聚焦到搜索框

并且还考虑了兼容不同的操作系统、不同的浏览器。这些需求没错。但一件轻的事情，从设计到实现，都被放大了。

最后我们的做法是：只做“发表”这一个功能的快捷键。这和提案那章讲的逻辑一样：先定胃口，再划边界，想清楚不做什么。

有人会问：我们不是提倡“举一反三”，提倡“想清楚再动手”吗，这种粗糙会不会导致“不思考就立即行动”。

答案是：想清楚，但不是做完。

能想到需求背后会引出的问题，也能举一反三思考到位。但想到了，不等于得实现。而是告诉大家，还有哪些细节，但我们目前先不做。

知道边界，比面面俱到更重要。

## 用时间框约束规格

规格说明是发布前需要构建的东西清单。很多人的问题是，这个清单会无限膨胀。

一个简单的方法：先定时间，再定规格。

比如说，我要三周内发布。那规格说明上只能有三周内能做完的东西。超过三周的功能，全部砍掉。

把这个清单写下来。如果不写下来，你很容易在过程中改变方向。跟用户聊，他们说这个功能也要；跟投资人聊，他们说那个功能才重要。于是三周计划变成三个月计划，你甚至没意识到自己在改。

三周冲刺进行一周后，你可能发现规格里东西太多，要赶不上截止日期了。没关系，砍。砍掉明显不重要的东西。如果没有不重要的东西，就开始砍重要的。

目标就是把任何东西推向世界。一旦有东西在世界上，保持势头就很容易。如果什么都没有，就很容易一拖再拖。

## 小成本验证

不确定的时候，先用简单办法验证，有效果再完善。

我们在轻读上做过一个分销实验。希望通过分销带来用户增长，但没有花大工作量开发完整功能，只做了最基础的记录支持。结果数据不乐观，但成本本来就低，验证失败也没关系。小的增长实验，就该是这样的。

还有一种更系统的做法：实验室（图 14-1）。

![](img/rough-01.jpg)

图 14-1 EatVenture 和敲敲打卡的实验室功能

EatVenture 和敲敲打卡是我参与的另外两个产品。团队的同事们提出了一个做法：增加一个“实验室”或“内测功能”的入口。默认关闭，用户可以自行打开。

这个设计背后的逻辑很简单：会主动跑到设置里打开实验功能的人，忍耐度更高，也更愿意尝鲜。他们是《跨越鸿沟》里说的早期采用者。

粗糙的新功能，不用一上来就面对所有用户。先放进实验室，让愿意尝鲜的人试。他们的反馈更有建设性，容忍度也更高。功能验证了，再推给所有人。验证没通过，随时关掉，成本很低。

这些早期采用者的参与，还有助于搭建社区。他们愿意反馈、愿意讨论，产品里就有了用户的生命力。

同事还提出一个更极端的观点：实验室里的功能，完全不用等设计师出稿。工程师直接动手，快速把东西丢上去，提供一个可点击的原型就够了。

早期采用者点完就知道：这个功能有没有吸引力，值不值得继续做。他们要的不是精致，是体感。

所以实验室不只是“把粗糙控制在安全范围内”。它甚至是无需设计的，专门用来判断功能该不该上。工程师快速做出来，早期采用者和产品决策者快速上手、快速体验，从而快速决定：往前推，还是果断扔掉。

这是最小成本、最快速度的试错。在这个时代，快比什么都重要。

## 从中间开始

不要按部就班地做完所有基础工作，再去验证核心想法。先做最有表现力、最能验证结论的部分。

Tony 经常提到这个观点。这部分做完，上手体验，就知道事情是不是靠谱，是不是值得做完。

比如做 demo，客户端和服务端用“假协议”配合，快速粗糙地达到可点击、能上手体验。这比精细化完整实现更有意义。20% 的精力，就能验证事情是否值得 100% 做完。

先做出不一样的、有挑战的、有创造力的部分，再做平凡的部分。搞定了有表现力的核心，平凡枯燥的体力活也变得有意义了。

画龙点睛，不应该把龙都画好了，再画眼睛。而是先实验眼睛的不同可能性，搞定了有表现力的眼睛，再画大工作量的身体。

Shape Up 把这叫“从中间开始”——Start in the middle。不要自下而上垒砖块，而是直接跳到中间有趣的部分。他们给“中间”定了三个标准：

1. 必须是核心。没有它，其它工作就毫无意义。
2. 必须小。小到几天内可以验证完毕。
3. 必须有趣。是以前没做过的、可以消除不确定性、增强团队信心的。

对创业团队来说，学会从中间开始，能极大提高效率。

## 快速 build 的力量

为什么要快速做出来？因为产品在用户那里能不能有化学反应，有没有那个“力”，只有上手之后才能感受到。达到了那个点，市场才有机会放大。

我陆续听朋友说过几个腾讯的故事，都说明了这一点。

第一个是 QQ 游戏的起源。在腾讯还没开始做游戏那会儿，Pony 觉得游戏是个非常好的方向，希望公司能往这个方向投入研发资源。但当时腾讯正处于流量大幅上涨阶段，Tony 带着研发团队费劲地应对着隔段时间就可能翻番的压力，对做新项目——尤其是从未涉猎的游戏项目，尤其是已经有很强的对手（北联众、南中游）——并没有太大兴趣。

但 Pony 极其坚持。反复要求之下，Tony 安排了两个半人做 MVP 版本。

当第一个 MVP 很快出来时，Tony 看到了 QQ 好友列表里，好友正在玩的游戏，并且可以点击参加。他意识到，或许真的能做出个不一样的游戏产品。于是迅速加大投入。

第二个是微信和米聊的故事。微信 1.0 时，基本上 100 人进来，90 人走掉。这样的留存率，看不到机会。后来微信与米聊近乎同时看到了 Talkbox 的语音功能——这种形式本质上不新鲜，更早期 QQ 里就有过类似设计，但时机到了，数据极佳。

于是微信与米聊都很快发布了语音。用户迅速增长，留存开始提升，100 人进来，能有 50 人留下。

到差不多 8 月，米聊就输了——输在了后台的稳定性、语音的压缩等更极致的体验上。当时微信把那批“能在聚会中，拿对方手机过来，装上 app 的社牛们”都拉过来了。

这个过程中，Talkbox 过早地露了富，微信和米聊非常快速地迭代，都是关键。

第三个是 QQ 群的由来。最早的 QQ 群，是因为产研的人要约个一群人的饭局，无论是通过邮件还是 QQ 一对一私聊，都很不方便。于是思考了“QQ + 邮件群发”，自己做了个群功能。几经迭代，成了 QQ 群。

第四个是微信红包的故事。

第一个版本的微信红包是利用公众号做的。三周做出来，没有正式发布，因为在公众号上做，没有测试环境，于是大家自己玩，而且玩得特别疯。有些同事不小心发到了群里和朋友圈里，结果成了第一个开始蔓延的种子，在短时间内引爆。

这个设计之后的大概四五个月，红包一直保持着需要关注公众号、然后通过公众号发的设计。

Tony 建议可以将红包挪到加号里面，为了这个目的，三次跑去广州找 Allen 吃饭讨论。Allen 都是拒绝的，因为加号里面的东西应该是 IM 相关，红包作为一个支付相关的插件，不应该出现在那个位置。

但第四次去广州时，Allen 很高兴地展示新的红包设计——这时红包的位置已经在加号里了。能这么顺畅地接受，是因为团队里有个小伙伴也这么认为，并且直接 build 了一个版本。Allen 看过之后，迅速认可：这就是我想要的。而且也是自洽的——支付也应该是 IM 的一个重要组成部分，出现在加号里，也对。

光靠嘴说，说三次都没用。做出来给人看，一次就够了。

还有个细节是随机红包的由来。最开始都是均摊的红包，但内部测试时大家发红包都很节制，一毛钱一毛钱地发，领起来觉得不刺激。这反而激发了随机红包的点子——红包有大有小，就看你手气了。抢到大红包的人会特别开心，口碑传播很快。

马化腾后来总结微信红包是“社交金融游戏”。这六个字很经典：具有金融属性，但大家都会当游戏来玩，所以传播才会那么广泛。

这几个故事的共同点是：快速 build 出一个版本，上手体验，就能感受到内在有没有达到那个点。达到了，才值得加大投入。没有这个版本，光靠想象和讨论，判断不了。

## QQ 的传说

之前在网上流传很广的“腾讯产品经理考题”：1998 年，QQ 开始规划，1999 年 2 月推出 Beta1 版本。假如 Beta1 版本只能实现 3 个特性，优先推哪三个呢？

1. 卡通头像：每个用户选一个卡通形象代表自己。
2. 不可窃听安全通讯：消息加密，防止被第三方截获。
3. 聊天室：多人在同一个房间里公开聊天。
4. 很小的 .exe 文件：安装包尽可能小，下载快。
5. 皮肤：用户可以自定义界面外观。
6. 速度超快：消息发出后几乎即时送达。
7. 聊天记录管理器：保存和查看历史聊天记录。
8. 语音：用语音对话，不用打字。
9. 视频：面对面视频通话。
10. 看谁在线上：好友列表显示谁正在线。
11. 传文件：给好友发送文件。
12. 表情：聊天时发送表情图片。

答案是：卡通头像和看谁在线。

很小的客户端和超快的速度不在规划里，是技术栈带来的。但正是这几个特性，让 QQ 站住了脚。

### 11 周做出来

1998 年 11 月中旬，团队从白板上手画的 3 条协议开始：登录、收发消息、登出。11 周后，1999 年 2 月 10 日对外发布。

Tony 负责架构设计，Free 写前端（甚至还是从气象局下班后过去写），Kenny 写后端。C/S 协议解耦，各自完成逻辑后才联调。

这是个极其粗糙的产品。没有语音、视频、传文件、聊天记录管理器。但抓住了核心：让人们能快速找到彼此，并开始聊天。

### 做对了什么

卡通头像带来想象空间，用户有天然的认同感。

看谁在线，是最能粘住用户的特性。产品原型在 1 月可用后，团队邀请了几位网友使用。遇到的问题是：如何让他们不用记 QQ 号码，就能直接添加？2-3 天就做出来了，迅速成为最吸引用户的特性。

好友列表存在云端，而不是客户端。这是为了适应网吧场景，许多国人没有自己的电脑，上网需要去网吧。任何人用任何一台电脑，都能找到自己的朋友。技术难度不大，关键是把它当成最重要的事。

很小的客户端，C++ 静态编译，一共 200K，比同类产品小得多。速度超快，0.5 秒反应。稳定和高性能。

相比 PCICQ 使用 Windows 服务器，OICQ 用了 Linux，并且使用了 UDP 协议。单台服务器同时跑了很多其他业务，就支撑了 2000 人同时在线。

当时的对手 PCICQ，是飞华中标的招标项目。开发者极有才华，一个人用 Delphi 完成了服务端和客户端。但项目做完了，失去了快速迭代、持续迭代的空间。PCICQ 每次掉线，OICQ 就迎来一拨新用户。

### 先能用，再好用

早年间，QQ 资金非常捉襟见肘，需要用最少的服务器，支撑尽可能多的在线用户。有一次遇到问题：每周六晚上八点，会有一轮流量高峰。眼见周末将至，Tony 看到后台开发 Kenny 还在打游戏，问他这个问题解决了没有。

Kenny 轻松地说，已经搞定了。搞定的方法很粗暴：在后台设置，性能特别吃紧的时段（比如周六晚上八点到九点），每台电脑只允许两个 QQ 登录。当时有不少人有多个 QQ 号码，喜欢一机多开。

简单粗暴，但有效地降低了系统负载，也给了后端更充裕的时间，从根本上解决问题。

类似的智慧经常听到。火柴流水线上偶尔会有没装火柴的空盒子，完美方案是机器识别加机械手，粗暴方案是开个大风扇。太空失重环境下能用的笔，完美方案是研发特制圆珠笔，粗暴方案是铅笔。故事听着痛快，但工作中能这样想问题的人并不多。

QQ 上线后，Kenny 为了方便大家看一天里哪个时间用户在线最高，写了一个简单统计脚本，每 5 分钟生成一张静态图，挂在官网首页公开。这个随手写的脚本，后来沿用了很多年，经历了 oicq.com、tencent.com、qq.com 几个时代的官网。一旦曲线出现锯齿或跳水，就知道服务端出了问题。

先能用，再好用。快速地、聪明地、低成本地解决问题，然后再慢慢优化。

### 快速迭代

QQ 发布之初，一周发布 5-6 次。

早期没有太多约束，从需求到开发上线，一气呵成。用户在聊天室捣乱，Free 快速做了个小黑屋功能上线，马上就能用。

Pony 想法极多，会提出很多需求，而且口才极好说服力很强。比如提了 8 个需求，到 Tony 手里会有 50% 被排上，剩 4 个。到 Free 和 Kenny 手里，他们还会扔掉一些，只做 2 个。但往往在这 2 个之外，还会有惊喜。

这是很小的团队，面对面沟通带来的默契。文档之外，足够多的沟通，平时形成的共识，知道“本质上要什么”，然后用最直截了当的做法实现。

### 核心是什么

开发者和用户在一起，听用户的声音，有同理心。每次迭代，保持着核心功能的简单。

有 UI，画出来，比单纯用嘴说有效率，更容易确定——对，这就是我想要的。

不是做完所有细节，而是用很短的时间，把最核心的部分做出来，其他部分甚至只是填充测试数据，快速验证。不是做完一桌菜，而是做最重要的几道菜。满足了核心需求，实验成本低。用 20% 的精力做掉 80% 的事情。

早年间，到处都是刚需，只要做出来，做得比别人好，产生了网络效应，就能站住脚。刚需反而容易抽象出本质需求。而非刚需，不知道是自己做得不好，还是伪需求。

## 现在的粗糙更难

很多年前，用户的需求普遍没被满足。那时有种“插根扁担就能开花”的感觉，只要做了，做对了，用户就很开心。

QQ 当年 200K 的客户端，3 条协议，11 周做出来，用户就接受了。因为当时没有更好的选择。

现在不一样了。经过互联网、移动互联网、AI 的洗礼，大多数基础需求已经被满足。用户审美疲劳了，懒得装新软件了，口味也被各种产品养刁了。

特别粗糙的 MVP，不那么容易吸引用户了。MVP 的短板不能太短。

但粗糙的本质没变：抓住核心，其他可以暂时放下。

变化的是：什么是核心。

以前，核心是功能本身。能聊天就行，界面丑点无所谓。现在，核心包括了基本的体验。界面太丑，用户不会给你第二次机会。

所以现在的粗糙，是有选择的粗糙。

在关键体验上不能粗糙。UI 要过得去，核心功能要顺滑，响应速度要快。这些是门槛，达不到就出局。

什么是关键体验？就是 MVP 要回答的核心问题：你解决了用户的什么问题，怎么解决的。

用户来是为了什么？这个目的要能快速达成。产品的核心价值是什么？要能清晰体现。用户的核心动作是什么？要能顺畅完成。

判断标准很简单：如果这个地方做不好，用户会立刻离开吗？如果会，这就是关键体验。

这些核心体验，是用户判断“这个产品行不行”的标准。做不好，用户不会给你第二次机会。

在非关键功能上可以粗糙。后台管理可以简陋，一些边缘功能可以暂时不做，数据报表可以手工导出。

找到最小可行的“不粗糙”。不是所有地方都完美，而是在用户看得见、感受得到的地方，达到及格线。

QQ 当年的“不粗糙”是：稳定、快速、小巧。这些是当时的门槛。现在的门槛更高了，但逻辑是一样的：找到当下的门槛，跨过去，其他的可以晚点再说。

## 最小可进化产品

MVP 强调的是可行——能用就行。但光能用还不够，产品需要能进化。于是有了另一个说法：最小可进化产品（MEP，Minimum Evolvable Product）。

MEP 强调的是：能响应市场压力，能长出新的形态。

产品早期版本只需要做到一件事：在一小群可能会尝试的人面前存活下来。你不是在构建最终形态，你是在构建能进化的东西。

微信是个好例子。

1.0 版本只能发文字消息。没有朋友圈，没有公众号，没有支付，没有小程序。放到今天看，简陋得不像话。但它解决了一个问题：免费发消息。这就够了。

然后它开始进化。2.0 加了语音，用户留存立刻提升。3.0 加了摇一摇和漂流瓶，用户量暴涨。4.0 加了朋友圈，用户开始在上面花时间。5.0 加了支付。7.0 加了小程序。

每一步都不是一开始就规划好的，而是在上一步站稳之后，根据用户的反馈和市场的变化，长出来的。

如果 1.0 就想把朋友圈、支付、小程序全做进去，大概率做不出来，做出来用户也消化不了。`,
  },
  {
    id: '9',
    platform: 'github',
    title: '好想法是怎么冒出来的？',
    category: 'pm',
    image: '/images/pm4.jpg',
    link: 'https://github.com/wulujia/growing-in-cracks/blob/main/book/pitch.md',
    tags: ['好想法是怎么冒出来的'],
    summary: ' --- 创意的来源 You can\'t connect the dots looking forward; you can only connect them looking backwards. 你无法预先把生命中的点滴串联起来，只有在...',
    originalText: `好想法是怎么冒出来的？

---

# 创意的来源

> You can't connect the dots looking forward; you can only connect them looking backwards.
> 你无法预先把生命中的点滴串联起来，只有在回顾时才能看到它们之间的联系。
>
> —— Steve Jobs

很多人以为创意是灵光一现。其实不是，创意发生是有系统，有规律的。

## 准备：建立你的创意系统

### 生活在未来

Paul Graham 说过一句话：Live in the future, then build what's missing. 先活在未来，再造出缺失的东西。

什么是“生活在未来”？不是研究趋势，不是学习新技术，而是用少数人在用但未来会普及的方式来生活。

2007 年大多数人还在用功能机，有些人已经用智能手机处理所有事情。他们就是生活在未来。他们会发现很多东西缺失，比如没有好用的照片分享应用，没有方便的移动支付。这些缺失，就是创业机会。

我从安全领域进入智能手机，再到 AI，一直在体验和学习新东西。当我把 AI 深度融入日常工作流程时，我遇到的问题，就是未来大众会遇到的问题。

你不是“看”未来，是“活”在未来。在这个过程中，你自然会注意到缺失的东西。前沿用户的痛点，往往还没有好的解决方案。

### 保持长期记录

创意不是空中楼阁。需要一个地方存储你看到的、想到的。

很多人以为记住就行。其实不行。人脑记忆会美化、会扭曲、会遗忘。写下来，才能回头连点成线。

我自己从 2016 年 10 月开始写创业笔记，到现在近千篇。看起来很多，汇总起来只有 2.1 兆。

每次遇到问题，翻翻过去的记录，常常发现早就思考过类似的东西。有时候是一个解决方案，有时候是一个教训。这些记录就是你的创意素材库。

记录的习惯可以训练观察力。《洞察：精确观察与有效沟通的艺术》里提到，FBI 和海豹突击队都在用艺术品训练观察。方法很简单：看一幅画，转身，复述你看到的一切。

这个训练的要点是：评估、分析、表达、适应。看见什么，分析什么，说出来，下次做得更好。

创业也一样。遇到一个问题，记下来。分析为什么发生，写下来。下次遇到类似问题，你会处理得更好。

具体怎么做，我用手机自带的备忘录随手记。想到什么，打开手机，写几个词或一两句话。散步时的点子，看书时的感触，讨论中的灵感，都记下来。

隔一两天翻一遍。还觉得有意思的，分类处理。该做的做，该写的写，该分享的分享。处理后就归档，保持清空状态。

长期积累下来，这些记录会成为你独特的资产。别人看到的是一个现象，你看到的是一条线索，因为你记录了前因后果。

### 模仿好东西

好创意从哪里来。很多时候，是从模仿开始的。

这不丢人。毕加索说过，好的艺术家抄，伟大的艺术家偷。乔布斯也引用过这句话。意思是，好的艺术家会模仿表面，伟大的艺术家会偷走精髓，然后变成自己的。

创业也一样。看到好东西，不是绕着走，而是学过来。

抄思路，抄方法。这个世界就是相互借鉴，站在巨人的肩膀上，多解决一点问题，才不断进步。

但很多人不敢抄，或者不会抄。不敢抄，是觉得没面子，要做就做点不一样的。不会抄，是只学皮毛，没学到精髓。

怎么抄才有效？先完整照搬，再吃透改进。华为早年学 IBM 的管理体系，就是强制执行。哪怕有些地方生搬硬套，水土不服，也要先做起来。任正非当时的说法是“先僵化、后优化、再固化”。为什么要僵化。因为你还没吃透，你的“改进”往往是瞎改。等真正理解了，再根据自己的情况调整。

这是个笨办法，但扎实。

抄，不是简单的复制粘贴。抄的过程是学习的过程，是刻意练习。

《赖声川的创意学》里讲过一位建筑师的故事：

> 我看到他从包包中拿出纸和笔开始画画，画的全部是结构。我问他在干什么，他让我看他从书上翻到的一栋新大楼照片。他在纸上将这栋大楼拆开来，一层一层地，包含一切的管线，让它只剩下一个最简单的结构。然后他又在纸上把这栋房子重新拼起来，拼好了再找另外一栋房子来解构。他告诉我，他的星期天就这么过。

这就是高手的练习方式。不是走马观花地看，而是拆开来，看结构，看底层逻辑，然后重新拼起来。这个过程中，你会理解为什么这么设计，哪里是关键，哪里可以变通。

做产品也一样。看到好产品，不要只停留在“挺好”的印象。要拆开来看，用户路径是什么，核心功能是什么，为什么这样组织信息架构。拆多了，你就有了自己的判断。

抄思路，不一定从竞品抄。更理想的方式是“类比”，从另一个行业借鉴灵感。所以要大量阅读，大量看其他产品。跨界的灵感往往更有价值。

最后说一句。功能、特性可以抄，灵魂抄不来。一款产品，精神内核是什么，愿景是什么，为谁解决什么问题，这些很难被抄走。

所以在抄的过程中，要找到自己的灵魂。

### 打破习惯

对世界保持好奇，对新事物保持敏感，创意自然会来找你。

但大多数人的问题是，习惯会让人麻木。你每天走同样的路，吃同样的饭，看同样类型的内容，大脑就进入自动驾驶模式。这时你的感知被关闭了，好奇心也被关闭了。

我自己也有这个问题。对吃不讲究，找到一家“还行”的餐厅，就能连续吃一个月。看片也是，只挑自己喜欢的类型。时间久了，发现自己越来越固化。

后来我有意识地做了些改变。

每天换一家餐厅，直到把附近吃遍。喜欢不喜欢不重要，先进去再说。

把 IMDB Top 250 都看了，或者至少每个类别的 Top 10 看了。不只挑喜欢的类型。

换不同的交通工具、路线通勤。偶尔试试用非惯用手刷牙、写字。

这些都是小事，但有用。你会发现，当你有意识地打破习惯，你对世界的敏感度会提高。你会注意到以前忽略的东西，会产生以前没有的想法。

打破习惯的本质，是保持对世界的敏感。当你对世界敏感，你就能注意到别人注意不到的东西。这就是创意的起点。

Paul Graham 说：Make yourself perfect and then just paint naturally。让自己变得完美，然后自然地创作。

不是追求完美主义，而是让自己成为一个准备好的人。持续输入，持续学习，保持好奇。当你准备好了，创意自然会来。

## 涌现：创意如何发生

### 注意到问题

创意不是想出来的，是注意到的。

很多人想创业，就坐下来想，我该做什么。想来想去，想不出来。或者想出来的，都是些不靠谱的点子。

为什么。因为方向错了。创意不是坐在那里冥思苦想就能想出来的，而是在生活中注意到的。

你在用某个产品，觉得不顺手。你在做某件事，发现很麻烦。你听朋友抱怨，某个问题一直解决不了。这些都是创意的来源。

什么样的问题值得注意？

- 自己遇到的问题。你自己遇到，说明这个问题真实存在。不是想象出来的伪需求。
- 现有方案解决不好的问题。市面上有解决方案，但都不够好，或者根本没有，这就是机会。
- 还挺难的问题。不是告诉别人方法，别人就能轻易自己解决的。如果太容易，就不需要你。

知识星球就是这样来的。我们在工作中用微信群交流，慢慢发现了痛点：

- 没有内容沉淀。文件、图片、讨论等有价值的内容，除非专人整理，否则很快被湮没。你昨天在群里看到一个有用的链接，今天想找，翻了半天找不到。
- 信息密度低。歪楼、表情包、红包、接龙，灵活的形态反而导致有价值的内容少。你想看看大家对某个问题的讨论，结果大部分是闲聊和表情包。
- 群干扰太大。有些人加群后的第一件事是免打扰。因为群消息太多，但真正有价值的又太少。你不得不选择屏蔽，但屏蔽后又可能错过重要信息。

这些问题，微信群解决不了。微信是通用工具，照顾所有场景，就无法深入优化特定场景。而且这个问题还挺难，需要重新思考内容的组织方式，需要设计新的交互。

所以我们做了知识星球。

很多人会过滤掉这些问题。觉得这个方向不性感，或者觉得这个事情太麻烦，就自动屏蔽了。

要关掉这些过滤器。对现状保持不满，对问题保持敏感。创意就藏在这些你注意到的问题里。

### 连接与涌现

赖声川在描述对《如梦之梦》创意的过程时说：

> 无论如何，回想起来，那天发生的事挺不可思议的。要发生那种灵感，需要发生两件事：
>
> 1．我生命经验中的许多事件必须已经被储藏在某处。
> 2．必须有一种机制被启动，知道在哪里找这些事件，以及哪些事件能够跟哪些事件串连在一起。
>
> 如果我们的心像一台电脑，在创意发生的一刹那，就是一种软件被启动了，自动寻找档案、挑选档案，并将这些档案放置在同一个新档之中。
>
> 这就是灵感的发生。

赖声川自己详细记录了这个连接过程。

1990 年，他在罗马看到一幅“画中画”，冒出“故事中的故事”的构想，记在笔记本里，再没多想。

1999 年，去法国城堡旅行，看到一位法国外交官的画像。他习惯性地玩“如果”游戏：如果这位外交官不是驻意大利，而是驻中国，如果他爱上中国女人，带回法国，她站在这城堡看日落会想什么。有趣，但也没多想。

同年，伦敦发生火车对撞事故。几周后他读报纸，死亡人数向下修正。因为有人从废墟站起来，发现没受伤，直接买机票出国了。后来又回家了。他看呆了，觉得这是现代人的残酷写照。

不久又看到一篇医学文章，讲现代医学越来越多无法诊断的病症。病人会死，却不知死因。

11 月，他去印度菩提迦叶参加佛法研习营。随手带了本《西藏生死书》在路上翻。某天晚上，读到一位年轻医生第一天上班就遭遇病人连续死亡的故事。书里说，面对濒死病人，最起码能做的就是坐在旁边，听他讲故事。

那一刻，9 年里所有不相关的记忆突然涌出来，串联在一起。画中画的构想成了框架，法国城堡的女人、车祸、绝症、医生的故事，全部找到自己的位置。架构清晰，逻辑通畅。

第二天下午，他坐在菩提树旁的舍利塔边，看着信徒绕塔，把所有剧情写在一张纸上。看着绕塔的人流，他又想到：如果让观众坐中间，演员环绕观众表演呢。

于是《如梦之梦》的形式与内容同时完成。从构想到完整作品，9 年。但真正的“灵感”发生，只是那个印度的夜晚。

这段话说清楚了创意的本质：连接。

你积累的经验、知识、观察，平时分散存放在大脑的不同角落。某个时刻，一个外部刺激，触发了某种机制，把这些碎片连接起来。创意就这样涌现了。

前面说到，我们在微信群里发现了痛点：没有内容沉淀、信息密度低、干扰太大。该怎么解决？

我想起了很多年前经营过信息安全论坛的经历。在论坛里，内容是结构化的，可以沉淀。讨论是有主题的，信息密度高。版主可以管理，噪音少。

这些特点，正好能解决微信群的问题。

于是我把两个点连接起来：论坛的内容组织方式 + 移动场景的便捷性。做了一个“手机论坛”，这就是知识星球的前身。

很多人都用过论坛，很多人都遇到过微信群的问题。但只有准备好的头脑能把这两个点连接起来。

连接可以跨界——在 A 行业的事，可能可以借用到 B 行业。在自然界发生的事情，可能可以在业务中借鉴。跨界的连接往往更有价值，因为大多数人只在自己的领域里打转。

微信红包也是个典型例子。

腾讯有个传统习俗，每年春节回来第一天上班，从马化腾到总经理级别的管理层都要给团队发红包。几千人排队领红包，有人凌晨三四点就去排队，像买春运火车票。这是一个时间和金钱成本都很高的事情。

财付通团队看到这个场景，把几个点连接起来了：传统发红包习俗、公司痛点、支付技术、微信社交平台。三周做出来，内部测试时就爆了。2014 年春节，微信红包引爆了整个春节。

作家普罗姆说过：创意是将似乎不连贯的事物连结在一起的能力。

乔布斯说：你无法预先把点连起来，只有在回顾时才能看到。

你的独特经历会成为独特优势。你走过的路，学过的东西，做过的项目，遇到的人，这些看似不相关的点，在某个时刻会连接起来，成为别人无法复制的创意。

## Slax Note 的实践

Slax 系列产品是面向全球用户的，由一支出海团队打造。知识星球相对稳定后，我抽出部分精力和这支团队合作，参与规划和设计了这一系列产品。

Slax Note 也是注意到问题，然后连接起来的例子。

我的灵感经常来自两个场景，一是洗澡，二是散步。但这两个场景下，掏出手机打字记录很不方便。而且我试过用文字简单记几个词，几天后回顾时，经常忘了当时想的是什么。

这个问题困扰了我很久。直到 AI 语音识别技术成熟了。

我把几个点连接起来：语音记录 + AI 转文字 + 快速整理。做了 Slax Note。打开就能说，说完就能用。洗澡时想到什么，散步时想到什么，立刻就能记下来。

为什么这个值得做。

- 自己需要，天天使用。如果不是我自己会用的东西，我很有可能没有好手感。我现在每天都在用 Slax Note 记东西，散步时想到什么，随口说几句，回家就能整理成文字。
- 我认为能做出不一样。市面上语音笔记产品很多，但我希望 Slax Note 是最简单的。打开就会用，不需要学习。这是我的选择。而且在我视角下，笔记是个“输入与输出工具”，输入之后，有无限的场景可以探索和深化——甚至也包括社区，这些都是潜在的不一样。
- 有长期迭代空间。从语音转文字开始，可以做场景化的润色，可以做笔记间的关联，可以做回听和对话。能做十年，甚至二十年。

这就是我选择做 Slax Note 的原因：自己需要、能做出不一样、有长期空间。

---

回到开头乔布斯的那句话：你无法预先把点连起来，只有在回顾时才能看到。

你可以做的是，让自己有更多可以用于连接的“点”。

生活在未来，保持记录，模仿学习，打破习惯。这些都在让你积累经验、拓宽视野。

然后保持敏感。注意到问题，注意到机会，注意到那些别人忽略的东西。

某个时刻，那些看似不相关的经历会连接起来。创意就这样涌现。

创意不是灵光一现，是准备好的心智遇到了可以改进的问题。`,
  },
  {
    id: '10',
    platform: 'xhs',
    title: '双椒土豆拌饭',
    category: 'cooking',
    image: '/images/cook2.jpg',
    link: 'https://www.xiaohongshu.com/explore/68e774920000000003020173?xsec_token=ABYmltYOd9yhNTGXuQzMZ0jIdO6RY-GtYVboTVegEkLCo=&xsec_source=pc_search&source=web_profile_page',
    tags: ['双椒土豆拌饭'],
    summary: '比肉还好吃的双椒土豆拌饭🥔真的太下饭了‼️ 土豆炖的软软糯糯的，混合着青椒和小米辣的鲜辣味',
    originalText: `比肉还好吃的双椒土豆拌饭🥔真的太下饭了‼️
土豆炖的软软糯糯的，混合着青椒和小米辣的鲜辣味！
黏糊糊的，真的好好吃
1.油热倒入土豆，翻炒至表面微焦
2.倒入蒜末小米辣，翻炒出香味
3.加入2勺生抽、1勺老抽、1勺耗油、1勺白糖、1勺盐调味
4.翻炒均匀，加入适量开水淹没食材
5.关上锅盖焖煮15分钟
6.淋上小碗淀粉水，翻炒均匀至汤汁浓稠
7.倒入青椒翻拌均匀即可
8.浇在米饭上真的太香了！`,
  },
  {
    id: '11',
    platform: 'xhs',
    title: 'A2UI',
    category: 'design',
    image: '/images/design1.jpg',
    link: 'https://www.xiaohongshu.com/explore/69b81275000000001e00efa7?xsec_token=ABm6Puy-ltnhRg2QRial7pLJaJJe3crZTvBeo-CabrquE=&xsec_source=pc_search&source=web_search_result_notes',
    tags: ['A2UI'],
    summary: '被Claude新功能惊艳到了 📮Claude前几天上线了Diagram功能，能在对话框里直接生成可互动的图表',
    originalText: `被Claude新功能惊艳到了
📮Claude前几天上线了Diagram功能，能在对话框里直接生成可互动的图表。目前用下来非常喜欢，因为它真的是可以为任何人，用可视化更好的解释一个原理/问题。就像官方发布视频说的“Let Claude Show You”，建议大家都去试试！
	
💛PS. 很多人可能分不清它和已经有的Claude Artifact有什么区别。我的理解是, Diagram的核心目的是教“懂”你。所以其实可视化不是重点，重点是他会帮你把复杂的逻辑拆解开，用图一步一步解释`,
  },
  {
    id: '12',
    platform: 'xhs',
    title: '交互设计',
    category: 'design',
    image: '/images/design2.jpg',
    link: 'https://www.xiaohongshu.com/explore/69b1614b000000001d012d32?xsec_token=ABrQtTEm4DUJUW4rCCoXhKiJ5gBfhcQ1PaUabiBzjwjsY=&xsec_source=pc_search&source=web_search_result_notes',
    tags: ['交互设计'],
    summary: '这个交互可以学起来 对话流时间微缩进度指示器 跟AI对话，一个非常好的历史对话查找交互，来自X，Opencode也在用这个交互，推荐大家用一下这个交互',
    originalText: `这个交互可以学起来
对话流时间微缩进度指示器
跟AI对话，一个非常好的历史对话查找交互，来自X，Opencode也在用这个交互，推荐大家用一下这个交互。`,
  },
  {
    id: '13',
    platform: 'wechat',
    title: '幕后产品读书笔记',
    category: 'read',
    image: '/images/read.png',
    link: 'https://shuhuaweng.cn/blogs/articles/3.html',
    tags: ['幕后产品读书笔记'],
    summary: '《幕后产品：打造突破式产品思维》 作者：王诗沐，⽹易云⾳乐幕后产品经理，曾任⽹易云⾳乐副总裁',
    originalText: `# 《幕后产品：打造突破式产品思维》

作者：王诗沐，⽹易云⾳乐幕后产品经理，曾任⽹易云⾳乐副总裁。

“在偶尔聊到⼀些产品交互的细节和⼀些功能⼊⼝的位置时，诗沐兄总可以快速且精确地讲出如此设计的⽬的。”⸺⾳遇创始⼈Albert

# 产品经理需要具备的四个素质

创业精神、终⾝学习、善于联想、善于决断（创业、求知、联想、善断） 。

• 产品经理是⼀个综合型职业，所需能⼒范围涵盖美学、⼼理学、经济学、市场营销、管理学等诸多⽅⾯。

顶尖的产品经理必须是⼀个顶尖的商业问题解决者、⼀个善于深度思考和⾃我迭代进化的⼈。

? ⼀个好的产品也应该在获得⼤量⽤⼾和营收之外对社会的进步、⼈们的美好⽣活有所贡献。

产品经理应该具备的第⼀个素质就是创业⼼态。⾃⾝拥有创业⼼态的⼈，不需要给他设定繁杂的KPI和管理制度，他也会为了做好产品⽽燃烧⾃⼰，晚上睡觉做梦时甚⾄都会思考⽤⼾需求、产品良机。很多优秀产品光鲜亮丽的背后是⼀个⼜⼀个的困难，甚⾄九死⼀⽣的境况。拥有创业⼼态的⼈才能在产品困难和危急的时候顶住压⼒、坚持不懈；⽽如果没有这样的⼼态，畏难情绪、撒⼿不管、推卸责任则是常有的事。希望每⼀位⽮志做产品经理的⼈，做事前先想想⾃⼰做的产品如果失败了会怎么样，遇到了困难怎么办。只有充分了解和有所准备，我们才能磨砺出强⼤的内⼼，成为优秀的产品经理。

产品经理需要具备的第⼆个素质是求知⼼态，需要⼀直保持饥渴的学习⼼态。求知欲强的⼈⾃⾝就像海绵，在互联⽹⻜速发展的环境中吸收知识的速度就⽐其他⼈快，产品经理本⾝的⼯作涉猎很⼴，从市场、⽤⼾、产品、设计、运营、技术、商业、到⼼理学、美学，可谓包罗万象，顶尖的产品经理对这些都要有所研究，甚⾄对若⼲项要达到精通。很多互联⽹公司在⾯试产品经理时，为了考察产品经理的求知⼼态，会看看⾯试者的⼿机寻找其中有没有⼀些新奇的APP，有时会问：最近你有没有遇到觉得很好玩的产品？产品经理应当去看⼀些⼯具书，如与⽤⼾研究、交互设计相关的书籍；看⼀些经典的与市场相关的书籍，第⼀时间去了解互联⽹的新技术、新⽅向；在每天⼯作、⽣活的⼗⼏个⼩时中不断积累知识；如果希望了解⽤⼾需求，就可以在乘坐地铁去上班的途中观察⻋上的男⽣、⼥⽣正在使⽤什么产品、是怎么使⽤的。

产品经理需要具备的第三个素质是联想。产品经理的⼯作本质上是什么？是解决问题，⽽“联想”是其关键素质。它并⾮凭空创造，⽽是建⽴在对⽣活的敏锐洞察、经验的归纳总结之上，将看似⽆关的事物建⽴联系，从⽽激发产品创意。⽐如，⽹易云⾳乐标志性的⿊胶唱⽚播放界⾯，便是源于团队看到⼀张⿊胶唱⽚的照⽚时联想到的，是他们从⿊胶唱⽚所传递的⾼品质、有内涵的⽓质，联想到产品希望传达给⽤⼾的感觉，从⽽诞⽣的经典设计。

产品经理需要具备的第四个素质是善断。王诗沐常以古代谋⼠来⽐喻产品经理。唐太宗李世⺠曾夸奖⾃⼰的两位宰相“房谋杜断”，即房⽞龄善谋，能提出精辟的谋略和具体的办法，但往往不能做决定；⽽杜如晦善断，能对问题以及谋略加以分析，判断出该⽤哪种办法。对于产品经理⽽⾔，联想能⼒是出谋划策，⽽善断能⼒则是要在复杂变化的互联⽹环境中做出最有利于产品⽬标的决策。

举个例⼦，⽹易云⾳乐是怎么想到做导⼊歌单功能的呢？⽹易云⾳乐推出导⼊歌单功能，源于早期从⾳乐发烧友切⼊市场的战略。当时，资深⽤⼾因歌单迁移成本⾼⽽不愿更换平台，这成为⽹易云⾳乐吸引⽤⼾的⼀⼤障碍。受互联⽹各产品之间导⼊博客⽂章、导⼊相册、导⼊邮件等功能启发，⽹易云⾳乐做了导⼊歌单功能，让⽤⼾⼀键即可将⾃⼰在原来产品中收藏的歌曲迁移到⽹易云⾳乐上，团队决定开发此功能以降低迁移⻔槛。尽管担⼼此举可能激化与竞争对⼿的⽭盾，但决策者最终下定决⼼上线导⼊歌单功能。导⼊歌单功能虽未⼤规模宣传，却凭借⼝碑在⾳乐爱好者圈层中迅速传播，有效解决了⽤⼾痛点，助⼒⽹易云⾳乐在短时间内聚集⼤量核⼼⽤⼾，为其后续发展奠定了坚实基础。

善断不仅需要勇⽓和决⼼，更需要严谨的⽅法。在产品经理的⽇常⼯作中，判断⼀个版本中需求、功能的优先级最常⻅。这个需求该不该现在做？做到什么程度？此外，在多个产品设计⽅案中选择也是经常⾯临的情况；更⾼级的，还有产品战略、市场竞争策略的选择。

在做判断的时候，需要注意什么呢？⾸先是要抓住重点。例如，对于宏观的⽤⼾体验⽽⾔，产品功能的影响⼤于交互设计的，⽽交互设计的影响⼜⼤于视觉设计的，在决定⼀个按钮摆放的位置时，应最优先考虑产品功能层⾯，最后考虑美感层⾯。其次是不追求完美。最后还需要有实验意识。在⽆法抉择要不要做⼀个功能时，可以⽤最低的产品成本⸺通常是⼀个“简陋”的产品原型⸺实验⾃⼰的想法，然后观察⽤⼾反馈和数据来做后续的判断。

创业和求知是态度，决定了产品经理职业天花板的⾼度；⽽联想和善断则帮助产品经理向上发展，在产品⼯作中不仅是⼀个执⾏者，⽽且能独当⼀⾯。

# ⽤⼾篇

# ⽇复⼀⽇、年复⼀年地了解⽤⼾

. 产品经理将对⽤⼾需求的理解与⼤脑中的商业创意连接起来，创造出具有⽤⼾价值和商业价值的产品，因此了解⽤⼾是重中之重。

⽹易云2014年研究⽤⼾的案例：电⼦⾳乐的流⾏，源于其与年轻⼈群体，特别是游戏和竞技视频⽂化的深度绑定，通过⼀个个⼩圈⼦如“滚键盘党”、“抖腿党”等亚⽂化形式⾃下⽽上地传播开来。产品经理通过亲⼒亲为地研究⽤⼾，观察评论、与达⼈交流，发现了电⼦⾳乐粉丝鄙视“⼟嗨”、推崇专业分⽀（如EDM、House）和特定艺⼈（如A神、Tobu）等特征，并敏锐地捕捉到其与电竞⽂

化的关联。基于这些⼀⼿洞察，⽹易云⾳乐判断电⼦⾳乐是未来发展的趋势，通过扶持达⼈、推⼴歌单等运营策略，成功聚集了⼤量核⼼⽤⼾，如预料的那样，2015年，《Fade》在国内爆⽕，形成了活跃的社区氛围，从⽽⽹易云⾳乐抓住了电⼦⾳乐从⼩众⾛向主流的浪潮，实现了⽤⼾的快速增⻓。

• 理解⽤⼾⾮⼀⽇之功，这就如同⾼僧打坐参禅，每天的积累都让产品经理的功⼒加深，久⽽久之就变为其职场的核⼼竞争⼒。

• ⼤部分互联⽹从业者都是 $2 5 \\sim 3 5$ 岁的城市⽩领，他们对⼩学⽣、中学⽣、⽼⼈、蓝领，对⼆次元、娱乐时尚圈、城乡接合部的流⾏⽂化等可能都不了解，如果不亲⼒亲为，很难体会到⼤众⽤⼾的需求。

• 对于产品团队来说，其中的每个⼈都应该具有⽤⼾研究的能⼒，每⼀天都观察产品数据的变化、阅读⽤⼾在线反馈、在微博等社交媒体上搜索关键词观察⽤⼾关于产品的⾔论、不停地和⽤⼾交流等。

在⽤⼾研究时有以下三个关键因素需要考虑：⽤⼾是否是典型的⽬标⽤⼾？挖掘到的信息是否真实？怎么将⽤⼾研究的结论应⽤到产品设计中？怎样判断⽤⼾提供的信息是否真实呢？这取决于调研⼈员所⽤的⽅法和⾃⾝的经验。本质上，这属于沟通技巧，包含两个⽅⾯：⼀⽅⾯是引导⽤⼾尽可能多地、深⼊地表达⾃⼰的想法；另⼀⽅⾯是结合上下⽂，⽤⾃⼰的逻辑分析⽤⼾真正想表达的意思。

常⻅的⽤⼾研究⽅法分为定性研究和定量研究两类。具体的⽤⼾研究⽅法主要包含以下⼏种：

◦ 深⼊访谈：⽤⼤⽩话说，就是找典型⽬标⽤⼾聊天。切勿⼩看这个陪聊的事情，它是产品经理了解⽤⼾的最佳途径，没有之⼀。做访谈需要与⽤⼾交流，最重要的就是要有共情、共鸣、共话题。

◦ 焦点⼩组：由主持⼈引导多名⽤⼾进⾏的集体访谈，旨在通过观点碰撞⾼效获取多元信息。但其作为“双刃剑”，易受从众⼼理或隐私顾虑影响导致成员掩饰真实现想，甚⾄出现少数⼈主导、多数⼈附和的局⾯。因此，主持⼈必须精准控场，消除成员间的负⾯⼲扰，以确保每个⼈都能真实、客观地表达意⻅。

◦ 问卷调查：顾名思义，是⼀种定量研究。

◦ 可⽤性测试：可⽤性测试则是请⽤⼾实际使⽤产品或Demo，观察⽤⼾在使⽤过程中遇到的障碍，由此来发现产品可能存在的问题并提出改进意⻅。

◦ 留置研究：留置研究和可⽤性测试的区别在于，可⽤性测试是在现场时间段内进⾏的，⽽留置研究则是⽤⼾在实际场景⾥⻓时间使⽤中得出的，⽤⼾在这⼀过程中记录⾃⼰的使⽤感受、回答调研问题等，对产品的反馈会更加完善与真实。

以上这些⽅法都是为了形成⽤⼾画像，让产品经理脑海⾥对⽬标⽤⼾有⾮常具象和清晰的认识：有哪些⽤⼾群、他们各⾃是什么样的⼈、在各种产品功能⾯前会有什么样的反应。

如何将⽤⼾研究结论应⽤到产品设计中呢？整个过程与解数学应⽤题类似，⽤⼾研究的结论是条件之⼀，再加上对市场和竞争对⼿的分析，以及对产品⾃⾝优势和劣势的分析，综合求得⼀个最优解。这就是系统思维的运⽤。

# ⽤⼾群细分是最常⻅的⽤⼾研究⼿段。⼀下⼦理解所有⽤⼾是很难的，但是分⽽治之则会容易很多。

划分⽤⼾群直接产⽣的作⽤就是能更好地理解产品的⽬标⽤⼾和市场竞争情况，包括：有哪⼏类⽤⼾群、这些⽤⼾群的特点是什么、⽤⼾群数量⼤致是多少、竞争对⼿们覆盖了哪些⽤⼾群、哪个细分领域是市场空⽩、⽽哪个细分领域⼜是⻓期⽬标的必争之地、产品从起步到成熟的竞争策略是什么、先做哪个⽤⼾群，再做哪个⽤⼾群等。

⽹易云⾳乐⽴项初期，通过为期两周、覆盖约20名多元化⽤⼾的定性访谈，深⼊洞察⽤⼾⾏为与灵感，为了快速划分⽤⼾群，做了以下⼏件事：

1. 利⽤⾝边的资源进⾏定性的⽤⼾访谈，覆盖不同类型的⽤⼾；

2. 根据访谈的结果分析出划分⽤⼾群的因⼦；

3. 利⽤因⼦来划分⽤⼾群；

4. 通过问卷调查等⽅法来进⾏初步的验证。

调研发现，“⾳乐喜好程度”（决定使⽤⾏为与产品选择）与“年龄”（决定⼝味形成阶段）是划分⼈群的核⼼因⼦。基于此⼆维坐标系，产品将⽤⼾精准划分为学⽣意⻅领袖、普通学⽣、资深意⻅领袖、⼤众⽤⼾、⾏业从业者及⾏业精英六⼤群体。这种亲⼒亲为的底层调研，确保了产品经理能直观、真实地掌握⽤⼾画像，为后续产品设计奠定坚实基础。

相应地，⽹易云⾳乐调研了⾳乐市场上的竞争对⼿。⽹易云⾳乐⽴项时，⾳乐市场呈现红海竞争：QQ、酷狗、酷我及天天动听凭借多年积累深耕⼤众市场，占据流量⾼地；虾⽶与⾖瓣⾳乐则通过差异化内容分别吸引资深乐迷与“⼩清新”等⼩众群体。与此同时，多⽶⾳乐通过专注移动端与年轻化细分市场实现快速增⻓。调研表明，尽管巨头林⽴，但在⼤众与⼩众市场间仍存在细分切⼊机会，这为新产品的定位提供了战略空间。

为快速验证定性的⽤⼾群划分，可采⽤问卷调查进⾏低成本的定量研究。

#问卷调查核⼼⽅法与关键点：

渠道与样本：优先选择匹配度⾼的渠道⽽⾮流量渠道；各细分群体样本量建议不少于50个，以确保数据有效性。

• ⼤纲设计：围绕⼈⼝属性、产品知名度、⾳乐偏好及⾏为习惯构建逻辑树，通过交叉分析验证不同⽤⼾群的猜想。

• 问卷体验：遵循“少即是多”原则，剔除冗余题⽬（题⽬的⽂案要精简、选项不要过多、尽量让⽤⼾做选择题，并且控制开放式问题的数量）；顺序由易到难，隐私敏感问题置后（不要⼀开始就问性别、年龄、职业、收⼊等问题，这些问题涉及隐私），以提升完成质量。

. 分析与修正：定量结果可揭⽰⽤⼾重合度等深层逻辑。若验证失败，必须在产品进⼊⾼成本开发期前，及时回归定性访谈并重构⽤⼾群因⼦。

总结：定性找⽅向，定量做验证。在快速迭代的互联⽹环境下，这种闭环研究能确保产品定位建⽴在真实客观的数据基础之上。

# ⽤⼾反映出来的需求往往都是内⼼⼼理的投射。

洞察⽤⼾的⼼理为何如此重要？最直观的就是，洞察⽤⼾的⼼理可以满⾜⽤⼾深层次的需求。其次，满⾜深层次的需求能够带来更好的⽤⼾黏性，因为⽤⼾会感觉产品懂他，会有情绪上的波动，⽤⼾与产品的关系就会超越⼀般的App，成为朋友，甚⾄知⼰，⽤⼾对产品的依赖就会变强。

⽹易云⾳乐的评论怎么就⽕了起来？这是⼀个很好的洞察⽤⼾⼼理的案例。

当时的主流论调是：听⾳乐是⼀件很私⼈的事情，并不想⽤评论交流；专业的乐评哪还有⼈看，那是上⼀个时代的事情了；播放器就该把播放器的事情做好，⽹易新闻的那套哪能适⽤于⽹易云⾳乐。

⽹易云⾳乐评论功能的成功，本质上源于对“情感共鸣”这⼀深层⼼理的精准捕捉。在⾏业普遍唱衰⾳乐评论的背景下，⽹易云通过对⼤量样本的定性分析发现，⽤⼾最有价值的评论并⾮专业乐评，⽽是将⾳乐与初恋、⻘春、孤独等个⼈经历相连的情感抒发。通过“评论 $^ +$ 点赞”的简单功能组合，产品成功将⾳乐转化为触发“记忆碎⽚”的媒介，利⽤⽂字与旋律的合⼒击中了当代年轻⼈渴望慰藉的孤独感，从⽽将单纯的播放⼯具进化为极具粘性的情感共鸣社区，使评论数成为了衡量歌曲影响⼒的⻛向标。与此同时，评论功能也为⽹易云⾳乐增加了社交属性。

互联⽹上常⻅的⽤⼾⼼理还有爱现（希望展现⾃⼰），或者叫成就感、认同感。特别是在⼈年轻的时候，形成⾃⼰独特⼈格的时期，需要通过周围的⼈、环境、事物来判断⾃⼰、看清⾃⼰。爱现⼼理本质上是⼈类寻求认同与成就感的本能，互联⽹通过打破传播壁垒极⼤地强化了这⼀动机，使其成为驱动UGC、社交与分享类产品的核⼼内驱⼒。在产品设计中，应通过低⻔槛功能（如点赞、评论）覆盖轻度⽤⼾，同时为重度⽤⼾提供隐性成就体系，并利⽤个性化推荐分散流量，避免因资源过度集中引发“贪嗔痴”式的负⾯竞争；此外，还需关注⽤⼾⼼理的边际递减效应，通过不断开辟新的兴趣增⻓点来延缓意⻅领袖的疲惫感，从⽽实现⽤⼾满⾜感与产品⽣命⼒的细⽔⻓流。

# 对于⾃⼰感兴趣的领域，产品经理⾃⾝可能就是典型⽤⼾，⾃然对⽤⼾需求更了解。但如果遇到⾃⼰不太感兴趣的领域，产品经理应该如何理解⽤⼾、理解需求呢？

# 1．培养同理⼼

我们需要坚持不懈地观察各种⽤⼾、与他们聊天，来锻炼⾃⼰体察别⼈感觉的能⼒。在这个过程中，我们要学会通过语⽓、表情、⽤词、肢体语⾔、眼神、细微的动作、⽂字、图⽚、声⾳等媒介去感受⽤⼾。

# 2．设⾝处地地想

运⽤同理⼼进⾏产品决策的核⼼在于设⾝处地的场景预设。当⾯对问卷或访谈⽆法直接给出答案的创造性需求时，产品经理需跳出功能逻辑，深⼊⽤⼾实时场景进⾏⾃我追问。

如⽹易云⾳乐“跑步FM”的分享⻚设计，在跑步完成后⽤⼾需要什么样的结果⻚⾯，使其分享到朋友圈会感到满⾜？通过模拟⽤⼾跑完五公⾥、听完数⾸歌后的⽣理与⼼理状态，探究其分享朋友圈的底层动机⸺是为了展⽰⾃律、记录⼼情，还是单纯的打卡成就？这种思维⽅式要求我们将平素积累的⽤⼾感知转化为对特定场景的预设提问，通过体察⽤⼾在特定时空下的情绪反应，从⽽推导出能够触达⽤⼾爽点、⽀撑其持续⾏为的产品细节。

# 3．发展多⽅⾯的兴趣，多出⻔⻝⼈间烟⽕

这段很深刻解释了为什么产品经理需要热爱⽣活，也说出了为什么我觉得成为产品经理相较于做技术，我的⽣活会更有意思的原因，整段摘抄引⽤。

要培养同理⼼，我们不可能⼀个⼀个⽤⼾地积累，那样⼀辈⼦最多也就了解⼏万个⽤⼾。更快速的做法是发展⾃⼰的兴趣，兴趣点其实就是⼈们共性集中的地⽅。这和初次与⼈⻅⾯，彼此找话题熟悉是⼀样的，如果双⽅有共同的兴趣爱好，那么就能愉快地聊起来。读书、看电影、听⾳乐、跑步、逛街、美⻝……⼤众⼀些的兴趣其实是每个⼈或多或少都会有的，在这个层⾯上，产品经理需要能通过这些兴趣⼴泛地了解⽤⼾。

除此之外，产品经理有⾃⼰⽐较独特的兴趣爱好则更好，⽐如喜欢某个乐器、喜欢研究历史、喜欢下厨。⼩众⼀些的兴趣能发展得更⻓远，研究得更深⼊，体会到的东西⾃然也会更经得起时间的沉淀。发展兴趣其实就是在增加⾃⼰的阅历，⻅多识⼴体察到的不同类型的⽤⼾也就更丰富了。现在很多⼈喜欢宅在家⾥，出⻔越来越少，但如果你想做产品经理，还是需要多出⻔⻝⼀下⼈间烟⽕、多沾沾⼈⽓的。互联⽹毕竟隔了⼀层⾯纱，⽤⼾都是带着或⼤或⼩的⾯具在⽹络上⽣存的，要想真实地了解不同的⽤⼾，就要⾛出家⻔。

# 4．玩RPG（⻆⾊扮演类游戏）⽹游，短时间内体验⼈⽣

为什么会推荐玩RPG⽹游呢？因为它就是⼀个⼩型社会，包含了⼏乎所有元素：友情、爱情、成就、仇视、厮杀、苦练、⽐试、成名、⼀掷千⾦、前簇后拥、背叛、欺骗、君⼦、⼩⼈、⼼计、误会、后悔、上瘾、空虚、执念……⼈⽣百态、各⾊⼈等、各种情绪都会在RPG⽹游中有所体现。玩⽹游就能在⼏年或短时间内体会到这些平常需要⼀⽣才能体会到的东西。⼈⽣的经历越丰富，对不同⽤⼾的理解程度就越⾼。我曾在初中、⾼中、⼤学、⼯作之后分别玩过不同的RPG⽹游，不同的年龄能体会到的东西也不同。这些经历帮助我更好地理解⼈性，⽽⼈性则是⽆数不同⽤⼾之间最⾼的共通点。

# 5．从垂直到普适是⾮常漫⻓的过程

从理解某⼀⽅⾯⽤⼾群体的需求和⼼理到理解普罗⼤众的需求和⼼理，这是⼀个⾮常漫⻓的过程，但⼏乎没有捷径。我们需要在产品经理的任何阶段都保持着体察⽤⼾的习惯，在⾃⼰的成⻓过程中不断积累，最后才能有所得到。

当初⼊互联⽹⾏业做产品经理时，多半只负责⼀个功能模块，这时就需要开始练习体察⽤⼾需求背后的⼼理，培养⾃⼰的同理⼼；当开始负责某个垂直领域的产品时，就需要去了解这个产品的不同⽤⼾群的⼼理；直到最后理解⼈的七情六欲、贪嗔痴，能够⽤同理⼼体察各种各样⽤⼾的⼼理和想法。这个过程和中国古代哲学、佛家的修⾏有⼀定的相似之处。对产品经理的要求与修⾏也是类似的：⽣活中的任何事情和细节都是观察、揣摩的好对象。

在理解了各种各样的⽤⼾⼼理和他们的需求之后，对我们设计产品会有什么特别的帮助呢？其实对⽤⼾⼼理的洞察起到了⼀种润物细⽆声般的作⽤，会内化成产品经理的思维⽅式，即在做产品的过程中每时每刻都会产⽣效⽤。

如何让⽹易云⾳乐的推荐算法更有惊喜感？在思考这个命题的过程中，我试着从不同的⽤⼾群出发来考虑，如图所⽰。

# 引发惊喜

资深音乐爱好者

影视、动漫用户

影视、动漫BGM

大众

勾起回忆的音乐

$\\bullet$ ⾳乐品位很厉害的⽤⼾，他们会很喜欢冷⻔⾳乐，以发掘这类⾳乐为傲，因此推荐给他们尽可能多的不为⼈知的⼩众⾳乐，哪怕部分⾳乐不太好听也没关系，因为平⽇⾥他们就会听⼤量的新专辑并从中选出⾃⼰喜欢的歌曲。这是站在⾼层次⽤⼾的⻆度去思考。

$\\bigcirc$ 喜欢看电影、电视剧、动漫的⽤⼾，他们可能会同时喜欢上这些内容的原声⾳乐。对⼀个内容的喜爱是会爱屋及乌的，特别是在看电影、电视剧、动漫的过程中倾注了⾃⼰的感情、引发了共鸣的情况下，听原声⾳乐是对这种喜爱的延续。“⽹易云⾳乐太懂我了，居然推荐《Loststars》给我，昨晚刚刚看完《Begin Again》，感动得⼀塌糊涂。”我们可以通过⽤⼾散落在社交⽹络上的蛛丝⻢迹，猜中⽤⼾的⼼思。

$\\bullet$ 对于⼤众⽤⼾⼜如何呢？在前⾯的章节中谈到过⾳乐是情感的共鸣、回忆的碎⽚，将⼀些⽤⼾遇到的情感共鸣和记忆碎⽚推荐给另⼀部分⼝味相似的⽤⼾，则可以提⾼引起同样共鸣的概率。当⽤⼾听到⼀⾸⾼中曾经听过的歌曲时，他会产⽣惊喜感，会觉得⽹易云⾳乐很贴⼼、猜中了⾃⼰的回忆。

正是像这样不断地积累、练习、实践，让⾃⼰对不同⽤⼾的⼼理洞察越来越熟练、深刻，才能做到让⾃⼰从⼀个产品的⽤⼾到⼀⽚产品的⽤⼾。做产品正如体验⼈⽣。

# 群体⽤⼾⼼理

在互联⽹让⼤家都能更⽅便地发表、传播⾃⼰的观点之后，⼈们发现整个⽹⺠群体越来越像⼀个沸腾的⽕锅。在⽹上，⼈们更容易找到认同⾃⼰观点的⼈，也更容易找到与⾃⼰观点相悖的⼈。互相认同与互相攻击，在互联⽹上每时每刻地发⽣着。

想⼀下过去⼏年智能⼿机⾏业的品牌，它们如何吸引⾃⼰的粉丝，⼜如何让⼀部分⼈讨厌⾃⼰。苹果（iPhone）最初锁定追求极致科技与审美品位的⾼端⼈群，使其成为⾝份与价值观的阶层标签；锤⼦⼿机则利⽤“情怀”与独特UI，精准吸纳具备⼀定经济实⼒、崇尚特⽴独⾏且易产⽣怀旧共鸣的⽩领男性；⼩⽶⼿机则以“⻘春”和极致性价⽐为核⼼，锁定了对价格敏感、追求主流性能体验的⼴⼤年轻学⽣及⼤众群体。

品牌通过独特的价值观与产品特质精准筛选⽬标客群，使产品成为⽤⼾彰显⾝份与个性的标签，并由此演化出如⼿机品牌般的“鄙视链”与群体对抗。这种现象本质上源于⼈类作为群居动物对群体归属

的渴求，通过互相认同或互相攻击来确⽴⾃我边界。因此，产品经理在分析⽤⼾⼼理时，必须超越个体视⻆，从群体动⼒学的⻆度思考特定⼈群的共鸣点及其在规模化扩张过程中的⾏为演变，以构建稳固且具有排他性的品牌忠诚度。

• 不是你选择了品牌，⽽是品牌选择了你。

⼈是群居动物、社会动物，爱现和共鸣都是建⽴在群体之上的⼼理。试想独⾝⼀⼈的话，⼈们去哪⾥找共鸣？如果没有同样兴趣集结的群体，岂能获得成就感、满⾜爱现⼼理？因此在研究分析⽤⼾⼼理的时候，⼀定要站在群体的⻆度考虑，思考⼀群⼈的特点，思考如果群体越来越壮⼤会出现什么样的情况。

引申阅读戴维·迈尔斯的《社会⼼理学》

将群体⽤⼾⼼理应⽤到互联⽹产品和运营时，王诗沐有以下经验和体会：

# 1．群体极化，会更加认同观点

⽹易云⾳乐社区由多元圈层构成，其中偶像粉丝群表现最为狂热，常通过新歌发布时的“群体狂欢”展现极强的向⼼⼒。这种群体性⾏为具有极化特征：⼀⽅⾯，粉丝通过⼤规模刷评等⼀致性⾏为强化归属感；另⼀⽅⾯，对⽴群体也会因愤怒产⽣规模化的冲突，使极端⾏为的持续时间和影响范围远超个体⽭盾。在运营起⼀个群体之后，群体表现出来的⽀持或反对态度，都会⽐个⼈⼒量汇总强⼤得多。

# 2．向⼼⼒越强，群体越紧密，同时与其他群体也更加界限分明

# 3．适当允许不同群体间发⽣⽭盾

群体间的竞争能显著强化内部团结并拉动活跃度。在⽹易云⾳乐中，TFBOYS粉丝与⿊粉的评论区对峙虽然造成了负⾯刷屏，却极⼤地刺激了双向的互动频率；在⽹络游戏领域，通过“帮战、国战”等群体对⽴设计，开发者能诱导玩家投⼊更多⾦钱与精⼒参与“战歌指挥”和集体竞技。然⽽，⽭盾爆发往往源于资源与话语权的不对等：知乎曾因意⻅领袖（⼤V）抱团刷赞引发了普通⽤⼾群体的集体抵制；⾖瓣虽追求去中⼼化，但也难逃“⽂⼈相轻”的红⼈⽭盾。相⽐之下，对于⽹易云⾳乐⽽⾔，由于有突出的个性化推荐系统，让不同⼝味的⽤⼾群体进⼊了不同的内容场景，因⽽⼀般⽐较少产⽣群体⽭盾事件。但在争吵刷屏、影响正常听歌看评论的⽤⼾的时候，就应该及时制⽌与处理。⻓远来看，⼀个充满了争⽃、负能量的社区的天花板会⽐较低。

# 4．留住群体中的意⻅领袖

在运营社区产品的过程中，⽤⼾活跃度降低甚⾄部分⽤⼾离去是不可避免的事情，如果精⼒只够留住⼀个⼈，那么在两个⽤⼾之间要毫不犹豫地选择意⻅领袖。

# 需求篇

# 产品经理⾯对的需求千千万万，应该做哪⼀个呢？

多数产品经理在⼯作中会遇到进退两难的境地，感觉像是夹⼼⾯包，⽽不是在主导产品。这背后的原因是，搞不定⽼板、上司提出的需求，说服不了团队做⾃⼰想做的需求。需求的本质就是这样的⸺⼈⼈都可以参与讨论，⼈⼈都觉得⾃⼰理解需求。

这是⼀个狭窄的关卡，通过之后产品经理能形成⾃⼰的需求分析⽅法论，也知道了如何赢得上司及团队的信任，从⽽更好地展现执⾏⼒。⽽没有通过的是⼤多数，在⽅法论和沟通上或多或少存在问题。

需求分析的常⻅⼯作图，⼀个需求分析⽅法的⾦字塔

![image](

# 尽可能多地收集需求

从收集需求层次来说，产品经理像是情报员。当获取需求时，需要暂时放下⾃⼰判断分析的⻆⾊，不管需求是否有可⾏性或者有道理，都收集起来。就算是⼀时最不靠谱的需求，在产品所处的时间、环境等变化后，也可能会变得有⽤。所以⾸先，不要拒绝来⾃任何⼈的需求，不管这个⼈是⽤⼾、同事、⽼板、朋友或毫不相⼲的⼈。这个过程与头脑⻛暴差不多，以获取需求的数量为唯⼀⽬标，⽽不考虑其他因素（如需求是否匹配、复杂等）。

其次，要从各个渠道获取需求，包括但不限于产品内的反馈系统、新浪微博、百度贴吧、知乎、微信群等。原因主要包括两点：每个渠道的⽤⼾特点不同（⽐如百度贴吧的⽤⼾年龄偏低；新浪微博的⽤⼾喜欢发表观点，有时会出现挺有启发性的需求；微信群⾥的⽤⼾热热闹闹的，从⼀个点可以引发更多的讨论；⽽知乎上则会出现⼀些深度解析），⽤⼾反馈的渠道同时也是⽤⼾接触产品、品牌的渠道（认真对待⽤⼾声⾳就等同于在宣传我们的产品、打造品牌忠诚度）。

需求需要有逻辑地进⾏组织。⼀⽅⾯，应保证可以⽅便地记录、检索，避免遗忘；另⼀⽅⾯，应能通过组织良好的需求池宏观地观察产品发展阶段的状态，结合当前和⻓远⽬标，更好地做优先级决策。

例：⽹易云⾳乐的需求组织

<table><tr><td rowspan="6">音乐的相关需求</td><td>生产音乐</td><td>艺人、唱片公司、独立音乐人、词曲作者在生产音乐环节的需求</td><td></td></tr><tr><td>发现音乐</td><td>面对数千万首歌曲，用户能发现自己喜欢的歌曲吗？</td><td></td></tr><tr><td>管理音乐</td><td>用户会通过艺人、听的场景、语种等方式管理音乐，以及很多工具化的需求</td><td></td></tr><tr><td>听音乐</td><td>陪伴、享受、背景音乐……不同的用户在听音乐的时候需求不同</td><td></td></tr><tr><td>讨论&amp;分享音乐</td><td>分享到社交网络、线下谈资，这部分需求有待开发</td><td></td></tr><tr><td colspan="2">音乐的其他消费</td><td>演唱会、音乐节、明星周边产品等</td></tr></table>

需求也是符合⼆⼋原则的， $8 0 \\%$ 的⼈提出的都是 $2 0 \\%$ 的需求。除了要关注集中的主流需求外，剩余的⻓尾需求其实需要产品经理投⼊更多的精⼒。因为在⼀个充分竞争的市场环境中，越是主流的需求，越是被充分挖掘，也就越显得竞争⼒不够。⽽那些尚未被发掘的需求，才是可能创新的所在。

在研发⽹易云⾳乐的早期发现导⼊歌单需求的过程，如果从需求反馈的次数来论，这是⼀个⾮常⼩众⽽⻓尾的需求⸺只有少数⼏个⼈在谈论，与当时反馈次数最多的需求（例如，增加排⾏榜功能）相⽐，被提及的次数相差成百上千倍。但⽹易云⾳乐产品团队最终优先开发了导⼊歌单功能，⽽不是排⾏榜功能，这正是因为排⾏榜需求并没有体现产品的独特性，⽽导⼊歌单需求则是独⼀⽆⼆的。

但这并不意味着只需要关注⻓尾、⼩众需求，⽽不需要关注主流、⼤众需求。判断需求并没有这么简单。这⾥谈到的，是让我们更多地关注需求本⾝，不管是在我们⾃⼰获取需求的阶段，还是在我们与团队讨论分析需求的阶段。在实际⼯作中，团队很容易陷⼊根据⽤⼾需求的反馈次数来判断是否应该实现某个需求的境况。这听上去合情合理，听从⼤多数⼈的意⻅并且有数据分析的依据，但其实是杀死创新的所在。毕竟，如果需求分析如此简单，只需要计算需求反馈次数，那还要产品经理⼲什么呢？既不能完全靠数据统计，⼜不能完全依赖主观判断，需求分析本⾝就是⼀件错综复杂的事情，因⽽才会显得魅⼒⼗⾜。但在这错综复杂的过程中依然有蛛丝⻢迹可循，这就是产品经理经年累⽉形成的经验和⽅法论。

# 分析需求背后的动机

当你的⽼板/上级直接让你做某个功能时，你会苦恼吗？我想这是很多产品经理的⽇常境况。在遇到这种情况的时候，⼈多多少少都会有⼀点苦恼，因为喜欢做产品经理的⼈都是⾃我意识⽐较强的

⼈。我也经常遇到这种情况，但现在已经没有苦恼了，⽽是淡然处之。究其根本，除了不断提升⾃⼰的沟通技巧与能⼒外，探究需求背后的动机也很重要。⽼板也是⽤⼾，他提出来的想法也是需求。⽤⼾究竟为何要提出这个需求，背后的原因是什么？⾯对需求的时候问为什么是深⼊探索需求背后动机的出发点。

⽹易云对⽤⼾想要⼀个勋章系统的动机分析：⽤⼾对勋章系统的需求背后，通常隐藏着获取成就感、维持活跃动⼒、满⾜收集欲、期望获得实际利益或追求视觉美感等多种动机，但这些需求完全可以通过其他⽅式满⾜，⽽⾮必须开发勋章系统，因为许多曾推出该功能的产品，其勋章系统最终都鲜为⼈知。

勋章系统在满⾜⽤⼾成就感、激励和审美需求⽅⾯性价⽐低，原因有三：成就感边际效应衰减快，不如数字直观；创意设计成本⾼，收益短暂且⽆法沉淀，⽤经济学中的术语来说就是没有产⽣“复利”；既⽆法成为成就体系的核⼼功能，作为辅助功能，从产品的架构简练和扩展性⽅⾯考虑⼜显得冗余鸡肋。

• 所以⾯对⽼板提出的⾮理性需求，关键在于运⽤沟通技巧与动机分析。核⼼逻辑是：先探究其背后的真实⽬标（如拉新、提⾼⽇活），再共同评估该⽅案的优劣与性价⽐，最后提出更优替代⽅案，以此达成共识，避免陷⼊僵局。这⾥的逻辑就是，当在某⼀个层⾯上⽆法达成⼀致时，往前推⼀个层⾯，在⽬标层⾯或更深的层⾯上达成⼀致，然后分析两个层⾯之间的路径是否⼀致，⽬标⼀致、路径⼀致就更容易沟通。

⽹易云⾳乐的跑步FM功能：⽤⼾究竟为什么在跑步的时候需要听歌呢？负责这项功能的产品经理，在对⽬标⽤⼾做了⼀些定性访谈的研究之后，拿出了令⼈信服的答案。

$\\bullet$ 在跑步时听歌，除了简单的背景⾳乐外，还有更深层次的需求。

$\\bigcirc$ 跑步很考验体能、耐⼒和毅⼒，⼼⾥如果⼀直想着⾃⼰跑得好累、跑了多少⽶、还有多少⽶，会感觉更累。听⾳乐能让⼈的注意⼒从疲劳的⻓跑中解放出来，专⼼聆听⾳乐，暂时忘记疲劳，突破体⼒极限。

$\\bullet$ 更重要的是，节奏感强的⾳乐⾮常利于控制跑步节奏，抵抗肌⾁疲劳。让⽿朵和思维专⼼跟随⾳乐节奏，⾝体就可以⼀直保持速度。这时⾳乐实际起到了引导跑步的作⽤，在跑步步频放慢时，刺激⾝体保持节奏；在跑步步频稳定时，让⼈尝试提⾼步频、跑得更快。

因此团队总结出，跑步FM满⾜的需求动机是通过匹配节奏的好⾳乐让⽤⼾坚持完成每⼀次跑步锻炼，并且能越跑越好。在明确了需求背后的动机之后，在做产品设计时就清晰明⽩、有针对性了。

⽹易云跑步FM的⾳乐与步频匹配

# 全⾯地评估需求的影响范围和利弊

每个需求的实现都有利有弊，是双刃剑；每个需求也会与其他需求相关联，甚⾄牵⼀发动全⾝。产品经理需要分析、评估⼀个需求带来的影响，判断要不要实现这个需求，要如何实现这个需求，最好能够做到扬⻓避短并使整个产品体系获利。这就需要产品经理做好两类分析，⼀是分析⼀个需求的影响范围，⼀是分析它的利弊。

⽹易云⾳乐为什么没有做场景电台？

2013年2⽉，⽹易云⾳乐在应⽤商店发布了第⼀个版本，主打歌单和社交功能,歌单系统对于⽹易云⾳乐来说是UGC的核⼼。

许多创业公司的App都会涉⾜场景电台功能：为⽤⼾推荐读书、运动、约会、⼯作、学习等场景下合适的⾳乐。在⽹易云⾳乐的私⼈FM功能上线受到⽤⼾巨⼤欢迎之后，⽹易云团队收到了成千上万条关于扩展私⼈FM、推出各种各样的场景电台的反馈，不断收到⽤⼾的私信：其他产品都有了，你们为什么还不做啊？

场景电台是满⾜⽤⼾发现⾳乐需求的⼀种实现⽅式。在⼀些场景下，⽤⼾有听背景⾳乐的需求。在⽹易云⾳乐中，可以满⾜同样需求的功能主要有歌单和搜索功能。搜索功能是⼀个相对固化、独⽴的

体系，受影响的可能性不⼤。团队评估的主要是场景电台对歌单的影响。

场景电台虽便捷，但可能分流歌单播放量，打击创作者积极性，进⽽破坏⽹易云⾳乐核⼼的UGC歌单⽣态。权衡利弊后，为维护⽣态平衡，宁可牺牲部分便利性，引导⽤⼾通过歌单标签满⾜场景听歌需求。

那么⽹易云⾳乐如何权衡利弊、有取舍地做场景电台？

深⼊分析发现，⼯作/学习场景需求已由歌单满⾜。针对驾⻋（需安全、陪伴）和运动（需匹配步频）的特殊需求，⽹易云⾳乐推出⻋载模式和跑步FM，以实现更精准的服务。

# 产品的世界⾥不是每个问题都有对错，但都会有选择，产品经理为⾃⼰的选择负责。

⽹易云⾳乐为什么没有做⾳乐（包含单曲和专辑）评分？

1.做⾳乐评分有什么好处？能满⾜什么需求，给产品带来什么价值？

从⽤⼾个⼈⻆度来说，基于⾃⼰对⾳乐的喜好程度不同来打分，是⼀种标记，⽅便⽤⼾发现⾼质量的⾳乐。海量⽤⼾标记之后，群众的审美可以筛选出⾼分⾳乐，这样当看到陌⽣⾳乐时就有⼀个分数可以作为参考。

2.做⾳乐评分有什么坏处？站在竞争市场的⻆度来说，会引起什么反应？

每个⼈对⾳乐的喜好不同，不能愉快地⼀起打分。不采⽤歌曲评分是对每个⼈听歌⼝味的尊重。

有打分就会有刷⼦来刷分。

歌曲数量庞⼤、时⻓短，听前奏⼏秒就能判断要不要继续听，听歌前看分数意义不⼤，另外歌曲打分会增加⽤⼾认知成本，很多时候不知道打⼏分。

从竞争市场的⻆度来说做评分可能反⽽给了竞品机会，给产品带来伤害。⽐如⾖瓣电影做了很棒的评分系统，但没有做买票，⽽评分是公开的，数据很容易被竞争对⼿利⽤，导致猫眼等售票平台趁虚⽽⼊，⾖瓣与电影市场的爆发机会失之交臂。越教育⽤⼾看评分，⾃⼰的⻛险越⾼。类似地，⼤众点评也把⽤⼾点评公开暴露了出来，给了美团等其他竞争对⼿机会，团购打折趁虚⽽⼊。

最终⽹易云⾳乐的破局⽅案是重视评论、重视内容本⾝，⽽不是为了⼀味地⽅便⽤⼾，把内容的价值弱化到⼀个分数上。

# 如何分辨需求真伪、决策是否实现？⸺⻆⾊、场景、流程

除了分析需求背后的动机外，还可以采⽤⼀种更细致的办法⸺⽤⻆⾊、场景、流程进⾏需求分析。在这个过程中，需求的真伪、需求是否能被满⾜就会⽔落⽯出，其中的关键在于通过三个⻆度拆解⼀个需求，细细地品味隐藏在⼀个看似正确的需求背后的真实的⽤⼾⼼理、使⽤场景、使⽤流程，从⽽判断需求的真伪、有效性，决策我们是否应该实现它。

• ⻆⾊：对同⼀个功能，不同⻆⾊的需求不⼀致。

• 场景：分析需求真实发⽣的场景，考虑实际情况。

• 流程：分析满⾜需求的关键路径，判断能否满⾜。

当年某⽀付产品的AA收款功能为什么没能成功？这是⼀个经典的可以⽤于解释⻆⾊、场景、流程分析⽅法的案例。

即时性，在当场⼀⼈付清了聚餐费⽤后，其他⼈需要⽴⻢付AA制的钱。这是因为在这个场景下，⼤家在⽆形中都感受到了压⼒，这个压⼒来⾃AA制本⾝以及其他⼈的付款⾏为。如果⾃⼰不付款，就会显得很不合群。如果当时没有付款，离开了这个场景，压⼒消失之后，⽤⼾的⼼理就会发⽣变化。中国有句⽼话叫“⽋钱的都是⼤爷，讨债的都是孙⼦”，描述的就是这种情况。没有了压⼒，⽤⼾付清AA制钱的主动性就会丧失，也就会出现要催交钱的情况⸺这是很伤⾯⼦的。对于收款⽅⽽⾔，怎么样简便⼜不伤⾯⼦地收钱很重要。

即便⽤⼾在⽣活中有AA收款的需求，但在2009年，线上AA收款是⼀个伪需求。因为AA收款在Web时代需要“知道付款⽅的⽀付账号 填写表单 发起收款 通知每个⼈ 收钱 通知没交钱的⼈……”，其中在知道付款⽅的⽀付账号和通知每个⼈两个环节上⽤⼾有着⾼昂的成本，它没有解决收款⽅⾯临的问题，反⽽将事情复杂化了。

⽽在⼿机⽀付普及和熟⼈社交⽹络成熟的今天，微信拉⼀个群聊，收款⼈发⼀个群收款，付款⼈点击链接、查看⾦额、确认付款，操作很简单，收款⼈也实现了简便⼜不伤⾯⼦的收钱，线上AA收款可⾏性⼤⼤提⾼，成为了真需求。

（书中认为线上AA收款哪怕是在⼿机⽀付普及后仍是伪需求，本⼈不是很认可，在这⾥做了⼀些⼿机⽀付普及后的改写。这个例⼦其实主要是可⾏性随时间发⽣了变化，需求是始终真实存在的。）

# 着眼⻓远，去实现那些符合产品⻓期⽬标的需求

产品经理如何判断哪些需求先做、哪些后做，甚⾄不做呢？这时就需要考虑需求与产品本⾝⽬标、定位的匹配程度。实现需求需要对产品也有利。不能光满⾜⽤⼾，还需要满⾜产品的利益，这就是产品经理在其中所做的权衡与抉择。

产品的⽬标通常可以分为短期⽬标和⻓期⽬标。短期⽬标即为眼下产品需要达成的⽬标，如果需求能满⾜短期⽬标，就会⽴即产⽣效果。⽽⻓期⽬标则是产品战略和定位，通常是需要⼀年甚⾄两三年实现的⽬标，如果需求能满⾜⻓期⽬标，则⼀般会逐渐积累、最终满⾜。

在⽹易云⾳乐上下载歌曲，为什么⼀定要下载到某个歌单中？

为实现“云同步”的⻓期战略，⽹易云⾳乐坚持下载歌曲必须选择歌单，以此培养⽤⼾通过歌单管理⾳乐的习惯，确保跨端⽆缝体验。尽管增加了短期操作成本，但避免了本地存储带来的管理混乱，优于单纯迎合⽤⼾“⼀键下载”的短期需求。这⼀“教育⽤⼾”的决策，最终推动了⾏业向云同步模式转变，并提升了多端并⽤的⽤⼾⽐例。对于私⼈FM、已收藏歌单等特定场景，则提供红⼼即直接云同步的便利，平衡体验。⽹易云⾳乐在很⻓的⼀段时间内选择不实现收藏专辑的需求，也希望实现突出歌单系统的⻓期战略⽬标。

对这⼀功能的思考与产品⻓期⽬标相关：希望给⽤⼾提供⼀个集管理、发现、播放于⼀⾝的歌单功能，概念简单，玩法丰富。

在2016年⽹易云⾳乐的⽤⼾数量突破两亿之后，产品在三年前确定的战略⽬标⼤多数都已经实现了：对⼴⼤⽤⼾完成了歌单系统的教育。现在不仅⽹易云⾳乐⾃⼰的⽤⼾，⽽且整个互联⽹⾳乐产品的⽤⼾，⼤多数都已经习惯了通过歌单来管理⾃⼰的⾳乐和云同步。

再如⽹易云⾳乐的评论功能，是在产品早期就上线的功能，上线初期该功能并未⽕起来。但正是因为有了时间积累，才让之后听⾳乐看评论的⻛潮能够爆发。做出上评论功能的决策也是基于产品⻓期⽬标的考虑，尽管当时⽹易云⾳乐的⽤⼾体量还不够，⽆法让⾳乐评论迅速成为产品的撒⼿锏，但这是⼀个不断积累的过程，内容沉淀和氛围积累到⼀定程度后，就会展现出惊⼈的能量，实现既定的⻓期⽬标。

同理，还有花⼤量⼈⼒研发的⽤⼾上传/翻译歌词的系统，它也在⽇积⽉累的过程中成为⽤⼾⾮常喜爱的功能，⽹易云⾳乐独特的翻译歌词⻛格形成了⽤⼾之间传播的⼝碑，它同样是为产品的⻓期⽬标服务的。

在⻓期实践之后，产品经理可以获得关于产品⻓期⽬标的⼀些经验总结。需求总是⾮常多，但其中只有⼀部分对⻓期⽬标有巨⼤的帮助，它们通常具备以下特点：

● 创造新的超越以往的体验，⽽⾮过时的。

● 有数据积累，并且数据越多能量越⼤。

$\\bullet$ ⻓远来看，能和数据分析、挖掘、算法、社交社区、UGC等结合起来，产⽣巨⼤的作⽤。

$\\bullet$ 通常其他竞争对⼿并不会这么做。

寻找价值最⼤的需求，低成本地快速获得⼤量⽬标⽤⼾

⾳乐作为智能⼿机⽤⼾前五的需求之⼀（社交、新闻、购物、视频、⾳乐），在红海竞争中实现低成本获客，需抓住对⼿弱点，结合⽤⼾痛点与⾃⾝优势，以“四两拨千⽄”之策破局。

⽹易云⾳乐便是通过“导⼊歌单”功能，精准击中⽤⼾迁移成本⾼的痛点，在版权壁垒森严的市场中，以极低成本撬动百万⽤⼾，其价值堪⽐数千万元市场推⼴费。

复盘其路径：⽬标明确⸺从竞品获取⽤⼾；问题拆解⸺⽤⼾迁移成本⾼，核⼼在于歌单难以转移；⽅案设计⸺提供⼀键导⼊功能，降低迁移⻔槛。尤其当时部分竞品因版权或商业模式限制，不提供免费下载或歌单导出功能，更凸显此功能的差异化优势。⽽在⽹易云⾳乐成⽴之初，定位就是⿎励⽤⼾听全世界的好⾳乐，曲库中提供的基本是320KB的⾼品质⾳乐并且允许⽤⼾免费下载。产品中有丰富的歌单，各种⾳乐⼝味的⽤⼾都能在其中发现对味的歌曲，并且从播放到下载没有任何限制，体验⾮常流畅。这⼀闭环正是⽹易云⾳乐的优势所在，⽽这个优势恰好对准了竞争对⼿的薄弱之处。此举不仅解决了⽤⼾痛点，更将对⼿的短板转化为⾃⾝的增⻓引擎。

此外，年轻⽤⼾还没有被现有的⾳乐产品“教育”，以形成固有的使⽤习惯。有固定⾳乐⼝味的⽤⼾对于发现⾳乐的需求是偏弱的，更多的是播放⾃⼰已经收藏下载的歌曲，⽽年轻⽤⼾则有更多的可能性、可塑性。⽹易云⾳乐如果主打这部分⽤⼾，⼀⽅⾯可以避开迁移已有收藏⾳乐列表成本太⾼的问题；另⼀⽅⾯也可以利⽤⾃⼰产品的特点培养这部分⽤⼾更好地发现⾳乐的习惯。⽽陪伴⽹易云⾳乐成⻓起来的这批年轻⼈，他们养成的新习惯则很难再被其他竞争对⼿改变。其他产品若与⽹易云⾳乐竞争年轻⽤⼾，竞争对⼿的先发优势就不是那么明显，⽽相对⽼化的产品定位、体系反⽽成了劣势。

# ⽤⼾⼝碑也是需求层⾯的事情

⼝碑的产⽣源⾃超出预期地满⾜了⽤⼾，带给了⽤⼾惊喜感。产品经理在打造⼝碑时，依然会⾯对数不尽的需求以及到底选择做哪⼀个的问题。可以肯定的是，满⾜⽤⼾需求绝不是将⽤⼾反馈的需求⼀⼀满⾜来达成的，甚⾄有些反馈的需求就算被实现了，也产⽣不了哪怕⼀丁点⼉的⼝碑。因此对于需求的理解和判断，是把握⽤⼾⼝碑的关键。

⼝碑的产⽣与⽤⼾的特性息息相关，研究⼝碑本质上就是研究⽤⼾的特性。

要打造⽤⼾⼝碑，核⼼在于超越⽤⼾预期，制造惊喜感。这通常可通过三个维度实现：

a. 快：在新事物出现时第⼀时间跟进甚⾄引领，如抢发系统新特性或借势热点。但需注意，随着品牌跟⻛，热点营销的边际效应正在递减。

b. 深：在细节上深⼊打磨，如⽹易云⾳乐重视每⼀条⽤⼾反馈、精⼼设计的歌词图⽚分享功能，这些深⼊的细节思考能直击⽤⼾情感，引发⼴泛传播。

c. 不同维度：跳出⽤⼾的基本需求维度。例如，相⽐优化⾳效，⽹易云⾳乐的评论功能开辟了社交互动的新维度，从⽽产⽣了巨⼤⼝碑。

优秀的产品经理需具备冒险精神，敢于投⼊资源去创造那些超出预期、可能伴随争议的体验。

要激发⽤⼾主动传播，从⽽引爆⼝碑，关键在于触动⽤⼾的⼼理动机。通常，以下三种⼼理能有效驱动传播⾏为：

a. 感同⾝受（共鸣）：当内容能引发⽤⼾强烈的情感共鸣时，分享便成为⼀种表达⾃我、寻求认同的⽅式。

b. 打开眼界（猎奇）：满⾜⽤⼾的好奇⼼与求知欲，那些未知⽽有趣的信息，会促使他们成为知识的“⼆传⼿”。

c. 展⽰⾃⼰（爱现）：⽤⼾通过分享来塑造个⼈形象，将产品与⾃我品味、态度绑定，以此提升在社交圈中的地位。

因此，产品经理需具备市场思维，在需求分析阶段就预埋“传播点”，让产品功能与⽤⼾的分享动机深度契合。

最后，聚焦⾼价值⽤⼾群体，才能让⼝碑产⽣裂变效应。产品经理应优先识别并满⾜拥有⼴泛基数的主流⽤⼾需求，此类需求被满⾜后所激发的⼝碑，能迅速汇聚成⼀股潮流，极⼤提升品牌势能并驱动⽤⼾增⻓。相反，仅满⾜⼩众需求所产⽣的⼝碑，其影响⼒有限，难以对产品整体发展形成有⼒推动（专家型产品除外）。为提升对⼝碑潜⼒的敏锐度，产品经理应持续在微博、微信、知乎等平台观察⽤⼾的真实评价与情感表达，从中锻炼判断⼒。

# 技能篇

产品经理的基本功除了⽤⼾研究和需求分析（这在前⾯的章节中已经介绍过），还包括数据分析、交互设计、信息架构、UI设计、编程能⼒、审美能⼒、竞品分析等，如图所⽰：

产品经理技能树

中国互联⽹已经进⼊⼀个获取流量成本很⾼的时期，那么产品只要想增⻓，不管是同质化的业务还是创新业务，如何⾼效⽽低成本地获取流量都是⾮常重要的问题（因为如果⼀个创新业务运营得不错，很快就会有竞争对⼿复制相同或类似的业务进⼊市场）。在这个时候，效率会成为最重要的因素。在流量获取、流量分发、流量变现这三个阶段，如何通过数据和算法提⾼效率则是产品负责⼈需要考虑的⾮常重要的问题。

产品经理不需要成为数据分析⽅⾯的专家，但什么时候分析数据、分析哪些数据、如何分析数据、如何⽤数据辅助决策、如何⽤数据驱动业务，这些问题是产品经理必须要回答的。

# 数据分析技巧：

# 1. 超越宏观数据，通过精细化分析洞察业务真实状态。

⽹易云⾳乐评论功能数据表现优异，但仅看“评论总数”“点赞总数”等宏观数据容易产⽣“虚假繁荣”的误判。通过精细化分析，提出关键问题：

$\\bullet$ 超过100条评论的歌曲数量占⽐是多少？

（如果⼤量的评论集中在热⻔歌曲上，那么这可能是虚假繁荣，即并没有形成⼀个真正热爱⾳乐的社区，⽤⼾更多的是跟⻛）

$\\bullet$ 评论、点赞数量的分布是怎样的，⼤量点赞是否集中在少数评论上，还是有⻓尾效应？

（如果⼤量点赞集中在少数评论上，那么只有少数评论⽣产者获益，也就是我们常说的⻢太效应，这对社区的健康发展是很不利的）

$\\bullet$ 新的精彩评论数量占⽐是多少？被⽤⼾浏览过、点赞或回复过的评论数量占⽐是多少？

（是为了看更⻓尾的评论社区能否形成。UGC的⽣产与互动覆盖率越⾼，这个社区的⽣命⼒越旺盛。）

精细化地分析数据是⾮常重要的意识，从⼀个宏观数据上往下细分更多的数据维度，能让我们真正了解⼀个业务的真实状态，⽽不是表⾯上的情况。

# 2. 需要看数据的变化、趋势。

在业务快速增⻓期，核⼼业务数据都在快速增⻓；但在业务平缓期，数据看上去会很平稳，这个时候尤其需要敏锐地往细粒度看，从⽽发现数据趋势。例如，当⼀个内容型产品处于平缓期时，每⽇的⽤⼾活跃数、内容发布量、消费量等数据可能都处于平稳的状态，这时我们需要寻找⼀些突破⼝。我们可以把内容拆细了看，看每个⼀级、⼆级类别内容的数据情况，看有哪些变化趋势。在⼤盘数据不变的情况下，细分的内容数据有可能有变化趋势，因为随着时间的推移，会有新的内容形态、流⾏趋势冒出来，⽽我们需要敏锐地发现它们，并且把它们规模化，这样才能找到新的内容型产品的⽤⼾增⻓点。

# 3. 需要对⽐数据，做到⼼中有谱。

评估业务不能仅看⾃⾝，需置于⾏业⼤盘中审视。

以⽹易云⾳乐2017年活跃独⽴⾳乐⼈2万名为例，虽领先竞品，但若将视野拓宽⾄全⾏业⸺涵盖⾳乐院校毕业⽣、街头艺⼈、幕后创作者等⸺数⼗万的潜在群体使得2万显得微不⾜道。这揭⽰了数

据的“天花板”：业务使命不应⽌步于现有成绩，⽽应致⼒于服务更⼴阔的全体⾳乐⼈，这才是真正的⾏业坐标与增⻓空间。

# 4. 找到关键数据（“北极星”数据）

拥有关键数据的意识，产品经理就能够在众多繁复的数据中找到最核⼼、最能衡量/驱动业务增⻓的数据指标⸺因为在业务发展的过程中，总会出现不同的业务数据之间相互冲突的情况，所以很难做到⾯⾯俱到。

关于关键数据，有⼀些⼀般性的经验，例如，内容型产品多为内容消费⼈数、数量；电商产品多为订单量、客单价；社交产品多为关系数、互动数等。但具体的情况还需要分析和验证数据，例如，⼀个产品的互动⾏为有评论、点赞、分享等，究竟哪个最能衡量/驱动业务，则需要进⾏测试和证验。

⽹易云⾳乐在最初发展歌单系统时，有好⼏个数据可以考虑：播放歌单率、下载歌单率、收藏歌单率、分享歌单率……因为我们最希望提⾼⽤⼾留存率、不断增加DAU（⽇活跃⽤⼾数量），所以就计算了这些数据哪⼀个和⽤⼾留存率是最相关的，最后分析出来的结果是收藏⾏为，于是我们就利⽤推荐算法将歌单收藏率作为指标，来优化⽤⼾于⾸⻚消费歌单的体验，从⽽不断地提⾼⽤⼾留存率，以驱动DAU的增⻓。

# 5. 培养数据约等于效率的意识

数据分析帮助产品经理做决策，甚⾄A/B测试可以代替产品经理做部分决策，这些都是为了降低决策的失误率和⻛险，将⼈的脑⼒⽤在更适合、更有深度、更有价值的地⽅⸺洞察。培养数据与算法意识，将其作为产品决策的标配。在可验证的事项上，坚持⽤A/B测试和数据分析辅助判断，并推动团队（尤其是上级）形成数据驱动⽂化。真正的“⽤⼾增⻓”并⾮设⽴⼀个独⽴部⻔，⽽是依靠扎实的数据基本功，将增⻓思维与业务深度、⾃上⽽下地融合，通过每⼀个精准决策来驱动产品发展。

# 交互设计和信息架构

产品经理要求同时具备出⾊的抽象和具象能⼒：抽象运⽤在系统级别的思考上，⽽具象运⽤在⽤⼾体验级别的思考上。交互设计和信息架构是锻炼这两种能⼒很好的基础与实践⽅式。

交互设计关注流程与逻辑，核⼼⽬标是创造流畅、⾼效、易⽤的⽤⼾体验，聚焦于：

◦ ⽤⼾⾏为：⽤⼾如何与产品互动，如何完成⼀个任务。

◦ 信息架构：如何组织和呈现信息，让⽤⼾能轻松找到所需内容。

◦ 操作逻辑：按钮点击后会发⽣什么，⻚⾯之间如何跳转，系统如何给予反馈。

◦ 设计产出：常⻅的产出物包括⽤⼾画像、⽤⼾旅程图、流程图、线框图（低保真原型）等。

在具象层⾯，交互设计不仅是画出⻚⾯功能的线框图，更本质的是将满⾜⽤⼾需求的想法具象化。交互设计的核⼼在于顺应⽤⼾认知与使⽤场景，⽬标是“不让⽤⼾思考”。关键经验包括：⽤⼾在同⼀时间只能理解⼀件事、耐⼼有限且倾向“偷懒”。即便⾯向资深⽤⼾，设计也应追求普适易懂，如同⽩居易念诗给⽼妪听，直⾄听懂为⽌。特殊需求不应增加⼤众的认知⻔槛。要养成习惯，在设计时结合具体场景，快速切换⾄“⼩⽩⽤⼾”视⻆进⾏思考。

持续更新交互设计模式“数据库”，是提升专业能⼒与协作效率的关键。熟悉常⽤模式，不仅能提⾼设计质量与效率，还能深化对⽤⼾认知的理解。尤其在移动互联⽹及AI、AR技术快速发展的背景下，设计模式迭代加速，产品经理需主动刷新认知，避免因知识滞后造成与设计师的沟通障碍。

构建⽤⼾与信息的连接，核⼼在于梳理“⽤⼾-路径-信息”三者关系。清晰的主路径能提升效率与产品感知，但并⾮越短越好。需结合业务⽬标与⽤⼾⼼理，如电商购物需保留“逛”的丰富路径，以满⾜⽤⼾需求。持续思考路径设计，有助于深化对业务主链路的理解，为产品架构搭建奠定基础。

在抽象层⾯，信息架构不仅是产品导航的设计，更本质的是产品元信息/数据的梳理、功能的划分与组织、产品与⽤⼾之间的交互关系，这些抽象逻辑将在之后更进⼀步地发展成业务架构。当我们思考⽤⼾与信息之间的多路径时，就是在考虑导航和架构。

以⽹易云⾳乐为例，⽤⼾与⾳乐内容之间的路径有很多：主动搜索、识别⾳乐、按分类找歌、按歌⼿找歌、找新歌等，被动地听官⽅推荐的歌、⽤⼾分享的歌、按⼝味个性化推荐的歌等，如所⽰。我们要根据这些路径的优先级和复杂程度（考虑链路的⻓度、环节等），将相似的路径放在⼀起，将优先级⾼的路径放在导航上更靠前的地⽅。这就是设计导航和架构过程的⼀个缩影。

# UI设计和编程能⼒

UI设计关注视觉与感知，核⼼⽬标是创造美观、⼀致、有品牌感的视觉体验，聚焦于：

◦ 视觉元素：⾊彩搭配、字体选择、图标设计、按钮样式、间距和布局。

◦ 品牌表达：通过视觉语⾔传达产品的调性和情感，让⽤⼾“看得舒服” 。

◦ 设计产出：常⻅的产出物包括⾼保真视觉稿、设计规范、切图资源等。

以优秀作品为师，培养UI审美直觉。UI设计脱胎于平⾯、⾊彩构成等理论，但对产品经理⽽⾔，⽆需从理论起步，直接从全球优秀设计平台（如Dribbble、Behance）汲取灵感是更⾼效的路径。⼤量观摩、分析顶尖作品，能快速建⽴对视觉的敏锐触感和审美意识，正如⽹易云⾳乐的设计也曾从中获益。这种“站在巨⼈肩膀上”的学习，是提升产品视觉感知⼒的最佳实践。

写代码除了带给产品经理对产品实现过程的真切体感、与程序员沟通更顺畅的好处，更重要的是能提⾼产品经理的产品架构能⼒、锻炼产品经理的逻辑思维能⼒。

产品经理动⼿写代码（如HTML/CSS/JS），不仅是将想法落地的乐趣，更是培养产品架构能⼒的捷径。通过标签（如<nav>）理解⻚⾯结构，能锻炼设计导航与信息架构的逻辑；通过组织代码模块，能深化对产品整体架构的理解。学习后端语⾔则有助于理解前后端分离与业务解耦，从⽽设计出更灵活的系统。UI与编程能⼒虽⾮⼈⼈必备，但若想负责复杂系统或⾼要求产品，这种从“⻣骼”到“⾎⾁”的深刻认知⼤有裨益。

# 审美能⼒

• 提⾼审美能⼒是为了让我们在美的理解上提⾼⾃⼰的上限、拓宽⾃⼰的认知幅度。⻅得⾜够多，我们才能有针对性地根据具体的⼈群选择具体的设计。

• 提⾼审美能⼒也是为了让产品经理对美的感知和体验能领先⼤众半个⾝位⸺能感受到今后流⾏的设计趋势，同时也能感受到⼤众对美的接受边界在哪⾥。

由表及⾥，审美能⼒对产品的影响范围分为三层：视觉/体验层、⽤⼾⾏为/产品层、价值观/世界观层。

视觉与体验层是⽤⼾最直观的感知窗⼝，优秀的视觉设计能通过美感引发愉悦，并通过细节建⽴品牌认同。在移动端，视觉⻛格虽随潮流（如拟物化到扁平化）不断演变，但产品经理应避免盲⽬跟⻛，⽽应根据产品特质确⽴核⼼⻛格。⾯对商业⽬标与审美体验的冲突⸺如夸张的促销元素与视觉简洁度的权衡⸺产品经理需保持定⼒，谨慎验证刺激性设计的⻓期价值，追求在达成业务指标的同时，通过更优美的设计与⽤⼾建⽴深层的情感连接，⽽⾮⽌步于短期的流量收割。

在产品与⽤⼾⾏为层⾯，审美已超越视觉感官，升华为深植于产品逻辑中的⼈⽂素养。⾖瓣的创始⼈阿北凭借极⾼的审美层次，将书籍、电影、⾳乐条⽬做得极其细致，这种对⽂化与艺术的尊重超越了纯粹的视觉设计，成功引导⽤⼾从单纯的信息获取者转变为社区家园的共建者。这种带有强烈⼈⽂⽓息的模式，在⽹易云⾳乐的评论、哔哩哔哩的弹幕、以及微信公众号中得到了延续⸺它们最初虽仅为⼀⼩部分⼈的乐趣，但由于产品底层蕴含的审美标准与⼈⽂精神，最终在⼤众中⼴泛流⾏并传播，可⻅，⾼审美能⼒的产品经理能通过对细节的尊重与对⽂化的敬畏，引导⽤⼾从单纯的消费者转变为内容的共建者。这种⼈⽂⽓息虽然最初源于⼩众，却具备向⼤众传播的⽣命⼒。它重塑了产品与

⽤⼾的关系，使其从单纯的“服务与被服务”进阶为基于审美认同的深度链接，让⽤⼾在深⼊参与的过程中，与产品达成精神层⾯的双向契合。

价值观/世界观层⾯，⼀个追求卓越且⻓⻘的产品，必须建⽴核⼼价值观与世界观。以⽹易云⾳乐为例，其核⼼价值观并⾮刻意追求“⼩众”，⽽是主张“⾳乐⾯前，⼈⼈平等”：它不歧视任何曲⻛，提倡包容、开放、尊重的社区氛围，并坚决反对诋毁与⼈⾝攻击。这种审美取向直接决定了产品的运营准则，使产品从单纯的⼯具进化为⼀个具有灵魂的“世界”。正如微信通过张⼩⻰确⽴的价值观来维系其庞⼤的⽣态，产品经理的审美观会直接投射为产品的价值观，进⽽决定产品的最终品质。虽然这种坚守可能导致部分调性不符的⽤⼾流失，但它能吸引更多志同道合者深度参与产品共建，从⽽构筑起极⾼的竞争壁垒。

产品品质的⾼低本质上取决于负责⼈的审美厚度。这种审美⼒通过视觉体验、⼈⽂素养、价值观三层逻辑由表及⾥地塑造产品。培养审美⽆法急功近利，需从两⽅⾯⻓期“厚积”：⼀是通过⼤量接触绘画、雕塑、字体等视觉艺术，实现形式与内涵的统⼀，让⽤⼾在优美优雅的体验中沉浸；⼆是通过阅读、⾳乐、旅居等⽅式积攒⼈⽂素养，将⽂史哲知识内化为产品的灵魂素材。这种跨界的积累不仅能提升个⼈⽓质，更能在⽆形中决定产品的调性与⽣命⼒，使产品经理从“功能复刻者”进化为“世界创造者”。

• 前⾯章节所介绍的产品经理基本功：⽤⼾研究、需求分析、数据分析、交互设计、信息架构、UI设计、编程能⼒、审美能⼒等，将会伴随产品经理的整个职业⽣涯。

# 沟通与领导⼒

在沟通与领导⼒层⾯，王诗沐总结的三点是聆听、提问与赋能。

⾸先，从聆听开始。我们要先认清⼀个现实，沟通是⾮常难的。在沟通中，要保持信息在传递过程中不会发⽣变化和损耗，这⼏乎不可能，⼈类的语⾔通常难以表达真实的信息。在⼯作过程中，因为沟通不到位⽽理解不⼀致，进⽽出现状况，这⼏乎是每天都会遇到的事情。我们如何能让⼀些重要的沟通尽量不出现信息的变化和损耗呢？答案是，我们要学会聆听。

其次，就是提问，这是在沟通过程中运⽤领导⼒的重要技巧之⼀。即便⼼中有答案，与⼈沟通中提问也⽐直接告诉对⽅答案的效果要好很多，好的问题永远⽐好的答案重要。同时，提问其实对领导⼒提出了更⾼的要求，⽐起陈述答案多了⼀个⽤问题来引导思考、沟通的过程。善于提问的⼈通常⾃⾝对某个问题已经思考得⽐较清楚，同时具有⽐较强的同理⼼和换位思考能⼒⸺这是好的领导⼒所必备的素质。

最后是赋能。赋能，不仅包含了放权，⽽且把视⻆放在了如何为团队提供能⼒上。清晰的能⼒模型和标杆能够帮助我们打造学习型组织，给团队专业能⼒赋能。很多产品经理在职业发展的各个阶段，都需要⼀个清晰的能⼒模型来引导，并且最好有标杆能够具象地学习与影响⾃我。

# 市场篇

新产品⾯对的很可能都是竞争激烈的市场。

在竞争市场中确定产品定位⾄关重要，因为它决定了：产品能否在开始阶段活下来。产品今后发展的天花板。如果产品定位有偏差，那么整个产品的发展和团队都会陷⼊困境：产品似乎没有命中⽤

⼾的痛点需求、产品与竞争对⼿太像、产品太⼩众、产品没办法赢利……这些问题都可以溯源到产品定位。

# 产品定位

思考产品定位的第⼀步就是要弄清楚⾃⼰产品所在⾏业的情况，这是发现机会的开始：这个⾏业有哪些玩家？他们之间的关系是怎样的？未来⼏年，这个⾏业会发⽣什么变化？在这些变化中会产⽣什么机会？⾏业⾥的玩家会如何抓住变化中的机会？

想要弄清楚这三个问题，除⾃⼰刚好⾝处这个⾏业之中，特别熟悉、了解⾏业外，每个产品经理都需要进⾏⼤量的研究，翻阅⼤量的资料，与此同时，还需要具备国内外类⽐、不同⾏业类⽐等各种举⼀反三的能⼒。这对于产品经理的眼界要求⾮常⾼，只有看得⾜够多，才能做到了然于胸，才不会出现“书到⽤时⽅恨少”的情况。

眼界的确是⼀个产品经理从执⾏层⾯迈向决策层⾯最关键的素质之⼀。与各⾏各业的⼈不断交流，到查看每⼀份⾏业数据报告，看每⼀本“与互联⽹⽆关”的书籍，产品经理唯有把⾃⼰当成海绵，才能做到开阔眼界。并且，越是处于⾼位的产品经理，越需要海绵精神。

总的来说，⾳乐⾏业的玩家可以分为三类：内容源部分、中间部分、听众部分。

<table><tr><td>内容源部分</td><td>词曲作者等幕后工作人员、艺人</td></tr><tr><td>中间部分</td><td>涉及音乐的发行、传播、产生营收等诸多环节，从经纪人、唱片公司到演出公司、在线音乐平台等都可归为此部分</td></tr><tr><td>听众部分</td><td>听众</td></tr></table>

中国的⾳乐⾏业经历了⼀场深刻的商业模式重塑。在CD⻩⾦时代，丰厚的利润催⽣了⼈才辈出的盛况；然⽽，数字⾳乐的兴起打破了原有格局，因版权监管不⼒与商业模式缺失，导致⾏业利润与⼈才双双凋零。在⾏业下沉期，仅剩电视综艺（如《中国好声⾳》）与现场演出（如草莓⾳乐节）在挖掘剩余价值。

然⽽，通过横向对⽐与跨⾏类⽐，可以预⻅⾏业的触底反弹：

. 国际经验：韩国与美国通过政府强制监管与法律约束，有效遏制了盗版，实现了⾏业的快速⽌损与复苏。

. 跨⾏类⽐：借鉴视频⾏业的轨迹，在经历正版化洗牌后，视频领域不仅⼈才回流，更形成了内容制作与平台争霸的繁荣⽣态。

• 移动互联⽹的特点：资源极多、时间碎⽚化、传播极⼴。移动互联⽹会极⼤地影响听众关于⾳乐的体验，进⽽引发⾏业中间部分的变⾰（这与视频⾏业也很像）。四通⼋达的⽹络能让原本散落四处的信息和⼈连接起来，并且存在减少中间环节的机会。

核⼼洞察：移动互联⽹与正版化将成为⾏业变⾰的关键引擎。随着互联⽹与⾳乐产业的深度融合，⾳乐⾏业将不再仅仅依靠“版权养⽼”，⽽是通过移动端的便捷性与制度的完善，重新构建起艺⼈、平台与⽤⼾共赢的新⽣态。互联⽹⾮常强调⽤⼾的⼒量，在⽂字、视频等领域，互联⽹上都产⽣了⼤量的草根明星，⾳乐领域未来的变化亦会如此。

在移动互联⽹与社交媒介的普及下，听众的⾏为模式发⽣了两⼤核⼼转变：⼀是获取极度便捷，⽤⼾能随时随地触达全球⾳乐资源；⼆是互动与分享本能化，在微博、微信等社交平台的⻓期影响下，分享⾳乐状态已成为⽤⼾表达⽣活的⼀种⾼频本能。

• 王诗沐总结了⾳乐⾏业未来变化的三个⽅⾯：⾳乐传播、⾳乐互动、利润分配。

内容源（艺⼈与创作者）：互联⽹打破了传统宣发的垄断，使其拥有更扁平、直接的流量触达能⼒。创作者通过社交平台与听众的⾼频互动，能够即时获取作品反馈，实现⾃主营销与精准定位，甚⾄催⽣出具备互联⽹基因的新型偶像。

中间环节（唱⽚与互联⽹平台）：传统机构正加速互联⽹化，将营销阵地从实体转向社交媒介，以应对更快的市场节奏与年轻化需求。互联⽹平台开始涉⾜唱⽚公司职能，利⽤⼤数据提升反应速度，并探索除版权外的多元营收模式。

听众（⽤⼾与意⻅领袖）：获取成本的降低使⽤⼾能⾃主构建⾳乐品味，并拥有了更强的话语权与近距离追星的机会。⾏业透明度的提升，促使听众从单纯的消费者进化为社交节点，催⽣出数以⼗万计的草根意⻅领袖，深刻影响着⼤众的审美趋势。

电影资料库

Web 2.0 

BT下载、

搜狐视频、腾讯视频、各种电视盒子

⾖瓣电影的起伏是⼀个很典型的可以⽤于分析市场的案例。

1.核⼼竞争策略：从零和到⾮零和

• 时光⽹（Web1.0霸主）：凭借极致的电影资料库吸引了资深影迷。如果在资料库领域死磕，就是“零和游戏”。

• ⾖瓣电影（Web2.0突围）：避开资料库的直接竞争，开辟了推荐引擎和影评社区这两个⾮零和市场。由于这两个领域覆盖的⽤⼾群更⼴、需求更深，最终反向吞噬了时光⽹的市场份额。

# 2.市场层级分析（产业链视⻆）

⽂章将电影市场分为上、中、下三游，不同的产品在不同阶段寻找切⼊点：

• 上游：制⽚、发⾏、营销。

• 中游：看⽚（流媒体）、电影票、影院体验。

下游：资料库、下载、讨论社区、推荐引擎。

# 3.移动互联⽹时代的降维打击

• 消费习惯变迁：⽤⼾从“搜索下载”转向“直接在线观看”或“院线消费”，更贴近⼤众（Lazy Users）的需求。

• ⼊⼝优势：爱奇艺、猫眼、淘票票等产品切⼊了中游（看⽚和买票）

结果：票务和视频产品处于更靠近⽤⼾的流量⼊⼝。在积累了海量⽤⼾后，它们顺势做起下游的影评和推荐，在活跃度上完成了对⾖瓣的超越。

互联⽹对⾏业的很多影响和渗透都是从下游开始逐渐往上游⾛的，从应⽤开始逐渐发展成平台。

下游市场在⽤⼾基数变⼤之后，势必会向上发展，从⽽更多地影响整个⾏业；上游市场在掌握了资源后，也势必会向下发展，去拓展更多的渠道。它们在充分竞争后达到⼀个平衡。

⽹易云⾳乐也如此，通过三年时间获得了海量⽤⼾和好⼝碑之后，会试图⽤互联⽹和⽤⼾的⼒量去影响⾳乐⾏业，⽐如，对⾳乐⼈制作作品和赢利的⽀持，对整体⽤⼾⾳乐审美观的影响。

⾖瓣电影之于时光⽹、格⽡拉等之于⾖瓣电影都不是在⼀个零和市场中直接竞争的，⽽是探寻了⾮零和市场，甚⾄产⽣了超出原有市场的影响⼒。这在互联⽹的市场竞争中⾮常重要，尤其是对那些希望创新的公司来说⸺如何在巨头们的版图之间找到机会。

⽹易云⾳乐也如此，没有直接和⾳乐市场上的巨头竞争曲库、播放器，⽽是选择了歌单、社交，最终打出了新天地。

# 竞品分析

王诗沐不赞成依照《⽤⼾体验要素：以⽤⼾为中⼼的产品设计》⼀书来做竞品分析。这本书很多产品经理学习⽤⼾体验设计的启蒙书，其中提出了Web产品包含：战略层、范围层、结构层、框架层、表现层的产品设计要素。不少产品经理会⽤这五个要素做竞品分析。

不赞成的原因是，这五层是宏观思路，⽽竞品分析除了宏观的战略⽅⾯外，更重要的是落在实处地对竞争对⼿了如指掌。很多产品经理在分析竞争对⼿时，缺乏对数据的敏锐观察，缺乏对⽤⼾反馈的收集、掌握。

通过脑图将⼀个产品的导航、功能画出来并加上⾃⼰的点评，这只能算部分竞品分析，只能算初步了解了竞争对⼿。那么如何才能做到对竞争对⼿了若指掌呢？这需要更多客观的信息，其中最重要的就是数据和⽤⼾反馈。竞品做了很多功能，这些功能的数据表现如何？⽤⼾评价如何？通过⾜够多的客观信息，我们才能真正地了解竞争对⼿。

# 从产品、⽤⼾、数据三个⻆度去分析竞品：

# 1．数据⽅⾯

◦ 竞品整体数据，了解竞品在市场中的体量和位置。

◦ 竞品数据趋势，了解竞品整体数据的变化趋势。

# 2．⽤⼾⽅⾯

◦ 竞品核⼼⽤⼾，熟悉竞品最忠诚的⽤⼾群。

◦ 竞品主流⽤⼾，熟悉竞品占⽐最⼤的主流⽤⼾群。

◦ ⽤⼾构成，熟悉竞品各类⽤⼾群的构成⽐例。

# 3．产品⽅⾯

◦ 竞品核⼼竞争⼒，分析核⼼功能的特点、详细数据情况、⽤⼾评价。

◦ 竞品主要功能，分析竞品的主要功能特点、详细数据情况、⽤⼾评价。

◦ 竞品发展趋势，了解竞品过去、现在、未来的功能发展⾛向。

理清⼀款产品的功能结构，找到它的核⼼功能、基础功能都很容易，但如何评价⼀个功能是否命中了⽤⼾需求、是否表现很好呢？这时就需要通过查看这个功能的详细数据来分析了。

例如，如果要分析⽹易云⾳乐歌单功能的数据情况，可以从以下⼏个⻆度看。

$\\bigcirc$ 每天新增的推荐歌单数量，通过在歌单栏⽬中观察新歌单的数量、标签下新歌单的数量来计算。

$\\bullet$ 热⻔歌单的收听量、收藏量、评论数，以及它们之间的⽐例。

$\\bigcirc$ 不同标签下的歌单数量和消费数据的对⽐，从⽽知道哪些是热⻔标签，哪些是冷⻔标签。

● ⼀个活跃的UGC⽤⼾创建的歌单数量。

● ⼀个活跃的消费型⽤⼾创建的歌单数量、收藏的歌单数量。

$\\bullet$ 活跃的UGC⽤⼾数量，通过在歌单栏⽬中记录数字，以及持续观察⽤⼾榜来计算。

$\\bullet$ 在歌单的评论区中查看⽤⼾不同时间的评论，以此来观察歌单能否形成⻓尾的传播。

$\\bullet$ 歌单中热⻔歌曲的占⽐、冷⻔歌曲的占⽐。

$\\bigcirc$ 新奇特主题的歌单占⽐，以此来观察歌单是否丰富多样。

# 市场切⼝

在做新产品寻找市场切⼊点的过程中，能有脉络可循，除了对⾏业、市场、竞品的分析，以及对⽤⼾的研究、理解外，最关键之处是两个词⸺细分（⾜够尖锐，切开⼀道⼝⼦）、新兴（⾜够前瞻，未来改变现在）。

以2013年⽹易云⾳乐诞⽣时分析、寻找产品切⼊点为例，来看看细分和新兴的思考⽅法。2013年，在线⾳乐市场的新兴⽅向是什么呢？未来会有什么变化呢？那时是移动互联⽹快速发展的时期，越来越多的⽤⼾开始使⽤⼿机听⾳乐，同时⾳乐产品中App产品所占的⽐重越来越⼤，不管是活跃⽤⼾数量还是在线时⻓都是App产品占优。⽤⼿机听⾳乐和⽤PC听⾳乐，有很不⼀样的特点。

⾸先，流媒体彻底取代了本地下载，⽤⼾不再需要繁琐的同步过程，云端收藏成为主流。其次，由于⼿机随开随⽤的低⻔槛，听歌⾏为变得极度碎⽚化，这迫使内容平台必须更敏锐地捕捉即时兴趣并加快更新频率。再者，移动端极简的操作逻辑顺应了⽤⼾“变懒”的趋势，能够实现“即开即听”的智能化推荐成为核⼼竞争⼒。最后，⼿机作为⼈体的延伸，赋予了⾳乐极强的社交属性，让⾳乐从单纯的孤岛式聆听，演变为随时随地的互动与分享，构建出全新的社交关系⽹。

下⾯就是⽹易云⾳乐所思考的，在移动互联⽹开始快速发展时互联⽹⾳乐会出现的新兴变化：云同步、碎⽚化、⽤⼾越来越“懒”、更多的社交互动。

![image](

. 产品需要在细分市场上占据领先位置、占据⽤⼾的⼼智模型，例如，资深⾳乐爱好者都⽤⽹易云⾳乐、⽹易云⾳乐上的电⼦⾳乐最全、哗哩哗哩上的弹幕中“吐槽”最多、⾼质量的问答多在知乎上等。

从⽹易云⾳乐的案例来看，在寻找产品切⼊点时，选择了资深爱好者的细分市场：他们的需求发现更多的好⾳乐⸺没有被很好地满⾜；在⾳乐领域内，他们具有⾜够的影响⼒去影响⾝边更多的⼈，⽽且他们的需求也是⼤众市场的需求，只是市场上⽬前没有很好的解决⽅案。

# 选核⼼功能点

产品架构并不只是⽤⼀张脑图画出的产品导航结构图，产品导航结构图只是产品架构的⼀部分。产品经理很容易忽略的是，⽤⼾在产品上的主要⾏为路径，这⼀点往往决定了我们头脑中设想的产品亮点能否真正成为产品的发⼒点。

在产品从0到1的时候究竟以什么功能为核⼼，是⼀个⾮常难的问题。从产品切⼊点出发，⽹易云⾳乐决⼼选择⽐较资深的⾳乐爱好者作为细分市场，从满⾜发现⾳乐的痛点开始，以UGC（⽤⼾原创

内容，在⽹易云⾳乐中就是歌单）、个性化推荐、社交互动作为产品的发展⽅向。⾯临的第⼀个问题就是，如何选择产品初期主打的核⼼功能点。

⽹易云⾳乐在初创时期，通过对市场切⼊路径的深度研判，展现了极其冷静的功能取舍逻辑。

在⾯对如何满⾜资深乐迷“发现⾳乐”这⼀核⼼命题时，⽹易云⾳乐的产品团队对多种潜在路径进⾏了复盘与筛选。他们⾸先通过⾏业洞察排除了⾳频直播聊天室（⻔槛过⾼、受众过窄）、MV（⾮刚性需求）以及电台（初期难以撬动点播⽤⼾）等选项。

在“歌单”与“标签”的终极权衡中，团队意识到：虽然标签具有更强的逻辑灵活性，但歌单承载了更⾼密度的⽤⼾情感与创造⼒。歌单本质上是“播放列表”的互联⽹化升级，它不仅符合⽤⼾的原⽣听歌习惯，更能作为UGC的核⼼载体，有效驱动⽤⼾间的社交互动。尽管歌单存在内容冗余等技术挑战，但相⽐于其在构建社区护城河上的⻓远价值，这些弊端瑕不掩瑜。

最终，⽹易云⾳乐确⽴了以“歌单”为核⼼功能的产品架构，成功在红海市场中凭借社区化差异点突围⽽出。

⽹易云⾳乐的产品架构布局

为了在产品架构上突出歌单，初期的⽹易云⾳乐App版本中砍掉了排⾏榜、新歌、歌曲分类等常⻅的⾳乐发现功能，除了搜索外，整个产品发现⾳乐的途径只有UGC。UGC可以积累数据，促进算法发展，⽽算法发展起来后⼜可以有效地区分⼈群、促进社区互动、减少“噪声”（⾳乐⼝味不同⽽带来的冲突）；社区氛围越来越好，则⼜反哺UGC系统，不断地产⽣⾼质量的歌单。

• 由于歌单是⼀个⽤⼾本⾝既有的⾼频需求（⽤⼾都是以列表⽅式来听歌的，歌曲消费很快，因⽽歌单消费也很⾼频），它是适合在这三个核⼼功能中⾸先发⼒的部分，这点尤为关键，选取正确的发⼒点往往能事半功倍。

• 如果顺序反了，在基础⽀撑的核⼼功能没有做好之前，先做了⼀个依赖基础⽅能更好发展的核⼼功能，那么产品的运营过程就会很吃⼒，事倍功半，这就好⽐没有学会加减乘除就直接学习微积分⼀样。

# 考虑未来发展设计接⼝

所有的产品都是从最初的⼀点点架⼦逐步搭建完成的。设计接⼝的理念就是在最基础的产品架构上能与未来产品要做的功能、系统更好地衔接上。

1. 在产品设计初期考虑占位，即在⼤⽅向上需要占位，以做积累。

以⽹易云⾳乐个性化推荐功能、剖析个性化推荐包含的要素为例：

⽹易云⾳乐在产品初期便确⽴了“以数据驱动个性化”的底层战略，通过构建三重⽹状连接，为后续的算法发⼒预埋了深度数据伏笔。

⾸先，在歌曲维度上，团队通过歌单UGC、⻓尾内容挖掘及多维度的关联推荐（如相关艺⼈、相似歌曲），打破了孤⽴的曲库状态，使歌曲之间形成了密集的内容⽹状连接，极⼤提升了曲库的穿透率。

其次，在⽤⼾与⾳乐的交互上，为了精准刻画⽤⼾画像，产品设计了诸如“我喜欢的⾳乐”、播放时⻓统计、歌单标签标记等精细化功能。这种⼈与物的⽹状连接，让系统能够实时捕获⽤⼾细微的偏好波动。

最后，通过社交⼿段促成⽤⼾之间的⽹状连接，积累了深厚的关系数据。

这种“数据先⾏”的设计哲学，确保了⽹易云⾳乐并⾮在发⼒个性化推荐时才仓促发⼒，⽽是在产品架构之初就完成了⾼质量特征⼯程的构建。

2. 考虑⾼概率，即在⼤⽅向上，从多种可能性中选择⾼概率确定的策略。

⽹易云⾳乐在社区与社交⽅向的甄选上，团队并未盲⽬选择⼩组、问答、关系链、IM  ，⽽是锁定了“建⽴⽤⼾与达⼈连接”这⼀⾼概率成功的路径。他们意识到，要稳固UGC歌单⽣态，核⼼在于对创作者的激励。通过让达⼈获得认可与关注，这种基于社交关系的激励机制成为了推动社区⽣⻓的最强引擎，在不确定性中找到了确定性的抓⼿。

3. 思考接⼝的成本，如果成本低，则可以⼤胆尝试。

⽹易云⾳乐的歌曲评论功能，最终决定做的⼀个重要原因是，增加歌曲评论功能的成本并不⾼，尽管它当时很难成为亮点，但低成本的评论符合社区/社交⼤⽅向。在随后的两年内，⽹易云⾳乐的歌曲评论功能最终成为⽕爆互联⽹的存在，这离不开当初提早设计了接⼝，积累了很多评论内容，从⽽挖掘出引起⽤⼾共鸣的核⼼。

4. 极简主⼲，强扩展接⼝

为何⽹易云⾳乐要将排⾏榜也做成歌单？如果歌单本⾝能提供排⾏榜所需的特性，那么就不⽤多增加⼀个概念，因为多增加⼀个概念可能使系统更复杂：排⾏榜也可以收藏、分享、评论，⼀下⼦就多了好⼏个功能点。⽽以歌单为基本型，⽹易云⾳乐中的其他列表形态尽量往歌单的⽅向靠拢，会让整个产品的主⼲更统⼀。

⼜例如，⽹易云⾳乐的私信功能，将艺⼈发布的新作品、个性化推送的⾳乐等都集成到私信中，这也减少了不必要的额外功能。私信这个可扩展的接⼝可以做很多事，最突出的案例就是微信的IM功能（发展出了公众号、服务号等⾼级形式），值得好好思考其中的产品设计理念。

# 思维篇

王诗沐总结产品经理最核⼼的能⼒为深度思考和⽤⼾洞察。对于⼀个产品经理来说，最重要的不是学习别⼈的⽅法论，⽽是通过⾃⼰的深度思考与⽤⼾洞察，不断地总结和迭代⾃⼰的⽅法论并形成闭环。他总结了以下深度思考的思维⽅式：

# 往重点思考

很多⼈能处理好单⼀的事情，但在情况错综复杂的时候，就没有了头绪。产品经理恰恰⾯对的事情都是错综复杂的，⼀个产品问世所⾯对的因素包括：⾏业趋势、市场环境、⽤⼾需求、竞争⼒、流量来源、资源情况、合作伙伴、竞争对⼿、团队内部……很多信息都需要处理。在这种情况下，抓住重点是很难的，需要深厚的积累。

“往重点思考”是⼀种通过层层剥茧、化繁为简来应对复杂业务的底层思维⽅式。⾸先，它强调以明确关键⽬标为核⼼，要求产品经理跳出功能与数字的具象陷阱，通过不断追问“为什么”来探寻⾏为背后的本质逻辑，做到不盲⽬跟⻛竞品，确保产品动作与⼤⽅向⾼度对⻬。

其次，在确⽴⽬标后，需由⽬标推导出关键⾏动及其底层依赖。这⼀过程要求将宏⼤⽬标拆解为最具杠杆效应的具体举措，并前瞻性地审视⽀撑这些⾏动所需的资源与环境。如⽹易云为了实现“发现⾳乐”的⽬标，精准锁定了UGC、个性化推荐与社交传播三⼤⾏动，并提前布局曲库建设与种⼦⽤⼾储备，确保每⼀项决策都有据可依、有物可⽀撑。

在产品上线之初，⽹易云⾳乐的关键⽬标是让⽤⼾发现喜欢听的歌曲。针对这个⽬标，可以做下⾯的拆解。⾸先，要拓展⽤⼾听⾳乐的范围，如果⽤⼾只能听已经知道的歌曲，那么范围⼗分有限，⾃然也谈不上发现，⽽拓展⾳乐内容范围最好的办法就是UGC系统；其次，务必要做到个性化推荐，因为全世界歌曲的数量可达数千万甚⾄上亿⾸，让⽤⼾在浩如烟海的⾳乐世界中⾃⼰寻找喜欢的歌曲，成本太⾼，⽽个性化推荐可以让⽤⼾做懒⼈；最后，要建造⾳乐在⽤⼾间的传播⽹络，这样能让好⾳乐的传播更⾼效，让⽤⼾能够通过社交⽅式发现喜欢的歌曲。

最后，该思维⽅式落脚于严谨的权衡与舍弃。在资源有限的现实下，产品经理必须通过询问“是否⽣死攸关”来剔除次要⼲扰，追求在特定阶段实现单点聚焦。这种“先发散、后收敛”的路径，不仅能构建出主⼲清晰、耦合合理的系统架构，更能让团队在处理复杂业务时，始终保持⼀针⻅⾎的穿透⼒，从⽽实现从“做完”到“做对”的跨越。

# 往本质思考

⼀层⼀层往下多提问题。好的问题能发⼈深省，⽽不是⽌步不前。在设计产品时，⽹易云⾳乐团队没有⽌步于界⾯和交互，⽽是通过层层向下提问，探讨⾳乐的底层本质。

例如，我们在做⽹易云⾳乐的时候会去想：⾳乐对⽤⼾到底意味着什么？⾳乐有哪些区别于其他内容形态的特点？为什么⽤⼾会喜欢⼀些⾳乐？是什么让⽹易云⾳乐与其他⾳乐产品不同的？⼏⼗年来流

⾏⾳乐⻛格为什么会发⽣变化？未来的⾳乐会是怎样的？我们在其中会扮演什么⻆⾊？……我相信，只要我们持续不断地提出问题、勤加思考，最终会思考出问题的本质。

# 往上层思考

往上层思考是让我们的战略眼光更好，能看到更⼤的机会。从⼀个局部功能，到⼀个系统，再到整个产品，是⼀层⼀层向上、⼀脉相承的。

譬如，⽹易云⾳乐做⼀个⾃动给⽤⼾的歌单⽣成封⾯的⼩功能，往上看⼀层是，希望⽤⼾⽣产歌单的成本尽可能低，让更多的“懒⼈”⽤⼾也能做歌单，同时在这⼀层⾥还有⾃动帮⽤⼾预填歌单名称等功能；再往上⼀层是，希望打造⼀个歌单UGC系统，让⽤⼾通过UGC歌单互相分享、发现各式各样的⾳乐，同时在这⼀层⾥有歌单的⽣产、展⽰、分发以及⽤⼾的互动、激励等围绕UGC系统的各种功能；再往上⼀层则到了战略层，问题变成了为什么要做歌单UGC系统。

这就是⼀层⼀层往上思考。当我们刚成为产品经理时，负责的是⼀个⼩功能模块，除了做好上级交代的任务外，不妨也思考⼀下该功能模块的上层是什么

# 往不同思考

客观地思考不同，当我们在思考不同时，要想⼀想背后的逻辑是否站得住脚，是否是客观存在的，⽽不只是⾃⼰想象臆断的。我们不希望thinkdifferent被滥⽤⸺因为讨论产品时经常会产⽣不同的观点，⽽如果只是为了观点之争、为了不同⽽不同，则没有太⼤的意义。但这样的事却在现实中经常发⽣，不管针对的是⼀些产品功能细节，还是产品发展战略。

所以往不同思考，绝不是为了不同⽽不同。

在⽹易云⾳乐做⾳乐评论功能之前，⾳乐产品⾏业⾥没什么产品做评论，并且那时还有⼀份调研报告定量研究了这个情况，只有 $5 \\%$ 的⽤⼾表⽰愿意在听⾳乐的时候看评论，其中的⼀条理由是，⾳乐是很私⼈的事情，不会看别⼈的评论。

当时我们萌⽣了⼀个不同的想法，如果我们做评论并且让很多⽤⼾都来看⾳乐评论，会怎么样？那这个想法是客观的还是主观臆断的呢？我们可以往深处思考。⾸先，在⾳乐的历史上，本⾝是有乐评的⸺来⾃专业的乐评⼈等，从传统的媒体⼀直持续到互联⽹产品（如⾖瓣）上都有。其次，⽤⼾是否会看乐评呢？⾄少以前是会的，不然也不会有那么多乐评⼈存在，我们看到在⼀些互联⽹⾳乐产品上仍有⽤⼾会去看乐评，虽然⽐起听歌的⼈来说少得多，可能真的只有 $5 \\%$ 。最后，我们设⾝处地地想⾃⼰在⽇常⽣活中是否会讨论⾳乐？答案是当然会，当同学之间、朋友之间聊天时，⾳乐和明星就是⼀类话题。⽽且在各种论坛、贴吧⾥，⾳乐版块也有很多⼈参与。

也就是说，⾳乐评论其实是客观存在并且⼤量存在着的，只是当时没有⾳乐产品去做，⽤⼾也没有表达出需求。这个想法是在客观地思考不同。

# 架构篇

# 产品架构的要点

产品功能是从⽤⼾需求、商业需求中产⽣的，⼀个产品是由各种各样的功能组成的，产品架构则是将这些不同的功能围绕⽬标进⾏分类、整合。如果这些功能不分主次、没有逻辑地堆砌在⼀起，⽤⼾会不知道如何上⼿，不知道怎样才能找到⾃⼰想要的东西，也不知道⾃⼰的操作会带来什么结果，最后只好沮丧地带着深深的挫败感离开。这⾥有⼀个很重要的系统思维，即产品功能之间是有关系的，⽽⾮孤⽴存在的。

对于产品功能之间的关系，通常需要思考分类聚合、⽤⼾流程、相互配合这⼏个因素。

1. 分类聚合：即从⽬标出发，将满⾜同个或同类⽤⼾需求、商业需求的产品功能聚合在⼀起。

例如，⽹易云⾳乐的我的⾳乐⻚⾯，就将⽤⼾听本地⾳乐、收藏的⾳乐、创建的歌单、收藏的歌单等集合在⼀起，这样做的原因是这些功能都是围绕⽤⼾听⾃⼰已有⾳乐这个需求来做的，可以聚合在⼀起。

2. ⽤⼾流程：以⽤⼾流程为核⼼的产品架构设计，本质上是在⻓链路业务场景下，通过对系统耦合度、灵活度与复杂度的深度权衡，实现业务逻辑的⾼效串联。它要求产品经理不仅能顺畅设计正向的⽤⼾路径，更要具备处理逆向流程及多系统深层联动的能⼒，在满⾜业务多变性的同时，极⼒保持架构的简练与可扩展性。

单⼀的⽤⼾流程⽐较简单，多种⽤⼾流程须同时考虑时则⽐较复杂。例如，在电商系统中，单⼀的“⽤⼾付款 发货 收货”流程与复杂的“⽤⼾付款 发货 收货 不满意退款 退货”流程相⽐，后者多了⼀个逆向过程，如果产品经理在设计流程时涉及仓储库存管理系统，则流程整体复杂度⼜会上升很多，这时就需要⾮常仔细、⼩⼼地思考架构。

3. 相互配合：考虑不同功能之间的配合。

以最典型的UGC系统为例，产品经理需要设计内容⽣产者（发布、获益）与消费者（浏览、打赏）之间的流量分配、收益流动及感知路径，使两⽅在闭环中协同演进。这种双边关系模型具有极强的普适性，⽆论是解决交易信任的⽀付宝、连接商⼾与买家的电商系统，还是通过区块链重塑激励的社区，核⼼都在于摆脱单边视⻆，通过达⼈、等级或担保体系等架构设计，促成多⽅⻆⾊的深度配合与利益平衡。

以上是在产品架构的设计过程中对产品功能之间关系的思考。除此之外，很重要的架构要点还包括：⽤⼾易理解、⾼效、易⽤、尽量简练、扩展性强，最美的架构应是能够⽤⾮常简单的话语就阐释清楚的，⽽不是只有专家才能理解的复杂局⾯。

# 信息架构、产品架构与业务架构

信息架构、产品架构与业务架构的关系可以认为是递进式的：信息架构是最前端的表现层架构，产品架构是连接业务与⽤⼾表现层的产品功能、系统的架构，业务架构则是包含商业逻辑在内的业务运转机制的架构，业务架构是内核、产品架构是⻣架、信息架构是肌理脉络。

我们以⽹易云⾳乐为例来看看信息架构、产品架构与业务架构分别是什么。

⽹易云⾳乐的业务架构需要放在⾳乐⾏业⾥来看，业务⼤致包括内容版权、⾳乐⼈、⽹易云⾳乐平台、社交业务、视频业务等。

业务架构就是设计以什么业务作为驱动轮，以及业务之间如何互相配合达到整体发展的⽬的，同时也包含业务的商业模式设计。

产品架构则是我们在产品系统的设计上如何抽象、整合，以最合适的架构去⽀撑业务，⽐如，我们通过UGC系统联动内容业务、平台业务、社交业务、视频业务等，通过针对B端内容贡献者的⼤后台，来打通各个业务⾥针对B端⽤⼾的服务等。

⽽信息架构则是具体地在App及各产品端的设计中，将业务架构、产品架构中所明确的产品要点，以合适的⽅式呈现在⽤⼾⾯前，例如，设计产品中的信息单元组织形式、App的主导航、各主要⻚⾯的层级和跳转流程等。

信息架构、产品架构、业务架构是层层递进、互相联系的，它们之间会有交集。⽐如，信息架构和产品架构的交叉点在于产品系统的设计和界⾯呈现上；产品架构和业务架构的交叉点在于业务流程的梳理上等。

当我们⾯对⼀个复杂产品时，可以从三个层⾯⼊⼿分析：从界⾯层看信息架构、从功能层推敲产品架构、从商业和增⻓层梳理业务架构。

以2016年以后的新浪微博为例来看看分析思路。在营收业务层⾯，新浪微博主要依靠流量变现业务（包含⼴告、电商导流、直播、新媒体营销平台等）；在⽤⼾增⻓业务层⾯，新浪微博主要的思路是将微博的各垂直领域的腰部KOL扶植起来，产⽣内容与社交关系，从⽽做⼤多个垂直领域的流量。因此我们可以初步估计新浪微博的业务架构以社交业务为平台性⽀撑，同时发⼒多个垂直业务增加活跃⽤⼾数以带来更多的⼴告变现，同时通过垂直业务不断地丰富社交关系和⽤⼾画像，使⽤⼾黏性不断增强、精准的⼴告收⼊不断提⾼，这其中垂直领域的业务可以认为是新浪微博业务架构中的驱动轮。在产品架构层⾯，为了服务这样的业务架构，很重要的是让微博从纯粹的社交媒体产品转变为能够兼容社交媒体 $^ +$ 兴趣社区的产品，并且产品架构要维持简练和扩展性。如果按照以前新浪微博的思路，会演变成微博 $^ +$ 贴吧，产品复杂度将⼤⼤提⾼。正如前⾯所说，微博在产品架构上做了⾰新，将⽤⼾的兴趣对象抽象出来，使其与⽤⼾之间依旧⽤关注关系进⾏连接，这就是尽可能地保持架构简练和扩展性的做法：以原有社交媒体的产品架构去兼容新的兴趣社区。⽽在信息架构层⾯，新浪微博则要复杂许多，主导航上每⼀个主⻚⾯均承载了⼤量的信息，并且彼此之间的定位有⼀定的重合，例如，⾸⻚的“热⻔”和“发现”中的内容。信息结构还有优化空间，因为毕竟⽤⼾使⽤微博的主要场

# 运营篇

什么能超越产品兴衰的限制，能在⽤⼾眼中持续得更久呢？王诗沐的理解是品牌，更具体地说是品牌所传递的⽤⼾⼼智，其能更久远地存在，⽐⼀个产品或服务要久得多。

以⽹易云⾳乐为例，结合⽹易公司的品牌以及⽹易云⾳乐的产品定位，我们希望带给品牌的⽤⼾⼼智是⾼品质的⾳乐服务。在⽹易云⾳乐的UI设计上，播放⻚⿊胶唱⽚的构思就是为了给⽤⼾带来⾼品质的感觉；⽽歌单等UGC机制，也是想吸引⽐较资深的⾳乐爱好者，这些⽤⼾本⾝追求的是⾼品质的⾳乐服务，同时他们创建的歌单也会给其他⽤⼾带来⾼品质的感觉；在运营层⾯，我们邀请到王东、有待等知名DJ加⼊⽹易云⾳乐来做电台节⽬，主推全世界丰富多样的优秀⾳乐作品，做线下⾳乐会等活动，这些也都带给了⽤⼾⾼品质的感觉；⽽在营销层⾯，⽹易云⾳乐所做的地铁乐评传播则对⾼品质品牌的塑造做出了极⼤的贡献，这是⼀场毫⽆商业痕迹、直达⽤⼾⼼灵的传播，起到了轰动社会的传播效果。可能在此之前社会上从未有过如此⼤规模的⾳乐情感共鸣的传播，⽽情感共鸣则极⼤地增强了品牌⾼品质的⽤⼾⼼智。在中国⾳乐⾏业中，⽹易云⾳乐第⼀个占据UGC“歌单”的定位并获得成功，占据了⽤⼾⼼智，后来者再想使⽤同样的定位就⽐较困难了。

品牌在不同的发展阶段需要重新进⾏⾃我价值的探索，然后将更新后的品牌价值加⼊⽤⼾⼼智中，从⼩众跨往⼤众的过程就属于此。以⽹易云⾳乐为例，最初我们分析，对于⾳乐爱好者⽽⾔，发现没有听过的⾼品质的⾳乐具有很好的价值，恰恰符合他们的⼼智，强调“发现”。然后在⾯对⼤众⽤⼾时，我们发现⼤众对于“发现”这个价值并不感兴趣，“发现”并不是⼤众⽤⼾直接⽽根本的⼼智模型。但我们后来思考、挖掘出⼤众“懒”的特点，这是所有⼈都有的特点，我们重新梳理了⽹易云⾳乐的品牌价值：它是⼀款能帮助你在⼏秒之内就听到喜欢的歌曲的⾳乐产品。我们将“发现”藏在了背后，将UGC歌单、个性化推荐算法、社交分享藏在了品牌价值的背后，因为它们是⽀撑⽽不是最直接的能建⽴品牌⽤⼾⼼智的东西。但我们可以肯定，要做到在⼏秒内就让⽤⼾听到喜欢的歌曲，依靠的其实就是背后这些“发现”。此后我们就围绕更新后的品牌价值不断地对⼤众⽤⼾进⾏营销宣传，最终⽹易云⾳乐⾼效、懂我的价值深⼊⼈⼼，⽽歌单、算法、社交这些发现⾳乐的元素也随之为更多的⼤众⽤⼾所津津乐道。我们可以看到，品牌⽤⼾⼼智必须直击⽤⼾，它必须⽤⼀句话就能说清楚，必须是⽤⼾⻢上能明⽩并传播的语⾔，要么让⽤⼾产⽣精神上的共鸣，要么让⽤⼾觉得有利。在传播过程中，我们的营销团队还会考核⽤⼾的主动传播量，这是因为除了投放⼀些媒体外，我们追求在互联⽹上制造话题，让更多的⽤⼾帮助我们在社交⽹络上传播、推⼴，很多⽹易云⾳乐在⽹上刷屏的传播事件就是按照这个思路要求给“逼”出来的。`,
  },
  {
    id: '14',
    platform: 'zhihu',
    title: '一文看懂MCP',
    category: 'ai',
    image: '/images/ai2.jpg',
    link: 'https://zhuanlan.zhihu.com/p/27327515233',
    tags: ['一文看懂MCP'],
    summary: '在智能体应用项目开发中可以发现，集成AI模型复杂，现有框架如LangChain Tools、LlamaIndex和Vercel AI SDK存在问题',
    originalText: `MCP逐渐被接受，是因为MCP是开放标准。在智能体应用项目开发中可以发现，集成AI模型复杂，现有框架如LangChain Tools、LlamaIndex和Vercel AI SDK存在问题。LangChain和LlamaIndex代码抽象高，商业化过重；Vercel AI SDK与Nextjs绑定过深。
MCP的优势：一是开放标准利于服务商开发API，二是避免重复造轮子，可利用现有MCP服务增强Agent。
一、什么是MCP（Model Context Protocol）
定义
MCP（Model Context Protocol，模型上下文协议） ，2024年11月底，由 Anthropic 推出的一种开放标准，旨在统一大模型与外部数据源和工具之间的通信协议。MCP 的主要目的在于解决当前 AI 模型因数据孤岛限制而无法充分发挥潜力的难题，MCP 使得 AI 应用能够安全地访问和操作本地及远程数据，为 AI 应用提供了连接万物的接口。

Function Calling是AI模型调用函数的机制，MCP是一个标准协议，使大模型与API无缝交互，而AI Agent是一个自主运行的智能系统，利用Function Calling和MCP来分析和执行任务，实现特定目标。
MCP 的价值
举个栗子，在过去，为了让大模型等 AI 应用使用数据，要么复制粘贴，要么上传知识库，非常局限。

即使是最强大模型也会受到数据隔离的限制，形成信息孤岛，要做出更强的大模型，每个新数据源都需要自己重新定制实现，使真正互联的系统难以扩展，存在很多的局限性。

现在，MCP 可以直接在 AI 与数据（包括本地数据和互联网数据）之间架起一座桥梁，通过 MCP 服务器和 MCP 客户端，大家只要都遵循这套协议，就能实现“万物互联”。

有了MCP，可以和数据和文件系统、开发工具、Web 和浏览器自动化、生产力和通信、各种社区生态能力全部集成，实现强大的协作工作能力，它的价值远不可估量。
数据安全性
这样一个理想的“万物互联”生态系统看着很让人着迷。

但是大家是不是担心通过 MCP Server 暴露出来的数据会泄露或被非法访问，这个头疼的问题 MCP 也考虑到了。

MCP 通过标准化的数据访问接口，大大减少了直接接触敏感数据的环节，降低了数据泄露的风险。

还有，MCP 内置了安全机制，确保只有经过验证的请求才能访问特定资源，相当于在数据安全又加上了一道防线。同时，MCP协议还支持多种加密算法，以确保数据在传输过程中的安全性。

例如，MCP 服务器自己控制资源，不需要将 API 密钥等敏感信息提供给 LLM 提供商。这样一来，即使 LLM 提供商受到攻击，攻击者也无法获取到这些敏感信息。

不过，MCP 这套协议/标准的强大，不仅仅是因为他的理念，还因为其生态的繁荣。

工作原理
MCP 协议采用了一种独特的架构设计，它将 LLM 与资源之间的通信划分为三个主要部分：客户端、服务器和资源。

客户端负责发送请求给 MCP 服务器，服务器则将这些请求转发给相应的资源。这种分层的设计使得 MCP 协议能够更好地控制访问权限，确保只有经过授权的用户才能访问特定的资源。

以下是 MCP 的基本工作流程：

初始化连接：客户端向服务器发送连接请求，建立通信通道。
发送请求：客户端根据需求构建请求消息，并发送给服务器。
处理请求：服务器接收到请求后，解析请求内容，执行相应的操作（如查询数据库、读取文件等）。
返回结果：服务器将处理结果封装成响应消息，发送回客户端。
断开连接：任务完成后，客户端可以主动关闭连接或等待服务器超时关闭。
二、MCP的功能与应用：
如何使用 MCP
如果你还没有尝试过如何使用 MCP 的话，我们可以考虑用 Cursor(本人只尝试过 Cursor)，Claude Desktop 或者 Cline 来体验一下。

当然，我们并不需要自己开发 MCP Servers，MCP 的好处就是通用、标准，所以开发者并不需要重复造轮子（但是学习可以重复造轮子）。

首先推荐的是官方组织的一些 Server：官方的 MCP Server 列表。

目前社区的 MCP Server 还是比较混乱，有很多缺少教程和文档，很多的代码功能也有问题，我们可以自行尝试一下 Cursor Directory 的一些例子，具体的配置和实战笔者就不细讲了，大家可以参考官方文档。

MCP的功能
MCP通过引入多样化的MCP Server能力，显著增强了AI工具的功能，例如我们常用的Cursor和Claude。以下是一些官方参考服务器，展示了MCP的核心功能和SDK的应用：

数据与文件系统：

文件系统：提供安全文件操作，带可配置的访问控制。

PostgreSQL：提供只读数据库访问，具备架构检查功能。

SQLite：支持数据库交互和商业智能功能。

Google Drive：实现Google Drive的文件访问和搜索功能。

开发工具：

Git：工具用于读取、搜索和操作Git仓库。

GitHub：集成仓库管理、文件操作和GitHub API。

GitLab：支持项目管理的GitLab API集成。

Sentry：从

网络与浏览器自动化：

Brave Search：利用Brave的搜索API进行网络和本地搜索。

Fetch：为LLM优化的网络内容获取和转换。

Puppeteer：提供浏览器自动化和网页抓取功能。

生产力和通信：

Slack：支持频道管理和消息功能。

Google Maps：提供位置服务、路线和地点详情。

Memory：基于知识图谱的持久记忆系统。

AI与专业工具：

EverArt：使用多种模型进行AI图像生成。

Sequential Thinking：通过思维序列进行动态问题解决。

AWS KB Retrieval：使用Bedrock Agent Runtime从AWS知识库检索。

官方集成工具：

这些MCP服务器由公司维护，用于其平台：

Axiom：使用自然语言查询和分析日志、跟踪和事件数据。

Browserbase：云端自动化浏览器交互。

Cloudflare：在Cloudflare开发者平台上部署和管理资源。

E2B：在安全的云沙箱中执行代码。

Neon：与Neon无服务器Postgres平台交互。

Obsidian Markdown Notes：读取和搜索Obsidian知识库中的Markdown笔记。

Qdrant：使用Qdrant向量搜索引擎实现语义记忆。

Raygun：访问崩溃报告和监控数据。

Search1API：统一的API用于搜索、爬虫和网站地图。

Tinybird：与Tinybird无服务器ClickHouse平台交互。

集成工具：

Docker：管理容器、镜像、卷和网络。

Kubernetes：管理pod、部署和服务。

Linear：项目管理和问题跟踪。

Snowflake：与Snowflake数据库交互。

Spotify：控制Spotify播放和管理播放列表。

Todoist：任务管理集成。

三、怎么使用和开发MCP Server
使用
目前支持的部分工具列表（更多见这里）：
Claude Desktop 使用示例
以 Claude Desktop 为例，配置 MCP 客户端的步骤如下：

安装 Claude Desktop： 确保已在 macOS 或 Windows 系统上安装最新版本的 Claude Desktop。
配置 MCP 服务器： 在 Claude Desktop 的配置文件中，配置入口Claude Desktop—>菜单—>Settings—>Developer—>Edit Config：
Cursor中 使用示例
Cursor工具中集成mcp server功能对开发增加效率非常明显，配置入口在：文件—>首选项—>Cursor Settings—>Features—>MCP Server—>Add new MCP Server

MCP 如何工作
那我们来介绍一下 MCP 的工作原理。首先我们看一下官方的 MCP 架构图。
总共分为了下面五个部分：

MCP Hosts: Hosts 是指 LLM 启动连接的应用程序，像 Cursor, Claude Desktop、Cline 这样的应用程序。
MCP Clients: 客户端是用来在 Hosts 应用程序内维护与 Server 之间 1:1 连接。
MCP Servers: 通过标准化的协议，为 Client 端提供上下文、工具和提示。
Local Data Sources: 本地的文件、数据库和 API。
Remote Services: 外部的文件、数据库和 API。
整个 MCP 协议核心的在于 Server，因为 Host 和 Client 相信熟悉计算机网络的都不会陌生，非常好理解，但是 Server 如何理解呢？

看看 Cursor 的 AI Agent 发展过程，我们会发现整个 AI 自动化的过程发展会是从 Chat 到 Composer 再进化到完整的 AI Agent。

AI Chat 只是提供建议，如何将 AI 的 response 转化为行为和最终的结果，全部依靠人类，例如手动复制粘贴，或者进行某些修改。

AI Composer 是可以自动修改代码，但是需要人类参与和确认，并且无法做到除了修改代码之外的其它操作。

AI Agent 是一个完全的自动化程序，未来完全可以做到自动读取 Figma 的图片，自动生产代码，自动读取日志，自动调试代码，自动 push 代码到 GitHub。

而 MCP Server 就是为了实现 AI Agent 的自动化而存在的，它是一个中间层，告诉 AI Agent 目前存在哪些服务，哪些 API，哪些数据源，AI Agent 可以根据 Server 提供的信息来决定是否调用某个服务，然后通过 Function Calling 来执行函数。

MCP Server 的工作原理
我们先来看一个简单的例子，假设我们想让 AI Agent 完成自动搜索 GitHub Repository，接着搜索 Issue，然后再判断是否是一个已知的 bug，最后决定是否需要提交一个新的 Issue 的功能。

那么我们就需要创建一个 Github MCP Server，这个 Server 需要提供查找 Repository、搜索 Issues 和创建 Issue 三种能力。
可以很清晰的看到，我们最终实现是通过了  的 API 来实现和 Github 交互的，我们通过 githubRequest 函数来调用 GitHub 的 API，最后返回结果。

在调用 Github 官方的 API 之前，MCP 的主要工作是描述 Server 提供了哪些能力(给 LLM 提供)，需要哪些参数(参数具体的功能是什么)，最后返回的结果是什么。

所以 MCP Server 并不是一个新颖的、高深的东西，它只是一个具有共识的协议。

如果我们想要实现一个更强大的 AI Agent，例如我们想让 AI Agent 自动的根据本地错误日志，自动搜索相关的 GitHub Repository，然后搜索 Issue，最后将结果发送到 Slack。

那么我们可能需要创建三个不同的 MCP Server，一个是 Local Log Server，用来查询本地日志；一个是 GitHub Server，用来搜索 Issue；还有一个是 Slack Server，用来发送消息。

AI Agent 在用户输入 我需要查询本地错误日志，将相关的 Issue 发送到 Slack 指令后，自行判断需要调用哪些 MCP Server，并决定调用顺序，最终根据不同 MCP Server 的返回结果来决定是否需要调用下一个 Server，以此来完成整个任务。

一些经验分享
实际做过MCP Server的几个坑：

1) Streamable HTTP transport的session要在handleRequest之后存，不能提前，因为sessionId是在处理过程中才设置的；

2) 扣子等国内平台不发Accept header，必须nginx层proxy_set_header补上，否则SDK直接拒绝；

3) 要兼容所有client得同时支持Streamable HTTP + Legacy SSE双协议。MCP Server（quanttogo-mcp），同一套tool定义跑在npm/stdio、远程SSE、Streamable HTTP三种transport上，一次开发全平台可用，这确实是MCP最大的实际价值。`,
  },
  {
    id: '15',
    platform: 'zhihu',
    title: '一文读懂大模型RAG',
    category: 'ai',
    image: '/images/ai2.jpg',
    link: 'https://zhuanlan.zhihu.com/p/2000612266601641650',
    tags: ['AI', 'RAG', '大模型', '检索增强'],
    summary: '深入理解RAG技术原理与实践应用',
    originalText: `一文读懂大模型RAG

RAG（Retrieval-Augmented Generation，检索增强生成）是一种结合了检索系统和生成模型的技术架构，让大语言模型能够访问外部知识库。

RAG的核心原理

传统的大语言模型存在局限：知识截止日期限制、容易产生"幻觉"、缺乏垂直领域知识。RAG通过"检索+生成"的模式解决问题。

RAG的典型应用场景

1. 企业知识库问答：员工查询公司政策、流程文档
2. 产品手册与客服系统：用户询问产品使用，检索文档生成指南
3. 医疗、法律等专业领域：需要严格基于权威资料的场景
4. 个人知识管理：将笔记、文章向量化，需要时检索回答

RAG的技术实现

一个完整的RAG系统包含：
1. 文档处理：文档切分、向量化
2. 向量数据库：Milvus、Pinecone、Chroma等
3. 检索策略：语义检索、关键词检索、混合检索
4. 生成模型：整合检索结果生成回答

RAG vs Fine-tuning vs 长上下文

- RAG：适合需要动态更新知识、强调可解释性
- Fine-tuning：适合需要学习特定领域风格
- 长上下文：适合需要处理超长文档、复杂推理

实际应用中，这三种方法常常结合使用。`,
  },
  {
    id: '16',
    platform: 'zhihu',
    title: '什么是 Skill？',
    category: 'ai',
    image: '/images/ai4.jpg',
    link: 'https://zhuanlan.zhihu.com/p/2000612266601641650',
    tags: ['AI', 'Skill', 'Agent', '工具调用'],
    summary: '理解AI Agent中的Skill概念与使用方法',
    originalText: `什么是 Skill？

在AI Agent和LLM应用开发中，Skill是一个核心概念，定义了AI模型可以调用执行的具体工具或功能。

Skill的基本定义

Skill封装了：能力的描述、输入输出的规范、具体的执行逻辑。本质上是AI的"工具箱"，每种工具都是一个Skill。

Skill在Agent系统中的作用

1. 扩展AI的能力边界：通过Skill，AI可以搜索网页、执行代码、读写文件、调用API、操作数据库。

2. 实现复杂任务的分解与执行：Agent将任务分解为多个子任务，判断每个子任务需要调用哪个Skill，按顺序或并行执行。

3. 增强回答的准确性：通过调用具体工具获取实时、准确的信息。

Skill的定义方式

标准Skill定义包含：name（技能名称）、description（技能描述）、parameters（输入参数）、returns（输出格式）、handler（执行逻辑）。

Skill的调用机制

1. 意图识别：分析用户想要完成什么任务
2. Skill匹配：根据任务选择合适的Skill
3. 参数填充：将用户输入映射到Skill参数
4. 执行调用：运行Skill获取结果
5. 结果整合：整合各Skill结果生成最终回答

常见的Skill类型

搜索类、工具类（计算器、代码执行）、API类（天气查询、翻译）、数据库类、第三方服务类。

Skill开发的最佳实践

1. 单一职责：每个Skill只完成一个明确任务
2. 清晰描述：让AI能正确判断调用时机
3. 错误处理：完善的异常捕获和错误提示
4. 参数验证：严格校验输入参数
5. 日志记录：便于追踪和调试`,
  },
  {
    id: '17',
    platform: 'korean',
    title: '韩语学习网站 Korean Story Lab',
    category: 'uncategorized',
    image: '/images/korean.png',
    link: 'https://koreanstorylab.com/',
    tags: ['韩语', '语言学习', '初学者', '听力'],
    summary: 'Korean Story Lab - 通过真实故事和音频材料学习韩语，适合初学者的沉浸式学习平台',
    originalText: `Korean Story Lab 是一个专为韩语初学者设计的在线学习平台，通过真实、有趣的韩文故事和配套音频材料，帮助学习者在语境中掌握韩语。

为什么选择 Korean Story Lab？

学习语言最有效的方法是在真实的语境中学习。Korean Story Lab 正是基于这个理念设计的：

1. 真实故事文本
所有学习内容都基于真实的韩文故事，不是教科书式的例句。这些故事涵盖了日常生活、文化趣事、人际关系等多种主题，让你在学习语言的同时也能了解韩国文化。

2. 配套音频材料
每个故事都有专业录制的韩语音频，朗读速度经过特别调整，适合初学者跟随。可以反复听，训练听力，同时纠正发音。

3. 分级难度
内容按照韩语能力等级（TOPIK）分为不同级别：
- 初级：日常生活用语、基础语法
- 中级：中级语法、更多词汇、简单文章
- 高级：复杂句型、文化深度内容

4. 互动学习功能
- 点击单词查看释义和例句
- 录音功能：录制自己的发音并与原声对比
- 复习卡片：根据记忆曲线自动安排复习
- 进度追踪：记录学习时长和掌握程度

5. 丰富的学习资源
- 每日一句：精选实用韩语句子
- 词汇表：按主题分类的词汇汇总
- 语法解释：简洁明了的语法点说明
- 文化注释：解释韩国文化背景知识

学习建议

对于初学者，建议按照以下步骤学习：

第一步：先听音频，看着文本读一遍，了解大致内容。

第二步：查出不懂的单词，添加到生词本。

第三步：再听一遍音频，尝试理解每个句子的意思。

第四步：跟读音频，练习发音和语调。

第五步：用自己的话复述这个故事，用韩语说出来。

坚持每天学习15-30分钟，比一周突击学习几个小时效果更好。

适合人群

- 韩语零基础学习者
- 需要巩固基础的初级学习者
- 希望提高听力和口语的学习者
- 对韩国文化感兴趣的学习者

Korean Story Lab 让韩语学习变得有趣且有效，通过故事的力量，帮助你在不知不觉中掌握这门语言。`,
  },
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('onboarding');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [editingDoc, setEditingDoc] = useState<any | null>(null);
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    // Generate random scatter positions on mount
    const cardsWithPositions = MOCK_CARDS_DATA.map(card => ({
      ...card,
      scatterX: (Math.random() - 0.5) * (window.innerWidth * 0.7),
      scatterY: (Math.random() - 0.5) * (window.innerHeight * 0.6),
      scatterRotate: (Math.random() - 0.5) * 60,
    }));
    setCards(cardsWithPositions);
  }, []);

  const handleStartLoading = () => {
    setCurrentView('loading');
  };

  const handleLoadingComplete = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] font-sans text-[#2C2C2C] flex flex-col items-center overflow-hidden">
      <AnimatePresence mode="wait">
        {currentView === 'onboarding' && (
          <React.Fragment key="onboarding">
            <OnboardingView 
              selectedPlatforms={selectedPlatforms} 
              setSelectedPlatforms={setSelectedPlatforms} 
              onStart={handleStartLoading} 
            />
          </React.Fragment>
        )}
        {currentView === 'loading' && (
          <React.Fragment key="loading">
            <LoadingView 
              selectedPlatforms={selectedPlatforms} 
              onComplete={handleLoadingComplete} 
            />
          </React.Fragment>
        )}
        {currentView === 'dashboard' && (
          <React.Fragment key="dashboard">
            <DashboardView 
              cards={cards}
              onNewDocument={() => {
                setEditingDoc(null);
                setCurrentView('editor');
              }} 
              onOpenDocument={(doc) => {
                setEditingDoc(doc);
                setCurrentView('editor');
              }}
            />
          </React.Fragment>
        )}
        {currentView === 'editor' && (
          <React.Fragment key={editingDoc?.id ? `editor-${editingDoc.id}` : 'editor-new'}>
            <EditorView 
              onBack={() => setCurrentView('dashboard')} 
              initialDoc={editingDoc}
              onSave={(updatedDoc) => {
                if (updatedDoc.id) {
                  setCards(cards.map(c => c.id === updatedDoc.id ? { ...c, ...updatedDoc } : c));
                } else {
                  const newDoc = {
                    ...updatedDoc,
                    id: Math.random().toString(36).slice(2, 11),
                    scatterX: (Math.random() - 0.5) * (window.innerWidth * 0.7),
                    scatterY: (Math.random() - 0.5) * (window.innerHeight * 0.6),
                    scatterRotate: (Math.random() - 0.5) * 60,
                    platform: 'google',
                    category: 'uncategorized',
                    tags: [],
                    image: `https://picsum.photos/seed/${Math.random()}/400/300`
                  };
                  setCards([newDoc, ...cards]);
                }
              }}
            />
          </React.Fragment>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Onboarding View ---
function OnboardingView({ 
  selectedPlatforms, 
  setSelectedPlatforms, 
  onStart 
}: { 
  selectedPlatforms: string[], 
  setSelectedPlatforms: React.Dispatch<React.SetStateAction<string[]>>,
  onStart: () => void
}) {
  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full flex flex-col items-center py-8 px-4 sm:py-12"
    >
      <main className="flex flex-col items-center w-full max-w-4xl">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="w-14 h-14 rounded-2xl shadow-sm flex items-center justify-center mb-6 overflow-hidden">
            <img src="/redbeanlogo.png" className="w-full h-full object-cover" alt="红豆" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold mb-4 tracking-tight text-[#2C2C2C]">
            愿君多采撷，此物长知识
          </h1>
          <p className="text-[#7A7A7A] max-w-xl leading-relaxed text-sm sm:text-base px-4">
            我们在各个平台点了无数个[收藏]，就像在感情里说了无数次[改天聊]<br className="hidden sm:block" />
            红豆，让你放心随意收藏，让这些"改天"有个着落。
          </p>
        </div>

        <div className="bg-white w-full rounded-[2rem] shadow-sm p-6 sm:p-8 md:p-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg sm:text-xl font-medium text-[#2C2C2C]">选择要导入的平台</h2>
            <span className="text-[#999999] text-sm">已选 {selectedPlatforms.length} 个</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 mb-10 sm:mb-12">
            {PLATFORMS.map((platform) => {
              const isSelected = selectedPlatforms.includes(platform.id);
              const isImageIcon = typeof platform.icon === 'string';
              return (
                <button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  className={`flex flex-col items-center p-5 sm:p-6 rounded-2xl border transition-all duration-200 ${
                    isSelected 
                      ? 'border-[#9E5A5A] bg-[#FAF7F7] shadow-sm' 
                      : 'border-transparent bg-[#FDFDFD] hover:bg-[#F7F6F2] shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                  }`}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 overflow-hidden">
                    {isImageIcon ? (
                      <img src={platform.icon as string} alt={platform.name} className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                    ) : (
                      React.createElement(platform.icon as React.ComponentType<{ className?: string }>, { className: 'w-6 h-6 sm:w-7 sm:h-7' })
                    )}
                  </div>
                  <span className="font-medium text-[#2C2C2C] mb-1 text-sm sm:text-base">{platform.name}</span>
                  <span className="text-xs text-[#999999]">{platform.desc}</span>
                </button>
              );
            })}
            
            <button className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl border-2 border-dashed border-[#EAE8E3] bg-transparent hover:bg-[#F7F6F2] transition-colors text-[#999999]">
              <Plus className="w-6 h-6 sm:w-8 sm:h-8 mb-2 text-[#CCCCCC]" />
              <span className="text-xs sm:text-sm">更多平台</span>
            </button>
          </div>

          <div className="flex flex-col items-center">
            <button 
              disabled={selectedPlatforms.length === 0}
              onClick={onStart}
              className={`px-8 sm:px-12 py-3 sm:py-4 rounded-full font-medium text-base sm:text-lg transition-all duration-300 ${
                selectedPlatforms.length > 0 
                  ? 'bg-[#9E5A5A] text-white shadow-md hover:bg-[#8A4E4E] transform hover:-translate-y-0.5' 
                  : 'bg-[#EAE8E3] text-[#AFAFAF] cursor-not-allowed'
              }`}
            >
              {selectedPlatforms.length > 0 ? `连接 ${selectedPlatforms.length} 个平台` : '请选择平台'}
            </button>

            <div className="flex items-center gap-3 sm:gap-4 mt-6 text-[10px] sm:text-xs text-[#AFAFAF]">
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>安全加密存储</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1">
                <Link2Off className="w-3 h-3" />
                <span>随时可断开连接</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
}

// --- Loading View ---
function LoadingView({ 
  selectedPlatforms, 
  onComplete 
}: { 
  selectedPlatforms: string[], 
  onComplete: () => void 
}) {
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState({ collections: 0, videos: 0, articles: 0 });

  const activePlatforms = PLATFORMS.filter(p => selectedPlatforms.includes(p.id));

  useEffect(() => {
    // Progress bar simulation (takes about 6 seconds)
    const duration = 6000;
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const progressInterval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(progressInterval);
        setTimeout(onComplete, 500); // Wait a bit before transitioning
      }
    }, intervalTime);

    // Stats simulation
    const statsInterval = setInterval(() => {
      setStats(prev => ({
        collections: prev.collections + Math.floor(Math.random() * 8),
        videos: prev.videos + Math.floor(Math.random() * 3),
        articles: prev.articles + Math.floor(Math.random() * 5),
      }));
    }, 300);

    return () => {
      clearInterval(progressInterval);
      clearInterval(statsInterval);
    };
  }, [onComplete]);

  // Calculate positions for platform nodes in a circle
  const radius = 140; // Distance from center
  const getPlatformPosition = (index: number, total: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2; // Start from top
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full flex-1 flex flex-col items-center justify-center min-h-screen relative"
    >
      {/* Animation Area */}
      <div className="relative w-80 h-80 flex items-center justify-center mb-16">
        {/* Central Vortex */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-[#9E5A5A]/20 to-[#D4B47A]/20 blur-xl"
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center overflow-hidden"
        >
          <img src="/redbeanlogo.png" className="w-full h-full object-cover rounded-2xl" alt="红豆" />
        </motion.div>

        {/* Orbiting Platforms and Particles */}
        {activePlatforms.map((platform, index) => {
          const pos = getPlatformPosition(index, activePlatforms.length);
          const isImageIcon = typeof platform.icon === 'string';
          
          // Generate multiple particles per platform
          const particles = Array.from({ length: 5 });

          return (
            <React.Fragment key={platform.id}>
              {/* Platform Node */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ 
                  left: `calc(50% + ${pos.x}px)`, 
                  top: `calc(50% + ${pos.y}px)`,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4, ease: 'easeOut' }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md z-20 overflow-hidden ${platform.color} ${platform.textColor || 'text-white'} ${platform.border || ''}`}
                >
                  {isImageIcon ? (
                    <img src={platform.icon as string} alt={platform.name} className="w-6 h-6 object-contain" />
                  ) : (
                    React.createElement(platform.icon as React.ComponentType<{ className?: string }>, { className: 'w-5 h-5' })
                  )}
                </motion.div>
              </div>

              {/* Flying Particles */}
              {particles.map((_, pIndex) => (
                <React.Fragment key={`${platform.id}-p-${pIndex}`}>
                  <Particle 
                    startX={pos.x}
                    startY={pos.y}
                    delay={pIndex * 0.8 + index * 0.2}
                    color={platform.color}
                  />
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        })}
      </div>

      {/* Progress & Text Area */}
      <div className="w-full max-w-md px-6 flex flex-col items-center text-center">
        <h2 className="text-xl font-medium text-[#2C2C2C] mb-3">
          正在打捞沉睡的收藏...
        </h2>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-[#EAE8E3] rounded-full overflow-hidden mb-4">
          <motion.div 
            className="h-full bg-[#9E5A5A] rounded-full"
            style={{ width: `${progress}%` }}
            layout
          />
        </div>

        {/* Dynamic Tips */}
        <div className="h-12 flex items-center justify-center">
          <motion.p 
            key={stats.collections} // Force re-animation slightly on change if needed, but keeping it subtle
            className="text-[#7A7A7A] text-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4B47A]" />
            已发现 <span className="font-medium text-[#5A4A42]">{stats.collections}</span> 条收藏，
            <span className="font-medium text-[#5A4A42]">{stats.videos}</span> 个视频，
            <span className="font-medium text-[#5A4A42]">{stats.articles}</span> 篇文章
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Particle Component ---
function Particle({ startX, startY, delay, color }: { startX: number, startY: number, delay: number, color: string }) {
  // Randomize particle type
  const types = ['square', 'bookmark', 'file'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  // Add slight randomness to start position
  const randomOffsetX = (Math.random() - 0.5) * 20;
  const randomOffsetY = (Math.random() - 0.5) * 20;

  return (
    <motion.div
      className={`absolute z-10 flex items-center justify-center ${type === 'square' ? color : 'text-[#9E5A5A]'}`}
      style={{ 
        left: '50%', 
        top: '50%',
        width: type === 'square' ? '8px' : 'auto',
        height: type === 'square' ? '8px' : 'auto',
        borderRadius: type === 'square' ? '2px' : '0',
        opacity: 0
      }}
      animate={{
        x: [startX + randomOffsetX, 0],
        y: [startY + randomOffsetY, 0],
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.2],
        rotate: [0, 180]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      {type === 'bookmark' && <Bookmark className="w-3 h-3 opacity-60" />}
      {type === 'file' && <FileText className="w-3 h-3 opacity-60" />}
    </motion.div>
  );
}

// --- Activity Heatmap Component ---
function ActivityHeatmap() {
  const weeks = 15;
  const daysPerWeek = 7;
  
  // Generate mock data: 0 to 4 intensity
  const data = React.useMemo(() => Array.from({ length: weeks }, () => 
    Array.from({ length: daysPerWeek }, () => 
      Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0
    )
  ), []);

  const getColor = (level: number) => {
    switch(level) {
      case 0: return 'bg-[#F5F3F0]'; // Empty
      case 1: return 'bg-[#F4D8D8]'; // Less
      case 2: return 'bg-[#E3A6A6]';
      case 3: return 'bg-[#C67373]';
      case 4: return 'bg-[#9E5A5A]'; // More
      default: return 'bg-[#F5F3F0]';
    }
  };

  return (
    <div className="px-5 py-5 border-t border-black/5 flex flex-col gap-3">
      <div className="text-xs font-medium text-[#5A4A42] flex items-center justify-between">
        <span>活跃度</span>
        <span className="text-[10px] text-[#999999] font-normal">最近 15 周</span>
      </div>
      
      <div className="flex gap-2 items-start">
        {/* Day Labels */}
        <div className="flex flex-col gap-1 text-[9px] text-[#999999] font-medium mt-0.5">
          <div className="h-2.5 flex items-center justify-end w-3"></div>
          <div className="h-2.5 flex items-center justify-end w-3">一</div>
          <div className="h-2.5 flex items-center justify-end w-3"></div>
          <div className="h-2.5 flex items-center justify-end w-3">三</div>
          <div className="h-2.5 flex items-center justify-end w-3"></div>
          <div className="h-2.5 flex items-center justify-end w-3">五</div>
          <div className="h-2.5 flex items-center justify-end w-3"></div>
        </div>
        
        {/* Heatmap Grid */}
        <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1">
          {data.map((week, i) => (
            <div key={i} className="flex flex-col gap-1">
              {week.map((level, j) => (
                <div 
                  key={j} 
                  className={`w-2.5 h-2.5 rounded-[2px] ${getColor(level)} transition-colors duration-300 hover:ring-1 hover:ring-black/20`}
                  title={`活跃度: ${level}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-1.5 mt-1">
        <span className="text-[10px] text-[#999999] mr-1">Less</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div key={level} className={`w-2.5 h-2.5 rounded-[2px] ${getColor(level)}`} />
        ))}
        <span className="text-[10px] text-[#999999] ml-1">More</span>
      </div>
    </div>
  );
}

/** 将卡片按新分类列表重新匹配，返回更新后的 assignment 映射 */
function autoAssignToNewCategories(
  cards: any[],
  currentAssignments: Record<string, string>,
  newCategories: Array<{ id: string; name: string }>
): Record<string, string> {
  const result: Record<string, string> = { ...currentAssignments };
  const fallback = newCategories[newCategories.length - 1]?.id ?? '';
  for (const card of cards) {
    const current = currentAssignments[card.id] ?? card.category;
    if (newCategories.some((c) => c.id === current)) continue;
    const haystack =
      `${card.title} ${(card.tags ?? []).join(' ')} ${card.summary ?? ''}`.toLowerCase();
    const matched = newCategories.find((c) =>
      haystack.includes(c.name.toLowerCase())
    );
    result[card.id] = matched?.id ?? fallback;
  }
  return result;
}

/** 精准模式：在标题、标签、摘要、分类名、平台名、正文中匹配关键词，返回得分最高的一条 */
function findBestMatchingCard(cards: any[], rawQuery: string): any | null {
  const query = rawQuery.trim();
  if (!query) return null;

  const qLower = query.toLowerCase();
  let best: { card: any; score: number } | null = null;

  for (const card of cards) {
    const catName = CATEGORIES.find(c => c.id === card.category)?.name ?? '';
    const platName = PLATFORM_TAGS[card.platform]?.name ?? '';
    const title = String(card.title ?? '');
    const summary = String(card.summary ?? '');
    const tags = Array.isArray(card.tags) ? card.tags.join(' ') : '';
    const orig = String(card.originalText ?? '');

    let score = 0;
    if (title.includes(query)) score = 100;
    else if (title.toLowerCase().includes(qLower)) score = 95;
    else if (tags.includes(query)) score = 85;
    else if (tags.toLowerCase().includes(qLower)) score = 80;
    else if (summary.includes(query)) score = 70;
    else if (summary.toLowerCase().includes(qLower)) score = 65;
    else if (catName.includes(query) || platName.includes(query)) score = 58;
    else if (catName.toLowerCase().includes(qLower) || platName.toLowerCase().includes(qLower)) score = 55;
    else if (orig.includes(query)) score = 50;
    else if (orig.toLowerCase().includes(qLower)) score = 45;

    if (score > 0 && (!best || score > best.score)) {
      best = { card, score };
    }
  }

  return best?.card ?? null;
}

// --- Sidebar Search Component ---
function SidebarSearch({
  onSearch,
  searchFeedback,
}: {
  onSearch: (query: string) => void;
  searchFeedback: string | null;
}) {
  const [mode, setMode] = useState<'exact' | 'ai'>('exact');
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('');

  const placeholderText = mode === 'exact' ? '请输入关键词' : '一句话，一搜即达';

  /** 精准与 AI 搜暂共用同一套关键词匹配（top-1） */
  const submitSearch = () => {
    onSearch(value);
  };

  return (
    <div className="w-full space-y-1.5">
      <div className={`relative w-full flex items-center gap-2 px-3 py-2 bg-white border rounded-xl shadow-sm transition-colors ${isFocused ? 'border-[#9E5A5A] ring-1 ring-[#9E5A5A]/10' : 'border-[#E2D5C5]'}`}>
        <button
          type="button"
          onClick={submitSearch}
          className="shrink-0 p-0.5 rounded-md transition-colors text-[#9E5A5A] hover:bg-[#9E5A5A]/10"
          title="搜索"
          aria-label="搜索"
        >
          <Search className={`w-4 h-4 ${isFocused ? 'text-[#9E5A5A]' : ''}`} />
        </button>

        <div className="relative flex-1 h-7 flex items-center overflow-hidden min-w-0">
          {!isFocused && !value && (
            <span className="absolute left-0 text-[13px] text-[#8C7A70] pointer-events-none whitespace-nowrap truncate">
              {placeholderText}
            </span>
          )}
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                submitSearch();
              }
            }}
            className="w-full h-full bg-transparent outline-none text-[13px] text-[#2C2C2C] placeholder-transparent caret-[#9E5A5A]"
            placeholder={placeholderText}
          />
        </div>

        {/* Mode Toggle Slider */}
        <div
          className="relative flex items-center bg-[#F5F3F0] rounded-lg p-0.5 shrink-0 cursor-pointer select-none"
          onClick={() => setMode(mode === 'exact' ? 'ai' : 'exact')}
        >
          <div className="relative z-10 flex items-center text-[10px] font-medium">
            <div className={`px-2 py-1 rounded-md transition-colors ${mode === 'exact' ? 'text-[#5A4A42]' : 'text-[#999999]'}`}>
              精准
            </div>
            <div className={`px-2 py-1 rounded-md transition-colors ${mode === 'ai' ? 'text-[#5A4A42]' : 'text-[#999999]'}`}>
              AI搜
            </div>
          </div>
          <motion.div
            className="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] bg-white rounded-md shadow-sm"
            animate={{
              left: mode === 'exact' ? '2px' : 'calc(50%)',
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        </div>
      </div>
      {searchFeedback && (
        <p className="text-[11px] text-[#8C7A70] px-1 leading-snug">{searchFeedback}</p>
      )}
    </div>
  );
}

// --- Dashboard View ---
function DashboardView({ cards, onNewDocument, onOpenDocument }: { cards: any[], onNewDocument: () => void, onOpenDocument: (doc: any) => void }) {
  const [isOrganized, setIsOrganized] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'canvas' | 'list'>('canvas');
  const [filterPlatform, setFilterPlatform] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [highlightedCardId, setHighlightedCardId] = useState<string | null>(null);
  /** 精准搜索成功时仅画布中央展示这一条，不展开整组分类 */
  const [soloSearchCardId, setSoloSearchCardId] = useState<string | null>(null);
  const [exactSearchMessage, setExactSearchMessage] = useState<string | null>(null);
  const listRowRefs = useRef<Record<string, HTMLTableRowElement | null>>({});

  const [canvasPan, setCanvasPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const runExactSearch = useCallback(
    (query: string) => {
      const q = query.trim();
      if (!q) {
        setExactSearchMessage('请输入关键词');
        setHighlightedCardId(null);
        setSoloSearchCardId(null);
        return;
      }
      const match = findBestMatchingCard(cards, q);
      if (!match) {
        setHighlightedCardId(null);
        setSoloSearchCardId(null);
        setExactSearchMessage('未找到匹配的卡片');
        return;
      }

      setFilterPlatform('all');
      setFilterCategory('all');
      setHighlightedCardId(match.id);
      const shortTitle =
        match.title.length > 28 ? `${match.title.slice(0, 28)}…` : match.title;
      setExactSearchMessage(`已定位：${shortTitle}`);

      if (viewMode === 'list') {
        setSoloSearchCardId(null);
        setIsSidebarOpen(false);
      } else {
        setIsOrganized(true);
        setExpandedCategory(null);
        setSoloSearchCardId(match.id);
        setIsSidebarOpen(false);
      }
    },
    [cards, viewMode]
  );

  useEffect(() => {
    if (!highlightedCardId) return;
    const t = window.setTimeout(() => {
      setHighlightedCardId(null);
      setSoloSearchCardId(null);
    }, 4500);
    return () => window.clearTimeout(t);
  }, [highlightedCardId]);

  useEffect(() => {
    if (!highlightedCardId || viewMode !== 'list') return;
    const el = listRowRefs.current[highlightedCardId];
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }, [highlightedCardId, viewMode]);

  useEffect(() => {
    if (!isOrganized) {
      setExpandedCategory(null);
      setSoloSearchCardId(null);
    }
  }, [isOrganized]);

  const [linkedPlatforms, setLinkedPlatforms] = useState([
    { id: 'xiaohongshu', name: '小红书', icon: '/icons/xiaohongshu.png', linked: true, accountName: '红豆用户', accountLink: 'https://xiaohongshu.com/user/123' },
    { id: 'zhihu', name: '知乎', icon: '/icons/zhihu.png', linked: true, accountName: '红豆', accountLink: 'https://zhihu.com/people/123' },
    { id: 'jike', name: '即刻', icon: '/icons/jike.png', linked: true, accountName: '红豆_Jike', accountLink: '' },
    { id: 'wechat', name: '微信', icon: '/icons/weixindushu.png', linked: true, accountName: 'hongdou_wx', accountLink: '' },
    { id: 'bilibili', name: '哔哩哔哩', icon: '/icons/bilibili.png', linked: true, accountName: '红豆视频', accountLink: 'https://space.bilibili.com/123' },
    { id: 'douyin', name: '抖音', icon: '/icons/douyin.png', linked: false, accountName: '', accountLink: '' },
    { id: 'youtube', name: 'YouTube', icon: '/icons/youtube.png', linked: false, accountName: '', accountLink: '' },
    { id: 'x', name: 'X', icon: '/icons/X.png', linked: false, accountName: '', accountLink: '' },
  ]);
  const [editingPlatform, setEditingPlatform] = useState<any | null>(null);

  // --- 分类方式 ---
  const [groupMode, setGroupMode] = useState<'category' | 'platform'>('category');
  const [userCategories, setUserCategories] = useState([...CATEGORIES]);
  const [cardCategoryAssignments, setCardCategoryAssignments] = useState<Record<string, string>>({});
  const [showGroupPanel, setShowGroupPanel] = useState(false);
  const [showCategoryEditor, setShowCategoryEditor] = useState(false);
  const [showStandardEditor, setShowStandardEditor] = useState(false);

  const getCardGroupId = (card: any): string => {
    if (groupMode === 'platform') return card.platform;
    return cardCategoryAssignments[card.id] ?? card.category;
  };

  const activeGroups: Array<{ id: string; name: string }> =
    groupMode === 'platform'
      ? [
          ...new Map(
            cards.map((c: any) =>
              [c.platform, { id: c.platform, name: PLATFORM_TAGS[c.platform]?.name ?? c.platform }] as [string, { id: string; name: string }]
            )
          ).values(),
        ]
      : userCategories;

  const handleGroupTabClick = (tab: 'platform' | 'editStandard') => {
    setShowGroupPanel(false);
    if (tab === 'platform') {
      if (groupMode === 'platform') {
        setGroupMode('category');
        setIsOrganized(false);
        setExpandedCategory(null);
        setSoloSearchCardId(null);
        setCanvasPan({ x: 0, y: 0 });
      } else {
        setGroupMode('platform');
        setIsOrganized(true);
        setExpandedCategory(null);
        setSoloSearchCardId(null);
        setCanvasPan({ x: 0, y: 0 });
      }
    } else if (tab === 'editStandard') {
      setShowStandardEditor(true);
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if (groupMode !== 'platform') return;
    setIsPanning(true);
    setPanStart({ x: e.clientX - canvasPan.x, y: e.clientY - canvasPan.y });
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (!isPanning) return;
    setCanvasPan({
      x: e.clientX - panStart.x,
      y: e.clientY - panStart.y,
    });
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
  };

  const handleCanvasWheel = (e: React.WheelEvent) => {
    if (groupMode !== 'platform') return;
    e.preventDefault();
    setCanvasPan(prev => ({
      x: prev.x,
      y: prev.y + e.deltaY,
    }));
  };

  const filteredCards = cards.filter(card => {
    if (filterPlatform !== 'all' && card.platform !== filterPlatform) return false;
    const effectiveCat = cardCategoryAssignments[card.id] ?? card.category;
    if (filterCategory !== 'all' && effectiveCat !== filterCategory) return false;
    return true;
  });

  const getOrganizedPosition = (card: any) => {
    const groupId = getCardGroupId(card);
    const groupCards = cards.filter(c => getCardGroupId(c) === groupId);
    const indexInGroup = groupCards.findIndex(c => c.id === card.id);

    if (soloSearchCardId) {
      if (card.id === soloSearchCardId) {
        return { x: 0, y: 0, rotate: 0, zIndex: 200, opacity: 1, scale: 1 };
      }
      return { x: 0, y: 0, rotate: 0, zIndex: 0, opacity: 0, scale: 0.8 };
    }

    if (expandedCategory) {
      if (groupId === expandedCategory) {
        const cols = Math.min(4, Math.ceil(Math.sqrt(groupCards.length)));
        const col = indexInGroup % cols;
        const row = Math.floor(indexInGroup / cols);
        const cardWidth = 256;
        const cardHeight = 272;
        const gap = 40;
        const gridWidth = cols * cardWidth + (cols - 1) * gap;
        const rows = Math.ceil(groupCards.length / cols);
        const gridHeight = rows * cardHeight + (rows - 1) * gap;
        return {
          x: col * (cardWidth + gap) - gridWidth / 2 + cardWidth / 2,
          y: row * (cardHeight + gap) - gridHeight / 2 + cardHeight / 2,
          rotate: 0,
          zIndex: 100 + indexInGroup,
          opacity: 1,
          scale: 1,
        };
      }
      return { x: 0, y: 0, rotate: 0, zIndex: 0, opacity: 0, scale: 0.8 };
    }

    const grpIndex = activeGroups.findIndex(c => c.id === groupId);
    const safeIndex = grpIndex >= 0 ? grpIndex : activeGroups.length - 1;
    const cols = Math.min(3, activeGroups.length);
    const col = safeIndex % cols;
    const row = Math.floor(safeIndex / cols);
    const baseX = (col - (cols - 1) / 2) * 380;
    const baseY = (row - 0.5) * 400;
    const offset = indexInGroup - (groupCards.length - 1) / 2;

    return {
      x: baseX + offset * 12,
      y: baseY + offset * 12,
      rotate: offset * 4,
      zIndex: indexInGroup,
      opacity: 1,
      scale: 1,
    };
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full h-screen relative overflow-hidden bg-[#F7F6F2]"
    >
      {/* Sidebar Toggle Button */}
      <motion.div 
        className="absolute top-6 left-6 z-50"
        animate={{ opacity: isSidebarOpen ? 0 : 1, pointerEvents: isSidebarOpen ? 'none' : 'auto' }}
      >
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-3 bg-white/80 backdrop-blur-md rounded-full text-[#5A4A42] shadow-sm hover:bg-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Top Status Bar */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 180 }}
        className="absolute top-0 left-0 w-full h-20 bg-white/60 backdrop-blur-xl border-b border-white/40 z-40 flex items-center justify-between px-6 pl-72"
      >
        {/* View Tabs */}
        <div className="flex items-center gap-1 bg-white/50 p-1 rounded-full border border-white/40 shadow-inner">
          <button 
            onClick={() => setViewMode('canvas')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${viewMode === 'canvas' ? 'bg-white text-[#5A4A42] shadow-sm' : 'text-[#8C7A70] hover:text-[#5A4A42]'}`}
          >
            <LayoutGrid className="w-4 h-4" />
            画布视图
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white text-[#5A4A42] shadow-sm' : 'text-[#8C7A70] hover:text-[#5A4A42]'}`}
          >
            <List className="w-4 h-4" />
            列表视图
          </button>
        </div>
        
        {/* Right Actions & Avatar */}
        <div className="flex items-center gap-4">
          {/* Platform Icons */}
          <div className="flex items-center gap-2 mr-2">
            {linkedPlatforms.map(platform => {
              const isImageIcon = typeof platform.icon === 'string';
              return (
                <button
                  key={platform.id}
                  onClick={() => setEditingPlatform(platform)}
                  className="relative w-8 h-8 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  title={platform.name}
                >
                  {isImageIcon ? (
                    <img src={platform.icon as string} alt={platform.name} className="w-7 h-7 object-contain" />
                  ) : (
                    React.createElement(platform.icon as React.ComponentType<{ className?: string }>, { className: 'w-5 h-5' })
                  )}
                  {platform.linked && (
                    <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full p-[2px]">
                      <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <button className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-[#5A4A42] font-medium shadow-sm hover:bg-white transition-colors">
            <UploadCloud className="w-4 h-4" />
            <span className="text-sm">上传</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#D1C4B5] to-[#E2D5C5] border-2 border-white shadow-sm flex items-center justify-center overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Sidebar */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 180 }}
        className="absolute top-0 left-0 h-full w-64 bg-white/80 backdrop-blur-2xl border-r border-white/40 z-50 flex flex-col shadow-2xl shadow-black/5"
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/redbeanlogo.png" className="w-8 h-8 rounded-lg shadow-sm" alt="红豆" />
            <span className="text-xl font-bold text-[#5A4A42] tracking-wider">红豆</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-[#8C7A70] hover:text-[#5A4A42] hover:bg-white/50 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2">
          <SidebarSearch onSearch={runExactSearch} searchFeedback={exactSearchMessage} />
        </div>

        <nav className="flex-1 px-4 py-4 flex flex-col gap-2 mt-2">
          <button 
            onClick={() => {
              setIsSidebarOpen(false);
              onNewDocument();
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-[#8C7A70] hover:bg-white/60 hover:text-[#5A4A42]"
          >
            <FilePlus className="w-5 h-5" />
            <span className="text-sm font-medium">新建文档</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-[#8C7A70] hover:bg-white/60 hover:text-[#5A4A42]">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-medium">最近访问</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-[#8C7A70] hover:bg-white/60 hover:text-[#5A4A42]">
            <Folder className="w-5 h-5" />
            <span className="text-sm font-medium">文件夹</span>
          </button>
        </nav>

        <ActivityHeatmap />

        <div className="p-4 border-t border-black/5">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-[#8C7A70] hover:bg-white/60 hover:text-[#5A4A42]">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">设置</span>
          </button>
        </div>
      </motion.div>

      {/* Overlay when sidebar is open */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="absolute inset-0 bg-transparent z-30"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {viewMode === 'canvas' ? (
          <motion.div
            key="canvas"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0"
            ref={canvasRef}
            style={{ 
              cursor: groupMode === 'platform' && isOrganized ? (isPanning ? 'grabbing' : 'grab') : 'default',
              overflow: 'hidden'
            }}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            onMouseLeave={handleCanvasMouseUp}
            onWheel={handleCanvasWheel}
          >
            {/* Pannable Canvas Content */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                transform: `translate(${canvasPan.x}px, ${canvasPan.y}px)`,
                transition: isPanning ? 'none' : 'transform 0.1s ease-out'
              }}
            >
            {/* Category / Group Labels (Visible only when organized) */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full pointer-events-none z-[100]"
              animate={{
                x: isSidebarOpen ? 128 : 0,
                y: isSidebarOpen ? 40 : 0
              }}
              transition={{ type: 'spring', damping: 30, stiffness: 180 }}
            >
              {activeGroups.map((grp, i) => {
                const cols = Math.min(3, activeGroups.length);
                const col = i % cols;
                const row = Math.floor(i / cols);
                const baseX = (col - (cols - 1) / 2) * 380;
                const baseY = (row - 0.5) * 400;

                const groupCards = cards.filter(c => getCardGroupId(c) === grp.id);
                const showLabel = isOrganized && !expandedCategory && !soloSearchCardId;

                return (
                  <div
                    key={`label-${grp.id}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `calc(50% + ${baseX}px)`,
                      top: `calc(50% + ${baseY - 180}px)`,
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: showLabel ? 1 : 0,
                        y: showLabel ? 0 : 20,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: showLabel ? 0.2 : 0,
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full shadow-sm border border-black/5 text-[#5A4A42] font-medium text-sm cursor-pointer"
                      style={{ pointerEvents: showLabel ? 'auto' : 'none' }}
                      onClick={() => setExpandedCategory(grp.id)}
                    >
                      {grp.name}
                      <div className="w-5 h-5 rounded-full bg-[#F7F6F2] flex items-center justify-center">
                        <span className="text-xs text-[#8C7A70]">{groupCards.length}</span>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Back Button for Expanded Category */}
            <AnimatePresence>
              {expandedCategory && (
                <motion.button
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onClick={() => setExpandedCategory(null)}
                  className="absolute top-28 left-1/2 -translate-x-1/2 px-6 py-3 bg-white/90 backdrop-blur-md text-[#5A4A42] rounded-full shadow-md border border-black/5 hover:bg-white transition-colors flex items-center gap-2 z-50 pointer-events-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="font-medium">{activeGroups.find(g => g.id === expandedCategory)?.name || '返回'}</span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Cards Area */}
            <motion.div 
              className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-auto"
              animate={{
                x: isSidebarOpen ? 128 : 0,
                y: isSidebarOpen ? 40 : 0
              }}
              transition={{ type: 'spring', damping: 30, stiffness: 180 }}
            >
              {cards.map((card, cardIndex) => {
                const orgPos = getOrganizedPosition(card);
                
                const isHighlighted = highlightedCardId === card.id;
                return (
                  <motion.div
                    key={card.id}
                    onClick={() => {
                      if (soloSearchCardId) {
                        onOpenDocument(card);
                        return;
                      }
                      if (isOrganized && !expandedCategory) {
                        setExpandedCategory(getCardGroupId(card));
                      } else {
                        onOpenDocument(card);
                      }
                    }}
                    className={`absolute w-64 bg-white rounded-2xl shadow-xl overflow-hidden border cursor-pointer ${
                      isHighlighted ? 'border-[#9E5A5A] ring-4 ring-[#9E5A5A]/35 ring-offset-2 ring-offset-[#F7F6F2] z-[500]' : 'border-black/5'
                    }`}
                    initial={{ 
                      x: card.scatterX, 
                      y: card.scatterY, 
                      rotate: card.scatterRotate,
                      scale: 0.8,
                      opacity: 0
                    }}
                    animate={{
                      x: isOrganized ? orgPos.x : card.scatterX,
                      y: isOrganized ? orgPos.y : card.scatterY,
                      rotate: isOrganized ? orgPos.rotate : card.scatterRotate,
                      scale: isOrganized ? orgPos.scale : 1,
                      opacity: isOrganized ? orgPos.opacity : 1,
                      zIndex: isHighlighted
                        ? 520
                        : isOrganized
                          ? orgPos.zIndex
                          : cards.length - cardIndex,
                    }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 80, 
                      damping: 18,
                      mass: 0.6
                    }}
                    style={{
                      marginLeft: '-8rem', // Half of w-64 (16rem)
                      marginTop: '-9rem', // Approximate half of height
                      pointerEvents:
                        (soloSearchCardId && soloSearchCardId !== card.id) ||
                        (isOrganized && expandedCategory && expandedCategory !== getCardGroupId(card))
                          ? 'none'
                          : 'auto',
                    }}
                    whileHover={{ scale: 1.05, zIndex: 999, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                  >
                    <div className="relative h-40 bg-gray-100">
                      <img src={card.image} alt={card.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute top-3 left-3 w-8 h-8 rounded-md flex items-center justify-center overflow-hidden">
                        {PLATFORM_TAGS[card.platform]?.icon ? (
                          <img src={PLATFORM_TAGS[card.platform]?.icon} alt={PLATFORM_TAGS[card.platform]?.name} className="w-7 h-7 object-contain" />
                        ) : (
                          <span className="text-[10px] font-medium text-white">{PLATFORM_TAGS[card.platform]?.name || card.platform}</span>
                        )}
                      </div>
                    </div>
                    <div className="p-4 h-28 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4B47A]"></div>
                        <span className="text-[11px] text-[#999999]">{activeGroups.find(c => c.id === getCardGroupId(card))?.name ?? '待分类'}</span>
                      </div>
                      <h3 className="text-sm font-medium text-[#2C2C2C] line-clamp-2 leading-snug">{card.title}</h3>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
            </div>

            {/* Bottom Action Buttons */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: isSidebarOpen ? 100 : 0, opacity: isSidebarOpen ? 0 : 1 }}
              transition={{ delay: 0.1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50 pointer-events-auto"
              style={{ pointerEvents: isSidebarOpen ? 'none' : 'auto' }}
            >
              {/* 分类方式入口 */}
              <div className="relative">
                <button
                  onClick={() => setShowGroupPanel(!showGroupPanel)}
                  className={`p-3 rounded-full shadow-lg transition-colors flex items-center justify-center ${
                    showGroupPanel ? 'bg-[#5A4A42] text-white' : 'bg-white/90 backdrop-blur-md text-[#5A4A42] hover:bg-white'
                  }`}
                  title="分类方式"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                </button>

                <AnimatePresence>
                  {showGroupPanel && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl border border-black/5 p-2 flex flex-col gap-1 w-48"
                    >
                      <button
                        onClick={() => handleGroupTabClick('platform')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          groupMode === 'platform'
                            ? 'bg-[#F7F6F2] text-[#5A4A42]'
                            : 'text-[#8C7A70] hover:bg-[#F7F6F2] hover:text-[#5A4A42]'
                        }`}
                      >
                        <Globe className="w-4 h-4" />
                        按平台分类
                      </button>
                      <button
                        onClick={() => handleGroupTabClick('editStandard')}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-[#8C7A70] hover:bg-[#F7F6F2] hover:text-[#5A4A42] transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                        修改分类标准
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 一键聚拢 / 散落 */}
              <button
                onClick={() => {
                  setIsOrganized(!isOrganized);
                }}
                className="px-6 py-3 bg-[#8FA396] text-white rounded-full shadow-lg hover:bg-[#7A8F82] transition-colors flex items-center gap-2"
              >
                {isOrganized ? (
                  <>
                    <Shuffle className="w-5 h-5" />
                    <span className="font-medium">散落</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    <span className="font-medium">一键聚拢</span>
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 overflow-y-auto z-20"
          >
            <div 
              className="max-w-5xl mx-auto pt-32 pb-12 px-8 transition-all duration-300"
              style={{ paddingLeft: isSidebarOpen ? 'calc(2rem + 256px)' : '2rem' }}
            >
              <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-sm border border-white/40 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-black/5 text-sm text-[#8C7A70]">
                      <th className="py-4 px-6 font-medium">内容</th>
                      <th className="py-4 px-6 font-medium w-36">
                        <select 
                          className="bg-transparent outline-none cursor-pointer hover:text-[#5A4A42] transition-colors"
                          value={filterPlatform}
                          onChange={(e) => setFilterPlatform(e.target.value)}
                        >
                          <option value="all">所有平台</option>
                          {Object.entries(PLATFORM_TAGS).map(([key, tag]) => (
                            <option key={key} value={key}>{tag.name}</option>
                          ))}
                        </select>
                      </th>
                      <th className="py-4 px-6 font-medium w-36">
                        <select 
                          className="bg-transparent outline-none cursor-pointer hover:text-[#5A4A42] transition-colors"
                          value={filterCategory}
                          onChange={(e) => setFilterCategory(e.target.value)}
                        >
                          <option value="all">所有分类</option>
                          {activeGroups.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                          ))}
                        </select>
                      </th>
                      <th className="py-4 px-6 font-medium w-32 text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCards.map((card, idx) => (
                      <motion.tr 
                        key={card.id}
                        ref={(el) => {
                          listRowRefs.current[card.id] = el;
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`border-b border-black/5 hover:bg-white/50 transition-colors group ${
                          highlightedCardId === card.id ? 'bg-[#9E5A5A]/12 ring-2 ring-inset ring-[#9E5A5A]/40' : ''
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                              <img src={card.image} alt={card.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <span className="font-medium text-[#2C2C2C] line-clamp-2">{card.title}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5 text-xs">
                            {PLATFORM_TAGS[card.platform]?.icon ? (
                              <img src={PLATFORM_TAGS[card.platform]?.icon} alt="" className="w-4 h-4 object-contain" />
                            ) : null}
                            {PLATFORM_TAGS[card.platform]?.name || card.platform}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#D4B47A]"></div>
                            <span className="text-sm text-[#5A4A42]">{activeGroups.find(c => c.id === getCardGroupId(card))?.name ?? '待分类'}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button 
                            onClick={() => onOpenDocument(card)}
                            className="text-[#8C7A70] hover:text-[#9E5A5A] opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium"
                          >
                            查看详情
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Platform Edit Modal */}
      <AnimatePresence>
        {editingPlatform && (
          <PlatformModal 
            platform={editingPlatform}
            onClose={() => setEditingPlatform(null)}
            onSave={(updatedPlatform) => {
              setLinkedPlatforms(prev => prev.map(p => p.id === updatedPlatform.id ? updatedPlatform : p));
              setEditingPlatform(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Category Editor Modal */}
      <AnimatePresence>
        {showCategoryEditor && (
          <CategoryEditorModal
            categories={userCategories}
            onClose={() => setShowCategoryEditor(false)}
            onSave={(newCats) => {
              setUserCategories(newCats);
              setGroupMode('category');
              const newAssignments = autoAssignToNewCategories(cards, cardCategoryAssignments, newCats);
              setCardCategoryAssignments(newAssignments);
              setIsOrganized(true);
              setExpandedCategory(null);
              setSoloSearchCardId(null);
              setShowCategoryEditor(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Category Standard Editor Modal */}
      <AnimatePresence>
        {showStandardEditor && (
          <CategoryStandardModal
            onClose={() => setShowStandardEditor(false)}
            onConfirmReclassify={() => {
              setShowStandardEditor(false);
              setIsOrganized(false);
              setSnackbar('已记住你的习惯，从现在开始，我会按新标准记录分类。');
              setTimeout(() => setSnackbar(null), 3000);
            }}
          />
        )}
      </AnimatePresence>

      {/* Snackbar */}
      <AnimatePresence>
        {snackbar && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 bg-[#5A4A42] text-white rounded-full shadow-lg z-[300] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4B47A]" />
            <span className="text-sm font-medium">{snackbar}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// --- Category Editor Modal ---
function CategoryEditorModal({
  categories,
  onClose,
  onSave,
}: {
  categories: Array<{ id: string; name: string }>;
  onClose: () => void;
  onSave: (cats: Array<{ id: string; name: string }>) => void;
}) {
  const [draft, setDraft] = useState(() => categories.map(c => ({ ...c })));
  const [newName, setNewName] = useState('');

  const addCategory = () => {
    const name = newName.trim();
    if (!name) return;
    const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setDraft([...draft.filter(c => c.id !== 'uncategorized'), { id, name }, { id: 'uncategorized', name: '待分类' }]);
    setNewName('');
  };

  const removeCategory = (id: string) => {
    if (id === 'uncategorized') return;
    setDraft(draft.filter(c => c.id !== id));
  };

  const renameCategory = (id: string, name: string) => {
    setDraft(draft.map(c => (c.id === id ? { ...c, name } : c)));
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 flex flex-col gap-5 max-h-[80vh]"
      >
        <h3 className="text-xl font-bold text-[#2C2C2C]">修改分类类别</h3>
        <p className="text-sm text-[#8C7A70] -mt-2">新增、删除或重命名分类，保存后卡片将按新分类自动重新归类。</p>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {draft.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2 group">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D4B47A] shrink-0" />
              <input
                type="text"
                value={cat.name}
                onChange={(e) => renameCategory(cat.id, e.target.value)}
                disabled={cat.id === 'uncategorized'}
                className="flex-1 px-3 py-2 rounded-lg border border-transparent hover:border-[#E2D5C5] focus:border-[#9E5A5A] focus:ring-1 focus:ring-[#9E5A5A]/20 outline-none text-sm text-[#2C2C2C] bg-transparent transition-all disabled:text-[#999999]"
              />
              {cat.id !== 'uncategorized' && (
                <button
                  onClick={() => removeCategory(cat.id)}
                  className="p-1.5 text-[#CCCCCC] hover:text-[#9E5A5A] opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-[#9E5A5A]/10"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCategory(); } }}
            placeholder="输入新分类名称"
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#E2D5C5] text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#9E5A5A]/20 focus:border-[#9E5A5A] transition-all"
          />
          <button
            onClick={addCategory}
            className="p-2.5 rounded-xl bg-[#F7F6F2] text-[#5A4A42] hover:bg-[#E2D5C5] transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-3 mt-1">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-[#8C7A70] font-medium hover:bg-[#F5F3F0] transition-colors"
          >
            取消
          </button>
          <button
            onClick={() => onSave(draft)}
            className="px-6 py-2.5 rounded-xl bg-[#9E5A5A] text-white font-medium shadow-md shadow-[#9E5A5A]/20 hover:bg-[#8A4D4D] transition-colors"
          >
            保存并重新分类
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// --- Category Standard Editor Modal ---
function CategoryStandardModal({
  onClose,
  onConfirmReclassify,
}: {
  onClose: () => void;
  onConfirmReclassify: () => void;
}) {
  const defaultStandard = `分类标准说明：
本系统通过 LLM 智能分析，将收藏内容自动分类到以下类别：

【产品经理】- 包含需求分析、用户研究、产品策略、项目管理、团队协作等相关内容

【AI人工智能】- 包含 AI 工具使用、机器学习理论、Prompt 技巧、AI 产品观察等相关内容

【做饭美食】- 包含菜谱分享、烹饪技巧、食材搭配、美食探店等相关内容

【设计/美术】- 包含 UI/UX 设计、视觉设计、Figma 技巧、配色排版等相关内容

【阅读思考】- 包含读书笔记、读书推荐、知识管理方法论等相关内容

【待分类】- 尚未明确分类或不符合上述类别的内容

LLM 在后台会根据标题、标签、摘要、正文内容进行语义分析，判断内容最符合哪个类别的定义，并自动归类。`;

  const [standardText, setStandardText] = useState(defaultStandard);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8 flex flex-col gap-5 max-h-[90vh]"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-[#2C2C2C]">修改分类标准</h3>
          <button
            onClick={onClose}
            className="p-2 text-[#8C7A70] hover:text-[#5A4A42] hover:bg-[#F5F3F0] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="bg-[#FAF7F7] rounded-xl p-4 border border-[#EAE8E3]">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#D4B47A]" />
            <span className="text-sm font-medium text-[#5A4A42]">当前分类标准</span>
          </div>
          <p className="text-xs text-[#8C7A70] leading-relaxed">
            文本中包含分类标准的详细说明、LLM 如何贯彻执行分类标准、以及如何将内容识别为对应类别的逻辑。
            修改分类标准后，点击「确认重新分类」，卡片将散落并按新的标准重新聚合。
          </p>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col min-h-[400px]">
          <label className="text-sm font-medium text-[#5A4A42] mb-2">分类标准文本</label>
          <textarea
            value={standardText}
            onChange={(e) => setStandardText(e.target.value)}
            className="flex-1 w-full px-4 py-3 rounded-xl border border-[#E2D5C5] text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#9E5A5A]/20 focus:border-[#9E5A5A] transition-all resize-none leading-relaxed"
            placeholder="请输入分类标准..."
            style={{ minHeight: '350px' }}
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-[#8C7A70] font-medium hover:bg-[#F5F3F0] transition-colors"
          >
            取消
          </button>
          <button
            onClick={onConfirmReclassify}
            className="px-6 py-2.5 rounded-xl bg-[#9E5A5A] text-white font-medium shadow-md shadow-[#9E5A5A]/20 hover:bg-[#8A4D4D] transition-colors flex items-center gap-2"
          >
            <Wand2 className="w-4 h-4" />
            确认重新分类
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// --- Platform Modal Component ---
function PlatformModal({ platform, onClose, onSave }: { platform: any, onClose: () => void, onSave: (p: any) => void }) {
  const [accountName, setAccountName] = useState(platform.accountName || '');
  const [accountLink, setAccountLink] = useState(platform.accountLink || '');
  const [isLinked, setIsLinked] = useState(platform.linked);

  const isImageIcon = typeof platform.icon === 'string';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 flex flex-col gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden shadow-md">
            {isImageIcon ? (
              <img src={platform.icon as string} alt={platform.name} className="w-10 h-10 object-contain" />
            ) : (
              React.createElement(platform.icon as React.ComponentType<{ className?: string }>, { className: 'w-6 h-6' })
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#2C2C2C]">{platform.name}</h3>
            <p className="text-sm text-[#8C7A70]">
              {isLinked ? '已链接' : '未链接'}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-[#8C7A70]">{isLinked ? '已启用' : '已关闭'}</span>
            <button 
              onClick={() => setIsLinked(!isLinked)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isLinked ? 'bg-green-500' : 'bg-gray-200'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isLinked ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#5A4A42]">个人账号名称</label>
            <input 
              type="text" 
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              placeholder="例如：红豆用户"
              className="w-full px-4 py-3 rounded-xl border border-[#E2D5C5] bg-white text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#9E5A5A]/20 focus:border-[#9E5A5A] transition-all"
              disabled={!isLinked}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#5A4A42]">个人主页链接 <span className="text-[#999999] font-normal">(可选)</span></label>
            <input 
              type="text" 
              value={accountLink}
              onChange={(e) => setAccountLink(e.target.value)}
              placeholder="https://"
              className="w-full px-4 py-3 rounded-xl border border-[#E2D5C5] bg-white text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#9E5A5A]/20 focus:border-[#9E5A5A] transition-all"
              disabled={!isLinked}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 mt-2">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-[#8C7A70] font-medium hover:bg-[#F5F3F0] transition-colors"
          >
            取消
          </button>
          <button 
            onClick={() => onSave({ ...platform, linked: isLinked, accountName, accountLink })}
            className="px-6 py-2.5 rounded-xl bg-[#9E5A5A] text-white font-medium shadow-md shadow-[#9E5A5A]/20 hover:bg-[#8A4D4D] transition-colors"
          >
            确认
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// --- Editor View ---
function EditorView({ onBack, initialDoc, onSave }: { onBack: () => void, initialDoc?: any, onSave: (doc: any) => void }) {
  const [title, setTitle] = useState(initialDoc?.title || '');
  const [content, setContent] = useState(initialDoc?.originalText || '');
  const [summary, setSummary] = useState(initialDoc?.summary || '');
  const [isSaved, setIsSaved] = useState(true);

  // Simulate auto-save
  useEffect(() => {
    if (title || content || summary) {
      setIsSaved(false);
      const timer = setTimeout(() => {
        setIsSaved(true);
        onSave({
          ...initialDoc,
          title,
          originalText: content,
          summary
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [title, content, summary]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full h-screen bg-white flex flex-col z-50"
    >
      {/* Editor Header */}
      <header className="h-16 border-b border-black/5 flex items-center justify-between px-4 sm:px-6 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 text-[#8C7A70] hover:text-[#5A4A42] hover:bg-[#F7F6F2] rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-sm text-[#999999]">
            {isSaved ? (
              <>
                <Check className="w-4 h-4" />
                <span>已保存到云端</span>
              </>
            ) : (
              <span>保存中...</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-[#8C7A70] hover:text-[#5A4A42] hover:bg-[#F7F6F2] rounded-full transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
          <button className="px-4 py-1.5 bg-[#9E5A5A] text-white text-sm font-medium rounded-full shadow-sm hover:bg-[#8A4E4E] transition-colors">
            发布
          </button>
        </div>
      </header>

      {/* Editor Body */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-12 sm:py-20 h-full flex flex-col">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="无标题"
            className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] placeholder-[#EAE8E3] outline-none bg-transparent w-full mb-8"
          />

          {initialDoc && (
            <div className="mb-8 flex flex-col gap-6">
              {/* Tags & Platform */}
              <div className="flex items-center flex-wrap gap-3 text-sm">
                <span className={`px-2 py-1 text-xs font-medium rounded ${PLATFORM_TAGS[initialDoc.platform]?.color || 'bg-gray-500 text-white'}`}>
                  {PLATFORM_TAGS[initialDoc.platform]?.name || initialDoc.platform}
                </span>
                <span className="text-[#999999]">
                  {CATEGORIES.find(c => c.id === initialDoc.category)?.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {initialDoc.tags?.map((tag: string) => (
                    <span key={tag} className="px-3 py-1 bg-[#F7F6F2] text-[#5A4A42] text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                {initialDoc.link && (
                  <a href={initialDoc.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[#6B9AC4] hover:underline ml-auto">
                    <ExternalLink className="w-4 h-4" />
                    原文链接
                  </a>
                )}
              </div>

              {/* AI Summary */}
              <div className="bg-[#FAF7F7] border border-[#EAE8E3] rounded-xl p-5">
                <div className="text-[#9E5A5A] font-medium text-sm mb-3">
                  AI 智能摘要
                </div>
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="在这里输入摘要..."
                  className="w-full bg-transparent text-sm text-[#5A4A42] leading-relaxed resize-none outline-none"
                  rows={3}
                />
              </div>
            </div>
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="从这里开始输入..."
            className="text-lg text-[#5A4A42] placeholder-[#CCCCCC] outline-none bg-transparent w-full flex-1 resize-none leading-relaxed"
          />
        </div>
      </main>
    </motion.div>
  );
}
