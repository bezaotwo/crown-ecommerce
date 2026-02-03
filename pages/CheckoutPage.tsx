import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Check, CreditCard, MapPin, Truck, ChevronRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const { cartItems, cartTotal, clearCart, user } = useShop();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Form States
  const [address, setAddress] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ').slice(1).join(' ') || '',
    phone: '',
    city: '',
    district: '',
    fullAddress: '',
  });

  const [payment, setPayment] = useState({
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  if (cartItems.length === 0 && currentStep !== 3) {
    return (
        <div className="container mx-auto px-4 py-20 text-center animate-in fade-in">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={40} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-serif text-burgundy-900 mb-4">Sepetiniz Boş</h2>
            <p className="text-gray-500 mb-8">Ödeme işlemine devam etmek için sepetinize ürün eklemelisiniz.</p>
            <Link to="/" className="inline-block bg-burgundy-900 text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-colors">
                Alışverişe Başla
            </Link>
        </div>
    );
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(address.firstName && address.lastName && address.phone && address.city && address.fullAddress) {
        setCurrentStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(payment.cardNumber && payment.cvv && payment.expiryDate && payment.cardHolder) {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setOrderNumber(`MDV-${Math.floor(Math.random() * 1000000)}`);
            clearCart();
            setCurrentStep(3);
            window.scrollTo(0, 0);
        }, 2000);
    }
  };

  // Helper to format card input (basic)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value.replace(/\D/g, '').slice(0, 16);
      setPayment({...payment, cardNumber: val});
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-in fade-in duration-500 min-h-screen bg-beige-50/50">
      
      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
            
            {/* Step 1 Indicator */}
            <div className={`flex flex-col items-center gap-2 bg-beige-50/50 px-2 ${currentStep >= 1 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${currentStep >= 1 ? 'bg-burgundy-900 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {currentStep > 1 ? <Check size={20} /> : '1'}
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= 1 ? 'text-burgundy-900' : 'text-gray-400'}`}>Adres</span>
            </div>

            {/* Step 2 Indicator */}
            <div className={`flex flex-col items-center gap-2 bg-beige-50/50 px-2 ${currentStep >= 2 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${currentStep >= 2 ? 'bg-burgundy-900 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {currentStep > 2 ? <Check size={20} /> : '2'}
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= 2 ? 'text-burgundy-900' : 'text-gray-400'}`}>Ödeme</span>
            </div>

            {/* Step 3 Indicator */}
            <div className={`flex flex-col items-center gap-2 bg-beige-50/50 px-2 ${currentStep >= 3 ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${currentStep === 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    3
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep === 3 ? 'text-green-600' : 'text-gray-400'}`}>Onay</span>
            </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-6xl mx-auto">
        
        {/* Left Column: Content Forms */}
        <div className="flex-1">
            
            {/* STEP 1: ADDRESS */}
            {currentStep === 1 && (
                <div className="bg-white p-6 md:p-8 shadow-md rounded-sm animate-in slide-in-from-left-4 duration-300">
                    <h2 className="text-xl font-serif text-burgundy-900 font-bold mb-6 flex items-center gap-2">
                        <MapPin size={24} />
                        Teslimat Adresi
                    </h2>
                    <form onSubmit={handleAddressSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Ad</label>
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white"
                                    value={address.firstName}
                                    onChange={e => setAddress({...address, firstName: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Soyad</label>
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white"
                                    value={address.lastName}
                                    onChange={e => setAddress({...address, lastName: e.target.value})}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Telefon</label>
                                <input 
                                    type="tel" 
                                    required 
                                    placeholder="+90 5XX ..."
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white"
                                    value={address.phone}
                                    onChange={e => setAddress({...address, phone: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Şehir</label>
                                <select 
                                    required 
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white"
                                    value={address.city}
                                    onChange={e => setAddress({...address, city: e.target.value})}
                                >
                                    <option value="">Seçiniz</option>
                                    <option value="İstanbul">İstanbul</option>
                                    <option value="Ankara">Ankara</option>
                                    <option value="İzmir">İzmir</option>
                                    <option value="Bursa">Bursa</option>
                                    <option value="Antalya">Antalya</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Açık Adres</label>
                            <textarea 
                                required 
                                rows={3}
                                className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none bg-white"
                                placeholder="Mahalle, Cadde, Sokak, Apartman No, Daire No vb."
                                value={address.fullAddress}
                                onChange={e => setAddress({...address, fullAddress: e.target.value})}
                            ></textarea>
                        </div>
                        
                        <div className="pt-4">
                            <button type="submit" className="w-full btn-primary-deep-maroon py-4 font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                                <span>Ödemeye Geç</span>
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* STEP 2: PAYMENT */}
            {currentStep === 2 && (
                <div className="bg-white p-6 md:p-8 shadow-md rounded-sm animate-in slide-in-from-right-4 duration-300">
                    <button 
                        onClick={() => setCurrentStep(1)}
                        className="text-xs text-gray-500 hover:text-burgundy-900 mb-4 flex items-center gap-1"
                    >
                        &larr; Adres Bilgilerine Dön
                    </button>
                    <h2 className="text-xl font-serif text-burgundy-900 font-bold mb-6 flex items-center gap-2">
                        <CreditCard size={24} />
                        Ödeme Yöntemi
                    </h2>
                    
                    <div className="bg-beige-50 p-4 border border-beige-200 mb-6 rounded-sm flex items-start gap-3">
                        <ShieldCheck className="text-burgundy-900 flex-shrink-0" />
                        <p className="text-sm text-gray-600">Ödemeleriniz 256-bit SSL sertifikası ile korunmaktadır. Kart bilgileriniz saklanmaz.</p>
                    </div>

                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Kart Üzerindeki İsim</label>
                            <input 
                                type="text" 
                                required 
                                className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none uppercase bg-white"
                                placeholder="AD SOYAD"
                                value={payment.cardHolder}
                                onChange={e => setPayment({...payment, cardHolder: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Kart Numarası</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    required 
                                    maxLength={16}
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none tracking-widest bg-white"
                                    placeholder="0000 0000 0000 0000"
                                    value={payment.cardNumber}
                                    onChange={handleCardNumberChange}
                                />
                                <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Son Kullanma (AA/YY)</label>
                                <input 
                                    type="text" 
                                    required 
                                    maxLength={5}
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none text-center bg-white"
                                    placeholder="AA/YY"
                                    value={payment.expiryDate}
                                    onChange={e => {
                                        let val = e.target.value.replace(/\D/g, '');
                                        if (val.length >= 2) val = val.slice(0,2) + '/' + val.slice(2,4);
                                        setPayment({...payment, expiryDate: val});
                                    }}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">CVV</label>
                                <input 
                                    type="text" 
                                    required 
                                    maxLength={3}
                                    className="w-full p-3 border border-gray-300 focus:border-burgundy-900 outline-none text-center bg-white"
                                    placeholder="123"
                                    value={payment.cvv}
                                    onChange={e => setPayment({...payment, cvv: e.target.value.replace(/\D/g, '')})}
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button 
                                type="submit" 
                                disabled={loading}
                                className={`w-full btn-primary-deep-maroon py-4 font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loading ? (
                                    <span>İşleniyor...</span>
                                ) : (
                                    <>
                                        <span>Siparişi Tamamla</span>
                                        <Check size={20} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* STEP 3: SUCCESS */}
            {currentStep === 3 && (
                <div className="bg-white p-8 md:p-12 shadow-md rounded-sm text-center animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} className="text-green-600" strokeWidth={3} />
                    </div>
                    <h2 className="text-3xl font-serif text-burgundy-900 font-bold mb-2">Teşekkürler!</h2>
                    <p className="text-gray-600 mb-6 text-lg">Siparişiniz başarıyla alındı.</p>
                    
                    <div className="bg-beige-50 p-6 rounded-sm inline-block w-full max-w-md border border-beige-200 mb-8">
                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Sipariş Numarası</p>
                        <p className="text-2xl font-bold text-burgundy-900 tracking-wider">{orderNumber}</p>
                    </div>

                    <p className="text-sm text-gray-500 mb-8 max-w-lg mx-auto">
                        Sipariş detayları e-posta adresinize gönderildi. Siparişiniz kargoya verildiğinde tekrar bilgilendirileceksiniz.
                    </p>

                    <Link to="/" className="inline-block bg-burgundy-900 text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-colors">
                        Alışverişe Devam Et
                    </Link>
                </div>
            )}
        </div>

        {/* Right Column: Order Summary */}
        {currentStep !== 3 && (
            <div className="w-full lg:w-[400px]">
                <div className="bg-white p-6 shadow-md rounded-sm sticky top-24">
                    <h3 className="font-serif text-lg text-burgundy-900 font-bold mb-6 pb-4 border-b border-gray-100">Sipariş Özeti</h3>
                    
                    <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex gap-3">
                                <div className="w-16 h-20 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</h4>
                                    <p className="text-xs text-gray-500 my-1">{item.brand}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-500">Adet: {item.quantity}</span>
                                        <span className="text-sm font-bold text-burgundy-900">{(item.price * item.quantity).toLocaleString('tr-TR')} {item.currency}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-3 pt-4 border-t border-gray-100 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Ara Toplam</span>
                            <span>{cartTotal.toLocaleString('tr-TR')} TL</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Kargo</span>
                            <span className="text-green-600 font-medium">Ücretsiz</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold text-burgundy-900 pt-4 border-t border-gray-100">
                            <span>Toplam</span>
                            <span>{cartTotal.toLocaleString('tr-TR')} TL</span>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-sm">
                        <Truck size={16} />
                        <span>Tahmini Teslimat: 3-5 İş Günü</span>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;