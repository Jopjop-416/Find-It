import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input'; 

// Kita tambahkan prop 'defaultView' untuk menentukan form mana yang buka duluan
export const AuthPage = ({ onLogin, defaultView = 'login' }: { onLogin: () => void, defaultView?: 'login' | 'register' }) => {
  const [authView, setAuthView] = useState<'login' | 'register'>(defaultView);

  if (authView === 'login') {
    return (
      <div className="w-full flex items-center justify-center p-4 mt-10">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100">
          <h2 className="text-3xl font-bold mb-6 text-center">Masuk ke Akun</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Kampus</label>
              <Input type="email" placeholder="contoh@student.umm.ac.id" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button onClick={onLogin} className="w-full bg-orange-600 hover:bg-orange-700 text-white mt-4">
              Masuk
            </Button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Belum punya akun?{' '}
              <button onClick={() => setAuthView('register')} className="text-orange-600 font-semibold hover:underline">
                Daftar di sini
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (authView === 'register') {
    return (
      <div className="w-full flex items-center justify-center p-4 mt-10">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100">
          <h2 className="text-3xl font-bold mb-6 text-center">Daftar Akun Baru</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <Input type="text" placeholder="Nama Anda" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">NIM / NIK</label>
              <Input type="text" placeholder="Nomor Induk Anda" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Kampus</label>
              <Input type="email" placeholder="contoh@student.umm.ac.id" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button onClick={() => setAuthView('login')} className="w-full bg-black hover:bg-gray-900 text-white mt-4">
              Daftar Sekarang
            </Button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Sudah punya akun?{' '}
              <button onClick={() => setAuthView('login')} className="text-orange-600 font-semibold hover:underline">
                Login di sini
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};