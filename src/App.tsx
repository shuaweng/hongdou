import React, { useState, useEffect } from 'react';
import { Sparkles, Lock, Link2Off, Plus, Layers, Bookmark, FileText, Video, Wand2, Shuffle, ChevronDown, UploadCloud, Library, Menu, Search, FilePlus, Clock, Folder, Settings, User, X, LayoutGrid, List, ArrowLeft, Check, MoreHorizontal, ExternalLink, BookOpen, GraduationCap, Zap, MessageCircle, Tv, Music, Youtube, Twitter, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PLATFORMS = [
  { id: 'xhs', name: '小红书', desc: '收藏 / 赞过', color: 'bg-[#D47A7A]', icon: '小' },
  { id: 'zhihu', name: '知乎', desc: '收藏夹', color: 'bg-[#6B9AC4]', icon: '知' },
  { id: 'jike', name: '即刻', desc: '点赞 / 收藏', color: 'bg-[#D4B47A]', icon: '即' },
  { id: 'bilibili', name: '哔哩哔哩', desc: '稍后再看 / 收藏', color: 'bg-[#D48A9A]', icon: '哔' },
  { id: 'douyin', name: '抖音', desc: '喜欢 / 收藏', color: 'bg-[#4A4C54]', icon: '音' },
  { id: 'twitter', name: 'Twitter', desc: 'Bookmarks', color: 'bg-[#7AB4D4]', icon: 'Tw' },
  { id: 'google', name: 'Google', desc: 'Saved Links', color: 'bg-[#FFFFFF]', textColor: 'text-[#4A4C54]', border: 'border border-[#EAE8E3]', icon: 'G' },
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

const PLATFORM_TAGS: Record<string, { name: string, color: string }> = {
  xhs: { name: '小红书', color: 'bg-[#FF2442] text-white' },
  zhihu: { name: '知乎', color: 'bg-[#0066FF] text-white' },
  jike: { name: '即刻', color: 'bg-[#FFE411] text-[#2C2C2C]' },
  bilibili: { name: '哔哩哔哩', color: 'bg-[#FB7299] text-white' },
  wechat: { name: '微信读书', color: 'bg-[#16A55D] text-white' },
};

const MOCK_CARDS_DATA = [
  { id: '1', platform: 'xhs', title: 'B端产品经理如何做竞品分析？', category: 'pm', image: 'https://picsum.photos/seed/pm1/400/300' },
  { id: '2', platform: 'zhihu', title: '俞军产品方法论：用户价值公式', category: 'pm', image: 'https://picsum.photos/seed/pm2/400/300' },
  { id: '3', platform: 'jike', title: 'Sora 核心原理解析：世界模型', category: 'ai', image: 'https://picsum.photos/seed/ai1/400/300' },
  { id: '4', platform: 'bilibili', title: 'Cursor 终极使用指南：10倍开发效率', category: 'ai', image: 'https://picsum.photos/seed/ai2/400/300' },
  { id: '5', platform: 'xhs', title: '空气炸锅美食合集：有手就会', category: 'cooking', image: 'https://picsum.photos/seed/cook1/400/300' },
  { id: '6', platform: 'wechat', title: '《厨艺的常识》读书笔记', category: 'cooking', image: 'https://picsum.photos/seed/cook2/400/300' },
  { id: '7', platform: 'jike', title: 'Figma 2024 新特性盘点', category: 'design', image: 'https://picsum.photos/seed/design1/400/300' },
  { id: '8', platform: 'zhihu', title: '莫兰蒂色系在网页设计中的应用', category: 'design', image: 'https://picsum.photos/seed/design2/400/300' },
  { id: '9', platform: 'bilibili', title: '版式设计基础：对齐与留白', category: 'design', image: 'https://picsum.photos/seed/design3/400/300' },
  { id: '10', platform: 'xhs', title: '周末快手菜：番茄牛腩焖饭', category: 'cooking', image: 'https://picsum.photos/seed/cook3/400/300' },
  { id: '11', platform: 'jike', title: 'AI 绘画 Midjourney 提示词进阶', category: 'ai', image: 'https://picsum.photos/seed/ai3/400/300' },
  { id: '12', platform: 'zhihu', title: '如何构建产品的数据指标体系？', category: 'pm', image: 'https://picsum.photos/seed/pm3/400/300' },
  { id: '13', platform: 'wechat', title: '《设计心理学》：好设计的原则', category: 'read', image: 'https://picsum.photos/seed/read1/400/300' },
  { id: '14', platform: 'xhs', title: '10个提升幸福感的桌面好物', category: 'uncategorized', image: 'https://picsum.photos/seed/desk/400/300' },
  { id: '15', platform: 'bilibili', title: '大模型时代的交互设计范式', category: 'design', image: 'https://picsum.photos/seed/design4/400/300' },
  { id: '16', platform: 'jike', title: '独立开发者的第一款产品怎么做？', category: 'pm', image: 'https://picsum.photos/seed/pm4/400/300' },
  { id: '17', platform: 'wechat', title: '《纳瓦尔宝典》核心思想总结', category: 'read', image: 'https://picsum.photos/seed/read2/400/300' },
  { id: '18', platform: 'xhs', title: '减脂期也能吃的低卡甜品', category: 'cooking', image: 'https://picsum.photos/seed/cook4/400/300' },
  { id: '19', platform: 'zhihu', title: '如何评价 GPT-4o 的多模态能力？', category: 'ai', image: 'https://picsum.photos/seed/ai4/400/300' },
  { id: '20', platform: 'bilibili', title: '色彩心理学：品牌设计中的颜色密码', category: 'design', image: 'https://picsum.photos/seed/design5/400/300' },
  { id: '21', platform: 'jike', title: '个人知识管理系统构建指南', category: 'read', image: 'https://picsum.photos/seed/read3/400/300' },
  { id: '22', platform: 'wechat', title: '《思考，快与慢》读书心得', category: 'read', image: 'https://picsum.photos/seed/read4/400/300' },
  { id: '23', platform: 'xhs', title: '极简主义生活方式的5个建议', category: 'uncategorized', image: 'https://picsum.photos/seed/life1/400/300' },
  { id: '24', platform: 'zhihu', title: '产品经理需要懂技术吗？', category: 'pm', image: 'https://picsum.photos/seed/pm5/400/300' },
].map(card => ({
  ...card,
  link: `https://example.com/post/${card.id}`,
  tags: [CATEGORIES.find(c => c.id === card.category)?.name || '标签', '干货', '收藏'],
  summary: `这是关于“${card.title}”的核心摘要。文章主要探讨了该领域的发展趋势、核心方法论以及实操技巧，帮助读者快速掌握关键信息。`,
  originalText: `【${card.title}】的完整内容如下：\n\n在当前的行业背景下，我们需要深入理解这一主题的核心价值。首先，从宏观角度来看，这不仅是一个趋势，更是必然的选择。\n\n其次，在具体落地时，我们需要注意以下几个关键点：\n1. 明确目标与定位\n2. 制定详细的执行计划\n3. 持续跟进与优化反馈\n\n最后，希望这篇文章能给你带来启发，欢迎在评论区交流你的看法！`
}));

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
      {currentView === 'onboarding' && (
        <OnboardingView 
          selectedPlatforms={selectedPlatforms} 
          setSelectedPlatforms={setSelectedPlatforms} 
          onStart={handleStartLoading} 
        />
      )}
      {currentView === 'loading' && (
        <LoadingView 
          selectedPlatforms={selectedPlatforms} 
          onComplete={handleLoadingComplete} 
        />
      )}
      {currentView === 'dashboard' && (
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
      )}
      {currentView === 'editor' && (
        <EditorView 
          onBack={() => setCurrentView('dashboard')} 
          initialDoc={editingDoc}
          onSave={(updatedDoc) => {
            if (updatedDoc.id) {
              setCards(cards.map(c => c.id === updatedDoc.id ? { ...c, ...updatedDoc } : c));
            } else {
              // Handle new document
              const newDoc = {
                ...updatedDoc,
                id: Math.random().toString(36).substr(2, 9),
                scatterX: (Math.random() - 0.5) * (window.innerWidth * 0.7),
                scatterY: (Math.random() - 0.5) * (window.innerHeight * 0.6),
                scatterRotate: (Math.random() - 0.5) * 60,
                platform: 'google', // Default platform for new docs
                category: 'uncategorized',
                tags: [],
                image: `https://picsum.photos/seed/${Math.random()}/400/300`
              };
              setCards([newDoc, ...cards]);
            }
          }}
        />
      )}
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
      className="w-full flex flex-col items-center py-8 px-4 sm:py-12"
    >
      <header className="w-full max-w-6xl flex justify-between items-center mb-12 sm:mb-16">
        <div className="flex items-center gap-2 font-medium text-lg text-[#5A4A42]">
          <Layers className="w-6 h-6 text-[#9E5A5A]" />
          <span>红豆</span>
        </div>
        <button className="text-[#8C8C8C] hover:text-[#5A4A42] transition-colors text-sm">
          稍后设置
        </button>
      </header>

      <main className="flex flex-col items-center w-full max-w-4xl">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
            <Sparkles className="w-6 h-6 text-[#9E5A5A]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold mb-4 tracking-tight text-[#2C2C2C]">
            让散落的知识，重新归位
          </h1>
          <p className="text-[#7A7A7A] max-w-xl leading-relaxed text-sm sm:text-base px-4">
            连接你常用的内容平台，我们将自动同步您的收藏与红心，<br className="hidden sm:block" />
            在您的专属数字画布中构建结构化的知识库。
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
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-lg sm:text-xl font-bold mb-3 sm:mb-4 ${platform.color} ${platform.textColor || 'text-white'} ${platform.border || ''}`}>
                    {platform.icon}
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
          className="relative z-10 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center"
        >
          <Layers className="w-8 h-8 text-[#9E5A5A]" />
        </motion.div>

        {/* Orbiting Platforms and Particles */}
        {activePlatforms.map((platform, index) => {
          const pos = getPlatformPosition(index, activePlatforms.length);
          
          // Generate multiple particles per platform
          const particles = Array.from({ length: 5 });

          return (
            <React.Fragment key={platform.id}>
              {/* Platform Node */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`absolute w-10 h-10 rounded-xl flex items-center justify-center shadow-md z-20 ${platform.color} ${platform.textColor || 'text-white'} ${platform.border || ''}`}
                style={{ 
                  left: `calc(50% + ${pos.x}px)`, 
                  top: `calc(50% + ${pos.y}px)`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <span className="text-sm font-bold">{platform.icon}</span>
              </motion.div>

              {/* Flying Particles */}
              {particles.map((_, pIndex) => (
                <Particle 
                  key={`${platform.id}-p-${pIndex}`}
                  startX={pos.x}
                  startY={pos.y}
                  delay={pIndex * 0.8 + index * 0.2}
                  color={platform.color}
                />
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
        ease: "circIn"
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

// --- Sidebar Search Component ---
function SidebarSearch() {
  const [mode, setMode] = useState<'exact' | 'ai'>('ai');
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('');

  const placeholderText = mode === 'exact' ? '请输入关键词' : '一句话，一搜即达';

  return (
    <div className={`relative w-full flex items-center gap-2 px-3 py-2 bg-white border rounded-xl shadow-sm transition-colors ${isFocused ? 'border-[#9E5A5A] ring-1 ring-[#9E5A5A]/10' : 'border-[#E2D5C5]'}`}>
      <Search className={`w-4 h-4 shrink-0 transition-colors ${isFocused ? 'text-[#9E5A5A]' : 'text-[#8C7A70]'}`} />
      
      <div className="relative flex-1 h-7 flex items-center overflow-hidden">
        {!isFocused && !value && (
          <span className="absolute left-0 text-[13px] text-[#8C7A70] pointer-events-none whitespace-nowrap">
            {placeholderText}
          </span>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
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
        {/* Slider Background */}
        <motion.div
          className="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] bg-white rounded-md shadow-sm"
          animate={{
            left: mode === 'exact' ? '2px' : 'calc(50%)'
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      </div>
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

  useEffect(() => {
    if (!isOrganized) {
      setExpandedCategory(null);
    }
  }, [isOrganized]);

  const [linkedPlatforms, setLinkedPlatforms] = useState([
    { id: 'xiaohongshu', name: '小红书', icon: BookOpen, color: 'bg-[#FF2442]', linked: true, accountName: '红豆用户', accountLink: 'https://xiaohongshu.com/user/123' },
    { id: 'zhihu', name: '知乎', icon: GraduationCap, color: 'bg-[#0066FF]', linked: true, accountName: '红豆', accountLink: 'https://zhihu.com/people/123' },
    { id: 'jike', name: '即刻', icon: Zap, color: 'bg-[#FFE411]', textColor: 'text-black', linked: true, accountName: '红豆_Jike', accountLink: '' },
    { id: 'wechat', name: '微信', icon: MessageCircle, color: 'bg-[#07C160]', linked: true, accountName: 'hongdou_wx', accountLink: '' },
    { id: 'bilibili', name: '哔哩哔哩', icon: Tv, color: 'bg-[#FB7299]', linked: true, accountName: '红豆视频', accountLink: 'https://space.bilibili.com/123' },
    { id: 'douyin', name: '抖音', icon: Music, color: 'bg-[#1C1C1E]', linked: false, accountName: '', accountLink: '' },
    { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'bg-[#FF0000]', linked: false, accountName: '', accountLink: '' },
    { id: 'x', name: 'X', icon: Twitter, color: 'bg-[#000000]', linked: false, accountName: '', accountLink: '' },
  ]);
  const [editingPlatform, setEditingPlatform] = useState<any | null>(null);

  const filteredCards = cards.filter(card => {
    if (filterPlatform !== 'all' && card.platform !== filterPlatform) return false;
    if (filterCategory !== 'all' && card.category !== filterCategory) return false;
    return true;
  });

  const getOrganizedPosition = (card: any) => {
    const categoryCards = cards.filter(c => c.category === card.category);
    const indexInCat = categoryCards.findIndex(c => c.id === card.id);

    if (expandedCategory) {
      if (card.category === expandedCategory) {
        // Expanded grid layout
        const cols = Math.min(4, Math.ceil(Math.sqrt(categoryCards.length)));
        const col = indexInCat % cols;
        const row = Math.floor(indexInCat / cols);
        
        const cardWidth = 256;
        const cardHeight = 272;
        const gap = 40;
        
        const gridWidth = cols * cardWidth + (cols - 1) * gap;
        const rows = Math.ceil(categoryCards.length / cols);
        const gridHeight = rows * cardHeight + (rows - 1) * gap;
        
        return {
          x: col * (cardWidth + gap) - gridWidth / 2 + cardWidth / 2,
          y: row * (cardHeight + gap) - gridHeight / 2 + cardHeight / 2,
          rotate: 0,
          zIndex: 100 + indexInCat,
          opacity: 1,
          scale: 1,
        };
      } else {
        // Hide other cards
        return {
          x: 0,
          y: 0,
          rotate: 0,
          zIndex: 0,
          opacity: 0,
          scale: 0.8,
        };
      }
    }

    const catIndex = CATEGORIES.findIndex(c => c.id === card.category);
    const col = catIndex % 3;
    const row = Math.floor(catIndex / 3);
    
    // Calculate grid position (Wider spacing)
    const baseX = (col - 1) * 380; 
    const baseY = (row - 0.5) * 400;

    // Center the stack around baseX, baseY
    const offset = indexInCat - (categoryCards.length - 1) / 2;
    
    return {
      x: baseX + offset * 12,
      y: baseY + offset * 12,
      rotate: offset * 4,
      zIndex: indexInCat,
      opacity: 1,
      scale: 1,
    };
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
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
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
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
              const Icon = platform.icon;
              return (
                <button
                  key={platform.id}
                  onClick={() => setEditingPlatform(platform)}
                  className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    platform.linked 
                      ? `${platform.color} shadow-sm hover:scale-110` 
                      : 'bg-gray-200 grayscale opacity-50 hover:opacity-80 hover:scale-105'
                  }`}
                  title={platform.name}
                >
                  <Icon className={`w-4 h-4 ${platform.linked ? (platform.textColor || 'text-white') : 'text-gray-500'}`} />
                  {platform.linked && (
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-[1px] shadow-sm">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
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
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute top-0 left-0 h-full w-64 bg-white/80 backdrop-blur-2xl border-r border-white/40 z-50 flex flex-col shadow-2xl shadow-black/5"
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#9E5A5A] flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-[#5A4A42] tracking-wider">红豆</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-[#8C7A70] hover:text-[#5A4A42] hover:bg-white/50 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2">
          <SidebarSearch />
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
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Category Labels (Visible only when organized) */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full pointer-events-none z-[100]"
              animate={{
                x: isSidebarOpen ? 128 : 0,
                y: isSidebarOpen ? 40 : 0
              }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {CATEGORIES.map((cat, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const baseX = (col - 1) * 380;
                const baseY = (row - 0.5) * 400;
                
                const categoryCards = cards.filter(c => c.category === cat.id);
                
                return (
                  <motion.div
                    key={`label-${cat.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isOrganized && !expandedCategory ? 1 : 0, y: isOrganized && !expandedCategory ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: isOrganized && !expandedCategory ? 0.2 : 0 }}
                    className="absolute flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full shadow-sm border border-black/5 text-[#5A4A42] font-medium text-sm"
                    style={{
                      left: `calc(50% + ${baseX}px)`,
                      top: `calc(50% + ${baseY - 180}px)`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {cat.name}
                    <div className="w-5 h-5 rounded-full bg-[#F7F6F2] flex items-center justify-center">
                      <span className="text-xs text-[#8C7A70]">{categoryCards.length}</span>
                    </div>
                  </motion.div>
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
                  <span className="font-medium">返回卡片组</span>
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
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {cards.map((card) => {
                const orgPos = getOrganizedPosition(card);
                
                return (
                  <motion.div
                    key={card.id}
                    onClick={() => {
                      if (isOrganized && !expandedCategory) {
                        setExpandedCategory(card.category);
                      } else {
                        onOpenDocument(card);
                      }
                    }}
                    className="absolute w-64 bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer border border-black/5"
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
                      zIndex: isOrganized ? orgPos.zIndex : Math.floor(Math.random() * 100)
                    }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 60, 
                      damping: 14,
                      mass: 0.8
                    }}
                    style={{
                      marginLeft: '-8rem', // Half of w-64 (16rem)
                      marginTop: '-9rem', // Approximate half of height
                      pointerEvents: (isOrganized && expandedCategory && expandedCategory !== card.category) ? 'none' : 'auto'
                    }}
                    whileHover={{ scale: 1.05, zIndex: 999 }}
                  >
                    <div className="relative h-40 bg-gray-100">
                      <img src={card.image} alt={card.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className={`absolute top-3 left-3 px-2 py-1 text-[10px] font-medium rounded ${PLATFORM_TAGS[card.platform]?.color || 'bg-gray-500 text-white'}`}>
                        {PLATFORM_TAGS[card.platform]?.name || card.platform}
                      </div>
                    </div>
                    <div className="p-4 h-28 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4B47A]"></div>
                        <span className="text-[11px] text-[#999999]">{CATEGORIES.find(c => c.id === card.category)?.name}</span>
                      </div>
                      <h3 className="text-sm font-medium text-[#2C2C2C] line-clamp-2 leading-snug">{card.title}</h3>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Action Button */}
            <motion.button
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: isSidebarOpen ? 100 : 0, opacity: isSidebarOpen ? 0 : 1 }}
              transition={{ delay: 0.1 }}
              onClick={() => setIsOrganized(!isOrganized)}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-[#8FA396] text-white rounded-full shadow-lg hover:bg-[#7A8F82] transition-colors flex items-center gap-2 z-50 pointer-events-auto"
              style={{ pointerEvents: isSidebarOpen ? 'none' : 'auto' }}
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
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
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
                          {CATEGORIES.map(cat => (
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
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="border-b border-black/5 hover:bg-white/50 transition-colors group"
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
                          <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded ${PLATFORM_TAGS[card.platform]?.color || 'bg-gray-500 text-white'}`}>
                            {PLATFORM_TAGS[card.platform]?.name || card.platform}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#D4B47A]"></div>
                            <span className="text-sm text-[#5A4A42]">{CATEGORIES.find(c => c.id === card.category)?.name}</span>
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
    </motion.div>
  );
}

// --- Platform Modal Component ---
function PlatformModal({ platform, onClose, onSave }: { platform: any, onClose: () => void, onSave: (p: any) => void }) {
  const [accountName, setAccountName] = useState(platform.accountName || '');
  const [accountLink, setAccountLink] = useState(platform.accountLink || '');
  const [isLinked, setIsLinked] = useState(platform.linked);

  const Icon = platform.icon;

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
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${platform.color} shadow-md`}>
            <Icon className={`w-6 h-6 ${platform.textColor || 'text-white'}`} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#2C2C2C]">{platform.name}</h3>
            <p className="text-sm text-[#8C7A70]">
              {isLinked ? '已链接' : '未链接'}
            </p>
          </div>
          <div className="ml-auto">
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

