import React, { useState, useEffect, useRef } from 'react';
import { 
  Bell, BellOff, Search, Filter, Settings, TrendingUp, Clock, 
  AlertCircle, Info, Archive, ChevronRight, X, Plus, Check,
  Zap, Target, Brain, Shield, BarChart3, Inbox, Moon, Sun,
  MessageSquare, Mail, CheckSquare, FileText, Hash, User,
  Calendar, Tag, Star, MoreVertical, RefreshCw, Eye, EyeOff
} from 'lucide-react';

const FocusOS = () => {
  // Core state management
  const [activeView, setActiveView] = useState('feed');
  const [feedItems, setFeedItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [showNotifications, setShowNotifications] = useState(true);
  const [dndEnabled, setDndEnabled] = useState(false);
  
  // User context state
  const [userContext, setUserContext] = useState({
    role: '',
    projects: [],
    keywords: [],
    keyPeople: [],
    connectedApps: []
  });

  // Analytics state
  const [analytics, setAnalytics] = useState({
    totalProcessed: 847,
    itemsReviewed: 124,
    timeSaved: 6.2,
    deepWorkHours: 4.5,
    accuracy: 82
  });

  // Generate realistic feed items
  useEffect(() => {
    const mockItems = [
      {
        id: 1,
        source: 'slack',
        sender: 'Sarah Chen',
        avatar: '👤',
        role: 'Engineering Manager',
        subject: 'Q4 Sprint Planning - Your Input Needed',
        snippet: 'Hey team, we need to finalize our Q4 roadmap by EOD tomorrow. I\'ve attached the preliminary sprint goals...',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        priority: 'urgent',
        hasAction: true,
        project: 'Project Atlas',
        mentions: ['@you'],
        deadline: '24hrs',
        relevanceScore: 85,
        unread: true
      },
      {
        id: 2,
        source: 'email',
        sender: 'Michael Roberts',
        avatar: '👨‍💼',
        role: 'VP Product',
        subject: 'Re: Product Strategy Deck Review',
        snippet: 'Great insights on the competitive analysis section. Can we add more data on market sizing? The board will want...',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        priority: 'urgent',
        hasAction: true,
        project: 'Strategic Planning',
        deadline: 'Today 5PM',
        relevanceScore: 78,
        unread: true
      },
      {
        id: 3,
        source: 'jira',
        sender: 'System',
        avatar: '🎫',
        subject: 'ATLAS-234: API Rate Limiting Issue',
        snippet: 'Status changed from "In Review" to "Blocked". Assignee comment: "Need infrastructure team approval for..."',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        priority: 'important',
        hasAction: false,
        project: 'Project Atlas',
        relevanceScore: 62,
        unread: true
      },
      {
        id: 4,
        source: 'teams',
        sender: 'Emma Wilson',
        avatar: '👩',
        role: 'Design Lead',
        subject: 'Design System Updates - V2.0',
        snippet: 'FYI: We\'ve published the new component library. Documentation is available at design.internal/v2...',
        timestamp: new Date(Date.now() - 1000 * 60 * 90),
        priority: 'important',
        hasAction: false,
        project: 'Design Systems',
        relevanceScore: 55,
        unread: false
      },
      {
        id: 5,
        source: 'notion',
        sender: 'David Kim',
        avatar: '👨‍💻',
        role: 'Tech Lead',
        subject: 'Architecture Decision Record: Microservices Migration',
        snippet: 'Added new ADR for the proposed microservices architecture. Please review sections 3 and 4 regarding...',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        priority: 'important',
        hasAction: true,
        project: 'Infrastructure',
        relevanceScore: 58,
        unread: true
      },
      {
        id: 6,
        source: 'slack',
        sender: 'Marketing Team',
        avatar: '📢',
        subject: '#general: Company All-Hands Tomorrow',
        snippet: 'Reminder: Q3 All-Hands meeting tomorrow at 2PM PT. Agenda includes financial update, new product launches...',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        priority: 'low',
        hasAction: false,
        relevanceScore: 35,
        unread: false
      },
      {
        id: 7,
        source: 'email',
        sender: 'HR Department',
        avatar: '🏢',
        subject: 'Benefits Enrollment Reminder',
        snippet: 'Open enrollment for 2025 benefits ends in 2 weeks. Visit hr.portal/benefits to review your options...',
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        priority: 'low',
        hasAction: false,
        relevanceScore: 28,
        unread: false
      },
      {
        id: 8,
        source: 'slack',
        sender: 'Alex Thompson',
        avatar: '🧑',
        role: 'Senior Developer',
        subject: 'Code Review: PR #456 Ready',
        snippet: 'Hey, I\'ve addressed all your feedback on the authentication refactor. Ready for another look when you have time...',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        priority: 'urgent',
        hasAction: true,
        project: 'Project Atlas',
        mentions: ['@you'],
        relevanceScore: 72,
        unread: true
      }
    ];
    setFeedItems(mockItems);
    setFilteredItems(mockItems);
  }, []);

  // Filter items based on priority and search
  useEffect(() => {
    let filtered = feedItems;
    
    if (selectedPriority !== 'all') {
      filtered = filtered.filter(item => item.priority === selectedPriority);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.snippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sender.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredItems(filtered);
  }, [selectedPriority, searchQuery, feedItems]);

  // Helper functions
  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const getSourceIcon = (source) => {
    const icons = {
      slack: <MessageSquare className="w-4 h-4" />,
      email: <Mail className="w-4 h-4" />,
      jira: <CheckSquare className="w-4 h-4" />,
      teams: <Hash className="w-4 h-4" />,
      notion: <FileText className="w-4 h-4" />
    };
    return icons[source] || <Inbox className="w-4 h-4" />;
  };

  const getPriorityColor = (priority) => {
    if (isDarkMode) {
      return {
        urgent: 'bg-red-500/20 text-red-400 border-red-500/30',
        important: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        low: 'bg-zinc-700/50 text-zinc-400 border-zinc-600/30'
      }[priority];
    }
    return {
      urgent: 'bg-red-50 text-red-600 border-red-200',
      important: 'bg-amber-50 text-amber-600 border-amber-200',
      low: 'bg-gray-100 text-gray-600 border-gray-200'
    }[priority];
  };

  const handleTrainItem = (itemId, action) => {
    console.log(`Training: Item ${itemId} - Action: ${action}`);
    // In production, this would send feedback to the backend
  };

  const handleArchiveItem = (itemId) => {
    setFeedItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleSnoozeItem = (itemId, duration) => {
    console.log(`Snoozing item ${itemId} for ${duration}`);
    // In production, this would schedule the item to reappear
  };

  // Onboarding Component
  const OnboardingFlow = () => {
    const steps = [
      {
        title: "Welcome to FocusOS",
        subtitle: "Your unified relevance layer for workplace communication",
        icon: <Target className="w-16 h-16" />
      },
      {
        title: "Connect Your Apps",
        subtitle: "Aggregate information from all your tools",
        component: <ConnectAppsStep />
      },
      {
        title: "Define Your Context",
        subtitle: "Help us understand what matters to you",
        component: <DefineContextStep />
      },
      {
        title: "You're All Set!",
        subtitle: "FocusOS will now prioritize what truly needs your attention",
        icon: <Zap className="w-16 h-16" />
      }
    ];

    const currentStep = steps[onboardingStep - 1];

    return (
      <div className={`fixed inset-0 z-50 flex items-center justify-center ${isDarkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl`}>
        <div className={`w-full max-w-2xl mx-4 ${isDarkMode ? 'bg-zinc-900' : 'bg-white'} rounded-3xl shadow-2xl overflow-hidden`}>
          {/* Progress bar */}
          <div className="h-1 bg-zinc-800">
            <div 
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${(onboardingStep / 4) * 100}%` }}
            />
          </div>

          <div className="p-12">
            <div className="text-center mb-8">
              {currentStep.icon && (
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 mb-6">
                  <div className="text-violet-400">{currentStep.icon}</div>
                </div>
              )}
              <h2 className={`text-3xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {currentStep.title}
              </h2>
              <p className={`text-lg ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                {currentStep.subtitle}
              </p>
            </div>

            {currentStep.component && <div className="mb-8">{currentStep.component}</div>}

            <div className="flex justify-between">
              {onboardingStep > 1 && (
                <button
                  onClick={() => setOnboardingStep(prev => prev - 1)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${
                    isDarkMode 
                      ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  Back
                </button>
              )}
              
              <button
                onClick={() => {
                  if (onboardingStep === 4) {
                    setIsOnboarding(false);
                  } else {
                    setOnboardingStep(prev => prev + 1);
                  }
                }}
                className="ml-auto px-8 py-3 bg-gradient-to-r from-violet-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all"
              >
                {onboardingStep === 4 ? 'Start Using FocusOS' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ConnectAppsStep = () => {
    const apps = [
      { id: 'slack', name: 'Slack', icon: '💬', connected: false },
      { id: 'email', name: 'Gmail', icon: '📧', connected: false },
      { id: 'jira', name: 'Jira', icon: '📋', connected: false },
      { id: 'notion', name: 'Notion', icon: '📝', connected: false },
      { id: 'teams', name: 'Teams', icon: '👥', connected: false }
    ];

    return (
      <div className="grid grid-cols-2 gap-4">
        {apps.map(app => (
          <button
            key={app.id}
            onClick={() => {
              setUserContext(prev => ({
                ...prev,
                connectedApps: prev.connectedApps.includes(app.id)
                  ? prev.connectedApps.filter(id => id !== app.id)
                  : [...prev.connectedApps, app.id]
              }));
            }}
            className={`p-4 rounded-xl border-2 transition-all ${
              userContext.connectedApps.includes(app.id)
                ? 'border-violet-500 bg-violet-500/10'
                : isDarkMode 
                  ? 'border-zinc-700 hover:border-zinc-600' 
                  : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-2">{app.icon}</div>
            <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {app.name}
            </div>
            {userContext.connectedApps.includes(app.id) && (
              <Check className="w-4 h-4 text-violet-500 mt-2 mx-auto" />
            )}
          </button>
        ))}
      </div>
    );
  };

  const DefineContextStep = () => {
    return (
      <div className="space-y-6">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
            Your Role
          </label>
          <input
            type="text"
            placeholder="e.g., Senior Product Manager"
            className={`w-full px-4 py-3 rounded-xl border ${
              isDarkMode 
                ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' 
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
            } focus:outline-none focus:ring-2 focus:ring-violet-500`}
            onChange={(e) => setUserContext(prev => ({ ...prev, role: e.target.value }))}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
            Active Projects
          </label>
          <div className="flex flex-wrap gap-2">
            {['Project Atlas', 'Q4 Planning', 'Design System v2', 'API Migration'].map(project => (
              <button
                key={project}
                onClick={() => {
                  setUserContext(prev => ({
                    ...prev,
                    projects: prev.projects.includes(project)
                      ? prev.projects.filter(p => p !== project)
                      : [...prev.projects, project]
                  }));
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  userContext.projects.includes(project)
                    ? 'bg-violet-500 text-white'
                    : isDarkMode
                      ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {project}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
            Keywords to Track
          </label>
          <input
            type="text"
            placeholder="e.g., roadmap, budget, customer feedback (comma separated)"
            className={`w-full px-4 py-3 rounded-xl border ${
              isDarkMode 
                ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' 
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
            } focus:outline-none focus:ring-2 focus:ring-violet-500`}
          />
        </div>
      </div>
    );
  };

  // Main Feed Component
  const FeedView = () => {
    const priorityCounts = {
      urgent: feedItems.filter(item => item.priority === 'urgent').length,
      important: feedItems.filter(item => item.priority === 'important').length,
      low: feedItems.filter(item => item.priority === 'low').length
    };

    return (
      <div className="flex-1 flex flex-col h-full">
        {/* Header */}
        <div className={`border-b ${isDarkMode ? 'border-zinc-800 bg-zinc-900/50' : 'border-gray-200 bg-white'} backdrop-blur-xl sticky top-0 z-10`}>
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Unified Feed
                </h1>
                <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                  {filteredItems.length} items need your attention
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDndEnabled(!dndEnabled)}
                  className={`p-2 rounded-lg transition-all ${
                    dndEnabled 
                      ? 'bg-violet-500/20 text-violet-400' 
                      : isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {dndEnabled ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>
                
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`p-2 rounded-lg transition-all ${
                    isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {showNotifications ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                </button>
                
                <button className={`p-2 rounded-lg transition-all ${
                  isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                }`}>
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDarkMode ? 'text-zinc-500' : 'text-gray-400'
                }`} />
                <input
                  type="text"
                  placeholder="Search across all sources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${
                    isDarkMode 
                      ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' 
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                  } focus:outline-none focus:ring-2 focus:ring-violet-500`}
                />
              </div>

              {/* Priority Filters */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPriority('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedPriority === 'all'
                      ? 'bg-violet-500 text-white'
                      : isDarkMode 
                        ? 'bg-zinc-800 text-zinc-400 hover:text-white' 
                        : 'bg-gray-100 text-gray-600 hover:text-gray-900'
                  }`}
                >
                  All
                </button>
                
                <button
                  onClick={() => setSelectedPriority('urgent')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    selectedPriority === 'urgent'
                      ? 'bg-red-500 text-white'
                      : isDarkMode 
                        ? 'bg-zinc-800 text-zinc-400 hover:text-red-400' 
                        : 'bg-gray-100 text-gray-600 hover:text-red-600'
                  }`}
                >
                  Urgent
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                    {priorityCounts.urgent}
                  </span>
                </button>
                
                <button
                  onClick={() => setSelectedPriority('important')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    selectedPriority === 'important'
                      ? 'bg-amber-500 text-white'
                      : isDarkMode 
                        ? 'bg-zinc-800 text-zinc-400 hover:text-amber-400' 
                        : 'bg-gray-100 text-gray-600 hover:text-amber-600'
                  }`}
                >
                  Important
                  <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">
                    {priorityCounts.important}
                  </span>
                </button>
                
                <button
                  onClick={() => setSelectedPriority('low')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    selectedPriority === 'low'
                      ? isDarkMode ? 'bg-zinc-700 text-white' : 'bg-gray-500 text-white'
                      : isDarkMode 
                        ? 'bg-zinc-800 text-zinc-400 hover:text-white' 
                        : 'bg-gray-100 text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Low Priority
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    isDarkMode ? 'bg-zinc-700 text-zinc-400' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {priorityCounts.low}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feed Items */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-4">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-800 mb-4">
                  <Inbox className="w-10 h-10 text-zinc-600" />
                </div>
                <p className={`text-lg font-medium ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                  No items match your filters
                </p>
                <p className={`text-sm mt-2 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                  Try adjusting your search or priority filters
                </p>
              </div>
            ) : (
              filteredItems.map(item => (
                <FeedItem key={item.id} item={item} />
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  const FeedItem = ({ item }) => {
    const [expanded, setExpanded] = useState(false);
    const [showActions, setShowActions] = useState(false);

    return (
      <div className={`group relative rounded-xl border transition-all ${
        item.unread 
          ? isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'
          : isDarkMode ? 'bg-zinc-900/50 border-zinc-800/50' : 'bg-gray-50/50 border-gray-200/50'
      } hover:shadow-lg`}>
        {/* Priority Badge */}
        <div className={`absolute -left-1 top-6 w-1 h-12 rounded-r ${
          item.priority === 'urgent' ? 'bg-red-500' :
          item.priority === 'important' ? 'bg-amber-500' : 'bg-zinc-600'
        }`} />

        <div className="p-4">
          <div className="flex items-start gap-4">
            {/* Source Icon */}
            <div className={`p-2 rounded-lg ${
              isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'
            }`}>
              {getSourceIcon(item.source)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.sender}
                    </span>
                    {item.role && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        isDarkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {item.role}
                      </span>
                    )}
                    <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                      {formatTimestamp(item.timestamp)}
                    </span>
                  </div>
                  
                  <h3 className={`font-medium mb-2 ${isDarkMode ? 'text-zinc-100' : 'text-gray-900'}`}>
                    {item.subject}
                  </h3>
                </div>

                {/* Priority & Relevance */}
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-lg border ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                  <div className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                    {item.relevanceScore}%
                  </div>
                </div>
              </div>

              <p className={`text-sm mb-3 ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'} ${
                expanded ? '' : 'line-clamp-2'
              }`}>
                {item.snippet}
              </p>

              {/* Metadata Tags */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {item.project && (
                  <span className={`text-xs px-2 py-1 rounded-md ${
                    isDarkMode ? 'bg-violet-500/20 text-violet-400' : 'bg-violet-100 text-violet-700'
                  }`}>
                    {item.project}
                  </span>
                )}
                {item.deadline && (
                  <span className={`text-xs px-2 py-1 rounded-md flex items-center gap-1 ${
                    isDarkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700'
                  }`}>
                    <Clock className="w-3 h-3" />
                    {item.deadline}
                  </span>
                )}
                {item.mentions?.map(mention => (
                  <span key={mention} className={`text-xs px-2 py-1 rounded-md ${
                    isDarkMode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-cyan-100 text-cyan-700'
                  }`}>
                    {mention}
                  </span>
                ))}
                {item.hasAction && (
                  <span className={`text-xs px-2 py-1 rounded-md flex items-center gap-1 ${
                    isDarkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    <Zap className="w-3 h-3" />
                    Action Required
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all ${
                  isDarkMode 
                    ? 'bg-violet-500/20 text-violet-400 hover:bg-violet-500/30' 
                    : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
                }`}>
                  Reply in {item.source}
                </button>
                
                <button
                  onClick={() => handleArchiveItem(item.id)}
                  className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all ${
                    isDarkMode 
                      ? 'bg-zinc-800 text-zinc-400 hover:text-white' 
                      : 'bg-gray-100 text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Archive
                </button>
                
                <button
                  onClick={() => setShowActions(!showActions)}
                  className={`p-1.5 rounded-lg transition-all ${
                    isDarkMode 
                      ? 'text-zinc-500 hover:text-white' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {/* Training Actions (shown on hover/click) */}
                {showActions && (
                  <div className={`absolute right-4 top-16 z-20 py-2 rounded-lg shadow-xl border ${
                    isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'
                  }`}>
                    <button
                      onClick={() => handleTrainItem(item.id, 'more')}
                      className={`flex items-center gap-2 px-4 py-2 text-sm w-full text-left ${
                        isDarkMode ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      More like this
                    </button>
                    <button
                      onClick={() => handleTrainItem(item.id, 'less')}
                      className={`flex items-center gap-2 px-4 py-2 text-sm w-full text-left ${
                        isDarkMode ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <X className="w-4 h-4" />
                      Less like this
                    </button>
                    <button
                      onClick={() => handleTrainItem(item.id, 'urgent')}
                      className={`flex items-center gap-2 px-4 py-2 text-sm w-full text-left ${
                        isDarkMode ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 text-red-400" />
                      Mark as Urgent
                    </button>
                    <button
                      onClick={() => handleTrainItem(item.id, 'low')}
                      className={`flex items-center gap-2 px-4 py-2 text-sm w-full text-left ${
                        isDarkMode ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Archive className="w-4 h-4" />
                      Mark as Low Priority
                    </button>
                    <button
                      onClick={() => handleSnoozeItem(item.id, '2h')}
                      className={`flex items-center gap-2 px-4 py-2 text-sm w-full text-left ${
                        isDarkMode ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      Snooze for 2 hours
                    </button>
                  </div>
                )}
              </div>

              {/* Expand/Collapse */}
              {item.snippet.length > 150 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className={`text-xs mt-2 ${isDarkMode ? 'text-violet-400' : 'text-violet-600'}`}
                >
                  {expanded ? 'Show less' : 'Show more'}
                </button>
              )}
            </div>
          </div>

          {/* Relevance Explanation (shown on hover) */}
          <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-zinc-800' : 'border-gray-200'} 
            opacity-0 group-hover:opacity-100 transition-opacity`}>
            <div className="flex items-center gap-2">
              <Brain className={`w-4 h-4 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`} />
              <span className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                Prioritized because: Direct mention • From your manager • Deadline within 24hrs
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Analytics View
  const AnalyticsView = () => {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Analytics Dashboard
          </h1>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <Shield className="w-8 h-8 text-violet-500" />
                <span className="text-2xl font-bold text-emerald-400">70%</span>
              </div>
              <h3 className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                Noise Filtered
              </h3>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                {analytics.totalProcessed - analytics.itemsReviewed} items auto-handled
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <Clock className="w-8 h-8 text-cyan-500" />
                <span className="text-2xl font-bold text-cyan-400">{analytics.timeSaved}h</span>
              </div>
              <h3 className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                Time Saved Today
              </h3>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                ~30 sec per filtered item
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <Target className="w-8 h-8 text-amber-500" />
                <span className="text-2xl font-bold text-amber-400">{analytics.deepWorkHours}h</span>
              </div>
              <h3 className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                Deep Work Time
              </h3>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                Longest uninterrupted block
              </p>
            </div>

            <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <Brain className="w-8 h-8 text-violet-500" />
                <span className="text-2xl font-bold text-violet-400">{analytics.accuracy}%</span>
              </div>
              <h3 className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                Accuracy Rate
              </h3>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                Based on your feedback
              </p>
            </div>
          </div>

          {/* Trend Chart (Placeholder) */}
          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Weekly Trends
            </h3>
            <div className="h-64 flex items-center justify-center">
              <div className={`text-center ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                <BarChart3 className="w-16 h-16 mx-auto mb-3 opacity-30" />
                <p>Chart visualization would go here</p>
                <p className="text-sm mt-2">Showing time saved and items processed over time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Settings View
  const SettingsView = () => {
    return (
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Settings
          </h1>

          {/* User Context Section */}
          <div className={`mb-8 p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Your Context
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                  Role
                </label>
                <input
                  type="text"
                  value={userContext.role}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDarkMode 
                      ? 'bg-zinc-800 border-zinc-700 text-white' 
                      : 'bg-gray-50 border-gray-200 text-gray-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                  Active Projects
                </label>
                <div className="flex flex-wrap gap-2">
                  {userContext.projects.map(project => (
                    <span key={project} className="px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm">
                      {project}
                    </span>
                  ))}
                  <button className="px-3 py-1 border border-dashed border-zinc-600 rounded-full text-sm text-zinc-400">
                    + Add Project
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Connected Apps */}
          <div className={`mb-8 p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Connected Apps
            </h2>
            <div className="space-y-3">
              {userContext.connectedApps.map(app => (
                <div key={app} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getSourceIcon(app)}
                    <span className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                      {app.charAt(0).toUpperCase() + app.slice(1)}
                    </span>
                  </div>
                  <span className="text-xs px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-full">
                    Connected
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notification Preferences */}
          <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200'}`}>
            <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Notification Preferences
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                    Push Notifications for Urgent Items
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                    Get instant alerts for time-sensitive matters
                  </p>
                </div>
                <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                  showNotifications ? 'bg-violet-500' : isDarkMode ? 'bg-zinc-700' : 'bg-gray-300'
                }`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    showNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                    Daily Digest
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                    Summary of important items at 8AM and 1PM
                  </p>
                </div>
                <button className={`relative inline-flex h-6 w-11 items-center rounded-full bg-violet-500`}>
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-medium ${isDarkMode ? 'text-zinc-300' : 'text-gray-700'}`}>
                    Do Not Disturb Mode
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                    Suppress all but emergency notifications
                  </p>
                </div>
                <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                  dndEnabled ? 'bg-violet-500' : isDarkMode ? 'bg-zinc-700' : 'bg-gray-300'
                }`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    dndEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main Layout
  return (
    <div className={`h-screen flex ${isDarkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Show onboarding if needed */}
      {isOnboarding && <OnboardingFlow />}

      {/* Sidebar */}
      <div className={`w-64 ${isDarkMode ? 'bg-zinc-900' : 'bg-white'} border-r ${
        isDarkMode ? 'border-zinc-800' : 'border-gray-200'
      } flex flex-col`}>
        {/* Logo */}
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">FocusOS</h1>
              <p className={`text-xs ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
                Your relevance layer
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            <button
              onClick={() => setActiveView('feed')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeView === 'feed'
                  ? 'bg-violet-500/20 text-violet-400'
                  : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Inbox className="w-5 h-5" />
              <span className="font-medium">Unified Feed</span>
              {feedItems.filter(i => i.unread).length > 0 && (
                <span className="ml-auto text-xs px-2 py-0.5 bg-violet-500/20 text-violet-400 rounded-full">
                  {feedItems.filter(i => i.unread).length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveView('analytics')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeView === 'analytics'
                  ? 'bg-violet-500/20 text-violet-400'
                  : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">Analytics</span>
            </button>

            <button
              onClick={() => setActiveView('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeView === 'settings'
                  ? 'bg-violet-500/20 text-violet-400'
                  : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </nav>

        {/* Quick Stats */}
        <div className={`p-4 border-t ${isDarkMode ? 'border-zinc-800' : 'border-gray-200'}`}>
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${isDarkMode ? 'text-zinc-400' : 'text-gray-600'}`}>
                Today's Focus Score
              </span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-emerald-400">87%</div>
            <div className={`text-xs mt-1 ${isDarkMode ? 'text-zinc-500' : 'text-gray-500'}`}>
              {analytics.timeSaved}h saved today
            </div>
          </div>
        </div>

        {/* Theme Toggle */}
        <div className={`p-4 border-t ${isDarkMode ? 'border-zinc-800' : 'border-gray-200'}`}>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-all ${
              isDarkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="text-sm">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      {activeView === 'feed' && <FeedView />}
      {activeView === 'analytics' && <AnalyticsView />}
      {activeView === 'settings' && <SettingsView />}
    </div>
  );
};

export default FocusOS;