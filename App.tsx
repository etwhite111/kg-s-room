import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, X, MessageCircle, User, Zap, Send, 
  MapPin, BookOpen, GraduationCap, Sparkles, 
  ChevronLeft, MoreVertical, Search, Wand2 
} from 'lucide-react';
import { UserProfile, Match, Message, AppScreen, AiVibeCheckResult } from './types';
import { MOCK_USERS, INITIAL_MATCHES, CURRENT_USER } from './data/mockData';
import { getProfileVibeCheck, getChatSuggestion } from './services/geminiService';

// --- Components ---

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ 
  className = '', variant = 'primary', ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-xl font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-primary-600 text-white shadow-lg shadow-primary-500/30 hover:bg-primary-700",
    secondary: "bg-white text-gray-800 shadow-md border border-gray-100 hover:bg-gray-50",
    outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
    ghost: "text-gray-600 hover:bg-gray-100"
  };
  return <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />;
};

// --- Onboarding Screen ---
const Onboarding = ({ onComplete }: { onComplete: (profile: Partial<UserProfile>) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    university: '',
    major: '',
    bio: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 justify-center max-w-md mx-auto">
      <div className="mb-8 text-center">
        <div className="w-20 h-20 bg-primary-100 rounded-3xl mx-auto flex items-center justify-center mb-4">
          <GraduationCap className="w-10 h-10 text-primary-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">欢迎来到 UniConnect</h1>
        <p className="text-gray-500 mt-2">实名制大学生交友社区</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">昵称</label>
          <input 
            required
            type="text" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            placeholder="给自己起个好听的名字"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">学校</label>
          <input 
            required
            type="text" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            placeholder="例如：北京大学"
            value={formData.university}
            onChange={e => setFormData({...formData, university: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">专业</label>
          <input 
            required
            type="text" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            placeholder="例如：计算机科学"
            value={formData.major}
            onChange={e => setFormData({...formData, major: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">交友宣言</label>
          <textarea 
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            placeholder="简单介绍一下自己..."
            rows={3}
            value={formData.bio}
            onChange={e => setFormData({...formData, bio: e.target.value})}
          />
        </div>
        <Button type="submit" className="w-full py-4 mt-4 text-lg">
          开启奇遇
        </Button>
      </form>
    </div>
  );
};

// --- Home (Matching) Screen ---
const Home = ({ 
  currentUser,
  profiles, 
  onMatch 
}: { 
  currentUser: UserProfile,
  profiles: UserProfile[], 
  onMatch: (user: UserProfile) => void 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aiAnalysis, setAiAnalysis] = useState<AiVibeCheckResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentProfile = profiles[currentIndex];

  const handleAction = (action: 'like' | 'pass') => {
    setAiAnalysis(null); // Reset analysis
    if (action === 'like') {
      onMatch(currentProfile);
    }
    if (currentIndex < profiles.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      alert("No more profiles!");
      setCurrentIndex(0); // Loop for demo
    }
  };

  const triggerAnalysis = async () => {
    if (!currentProfile || isAnalyzing) return;
    setIsAnalyzing(true);
    const result = await getProfileVibeCheck(currentProfile, currentUser);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  if (!currentProfile) return <div className="flex h-full items-center justify-center">Loading...</div>;

  return (
    <div className="flex flex-col h-full relative">
      {/* Top Bar */}
      <div className="absolute top-0 w-full z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex justify-between items-center text-white">
          <h2 className="font-bold text-xl drop-shadow-md">发现</h2>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">
             📍 上海
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="flex-1 relative bg-gray-900 overflow-hidden">
        <img 
          src={currentProfile.photos[0]} 
          alt={currentProfile.name}
          className="w-full h-full object-cover"
        />
        
        {/* Info Overlay */}
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent pt-20 pb-28 px-6 text-white">
          <div className="flex items-end justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                {currentProfile.name}, {currentProfile.age}
                {currentProfile.isVerified && <span className="bg-blue-500 p-1 rounded-full"><Zap size={12} fill="white" /></span>}
              </h1>
              <div className="flex items-center gap-2 text-gray-300 mt-1">
                <GraduationCap size={16} />
                <span>{currentProfile.university} · {currentProfile.major}</span>
              </div>
            </div>
            {currentProfile.mbti && (
              <div className="bg-purple-600/80 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-bold tracking-wide">
                {currentProfile.mbti}
              </div>
            )}
          </div>
          
          <p className="text-gray-200 line-clamp-2 mb-4">{currentProfile.bio}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {currentProfile.interests.map(i => (
              <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">
                {i}
              </span>
            ))}
          </div>
          
          {/* AI Analysis Button */}
          {!aiAnalysis ? (
            <button 
              onClick={triggerAnalysis}
              disabled={isAnalyzing}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-xl flex items-center justify-center gap-2 font-medium mb-4 disabled:opacity-70"
            >
              <Sparkles size={18} />
              {isAnalyzing ? "AI 正在分析..." : "AI 恋爱军师分析"}
            </button>
          ) : (
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-4 border border-white/20 animate-fade-in">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-purple-300 flex items-center gap-1">
                  <Sparkles size={14} /> AI 洞察
                </h3>
                <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded">
                  匹配度 {aiAnalysis.compatibilityScore}%
                </span>
              </div>
              <p className="text-sm text-gray-200 mb-2 font-medium">"{aiAnalysis.vibe}"</p>
              <p className="text-xs text-gray-400 mb-3">{aiAnalysis.summary}</p>
              <div className="space-y-1">
                <p className="text-xs text-gray-400 font-semibold">破冰话题：</p>
                {aiAnalysis.icebreakers.slice(0, 2).map((ib, idx) => (
                  <p key={idx} className="text-xs text-white bg-white/5 p-1.5 rounded">{ib}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-6 w-full px-6 flex justify-center items-center gap-6 z-20">
        <button 
          onClick={() => handleAction('pass')}
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-red-500 shadow-xl hover:scale-110 transition-transform"
        >
          <X size={28} strokeWidth={3} />
        </button>
        <button 
          onClick={() => handleAction('like')}
          className="w-16 h-16 bg-gradient-to-tr from-accent-500 to-red-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-accent-500/40 hover:scale-110 transition-transform"
        >
          <Heart size={32} fill="white" />
        </button>
      </div>
    </div>
  );
};

// --- Matches List Screen ---
const MatchesList = ({ matches, onSelectMatch }: { matches: Match[], onSelectMatch: (m: Match) => void }) => {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">消息</h1>
      </div>
      
      {/* New Matches Row */}
      <div className="p-4 pb-2">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">新匹配</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {matches.map(match => (
            <div key={match.id} className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer" onClick={() => onSelectMatch(match)}>
              <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-accent-500 to-primary-500">
                <img src={match.user.photos[0]} className="w-full h-full rounded-full object-cover border-2 border-white" alt="" />
              </div>
              <span className="text-xs font-medium text-gray-700">{match.user.name}</span>
            </div>
          ))}
          {/* Mock fake skeleton match to look busy */}
          <div className="flex flex-col items-center space-y-1 flex-shrink-0 opacity-50">
             <div className="w-16 h-16 rounded-full bg-gray-200 animate-pulse"></div>
             <div className="w-10 h-3 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto">
        <h3 className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-2">最近消息</h3>
        {matches.map(match => (
          <div 
            key={match.id} 
            onClick={() => onSelectMatch(match)}
            className="flex items-center px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
          >
            <img src={match.user.photos[0]} className="w-14 h-14 rounded-full object-cover mr-3" alt="" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <h4 className="font-semibold text-gray-900 truncate">{match.user.name}</h4>
                <span className="text-xs text-gray-400">
                  {match.lastMessageTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-sm text-gray-500 truncate">{match.lastMessage}</p>
            </div>
            {match.unreadCount > 0 && (
              <div className="ml-2 w-5 h-5 bg-accent-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                {match.unreadCount}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Chat Screen ---
const ChatRoom = ({ match, onBack }: { match: Match, onBack: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: match.userId, text: match.lastMessage || 'Hi!', timestamp: new Date(Date.now() - 100000) }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => scrollToBottom(), [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputValue,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
  };

  const handleAiSuggest = async () => {
    setIsAiSuggesting(true);
    // Convert current chat history to format expected by Gemini
    const history = messages.map(m => ({
      role: m.senderId === 'me' ? 'user' as const : 'model' as const,
      text: m.text
    }));
    
    const suggestion = await getChatSuggestion(history, match.user.name);
    setInputValue(suggestion);
    setIsAiSuggesting(false);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full mr-2">
            <ChevronLeft size={24} className="text-gray-600" />
          </button>
          <div className="relative">
            <img src={match.user.photos[0]} className="w-10 h-10 rounded-full object-cover" alt="" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="ml-3">
            <h3 className="font-bold text-gray-900 text-sm">{match.user.name}</h3>
            <span className="text-xs text-gray-500 block">{match.user.university}</span>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        <div className="text-center text-xs text-gray-400 my-4">
          你们在 {match.matchedAt.toLocaleDateString()} 匹配成功
        </div>
        {messages.map(msg => {
          const isMe = msg.senderId === 'me';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                isMe 
                  ? 'bg-primary-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2">
          <button 
            onClick={handleAiSuggest}
            disabled={isAiSuggesting}
            className="p-3 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-600 hover:shadow-md transition-all disabled:opacity-50"
            title="AI 帮回复"
          >
            {isAiSuggesting ? (
              <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Wand2 size={20} />
            )}
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              className="w-full pl-4 pr-4 py-3 rounded-full bg-gray-100 focus:bg-white border border-transparent focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              placeholder="发送消息..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-3 bg-primary-600 text-white rounded-full shadow-lg shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Profile Screen ---
const ProfileScreen = ({ user }: { user: UserProfile }) => {
  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      <div className="relative h-64">
        <img src={user.photos[0]} alt="Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/60"></div>
        <div className="absolute -bottom-12 left-6">
          <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-gray-200">
             <img src={user.photos[0]} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-14 px-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-500 text-sm mt-1">{user.university} · {user.major}</p>
          </div>
          <button className="px-4 py-1.5 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50">
            编辑资料
          </button>
        </div>

        <div className="mt-6 space-y-6 pb-20">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <BookOpen size={18} className="text-primary-500" /> 关于我
            </h3>
            <p className="text-gray-600 leading-relaxed">{user.bio}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Sparkles size={18} className="text-accent-500" /> 兴趣爱好
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.map(int => (
                <span key={int} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  {int}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-5 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
            <h3 className="font-bold text-lg mb-1">UniConnect Premium</h3>
            <p className="text-indigo-100 text-sm mb-4">解锁无限 AI 分析次数和更多匹配机会。</p>
            <button className="w-full py-2 bg-white text-indigo-600 font-bold rounded-xl text-sm">
              立即升级
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Container ---
const App = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.ONBOARDING);
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);

  const handleOnboardingComplete = (data: Partial<UserProfile>) => {
    setUser({ ...user, ...data });
    setScreen(AppScreen.HOME);
  };

  const handleMatch = (profile: UserProfile) => {
    // Simulate instant match
    const newMatch: Match = {
      id: Date.now().toString(),
      userId: profile.id,
      matchedAt: new Date(),
      unreadCount: 0,
      user: profile,
      lastMessage: "It's a match! ✨"
    };
    setMatches(prev => [newMatch, ...prev]);
  };

  const handleNavClick = (s: AppScreen) => {
    setActiveMatch(null);
    setScreen(s);
  };

  const openChat = (m: Match) => {
    setActiveMatch(m);
    setScreen(AppScreen.CHAT);
  };

  if (screen === AppScreen.ONBOARDING) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex flex-col h-full bg-white max-w-md mx-auto shadow-2xl overflow-hidden md:border-x md:border-gray-200">
      
      {/* Screen Content */}
      <div className="flex-1 overflow-hidden relative">
        {screen === AppScreen.HOME && (
          <Home currentUser={user} profiles={MOCK_USERS} onMatch={handleMatch} />
        )}
        {screen === AppScreen.MATCHES && (
          <MatchesList matches={matches} onSelectMatch={openChat} />
        )}
        {screen === AppScreen.CHAT && activeMatch && (
          <ChatRoom match={activeMatch} onBack={() => setScreen(AppScreen.MATCHES)} />
        )}
        {screen === AppScreen.PROFILE && (
          <ProfileScreen user={user} />
        )}
      </div>

      {/* Bottom Navigation (Hidden in Chat) */}
      {screen !== AppScreen.CHAT && (
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center pb-8 md:pb-4">
          <button 
            onClick={() => handleNavClick(AppScreen.HOME)}
            className={`flex flex-col items-center gap-1 transition-colors ${screen === AppScreen.HOME ? 'text-primary-600' : 'text-gray-400'}`}
          >
            <div className={`p-1 rounded-lg ${screen === AppScreen.HOME ? 'bg-primary-50' : ''}`}>
              <div className="relative">
                <div className="absolute inset-0 bg-current opacity-20 rounded-md blur-sm"></div>
                <div className="relative"><span className="text-2xl">🔥</span></div> 
              </div>
            </div>
          </button>
          
          <button 
            onClick={() => handleNavClick(AppScreen.MATCHES)}
            className={`flex flex-col items-center gap-1 transition-colors ${screen === AppScreen.MATCHES ? 'text-primary-600' : 'text-gray-400'}`}
          >
             <MessageCircle size={26} strokeWidth={screen === AppScreen.MATCHES ? 2.5 : 2} />
             {matches.some(m => m.unreadCount > 0) && (
               <span className="absolute top-4 ml-4 w-2 h-2 bg-red-500 rounded-full"></span>
             )}
          </button>

          <button 
            onClick={() => handleNavClick(AppScreen.PROFILE)}
            className={`flex flex-col items-center gap-1 transition-colors ${screen === AppScreen.PROFILE ? 'text-primary-600' : 'text-gray-400'}`}
          >
             <User size={26} strokeWidth={screen === AppScreen.PROFILE ? 2.5 : 2} />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;