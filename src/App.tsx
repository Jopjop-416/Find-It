import React, { useState } from 'react';
import { Search, Plus, Bell, Home, FileText, Camera, Contact, Menu, X } from 'lucide-react';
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
import { ImageWithFallback } from './components/sigma/ImageWithFallback';
import foundItLogo from 'figma:asset/6e20ff767bc819bcb65b83fac10d99d01f0c4fd8.png';

const mockItemsData = [
    {
      id: 1,
      title: 'Dompet Coklat',
      description: 'Dompet kulit warna coklat berisi KTM dan uang tunai',
      category: 'Dompet',
      type: 'lost',
      location: 'Perpustakaan Pusat',
      date: '2024-09-23',
      contact: 'ahmad@student.umm.ac.id',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1661353559006-402f30f9e2a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3N0JTIwcGhvbmUlMjB3YWxsZXQlMjBrZXlzfGVufDF8fHx8MTc1ODY5MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      title: 'iPhone 12 Pro',
      description: 'iPhone warna biru dengan casing hitam',
      category: 'Elektronik',
      type: 'found',
      location: 'Kantin Fakultas Teknik',
      date: '2024-09-22',
      contact: 'security@umm.ac.id',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1661353559006-402f30f9e2a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3N0JTIwcGhvbmUlMjB3YWxsZXQlMjBrZXlzfGVufDF8fHx8MTc1ODY5MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      title: 'Tas Ransel Hitam',
      description: 'Tas ransel merk Eiger warna hitam berisi buku dan alat tulis',
      category: 'Tas',
      type: 'lost',
      location: 'Ruang Kelas A203',
      date: '2024-09-21',
      contact: 'sari@student.umm.ac.id',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1515590573546-cd05dc8557c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYmFja3BhY2slMjBib29rc3xlbnwxfHx8fDE3NTg2OTAwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      title: 'Kunci Motor Yamaha',
      description: 'Kunci motor dengan gantungan boneka',
      category: 'Kunci',
      type: 'found',
      location: 'Parkiran Gedung B',
      date: '2024-09-20',
      contact: 'security@umm.ac.id',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1661353559006-402f30f9e2a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3N0JTIwcGhvbmUlMjB3YWxsZXQlMjBrZXlzfGVufDF8fHx8MTc1ODY5MDA0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 5,
      title: 'Laptop Asus ROG',
      description: 'Laptop gaming Asus ROG warna hitam merah',
      category: 'Elektronik',
      type: 'lost',
      location: 'Lab Komputer',
      date: '2024-09-18',
      contact: 'budi@student.umm.ac.id',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGdyYXklMjBzaWx2ZXJ8ZW58MXx8fHwxNzcyOTc1MDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 6,
      title: 'Tumbler Biru',
      description: 'Tumbler warna biru merk Tupperware',
      category: 'Lainnya',
      type: 'found',
      location: 'Taman Kampus',
      date: '2024-09-19',
      contact: 'security@umm.ac.id',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1760546607676-76c2bd048112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwdHVwcGVyd2FyZSUyMHdhdGVyJTIwYm90dGxlfGVufDF8fHx8MTc3Mjk3NTA2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 7,
      title: 'KTM (Kartu Mahasiswa)',
      description: 'Kartu Tanda Mahasiswa atas nama Rani Permata Sari',
      category: 'Kartu Identitas',
      type: 'lost',
      location: 'Parkiran Motor',
      date: '2024-09-20',
      contact: 'mahasiswa@student.umm.ac.id',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1680264370818-659352fa16f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaWQlMjBjYXJkJTIwdW5pdmVyc2l0eXxlbnwxfHx8fDE3NzI5NzUwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 8,
      title: 'Headset Sony',
      description: 'Headset hitam merk Sony WH-1000XM4',
      category: 'Elektronik',
      type: 'found',
      location: 'Ruang Kelas B102',
      date: '2024-09-22',
      contact: 'security@umm.ac.id',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1614860243518-c12eb2fdf66c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb255JTIwYmxhY2slMjBoZWFkc2V0JTIwaGVhZHBob25lc3xlbnwxfHx8fDE3NzI5NzUwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
  ];

const mockNotifications = [
  {
    id: 1,
    message: 'Barang yang sesuai dengan laporan Anda ditemukan: iPhone 14 Pro',
    type: 'match',
    date: '2024-09-23',
    read: false
  },
  {
    id: 2,
    message: 'Laporan kehilangan Anda telah diverifikasi oleh admin',
    type: 'verification',
    date: '2024-09-22',
    read: true
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [items, setItems] = useState(mockItemsData);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const addItem = (newItem: any) => {
    const item = {
      ...newItem,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: newItem.type === 'lost' ? 'active' : 'available'
    };
    setItems([item, ...items]);
    
    // Add notification for successful submission
    const notification = {
      id: Date.now(),
      message: `Laporan ${newItem.type === 'lost' ? 'kehilangan' : 'penemuan'} berhasil disubmit`,
      type: 'success',
      date: new Date().toISOString().split('T')[0],
      read: false
    };
    setNotifications([notification, ...notifications]);
  };

  const updateItemStatus = (id: number, status: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, status } : item
    ));
  };

  const markNotificationAsRead = (id: number) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'report-lost', label: 'Lapor Hilang', icon: FileText },
    { id: 'report-found', label: 'Lapor Temuan', icon: Plus },
    { id: 'gallery', label: 'Galeri Barang', icon: Camera },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, badge: unreadCount },
    { id: 'contact', label: 'Kontak', icon: Contact }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <img
                src={foundItLogo}
                alt="Found It Logo"
                className="h-6 w-auto object-contain"
              />
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentView === item.id ? "default" : "ghost"}
                    onClick={() => setCurrentView(item.id)}
                    className="relative text-xs"
                  >
                    <Icon className="w-3 h-3 mr-1" />
                    {item.label}
                    {item.badge && item.badge > 0 && (
                      <Badge variant="destructive" className="ml-px rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentView === item.id ? "default" : "ghost"}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start relative text-xs"
                  >
                    <Icon className="w-3 h-3 mr-1" />
                    {item.label}
                    {item.badge && item.badge > 0 && (
                      <Badge variant="destructive" className="ml-auto rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <Dashboard items={items} onNavigate={setCurrentView} onUpdateStatus={updateItemStatus} />
        )}
        
        {currentView === 'report-lost' && (
          <ReportLostForm onSubmit={addItem} />
        )}
        
        {currentView === 'report-found' && (
          <ReportFoundForm onSubmit={addItem} />
        )}
        
        {currentView === 'gallery' && (
          <ItemGallery items={items} onUpdateStatus={updateItemStatus} />
        )}
        
        {currentView === 'notifications' && (
          <NotificationCenter 
            notifications={notifications} 
            onMarkAsRead={markNotificationAsRead}
          />
        )}
        
        {currentView === 'contact' && (
          <ContactInfo />
        )}
      </main>
    </div>
  );
}