import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  User,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  Package,
  DollarSign,
  Check,
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { notifications, userProfile } from '../data/mockData';

export function Navbar({ onMenuClick, isSidebarOpen }) {
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchRef = useRef(null);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="h-16 px-4 flex items-center justify-between gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
          aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
        >
          {isSidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>

        <div ref={searchRef} className="relative flex-1 max-w-md">
          <div
            className={`
              flex items-center gap-3 px-4 py-2.5 rounded-xl
              bg-muted border border-transparent
              transition-all duration-200
              ${isSearchOpen
                ? 'border-primary shadow-lg shadow-primary/10'
                : 'hover:border-border'
              }
            `}
          >
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 rounded hover:bg-muted-foreground/20 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            )}
            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-background text-xs text-muted-foreground">
              <span className="text-[10px]">&#8984;</span>K
            </kbd>
          </div>

          {isSearchOpen && searchQuery && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card rounded-xl border border-border shadow-xl overflow-hidden animate-slideUp">
              <div className="p-4 text-sm text-muted-foreground">
                Searching for "{searchQuery}"...
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-muted transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          <div ref={notificationsRef} className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2.5 rounded-xl hover:bg-muted transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-accent text-[10px] font-bold text-white flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-card rounded-xl border border-border shadow-xl overflow-hidden animate-slideUp">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                  <p className="text-sm text-muted-foreground">{unreadNotifications} unread</p>
                </div>
                <div className="max-h-80 overflow-y-auto no-scrollbar">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`
                        flex items-start gap-3 p-4 hover:bg-muted transition-colors cursor-pointer
                        ${!notification.read ? 'bg-primary/5' : ''}
                      `}
                    >
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                        ${notification.type === 'order' ? 'bg-primary/10' : ''}
                        ${notification.type === 'alert' ? 'bg-accent/10' : ''}
                        ${notification.type === 'payment' ? 'bg-success/10' : ''}
                        ${notification.type === 'info' ? 'bg-secondary/10' : ''}
                      `}>
                        {notification.type === 'order' && <Package className="w-5 h-5 text-primary" />}
                        {notification.type === 'alert' && <TrendingDown className="w-5 h-5 text-accent" />}
                        {notification.type === 'payment' && <DollarSign className="w-5 h-5 text-success" />}
                        {notification.type === 'info' && <Check className="w-5 h-5 text-secondary" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{notification.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                      )}
                    </div>
                  ))}
                </div>
                <Link
                  to="/notifications"
                  className="block p-4 text-center text-sm font-medium text-primary hover:bg-muted transition-colors"
                  onClick={() => setIsNotificationsOpen(false)}
                >
                  View all notifications
                </Link>
              </div>
            )}
          </div>

          <div ref={profileRef} className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-muted transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-semibold text-sm">
                {userProfile.avatar}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-foreground">{userProfile.name}</p>
                <p className="text-xs text-muted-foreground">{userProfile.role}</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-card rounded-xl border border-border shadow-xl overflow-hidden animate-slideUp">
                <div className="p-4 border-b border-border">
                  <p className="font-medium text-foreground">{userProfile.name}</p>
                  <p className="text-sm text-muted-foreground">{userProfile.email}</p>
                </div>
                <div className="p-2">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">My Profile</span>
                  </Link>
                  <Link
                    to="/settings"
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Settings className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Settings</span>
                  </Link>
                </div>
                <div className="p-2 border-t border-border">
                  <button
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-muted transition-colors w-full text-left text-danger"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
