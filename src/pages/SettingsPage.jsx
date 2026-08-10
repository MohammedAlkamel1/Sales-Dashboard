import { useState } from 'react';
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  Moon,
  Sun,
  Monitor,
  ChevronRight,
  Save,
  Check,
  Package,
} from 'lucide-react';
import { Layout } from '../components';
import { useTheme } from '../contexts/ThemeContext';
import { userProfile } from '../data/mockData';

const settingsSections = [
  {
    id: 'profile',
    title: 'Profile Settings',
    description: 'Manage your account information',
    icon: User,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Configure notification preferences',
    icon: Bell,
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Customize the dashboard look',
    icon: Palette,
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password and authentication',
    icon: Shield,
  },
  {
    id: 'language',
    title: 'Language & Region',
    description: 'Language and timezone settings',
    icon: Globe,
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description: 'Connect external services',
    icon: Mail,
  },
];

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('appearance');
  const [isSaving, setIsSaving] = useState(false);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-4 sticky top-24">
              <nav className="space-y-1">
                {settingsSections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl
                        transition-all duration-200 text-left
                        ${isActive
                          ? 'bg-primary text-white shadow-lg shadow-primary/25'
                          : 'hover:bg-muted text-foreground'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm ${isActive ? 'text-white' : ''}`}>
                          {section.title}
                        </p>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'rotate-90' : ''}`} />
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            {activeSection === 'appearance' && (
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
                  <p className="text-sm text-muted-foreground">
                    Customize how the dashboard looks on your device
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-foreground">Theme</label>
                  <div className="grid grid-cols-3 gap-4">
                    <button
                      onClick={() => setTheme('light')}
                      className={`
                        relative flex flex-col items-center gap-3 p-4 rounded-xl border-2
                        transition-all duration-200
                        ${theme === 'light'
                          ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                          : 'border-border hover:border-primary/50'
                        }
                      `}
                    >
                      <div className="w-12 h-12 rounded-xl bg-white border border-border flex items-center justify-center">
                        <Sun className="w-6 h-6 text-accent" />
                      </div>
                      <span className="text-sm font-medium text-foreground">Light</span>
                      {theme === 'light' && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>

                    <button
                      onClick={() => setTheme('dark')}
                      className={`
                        relative flex flex-col items-center gap-3 p-4 rounded-xl border-2
                        transition-all duration-200
                        ${theme === 'dark'
                          ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                          : 'border-border hover:border-primary/50'
                        }
                      `}
                    >
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                        <Moon className="w-6 h-6 text-slate-300" />
                      </div>
                      <span className="text-sm font-medium text-foreground">Dark</span>
                      {theme === 'dark' && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>

                    <button
                      onClick={() => setTheme('light')}
                      className={`
                        relative flex flex-col items-center gap-3 p-4 rounded-xl border-2
                        transition-all duration-200
                        ${theme === 'light'
                          ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                          : 'border-border hover:border-primary/50'
                        }
                      `}
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white to-slate-800 flex items-center justify-center">
                        <Monitor className="w-6 h-6 text-foreground" />
                      </div>
                      <span className="text-sm font-medium text-foreground">System</span>
                      {theme === 'light' && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex justify-end">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'profile' && (
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Profile Settings</h2>
                  <p className="text-sm text-muted-foreground">
                    Update your personal information
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-2xl font-bold">
                    {userProfile.avatar}
                  </div>
                  <div>
                    <button className="px-4 py-2 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">
                      Change Avatar
                    </button>
                    <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <input
                      type="text"
                      defaultValue={userProfile.name}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <input
                      type="email"
                      defaultValue={userProfile.email}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Role</label>
                    <input
                      type="text"
                      defaultValue={userProfile.role}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex justify-end">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
                  <p className="text-sm text-muted-foreground">
                    Choose what notifications you want to receive
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Email Notifications</p>
                        <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setEmailNotifications(!emailNotifications)}
                      className={`
                        relative w-12 h-6 rounded-full transition-colors
                        ${emailNotifications ? 'bg-primary' : 'bg-muted'}
                      `}
                    >
                      <div
                        className={`
                          absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm
                          transition-transform duration-200
                          ${emailNotifications ? 'translate-x-7' : 'translate-x-1'}
                        `}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Bell className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Push Notifications</p>
                        <p className="text-xs text-muted-foreground">Receive push notifications</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setPushNotifications(!pushNotifications)}
                      className={`
                        relative w-12 h-6 rounded-full transition-colors
                        ${pushNotifications ? 'bg-primary' : 'bg-muted'}
                      `}
                    >
                      <div
                        className={`
                          absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm
                          transition-transform duration-200
                          ${pushNotifications ? 'translate-x-7' : 'translate-x-1'}
                        `}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Order Updates</p>
                        <p className="text-xs text-muted-foreground">Get updates on order status</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setOrderUpdates(!orderUpdates)}
                      className={`
                        relative w-12 h-6 rounded-full transition-colors
                        ${orderUpdates ? 'bg-primary' : 'bg-muted'}
                      `}
                    >
                      <div
                        className={`
                          absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm
                          transition-transform duration-200
                          ${orderUpdates ? 'translate-x-7' : 'translate-x-1'}
                        `}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Marketing Emails</p>
                        <p className="text-xs text-muted-foreground">Receive promotional emails</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setMarketingEmails(!marketingEmails)}
                      className={`
                        relative w-12 h-6 rounded-full transition-colors
                        ${marketingEmails ? 'bg-primary' : 'bg-muted'}
                      `}
                    >
                      <div
                        className={`
                          absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm
                          transition-transform duration-200
                          ${marketingEmails ? 'translate-x-7' : 'translate-x-1'}
                        `}
                      />
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex justify-end">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {isSaving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {!['appearance', 'profile', 'notifications'].includes(activeSection) && (
              <div className="bg-card rounded-2xl border border-border p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
                  {(() => {
                    const section = settingsSections.find((s) => s.id === activeSection);
                    const Icon = section?.icon || User;
                    return <Icon className="w-8 h-8 text-muted-foreground" />;
                  })()}
                </div>
                <h3 className="text-lg font-semibold text-foreground">Coming Soon</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  This settings section is under development.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
