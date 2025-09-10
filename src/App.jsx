import React, { createContext, useContext, useState, useReducer } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { Search, Home, TrendingUp, PlayCircle, ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Menu, Bell, User } from 'lucide-react';

// Mock video data
const mockVideos = [
  {
    id: 1,
    title: "Amazing Nature Documentary - Wildlife in 4K",
    channel: "Nature Explorer",
    views: "2.3M",
    uploadTime: "2 weeks ago",
    duration: "15:42",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=225&fit=crop",
    description: "Experience the breathtaking beauty of wildlife in stunning 4K resolution. From majestic elephants to colorful birds, this documentary showcases nature's most incredible moments.",
    likes: 45000,
    dislikes: 1200,
    subscribers: "1.2M"
  },
  {
    id: 2,
    title: "Modern Web Development Tutorial - Complete Guide",
    channel: "CodeMaster",
    views: "890K",
    uploadTime: "1 week ago",
    duration: "45:18",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop",
    description: "Learn modern web development from scratch with this comprehensive tutorial covering HTML, CSS, JavaScript, and React.",
    likes: 32000,
    dislikes: 800,
    subscribers: "890K"
  },
  {
    id: 3,
    title: "Epic Mountain Climbing Adventure",
    channel: "Adventure Seekers",
    views: "1.5M",
    uploadTime: "3 days ago",
    duration: "22:35",
    thumbnail: "https://images.unsplash.com/photo-1464822759844-d150b343c3e8?w=400&h=225&fit=crop",
    description: "Join us on an incredible mountain climbing expedition as we conquer the highest peaks and witness stunning views.",
    likes: 67000,
    dislikes: 2100,
    subscribers: "2.1M"
  },
  {
    id: 4,
    title: "Cooking Masterclass: Italian Pasta Secrets",
    channel: "Chef's Kitchen",
    views: "645K",
    uploadTime: "5 days ago",
    duration: "18:22",
    thumbnail: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=225&fit=crop",
    description: "Discover the authentic secrets of Italian pasta making with traditional techniques passed down through generations.",
    likes: 28000,
    dislikes: 500,
    subscribers: "750K"
  },
  {
    id: 5,
    title: "Space Exploration: Mars Mission Documentary",
    channel: "Space Academy",
    views: "3.2M",
    uploadTime: "1 month ago",
    duration: "52:15",
    thumbnail: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=225&fit=crop",
    description: "An in-depth look at the latest Mars exploration missions and the future of human space travel.",
    likes: 98000,
    dislikes: 3200,
    subscribers: "3.5M"
  },
  {
    id: 6,
    title: "Urban Photography Tips & Tricks",
    channel: "Photo Pro",
    views: "432K",
    uploadTime: "2 weeks ago",
    duration: "12:45",
    thumbnail: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=225&fit=crop",
    description: "Master the art of urban photography with professional tips for capturing stunning city scenes.",
    likes: 19000,
    dislikes: 300,
    subscribers: "520K"
  }
];

// Context for global state management
const AppContext = createContext();

// Reducer for managing app state
const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_SEARCH_RESULTS':
      return { ...state, searchResults: action.payload };
    case 'SET_SIDEBAR_OPEN':
      return { ...state, sidebarOpen: action.payload };
    case 'LIKE_VIDEO':
      return {
        ...state,
        videos: state.videos.map(video =>
          video.id === action.payload
            ? { ...video, likes: video.likes + 1, userLiked: !video.userLiked }
            : video
        )
      };
    case 'DISLIKE_VIDEO':
      return {
        ...state,
        videos: state.videos.map(video =>
          video.id === action.payload
            ? { ...video, dislikes: video.dislikes + 1, userDisliked: !video.userDisliked }
            : video
        )
      };
    default:
      return state;
  }
};

// Context Provider Component
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, {
    videos: mockVideos,
    searchQuery: '',
    searchResults: [],
    sidebarOpen: false
  });

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use context
const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Header Component
const Header = () => {
  const { state, dispatch } = useApp();
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: searchInput });
      const results = state.videos.filter(video =>
        video.title.toLowerCase().includes(searchInput.toLowerCase()) ||
        video.channel.toLowerCase().includes(searchInput.toLowerCase())
      );
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: results });
      navigate(`/search?q=${encodeURIComponent(searchInput)}`);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => dispatch({ type: 'SET_SIDEBAR_OPEN', payload: !state.sidebarOpen })}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <PlayCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold">VideoTube</span>
          </Link>
        </div>

        <div onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
          <div className="flex">
            <input
              type="text"
              placeholder="Search videos..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-500"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="px-6 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-200"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Bell className="w-6 h-6" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

