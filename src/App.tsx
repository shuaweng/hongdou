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
};

const MOCK_CARDS_DATA = [
  {
    id: '1',
    platform: 'xhs',
    title: '从 0 到 1 搭建 SaaS 数据看板，踩过的 7 个坑',
    category: 'pm',
    image: 'https://picsum.photos/seed/pm1/400/300',
    link: 'https://example.com/post/1',
    tags: ['SaaS', '数据看板', '复盘'],
    summary: '作者把一次真实的 B 端数据平台上线过程拆得很细，尤其强调“先定义动作，再定义指标”。最有价值的是那句：别让 dashboard 变成漂亮的墓碑，而要变成团队每天会打开的驾驶舱。',
    originalText: `项目早期我一口气堆了 32 个指标，结果老板只问了三个问题：新增从哪来、流失为什么涨、这个月要不要投放。\n\n后来我把看板重做成三层：北极星指标、业务漏斗、异常预警。每一层只解决一个决策问题，产品和运营终于愿意在周会上用它。\n\n如果你也在做 B 端看板，先别想着“全”，先想“谁会因此做出什么动作”。`,
  },
  {
    id: '2',
    platform: 'zhihu',
    title: '用户价值不是一句口号：我怎样把“伪需求”挡在立项会外',
    category: 'pm',
    image: 'https://picsum.photos/seed/pm2/400/300',
    link: 'https://example.com/post/2',
    tags: ['需求分析', '用户研究', '优先级'],
    summary: '这篇内容把“用户想要”和“用户真的会用”区分得很清楚。它给了一个很好用的判断框架：频率、替代方案、付出成本、可验证路径。',
    originalText: `一个需求听起来越兴奋，越要追问：它具体替代了用户哪一步麻烦？\n\n我现在做立项会，会逼自己回答四个问题：谁在痛、为什么现在痛、现在怎么凑合、上线后怎么验证。答不上来两项，基本不会排期。\n\n不是要冷酷，而是为了把有限的开发时间给真正能改变行为的功能。`,
  },
  {
    id: '3',
    platform: 'jike',
    title: '用 Cursor 两小时写完一个 Chrome 插件，最有用的不是补全，是对话式重构',
    category: 'ai',
    image: 'https://picsum.photos/seed/ai1/400/300',
    link: 'https://example.com/post/3',
    tags: ['Cursor', 'AI 编程', '插件开发'],
    summary: '作者没有神化 AI，而是很诚实地写出它在哪些地方真省时间：搭骨架、改命名、补边界。真正提效的点，是把“我要怎么改”变成“我想达到什么效果”。',
    originalText: `以前我写插件最烦的是拆文件和改结构，逻辑并不难，耗的是零碎耐心。\n\n这次我先让 Cursor 帮我生成 popup、content script、storage 的最小工程，再在对话里不断说“把这段职责拆开”“把命名改成用户语言”“补充异常提示”。\n\n最后发现，AI 最适合做的是帮你把半成品变成像样的成品，而不是从 0 代替你思考。`,
  },
  {
    id: '4',
    platform: 'bilibili',
    title: '我终于听懂了世界模型：不是 AI 会想象，而是它先学会“下一秒会发生什么”',
    category: 'ai',
    image: 'https://picsum.photos/seed/ai2/400/300',
    link: 'https://example.com/post/4',
    tags: ['世界模型', '多模态', 'Sora'],
    summary: '视频把世界模型解释得非常接地气：给模型的不是答案，而是一连串状态变化。最妙的是拿“桌上的杯子被推倒”举例，让抽象概念突然变得能脑补。',
    originalText: `以前我总把世界模型理解成“更大的记忆库”，后来才意识到不是。\n\n关键在于，模型不只记住杯子长什么样，而是理解“手碰到杯子后，杯子大概率会倒、液体会洒、桌面会变湿”。这是一种对连续变化的预测能力。\n\n所以它厉害的地方，不是知道很多，而是能在状态之间建立稳定关系。`,
  },
  {
    id: '5',
    platform: 'xhs',
    title: '一个人住也要好好吃饭：15 分钟能做完的日式牛丼',
    category: 'cooking',
    image: 'https://picsum.photos/seed/cook1/400/300',
    link: 'https://example.com/post/5',
    tags: ['快手菜', '一人食', '牛丼'],
    summary: '配方不复杂，但很讲究“锅里顺序”。先炒洋葱把甜味逼出来，再下牛肉和酱汁，最后让半熟蛋把整个口感兜住，读完真的会想立刻下楼买洋葱。',
    originalText: `这道牛丼最难的不是调味，而是别把牛肉煮老。\n\n作者建议先用少量黄油和洋葱把锅底香气铺出来，再加酱油、味淋和一点点糖，等汤汁滚起来之后再下肥牛，十几秒就够。\n\n盛饭的时候别怕留一点汤，它会让米饭有种“刚刚好被照顾过”的味道。`,
  },
  {
    id: '6',
    platform: 'wechat',
    title: '厨房新手的调味地图：为什么你总觉得“差一点意思”',
    category: 'cooking',
    image: 'https://picsum.photos/seed/cook2/400/300',
    link: 'https://example.com/post/6',
    tags: ['调味', '做饭入门', '家常菜'],
    summary: '这篇文章很适合不会做饭但想开始的人。它不是给你死配方，而是教你怎么判断一道菜缺的是盐、酸、鲜，还是香气层次。',
    originalText: `很多人做饭失败，不是不会炒，而是不知道自己在修什么味。\n\n作者把调味拆成四件事：提底味、拉层次、补尾韵、留记忆点。比如番茄炒蛋，盐是底味，糖拉出层次，锅边一点醋能把香气提起来。\n\n学会这个思路后，就算没有菜谱，也能把“能吃”慢慢变成“想再来一碗”。`,
  },
  {
    id: '7',
    platform: 'jike',
    title: 'Figma Auto Layout 真正好用的瞬间：不是排版，而是让改需求不再痛苦',
    category: 'design',
    image: 'https://picsum.photos/seed/design1/400/300',
    link: 'https://example.com/post/7',
    tags: ['Figma', 'Auto Layout', '设计协作'],
    summary: '作者把 Auto Layout 从“高级技巧”讲成了“团队求生工具”。尤其那句“设计稿不是海报，是会被反复打断重排的系统”，特别戳人。',
    originalText: `以前我做页面，最怕产品说“把这块移到上面，再多一行说明”。\n\n后来我强迫自己所有组件都用 Auto Layout 搭，按钮、卡片、表单、弹窗，连看起来最静态的块也不例外。结果不是稿子更漂亮，而是改一次需求只需要两分钟。\n\n真正让人省命的工具，往往不是让你更炫，而是让你不崩。`,
  },
  {
    id: '8',
    platform: 'zhihu',
    title: '高级感不是灰：莫兰迪色为什么总被用错',
    category: 'design',
    image: 'https://picsum.photos/seed/design2/400/300',
    link: 'https://example.com/post/8',
    tags: ['配色', '视觉系统', '网页设计'],
    summary: '这篇内容最大的价值，是把“脏灰感”和“克制感”区分开了。作者提醒，莫兰迪配色不是一味降饱和，而是先控制主次，再决定谁退后。',
    originalText: `很多人一说高级感，就把所有颜色一起降饱和，最后页面像蒙了一层雾。\n\n真正好看的莫兰迪配色，一定有一个相对明确的主角色，再给它配低饱和的陪衬色。没有主次，安静就会变成没精神。\n\n配色的关键不是“柔”，而是“有节制地柔”。`,
  },
  {
    id: '9',
    platform: 'bilibili',
    title: '版式设计里最值钱的三个词：对齐、留白、呼吸感',
    category: 'design',
    image: 'https://picsum.photos/seed/design3/400/300',
    link: 'https://example.com/post/9',
    tags: ['版式', '排版', '信息层级'],
    summary: '视频用大量 before/after 对比说明：很多“丑”不是缺元素，而是元素没有关系。只要把对齐线拉顺，页面就会突然显得贵起来。',
    originalText: `我最喜欢视频里那句：不要急着加东西，先问问有没有东西该闭嘴。\n\n很多页面密密麻麻，不是信息多，而是每块都在喊。给标题留呼吸区、让按钮和说明文字站在一条秩序线上，视觉压力会立刻降下来。\n\n好的版式像好的谈吐，不抢话，但句句清楚。`,
  },
  {
    id: '10',
    platform: 'xhs',
    title: '周末冰箱清仓计划：番茄牛腩焖饭真的会让家里变香',
    category: 'cooking',
    image: 'https://picsum.photos/seed/cook3/400/300',
    link: 'https://example.com/post/10',
    tags: ['焖饭', '周末料理', '治愈系'],
    summary: '这是那种看完会直接收藏的内容：食材普通，步骤也不花哨，但出锅前后香气变化写得很有画面。最喜欢“米饭吸满番茄汤汁后，像被认真安慰过”这句。',
    originalText: `牛腩先煎到边缘微焦，再和番茄一起炖，香味会更立体。\n\n作者特别提醒，焖饭时不要贪心放太多水，因为番茄本身会继续出汁。最后开盖撒一把黑胡椒和欧芹，整锅会从“家常”瞬间跳到“有点像小餐馆”。\n\n一个人也值得认真做饭，这句话在这篇里特别有说服力。`,
  },
  {
    id: '11',
    platform: 'jike',
    title: 'Midjourney 提示词别只堆形容词，先定义镜头，再定义气氛',
    category: 'ai',
    image: 'https://picsum.photos/seed/ai3/400/300',
    link: 'https://example.com/post/11',
    tags: ['Midjourney', 'Prompt', '视觉生成'],
    summary: '作者把提示词拆成“主体、镜头、材质、氛围、限制项”五层，特别适合刚入门的人。读完就会明白，画面感不是靠华丽词藻堆出来的，而是靠顺序和控制。',
    originalText: `我之前写 prompt，总爱一口气塞进“高级、电影感、氛围、细节丰富”这些词，结果图像像在抽签。\n\n后来我先写主体，再写镜头距离，再补光线和材质，最后加不要什么。输出稳定太多了。\n\nAI 绘图和写 brief 很像：先把骨架搭好，修饰才有意义。`,
  },
  {
    id: '12',
    platform: 'zhihu',
    title: '指标体系别从报表开始，先从一次用户旅程开始',
    category: 'pm',
    image: 'https://picsum.photos/seed/pm3/400/300',
    link: 'https://example.com/post/12',
    tags: ['指标体系', '用户旅程', '增长'],
    summary: '这篇文章特别适合被 KPI 追着跑的产品经理。它提醒你，指标不是为了报周报，而是为了定位“用户在哪一步犹豫了、卡住了、放弃了”。',
    originalText: `如果没有旅程视角，指标很容易变成一堆彼此无关的数字。\n\n作者建议先画出用户从看到、理解、尝试、留存、传播的路径，再给每一步选一到两个关键指标。这样你看到转化下滑时，才能判断是入口问题、心智问题还是体验问题。\n\n数据真正有力量的时刻，是它能帮你追到行为背后的那一下迟疑。`,
  },
  {
    id: '13',
    platform: 'wechat',
    title: '《设计心理学》重读：好设计不是“惊艳”，是“不用解释”',
    category: 'read',
    image: 'https://picsum.photos/seed/read1/400/300',
    link: 'https://example.com/post/13',
    tags: ['设计心理学', '交互', '读书笔记'],
    summary: '这篇读书笔记抓到了书里最耐读的地方：反馈、映射、约束。尤其适合做产品和设计的人，因为它把“用户为什么会误操作”说得非常具体。',
    originalText: `以前我总以为顺手的产品靠的是天赋，后来才知道，很多顺手是被精心设计过的。\n\n比如按钮为什么要有按下反馈，列表为什么要给滚动惯性，危险操作为什么要二次确认——这些都不是“多余”，而是在替用户抵抗犯错。\n\n所谓高级体验，很多时候只是把理解成本悄悄拿走了。`,
  },
  {
    id: '14',
    platform: 'google',
    title: '我把零散书签整理成了 4 个文件夹，第一次感受到“脑子变轻”',
    category: 'uncategorized',
    image: 'https://picsum.photos/seed/desk/400/300',
    link: 'https://example.com/post/14',
    tags: ['信息整理', '书签管理', '轻系统'],
    summary: '不是方法论大文，而是一篇非常诚实的个人整理记录。作者最后只留下“待读、待做、灵感、归档”四个文件夹，意外地比复杂系统更能长期坚持。',
    originalText: `我的书签以前分了十几类，看上去专业，实际上从来不点开。\n\n后来我把所有结构砍到只剩四类，并且规定“任何文件夹超过 30 条就必须清理”。负担一下子小了很多。\n\n系统不是为了显得聪明，而是为了让你愿意每天继续用。`,
  },
  {
    id: '15',
    platform: 'bilibili',
    title: '大模型时代的交互设计，正在从“告诉用户怎么做”变成“陪用户一起做”',
    category: 'design',
    image: 'https://picsum.photos/seed/design4/400/300',
    link: 'https://example.com/post/15',
    tags: ['AI 产品', '交互设计', 'Agent'],
    summary: '这支视频讲清了 AI 产品和传统工具型产品最大的差异：用户并不总是知道自己要点哪个按钮。界面开始从操作面板，变成协作空间。',
    originalText: `过去的设计强调确定路径：点哪里、下一步去哪、结果长什么样。\n\n但在 AI 产品里，用户很多时候只有模糊意图，所以界面要承担“澄清、预览、纠偏、继续推进”的作用。不是更花哨，而是更像一个会接话的伙伴。\n\n这也是为什么很多新产品看起来像聊天框，实质上却是在重写交互逻辑。`,
  },
  {
    id: '16',
    platform: 'jike',
    title: '独立开发第一课：别先做“梦想产品”，先做“今晚就能发出去的版本”',
    category: 'pm',
    image: 'https://picsum.photos/seed/pm4/400/300',
    link: 'https://example.com/post/16',
    tags: ['独立开发', 'MVP', '产品策略'],
    summary: '作者的经验很务实：早期产品最大的敌人不是功能少，而是迟迟没有真实反馈。文章里那句“把羞耻感当作上线阈值”特别适合提醒完美主义者。',
    originalText: `你觉得还不够好的地方，用户未必在乎；用户真在乎的地方，你不发出去永远猜不到。\n\n我现在做 side project，会先问自己：今晚能不能让第一个陌生人用起来？如果答案是否，那我多半还在自我感动。\n\nMVP 不一定粗糙，但一定要足够早。`,
  },
  {
    id: '17',
    platform: 'wechat',
    title: '《纳瓦尔宝典》里最打动我的，不是赚钱，而是“把自己训练成一个安静的人”',
    category: 'read',
    image: 'https://picsum.photos/seed/read2/400/300',
    link: 'https://example.com/post/17',
    tags: ['纳瓦尔宝典', '成长', '思考'],
    summary: '这篇笔记没有停留在金句摘抄，而是把“长期主义”和“内在平静”联系起来了。读起来不像鸡汤，更像一个人认真整理自己最近的生活重心。',
    originalText: `以前我看到“财富自由”这种词会自动警惕，但这篇让我觉得它其实在谈别的东西。\n\n一个人能不能长期积累，往往取决于他是不是总被情绪和外部噪音拽着跑。安静不是消极，而是把注意力从比较里拿回来。\n\n很多成长，最后都是注意力管理。`,
  },
  {
    id: '18',
    platform: 'xhs',
    title: '减脂期最幸福的一碗：酸奶麻薯碗，5 分钟搞定还不敷衍',
    category: 'cooking',
    image: 'https://picsum.photos/seed/cook4/400/300',
    link: 'https://example.com/post/18',
    tags: ['减脂餐', '甜品', '早餐灵感'],
    summary: '这不是典型“健康但难吃”的配方，口感层次写得特别诱人：冰酸奶、软糯麻薯、脆坚果、酸甜莓果。很适合做成那种会被反复打开参考的收藏。',
    originalText: `如果减脂餐只能靠意志力撑着，那它迟早会失败。\n\n这碗的思路很聪明：用无糖酸奶做主体，麻薯给满足感，坚果补脆感，最后让蓝莓和一点蜂蜜把情绪拉上来。不是骗自己在吃甜品，而是真的有甜品体验。\n\n健康和愉快，最好不要站在对立面。`,
  },
  {
    id: '19',
    platform: 'twitter',
    title: 'GPT-4o 最让我惊讶的不是能看图，而是它终于更像“连续思考”而不是“单次回答”',
    category: 'ai',
    image: 'https://picsum.photos/seed/ai4/400/300',
    link: 'https://example.com/post/19',
    tags: ['GPT-4o', '多模态', '产品观察'],
    summary: '这条长帖不是在夸模型参数，而是在聊使用感的变化。作者提到一个很准的点：当模型能持续接住上下文时，交互成本会突然大幅下降。',
    originalText: `以前和模型对话，总像在反复开新话题；现在更像在同一个白板上继续推演。\n\n这对产品意味着什么？意味着入口可以更轻、功能可以更少，但过程反馈必须更连续。用户不想每一步都重新解释自己。\n\n模型能力提升，最终会逼着产品把“上下文”当成第一等公民。`,
  },
  {
    id: '20',
    platform: 'bilibili',
    title: '品牌色为什么总落俗？因为你选的是“喜欢的颜色”，不是“有角色的颜色”',
    category: 'design',
    image: 'https://picsum.photos/seed/design5/400/300',
    link: 'https://example.com/post/20',
    tags: ['品牌设计', '色彩心理学', '视觉识别'],
    summary: '视频把品牌色的选择逻辑讲得很透：不是问“好不好看”，而是问“它像不像这个品牌会说的话”。这种从人格反推视觉的方式非常适合做项目提案。',
    originalText: `同样是蓝色，科技公司用的是效率和理性，母婴品牌可能要的是温柔和信赖。\n\n作者建议先写出品牌的三个性格词，再从明度、纯度、冷暖里找对应关系。这样挑色不会只剩下主观喜好。\n\n颜色不是装饰，它是品牌开口说的第一句话。`,
  },
  {
    id: '21',
    platform: 'jike',
    title: '个人知识管理真正有用的时刻，是你突然需要某个想法时它能自己浮上来',
    category: 'read',
    image: 'https://picsum.photos/seed/read3/400/300',
    link: 'https://example.com/post/21',
    tags: ['知识管理', 'PKM', '卡片笔记'],
    summary: '这条即刻很短，但观点很准：知识库不该像仓库，而该像会联想的第二大脑。与其纠结分类，不如多留下“为什么收藏它”的一句话。',
    originalText: `我以前收藏内容只存链接，后来发现那不叫知识管理，那叫数字囤积。\n\n真正有用的做法，是在每条内容旁边补一句自己的判断：它解决了什么问题、和我现在在做的事有什么关系、未来可能在哪一刻用上。\n\n不是信息本身在帮你，而是你和信息之间的连接在帮你。`,
  },
  {
    id: '22',
    platform: 'wechat',
    title: '《思考，快与慢》里最值得反复提醒自己的，是“别太相信刚刚冒出来的解释”',
    category: 'read',
    image: 'https://picsum.photos/seed/read4/400/300',
    link: 'https://example.com/post/22',
    tags: ['思考快与慢', '认知偏差', '读书摘记'],
    summary: '文章把书里复杂的认知偏差讲得很平实，尤其对“系统一很会讲故事”这个点展开得很好。读完会对自己日常下判断时的笃定感多一点警惕。',
    originalText: `很多时候我们不是先看见事实再下结论，而是先有了感觉，再迅速给感觉找理由。\n\n这本书最厉害的地方，是让你意识到“我已经想明白了”这个瞬间，往往最值得暂停一下。尤其在做产品判断、评价别人、理解数据时，都是这样。\n\n慢一点，不是拖延，而是给自己一个不被第一反应绑架的机会。`,
  },
  {
    id: '23',
    platform: 'douyin',
    title: '最近很喜欢的生活感 vlog：把日子过慢一点，房间也会跟着变温柔',
    category: 'uncategorized',
    image: 'https://picsum.photos/seed/life1/400/300',
    link: 'https://example.com/post/23',
    tags: ['生活方式', 'vlog', '空间灵感'],
    summary: '这条内容没什么大道理，但情绪非常对：收拾桌面、点一盏小灯、给自己煮面、把播放列表换成安静的人声。很适合作为首页里那种“不是干货，但很想留下”的卡片。',
    originalText: `有些收藏不是为了学习，而是为了在状态很乱的时候提醒自己：生活可以被轻轻扶正。\n\n视频里最打动我的不是布置技巧，而是那个节奏。镜头不急，话也不多，但你会想把自己的晚上也过成那样。\n\n知识库里应该允许这种内容存在，它们是情绪上的书签。`,
  },
  {
    id: '24',
    platform: 'zhihu',
    title: '产品经理到底要不要懂技术？我的答案是：至少要懂“代价”',
    category: 'pm',
    image: 'https://picsum.photos/seed/pm5/400/300',
    link: 'https://example.com/post/24',
    tags: ['产品经理', '技术沟通', '团队协作'],
    summary: '这篇回答没有走极端路线，而是很准确地指出：产品不一定自己写代码，但一定要理解方案的代价、边界和风险。只有这样，沟通才不是“提要求”，而是一起做权衡。',
    originalText: `懂技术最重要的收益，不是你能自己把功能写出来，而是你不会轻易说出“这个应该很简单吧”。\n\n当你知道接口依赖、状态同步、历史兼容、埋点补齐这些成本，很多讨论会自然变得更尊重现实。团队关系也会更健康。\n\n产品和开发不是对立分工，而是共同承担取舍的人。`,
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
