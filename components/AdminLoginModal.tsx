import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    if (username === 'admin' && password === 'admin') {
      localStorage.setItem('adminAuth', 'true');
      onLoginSuccess();
      setUsername('');
      setPassword('');
    } else {
      setError('Geçersiz kullanıcı adı veya şifre');
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-beige-50 rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-beige-100 px-8 py-6">
            <h2 className="font-serif text-2xl font-bold text-maroon-900">Admin Portal</h2>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-beige-100 rounded-lg transition-colors"
            >
              <X size={24} className="text-maroon-900" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-8">
            <div className="space-y-5">
              {/* Username Field */}
              <div>
                <label className="block text-sm font-semibold text-maroon-900 mb-2 uppercase tracking-wide">
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full px-4 py-3 border-2 border-beige-200 rounded-lg focus:outline-none focus:border-maroon-900 focus:ring-2 focus:ring-maroon-900/10 transition-all bg-white"
                  disabled={isLoading}
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold text-maroon-900 mb-2 uppercase tracking-wide">
                  Şifre
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border-2 border-beige-200 rounded-lg focus:outline-none focus:border-maroon-900 focus:ring-2 focus:ring-maroon-900/10 transition-all bg-white"
                  disabled={isLoading}
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded text-red-700 text-sm font-medium animate-pulse">
                  {error}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full mt-8 py-3 px-4 font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${
                isLoading 
                  ? 'bg-maroon-900/50 text-beige-50 cursor-not-allowed' 
                  : 'bg-maroon-900 text-beige-50 hover:bg-maroon-800 active:scale-95'
              }`}
            >
              {isLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
            </button>
          </form>

          {/* Footer Hint */}
          <div className="border-t border-beige-100 px-8 py-4 bg-beige-50/50 rounded-b-2xl">
            <p className="text-xs text-gray-600 text-center">
              💡 Demo: <span className="font-mono font-semibold">admin / admin</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginModal;
