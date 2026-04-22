import React, { useState, useEffect } from 'react';
import { Search, Plus, Bell, Home, FileText, Camera, Contact, Menu, X, LogIn, LogOut } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { Dashboard } from './components/Dashboard';
import { ReportLostForm } from './components/ReportLostForm';
import { ReportFoundForm } from './components/ReportFoundForm';
import { ItemGallery } from './components/ItemGallery';
import { ContactInfo } from './components/ContactInfo';
import { NotificationCenter } from './components/NotificationCenter';
import { AuthPage } from './components/AuthPage';
import { ImageWithFallback } from './components/sigma/ImageWithFallback';
import foundItLogo from 'figma:asset/6e20ff767bc819bcb65b83fac10d99d01f0c4fd8.png';
import { supabase } from './lib/supabase';
import { fetchNotifications, updateNotificationAsRead, createNotification, deleteNotification } from './services/notificationsServices';

const mockItemsData = [
  { id: 1, title: 'Dompet Coklat', description: 'Dompet kulit', category: 'Dompet', type: 'lost', location: 'Perpustakaan', date: '2024-09-23', contact: 'ahmad', status: 'active', image: 'https://placehold.co/400' },
];

const mockNotifications = [
  { id: 1, message: 'Barang ditemukan', type: 'match', date: '2024-09-23', read: false }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNavigate = (view: string) => {
    if (view === 'logout') {
      setIsLoggedIn(false);
      setCurrentView('dashboard');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Menerima sinyal dari Banner Asli di NewsCarousel
  useEffect(() => {
    const handleCustomLogin = () => handleNavigate('login');
    const handleCustomRegister = () => handleNavigate('register');
    
    window.addEventListener('go-login', handleCustomLogin);
    window.addEventListener('go-register', handleCustomRegister);
    
    return () => {
      window.removeEventListener('go-login', handleCustomLogin);
      window.removeEventListener('go-register', handleCustomRegister);
    };
  }, []);

  const addItem = async (newItem: any) => {
    if (!supabase) {
      const maxId = items.length > 0 ? Math.max(...items.map(item => item.id || 0)) : 0;
      const itemToInsert = { ...newItem, id: maxId + 1, date: new Date().toISOString().split('T')[0], status: newItem.type === 'lost' ? 'active' : 'available' };
      setItems([itemToInsert, ...items]);
      return;
    }
    const itemToInsert = { ...newItem, date: new Date().toISOString().split('T')[0], status: newItem.type === 'lost' ? 'active' : 'available' };
    try {
      const { data, error } = await supabase.from('items').insert([itemToInsert]).select();
      if (!error && data && data.length > 0) setItems(prev => [data[0], ...prev]);
    } catch (err) {}
  };

  const updateItemStatus = async (id: number, status: string) => {
    if (!supabase) return;
    try {
      const { error } = await supabase.from('items').update({ status }).eq('id', id);
      if (!error) setItems(items.map(item => item.id === id ? { ...item, status } : item));
    } catch (err) {}
  };

  const markNotificationAsRead = async (id: number) => {
    setNotifications(prev => prev.map(notif => notif.id === id ? { ...notif, read: true } : notif));
  };

  const deleteNotificationHandler = async (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  useEffect(() => {
    const fetchItems = async () => {
      setIsLoading(true);
      try {
        if (!supabase) return setItems(mockItemsData);
        const { data, error } = await supabase.from('items').select('*').order('id', { ascending: false });
        if (!error && data) setItems(data);
      } catch (err) {} finally { setIsLoading(false); }
    };
    fetchItems();
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const baseNavigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'report-lost', label: 'Lapor Hilang', icon: FileText },
    { id: 'report-found', label: 'Lapor Temuan', icon: Plus },
    { id: 'gallery', label: 'Galeri Barang', icon: Camera },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, badge: unreadCount > 0 ? unreadCount : undefined },
    { id: 'contact', label: 'Kontak', icon: Contact }
  ];

  // Menyisipkan "Login" atau "Logout" ke dalam daftar menu atas
  const navItems = isLoggedIn 
    ? [...baseNavigation, { id: 'logout', label: 'Logout', icon: LogOut }]
    : [...baseNavigation, { id: 'login', label: 'Login', icon: LogIn }];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <img src={foundItLogo} alt="Found It Logo" className="h-6 w-auto object-contain" />
            </div>
            
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button 
                    key={item.id} 
                    variant={currentView === item.id ? "default" : "ghost"} 
                    onClick={() => handleNavigate(item.id)} 
                    className={`relative text-xs ${item.id === 'login' ? 'text-orange-600 hover:text-orange-700' : ''} ${item.id === 'logout' ? 'text-red-600 hover:text-red-700' : ''}`}
                  >
                    <Icon className="w-3 h-3 mr-1" />
                    {item.label}
                    {item.badge && item.badge > 0 && <Badge variant="destructive" className="ml-px rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">{item.badge}</Badge>}
                  </Button>
                );
              })}
            </nav>

            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button 
                    key={item.id} 
                    variant={currentView === item.id ? "default" : "ghost"} 
                    onClick={() => { handleNavigate(item.id); setMobileMenuOpen(false); }} 
                    className={`w-full justify-start relative text-xs ${item.id === 'login' ? 'text-orange-600 hover:text-orange-700' : ''}`}
                  >
                    <Icon className="w-3 h-3 mr-1" />
                    {item.label}
                    {item.badge && item.badge > 0 && <Badge variant="destructive" className="ml-auto rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">{item.badge}</Badge>}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="rounded-md bg-red-100 border border-red-300 text-red-700 p-4"><strong>Error:</strong> {error}</div>
        </div>
      )}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && <Dashboard items={items} onNavigate={handleNavigate} onUpdateStatus={updateItemStatus} />}
        {currentView === 'report-lost' && <ReportLostForm onSubmit={addItem} />}
        {currentView === 'report-found' && <ReportFoundForm onSubmit={addItem} />}
        {currentView === 'gallery' && <ItemGallery items={items} onUpdateStatus={updateItemStatus} isLoading={isLoading} />}
        {currentView === 'notifications' && <NotificationCenter notifications={notifications} onMarkAsRead={markNotificationAsRead} onDelete={deleteNotificationHandler} />}
        {currentView === 'contact' && <ContactInfo />}

        {/* LOGIKA LOGIN (Otomatis muncul ketika Navbar Login atau Banner Asli diklik) */}
        {currentView === 'login' && <AuthPage defaultView="login" onLogin={() => { setIsLoggedIn(true); handleNavigate('dashboard'); }} />}
        {currentView === 'register' && <AuthPage defaultView="register" onLogin={() => { setIsLoggedIn(true); handleNavigate('dashboard'); }} />}
      </main>
    </div>
  );
}