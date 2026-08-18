import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MessageCircle, Phone, Mail, Send, CheckCircle, Sparkles, MapPin } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { restaurantInfo, language, getContactFormWhatsAppUrl } = useRestaurant();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert(language === 'ar' ? 'يرجى إدخال الاسم ورقم الهاتف' : 'Please enter your name and phone number');
      return;
    }

    const whatsappUrl = getContactFormWhatsAppUrl(
      formData.name,
      formData.phone,
      formData.email || 'N/A',
      formData.message || 'General Enquiry'
    );

    setSubmitted(true);
    // Open WhatsApp directly
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#141417] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'ar' ? 'تواصل معنا' : 'Contact & Enquiries'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {language === 'ar' ? 'يسعدنا تواصلكم دائماً' : 'Get in Touch'}
          </h2>

          <p className="text-zinc-400 text-base leading-relaxed">
            {language === 'ar'
              ? 'ملاحظات، استفسارات عن الطلبات الكبيرة والحفلات؟ راسلنا وسنقوم بالرد عليك في غضون دقائق عبر الواتساب.'
              : 'Feedback, catering enquiries or a big order? Drop us a message — we usually reply within minutes on WhatsApp.'}
          </p>
        </div>

        {/* 3 Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: WhatsApp */}
          <div className="bg-[#1A1A1E] border border-zinc-800/90 rounded-3xl p-6 sm:p-8 text-center space-y-4 hover:border-emerald-500/50 transition-all shadow-xl group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-950 border border-emerald-700/60 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 text-emerald-400 fill-current" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">WhatsApp</h3>
              <p className="text-sm text-zinc-400 font-mono font-bold text-emerald-400">
                {restaurantInfo.whatsappNumber}
              </p>
            </div>
            <a
              id="contact-card-whatsapp-btn"
              href={`https://wa.me/966510410245?text=${encodeURIComponent('Hi Broast Al Safa, I would like to enquire about your menu.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{language === 'ar' ? 'محادثة عبر الواتساب' : 'Chat on WhatsApp'}</span>
            </a>
          </div>

          {/* Card 2: Phone Call */}
          <div className="bg-[#1A1A1E] border border-zinc-800/90 rounded-3xl p-6 sm:p-8 text-center space-y-4 hover:border-amber-500/50 transition-all shadow-xl group">
            <div className="w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-700/60 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                {language === 'ar' ? 'الهاتف المباشر' : 'Call'}
              </h3>
              <p className="text-sm text-zinc-400 font-mono font-bold text-amber-400">
                {restaurantInfo.phone}
              </p>
            </div>
            <a
              id="contact-card-call-btn"
              href={`tel:${restaurantInfo.phone}`}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-sm border border-zinc-700 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{language === 'ar' ? 'اتصل بنا' : 'Call Us'}</span>
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="bg-[#1A1A1E] border border-zinc-800/90 rounded-3xl p-6 sm:p-8 text-center space-y-4 hover:border-red-500/50 transition-all shadow-xl group">
            <div className="w-14 h-14 rounded-2xl bg-red-950/80 border border-red-700/60 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </h3>
              <p className="text-sm text-zinc-400 font-mono break-all font-semibold">
                {restaurantInfo.email}
              </p>
            </div>
            <a
              id="contact-card-email-btn"
              href={`mailto:${restaurantInfo.email}`}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-sm border border-zinc-700 transition-colors"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span>{language === 'ar' ? 'إرسال بريد' : 'Send Email'}</span>
            </a>
          </div>

        </div>

        {/* WhatsApp Instant Contact Form */}
        <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative">
          <div className="text-center space-y-2 mb-8">
            <h3 className="text-2xl font-black text-white">
              {language === 'ar' ? 'نموذج التواصل السريع عبر الواتساب' : 'Quick WhatsApp Enquiry Form'}
            </h3>
            <p className="text-xs text-zinc-400">
              {language === 'ar'
                ? 'سيتم تحويل رسالتك مباشرة إلى محادثة واتساب مع إدارة مطعم بروستد الصفا.'
                : 'Your message will automatically generate and open in WhatsApp for immediate response.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
              </label>
              <input
                id="contact-form-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={language === 'ar' ? 'اسمك الكريم' : 'Your name'}
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-800/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                {language === 'ar' ? 'رقم الهاتف (السعودية +966) *' : 'Phone (+966 Saudi Arabia) *'}
              </label>
              <input
                id="contact-form-phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+966 5X XXX XXXX"
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-800/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                id="contact-form-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@email.com"
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-800/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                {language === 'ar' ? 'رسالتك أو تفاصيل الطلب *' : 'Message *'}
              </label>
              <textarea
                id="contact-form-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={language === 'ar' ? 'كيف يمكننا مساعدتك؟' : 'How can we help?'}
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-800/90 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              id="contact-form-submit-btn"
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-400 text-white font-extrabold text-base shadow-xl shadow-emerald-950/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Send className="w-5 h-5" />
              <span>{language === 'ar' ? 'إرسال الرسالة عبر الواتساب' : 'Send Message on WhatsApp'}</span>
            </button>
          </form>

          {submitted && (
            <div className="mt-4 p-3 bg-emerald-950/90 border border-emerald-700/60 rounded-xl text-emerald-300 text-xs text-center flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>{language === 'ar' ? 'جاري فتح تطبيق الواتساب لمتابعة طلبك...' : 'Opening WhatsApp to send your message...'}</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
