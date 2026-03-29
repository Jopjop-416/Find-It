import { supabase } from '../lib/supabase';

export interface NotificationData {
  message: string;
  type: 'match' | 'verification' | 'success' | 'info';
  date: string;
  read: boolean;
}

// 1. Fungsi untuk mengambil semua notifikasi
export const fetchNotifications = async () => {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .order('id', { ascending: false }); // Urutkan dari yang terbaru

  if (error) throw error;
  return data;
};

// 2. Fungsi untuk mengubah status menjadi "Sudah Dibaca"
export const updateNotificationAsRead = async (id: number) => {
  const { data, error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', id)
    .select();

  if (error) throw error;
  return data;
};

// 3. Fungsi untuk menghapus notifikasi (karena di UI-mu ada tombol Trash/Sampah)
export const deleteNotification = async (id: number) => {
  const { data, error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', id)
    .select();

  if (error) throw error;
  return data;
};

// 4. Fungsi untuk membuat notifikasi baru (dipanggil saat ada barang baru disubmit)
export const createNotification = async (notification: NotificationData) => {
  const { data, error } = await supabase
    .from('notifications')
    .insert([notification])
    .select();

  if (error) throw error;
  return data;
};