import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Megaphone, Smartphone, User, LogOut, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const { user, login, logout } = useShop();

  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup Form States
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [agreements, setAgreements] = useState({
      membership: false,
      communication: false,
      kvkk: false
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(loginEmail && loginPassword) {
        login(loginEmail, 'Misafir Kullanıcı');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if(signupEmail && signupPassword && firstName) {
        login(signupEmail, `${firstName} ${lastName}`);
    }
  };

  if (user) {
    return (
        <div className="container mx-auto px-4 py-16 animate-in fade-in duration-500">
            <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-sm p-8 text-center border-t-4 border-burgundy-900">
                <div className="w-20 h-20 bg-beige-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <User size={40} className="text-burgundy-900" />
                </div>
                <h1 className="text-3xl font-serif text-burgundy-900 mb-2">Hoşgeldiniz, {user.name}</h1>
                <p className="text-gray-500 mb-8">{user.email}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <button className="p-4 border border-beige-200 hover:border-burgundy-900 transition-colors rounded-sm">
                        <span className="block font-bold text-burgundy-900">Siparişlerim</span>
                        <span className="text-xs text-gray-500">Sipariş geçmişini görüntüle</span>
                    </button>
                    <button className="p-4 border border-beige-200 hover:border-burgundy-900 transition-colors rounded-sm">
                         <span className="block font-bold text-burgundy-900">Adreslerim</span>
                         <span className="text-xs text-gray-500">Teslimat adreslerini yönet</span>
                    </button>
                    <button className="p-4 border border-beige-200 hover:border-burgundy-900 transition-colors rounded-sm">
                         <span className="block font-bold text-burgundy-900">Favorilerim</span>
                         <span className="text-xs text-gray-500">Beğendiğin ürünler</span>
                    </button>
                     <button className="p-4 border border-beige-200 hover:border-burgundy-900 transition-colors rounded-sm">
                         <span className="block font-bold text-burgundy-900">Kuponlarım</span>
                         <span className="text-xs text-gray-500">Sana özel fırsatlar</span>
                    </button>
                </div>

                <button 
                    onClick={logout}
                    className="flex items-center justify-center gap-2 mx-auto text-red-500 hover:text-red-700 font-medium"
                >
                    <LogOut size={18} />
                    <span>Çıkış Yap</span>
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row max-w-6xl mx-auto shadow-2xl rounded-sm overflow-hidden bg-white min-h-[600px]">
        
        {/* Left Side: Forms */}
        <div className="flex-1 p-8 md:p-12 lg:border-r border-beige-200">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
                <button 
                    onClick={() => setActiveTab('login')}
                    className={`flex-1 pb-4 text-center font-bold tracking-widest text-sm transition-colors relative ${activeTab === 'login' ? 'text-burgundy-900' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    GİRİŞ YAP
                    {activeTab === 'login' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-900"></span>}
                </button>
                <button 
                    onClick={() => setActiveTab('signup')}
                    className={`flex-1 pb-4 text-center font-bold tracking-widest text-sm transition-colors relative ${activeTab === 'signup' ? 'text-burgundy-900' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    ÜYE OL
                    {activeTab === 'signup' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-burgundy-900"></span>}
                </button>
            </div>

            {/* Login Form */}
            {activeTab === 'login' && (
                <form onSubmit={handleLogin} className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">E-posta Adresi</label>
                        <input 
                            type="email" 
                            required
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="w-full p-3 border border-gray-300 focus:border-burgundy-900 focus:ring-1 focus:ring-burgundy-900 outline-none transition-colors bg-white text-gray-900"
                            placeholder="ornek@email.com"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <label className="text-xs font-bold text-gray-500 uppercase">Şifre</label>
                             <a href="#" className="text-xs text-gray-400 hover:text-burgundy-900 underline">Şifremi Unuttum?</a>
                        </div>
                        <input 
                            type="password" 
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 focus:border-burgundy-900 focus:ring-1 focus:ring-burgundy-900 outline-none transition-colors bg-white text-gray-900"
                            placeholder="******"
                        />
                    </div>
                    <button 
                        type="submit"
                        className="w-full bg-burgundy-900 text-white font-bold py-4 uppercase tracking-widest hover:bg-burgundy-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                        Giriş Yap
                    </button>
                </form>
            )}

            {/* Signup Form */}
            {activeTab === 'signup' && (
                <form onSubmit={handleSignup} className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Ad</label>
                            <input 
                                type="text" 
                                required
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white text-gray-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Soyad</label>
                            <input 
                                type="text" 
                                required
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white text-gray-900"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">E-posta</label>
                        <input 
                            type="email" 
                            required
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white text-gray-900"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Şifre</label>
                        <input 
                            type="password" 
                            required
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white text-gray-900"
                        />
                    </div>
                    
                    <div className="space-y-3 mt-4">
                        <label className="flex items-start space-x-3 cursor-pointer">
                            <div className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 mt-0.5 ${agreements.membership ? 'bg-burgundy-900 border-burgundy-900' : 'border-gray-300'}`}>
                                {agreements.membership && <Check size={14} className="text-white" />}
                            </div>
                            <input type="checkbox" className="hidden" checked={agreements.membership} onChange={() => setAgreements(p => ({...p, membership: !p.membership}))} />
                            <span className="text-xs text-gray-600">
                                <span className="font-bold">Üyelik Sözleşmesi</span>'ni okudum ve onaylıyorum.
                            </span>
                        </label>
                         <label className="flex items-start space-x-3 cursor-pointer">
                            <div className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 mt-0.5 ${agreements.kvkk ? 'bg-burgundy-900 border-burgundy-900' : 'border-gray-300'}`}>
                                {agreements.kvkk && <Check size={14} className="text-white" />}
                            </div>
                            <input type="checkbox" className="hidden" checked={agreements.kvkk} onChange={() => setAgreements(p => ({...p, kvkk: !p.kvkk}))} />
                            <span className="text-xs text-gray-600">
                                Kişisel verilerimin <span className="font-bold">KVKK Aydınlatma Metni</span> kapsamında işlenmesini onaylıyorum.
                            </span>
                        </label>
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-burgundy-900 text-white font-bold py-4 uppercase tracking-widest hover:bg-burgundy-800 transition-all duration-300 mt-6 shadow-md"
                    >
                        Üye Ol
                    </button>
                </form>
            )}
        </div>

        {/* Right Side: Benefits Section */}
        <div className="w-full lg:w-[400px] bg-beige-100 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden">
            {/* Background pattern accent */}
            <div className="absolute top-0 right-0 p-20 bg-burgundy-900/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10">
                <h3 className="font-serif text-2xl text-burgundy-900 font-bold mb-8 leading-snug">
                   CROWN üyesi olarak birçok avantajın tadını çıkarın.
                </h3>
                
                <ul className="space-y-8">
                    <li className="flex gap-4 group">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-burgundy-900 shadow-sm group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                            <Megaphone size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-burgundy-900 text-sm mb-1">Öncelikli Haberler</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Kampanyalardan ve yeni sezon ürünlerinden ilk siz haberdar olun.
                            </p>
                        </div>
                    </li>
                     <li className="flex gap-4 group">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-burgundy-900 shadow-sm group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                            <Smartphone size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-burgundy-900 text-sm mb-1">Mobil Deneyim</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                CROWN mobil uygulamalarıyla alışveriş keyfine telefonunuzdan devam edin.
                            </p>
                        </div>
                    </li>
                </ul>

                <div className="mt-12 pt-8 border-t border-burgundy-900/10">
                    <p className="text-xs text-gray-500 text-center italic">
                        Lüks ve ayrıcalık dünyasının kapılarını aralayın.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;