// Sidebar Component
const Sidebar = () => {
  const { state } = useApp();

  if (!state.sidebarOpen) return null;

  return (
    <aside className="fixed left-0 top-16 w-60 h-full bg-white shadow-lg z-40 overflow-y-auto">
      <nav className="py-4">
        <div className="px-4 mb-4">
          <Link
            to="/"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
          <Link
            to="/trending"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Trending</span>
          </Link>
        </div>
        
        <div className="px-4 border-t pt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Subscriptions</h3>
          <div className="space-y-1">
            {['Nature Explorer', 'CodeMaster', 'Adventure Seekers', 'Chef\'s Kitchen'].map((channel) => (
              <div key={channel} className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                <span className="text-sm">{channel}</span>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
};

// Video Card Component
const VideoCard = ({ video, layout = 'grid' }) => {
  const navigate = useNavigate();

  const handleVideoClick = () => {
    navigate(`/watch/${video.id}`);
  };

  if (layout === 'list') {
    return (
      <div className="flex space-x-4 cursor-pointer hover:bg-gray-50 p-2 rounded" onClick={handleVideoClick}>
        <div className="relative flex-shrink-0">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-40 h-24 object-cover rounded"
          />
          <span className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
            {video.duration}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="font-medium line-clamp-2 mb-1">{video.title}</h3>
          <p className="text-sm text-gray-600">{video.channel}</p>
          <p className="text-sm text-gray-500">{video.views} views • {video.uploadTime}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cursor-pointer group" onClick={handleVideoClick}>
      <div className="relative mb-3">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover rounded-lg group-hover:scale-105 transition-transform"
        />
        <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-sm px-2 py-1 rounded">
          {video.duration}
        </span>
      </div>
      <div className="flex space-x-3">
        <div className="w-9 h-9 bg-gray-400 rounded-full flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium line-clamp-2 mb-1">{video.title}</h3>
          <p className="text-sm text-gray-600">{video.channel}</p>
          <p className="text-sm text-gray-500">{video.views} views • {video.uploadTime}</p>
        </div>
      </div>
    </div>
  );
};

// Home Page Component
const HomePage = () => {
  const { state } = useApp();

  return (
    <div className={`${state.sidebarOpen ? 'ml-60' : ''} transition-all duration-200`}>
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {state.videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Search Results Page
const SearchPage = () => {
  const { state } = useApp();
  const searchParams = new URLSearchParams(window.location.search);
  const query = searchParams.get('q');

  return (
    <div className={`${state.sidebarOpen ? 'ml-60' : ''} transition-all duration-200`}>
      <div className="p-6">
        <h2 className="text-lg font-medium mb-4">Search results for "{query}"</h2>
        <div className="space-y-4">
          {state.searchResults.length > 0 ? (
            state.searchResults.map(video => (
              <VideoCard key={video.id} video={video} layout="list" />
            ))
          ) : (
            <p className="text-gray-600">No results found</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Video Watch Page
const WatchPage = () => {
  const { id } = useParams();
  const { state, dispatch } = useApp();
  const video = state.videos.find(v => v.id === parseInt(id));

  if (!video) {
    return <div className="p-6">Video not found</div>;
  }

  const handleLike = () => {
    dispatch({ type: 'LIKE_VIDEO', payload: video.id });
  };

  const handleDislike = () => {
    dispatch({ type: 'DISLIKE_VIDEO', payload: video.id });
  };

  const relatedVideos = state.videos.filter(v => v.id !== video.id).slice(0, 10);

  return (
    <div className={`${state.sidebarOpen ? 'ml-60' : ''} transition-all duration-200`}>
      <div className="flex gap-6 p-6">
        {/* Main Video Section */}
        <div className="flex-1">
          <div className="aspect-video bg-black rounded-lg mb-4 flex items-center justify-center">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <h1 className="text-xl font-semibold mb-4">{video.title}</h1>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
              <div>
                <p className="font-medium">{video.channel}</p>
                <p className="text-sm text-gray-600">{video.subscribers} subscribers</p>
              </div>
              <button className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700">
                Subscribe
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex bg-gray-100 rounded-full">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-l-full hover:bg-gray-200 ${
                    video.userLiked ? 'text-blue-600' : ''
                  }`}
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span>{video.likes.toLocaleString()}</span>
                </button>
                <button
                  onClick={handleDislike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-r-full hover:bg-gray-200 border-l ${
                    video.userDisliked ? 'text-red-600' : ''
                  }`}
                >
                  <ThumbsDown className="w-5 h-5" />
                  <span>{video.dislikes.toLocaleString()}</span>
                </button>
              </div>

              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
                <Share className="w-5 h-5" />
                <span>Share</span>
              </button>

              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
                <Download className="w-5 h-5" />
                <span>Download</span>
              </button>

              <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-sm font-medium mb-2">{video.views} views • {video.uploadTime}</p>
            <p className="text-sm">{video.description}</p>
          </div>
        </div>

        {/* Sidebar with related videos */}
        <div className="w-96">
          <h3 className="font-medium mb-4">Related Videos</h3>
          <div className="space-y-3">
            {relatedVideos.map(relatedVideo => (
              <VideoCard key={relatedVideo.id} video={relatedVideo} layout="list" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Trending Page
const TrendingPage = () => {
  const { state } = useApp();
  const trendingVideos = [...state.videos].sort((a, b) => 
    parseInt(b.views.replace(/[^\d]/g, '')) - parseInt(a.views.replace(/[^\d]/g, ''))
  );

  return (
    <div className={`${state.sidebarOpen ? 'ml-60' : ''} transition-all duration-200`}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Trending</h1>
        <div className="space-y-4">
          {trendingVideos.map(video => (
            <VideoCard key={video.id} video={video} layout="list" />
          ))}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/watch/:id" element={<WatchPage />} />
                <Route path="/trending" element={<TrendingPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;