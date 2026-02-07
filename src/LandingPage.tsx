import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart3,
    Activity,
    Bot,
    ArrowRight,
    CheckCircle2,
    School,
    BookOpen,
    Users,
    TrendingUp,
    Menu,
    X,
    Play
} from 'lucide-react';

const LandingPage = () => {
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#09090B] text-white selection:bg-violet-500 selection:text-white overflow-x-hidden font-sans">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-40 bg-[#09090B]/80 backdrop-blur-md border-b border-white/10">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center">
                            <span className="font-bold text-white text-lg">S</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight">StudyFlow</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Özellikler</a>
                        <a href="#showcase" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Çözümler</a>
                        <a href="#target" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Kimler İçin?</a>
                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScnWOqOeGJLErVxYNXZsnUgsOK-GrmoDdSUiIibXVl9OAvmFg/viewform?usp=header"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-violet-900/20"
                        >
                            Ücretsiz Demo
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-400 hover:text-white"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-20 w-full bg-[#09090B] border-b border-white/10 p-6 flex flex-col gap-4">
                        <a href="#features" className="text-gray-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>Özellikler</a>
                        <a href="#showcase" className="text-gray-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>Çözümler</a>
                        <a href="#target" className="text-gray-400 hover:text-white" onClick={() => setIsMenuOpen(false)}>Kimler İçin?</a>
                        <div className="flex flex-col gap-3 mt-4">
                            <a
                                href="https://docs.google.com/forms/d/e/1FAIpQLScnWOqOeGJLErVxYNXZsnUgsOK-GrmoDdSUiIibXVl9OAvmFg/viewform?usp=header"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-violet-600 py-3 rounded-xl font-medium text-center"
                            >
                                Ücretsiz Demo Al
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] -z-10" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] -z-10" />

                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto"
                    >
                        <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                            Eğitim Kurumunuzu <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">Modern Yönetim</span> Gücüyle Geleceğe Hazırlayın.
                        </motion.h1>

                        <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Eski usul yönetimden sıkıldınız mı? Öğrenci takibi, performans analizleri ve yapay zeka destekli içerik üretimi tek bir panelde. StudyFlow ile dershanenizin verimliliğini <span className="text-white font-semibold">%40 artırın</span>.
                        </motion.p>

                        <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                            <a
                                href="https://docs.google.com/forms/d/e/1FAIpQLScnWOqOeGJLErVxYNXZsnUgsOK-GrmoDdSUiIibXVl9OAvmFg/viewform?usp=header"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto h-12 px-8 rounded-full bg-white text-black font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group"
                            >
                                Hemen Demo Başlatın
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <button
                                onClick={() => setIsVideoModalOpen(true)}
                                className="w-full sm:w-auto h-12 px-8 rounded-full bg-transparent border border-white/20 text-white font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 group"
                            >
                                <Play size={18} className="fill-current text-white/70" />
                                Demoyu İzle
                            </button>
                        </motion.div>

                        {/* Dashboard Visual Area */}
                        <motion.div
                            variants={fadeIn}
                            className="relative mx-auto max-w-5xl rounded-xl bg-gray-900/50 p-2 ring-1 ring-white/10 backdrop-blur-sm"
                        >
                            <div className="aspect-[16/9] rounded-lg bg-gray-800 overflow-hidden border border-white/5 relative group">
                                {/* GÖRSEL ALANI: dashboard-main.jpg */}
                                <img
                                    src="/dashboard-main.jpg"
                                    alt="StudyFlow Müdür Paneli"
                                    className="w-full h-full object-contain bg-[#09090B] transition-transform duration-700 group-hover:scale-[1.01]"
                                    onError={(e) => {
                                        // Fallback if image not found
                                        (e.target as HTMLImageElement).style.display = 'none';
                                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                    }}
                                />

                                {/* Fallback Placeholder (Resim yoksa görünür) */}
                                <div className="hidden absolute inset-0 flex items-center justify-center text-gray-600 bg-gradient-to-br from-gray-800 to-gray-900">
                                    <div className="text-center">
                                        <Activity size={64} className="mx-auto mb-4 opacity-20" />
                                        <p className="font-medium tracking-widest text-sm uppercase opacity-40">Görsel Yüklenemedi</p>
                                        <p className="text-xs text-gray-500 mt-2">Lütfen '/dashboard-main.jpg' dosyasını kontrol edin.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats / Trusted By (Optional Filler) */}
            <div className="border-y border-white/5 bg-white/[0.02]">
                <div className="container mx-auto px-6 py-10">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Özel Okullar Derneği', 'Eğitim Vadisi', 'Gelecek Nesil', 'TechSchool', 'Modern Akademi'].map((brand, i) => (
                            <span key={i} className="text-lg font-bold text-white/40">{brand}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <section id="features" className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Neden StudyFlow?</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Modern eğitim kurumlarının ihtiyaç duyduğu tüm araçlar, tek bir akıllı platformda.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<TrendingUp className="text-violet-400" size={32} />}
                            title="Tam Hakimiyet & Analitik"
                            description="Sınıf yoğunluk haritaları, öğrenci aktiflik oranları ve atanan ödevlerin anlık takibi ile veriye dayalı kararlar alın."
                        />
                        <FeatureCard
                            icon={<Activity className="text-red-400" size={32} />}
                            title="Kritik Sınıf Uyarı Sistemi"
                            description="Hangi sınıfın durumu riskli? Renk kodlu (Yeşil/Sarı/Kırmızı) sağlık sistemi ile sorunları büyümeden tespit edin."
                        />
                        <FeatureCard
                            icon={<Bot className="text-blue-400" size={32} />}
                            title="Yapay Zeka Asistanı"
                            description="Öğrenciler için PDF analizi ve otomatik not çıkarma. Öğretmenler için saniyeler içinde zengin ders içerikleri."
                        />
                    </div>
                </div>
            </section>

            {/* App Showcase Sections */}
            <section id="showcase" className="py-24 bg-white/[0.02]">
                <div className="container mx-auto px-6">

                    {/* Feature 1 */}
                    <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 text-violet-400 font-medium bg-violet-400/10 px-3 py-1 rounded-full text-sm">
                                <BarChart3 size={16} />
                                <span>Yöneticiler İçin</span>
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold">Veriye Dayalı Yönetim Paneli</h3>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                Kurumunuzun tüm metrikleri parmaklarınızın ucunda. Hangi öğrenci desteğe ihtiyaç duyuyor, hangi öğretmen daha yüksek performans gösteriyor? Karmaşık Excel tablolarına veda edin.
                            </p>
                            <ul className="space-y-3">
                                {['Anlık Sınıf Performansı', 'Gelir/Gider Özeti', 'Öğretmen Verimlilik Raporları'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <CheckCircle2 size={20} className="text-green-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 to-blue-500/20 blur-3xl -z-10 rounded-full" />
                            <div className="bg-[#121217] border border-white/10 rounded-2xl p-2 shadow-2xl transition-transform duration-700 ease-out">
                                <div className="aspect-video bg-gray-800/10 rounded-xl overflow-hidden relative flex items-center justify-center">
                                    {/* GÖRSEL ALANI: dashboard-admin.jpg */}
                                    <img
                                        src="/dashboard-admin.jpg"
                                        alt="Yönetici Paneli"
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                        }}
                                    />
                                    <div className="hidden text-center p-4">
                                        <span className="text-gray-500 font-medium block">Yönetici Paneli Görseli Yok</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature 2 (Reversed) */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 text-blue-400 font-medium bg-blue-400/10 px-3 py-1 rounded-full text-sm">
                                <Bot size={16} />
                                <span>Öğrenciler İçin</span>
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold">Kişiselleştirilmiş AI Deneyimi</h3>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                Her öğrenci özeldir. Yapay zeka modülümüz, öğrencilerin eksiklerini belirler ve onlara özel çalışma programları, özet notlar ve soru setleri üretir.
                            </p>
                            <ul className="space-y-3">
                                {['Otomatik Ders Özetleri', 'Akıllı Sınav Hazırlığı', '7/24 Soru Çözüm Asistanı'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <CheckCircle2 size={20} className="text-green-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 relative">
                            <div className="absolute inset-0 bg-gradient-to-bl from-blue-600/20 to-violet-500/20 blur-3xl -z-10 rounded-full" />
                            <div className="bg-[#121217] border border-white/10 rounded-2xl p-2 shadow-2xl transition-transform duration-700 ease-out">
                                <div className="aspect-[4/3] bg-gray-800/10 rounded-xl overflow-hidden relative flex items-center justify-center">
                                    {/* GÖRSEL ALANI: student-mobile.jpg */}
                                    <img
                                        src="/student-mobile.jpg"
                                        alt="Öğrenci Mobil"
                                        className="w-full h-full object-contain rounded-xl relative z-10"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                        }}
                                    />
                                    <div className="hidden text-center p-4 z-0">
                                        <span className="text-gray-500 font-medium block">Öğrenci Mobil Görseli Yok</span>
                                    </div>
                                    {/* Decorative */}
                                    <div className="absolute right-4 top-10 w-32 h-32 bg-violet-500/20 rounded-full blur-xl animate-pulse -z-10" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Target Audience */}
            <section id="target" className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Kimler İçin?</h2>
                        <p className="text-gray-400">Butiğinden zincir şubesine kadar her ölçekteki eğitim kurumu için tasarlandı.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <TargetCard icon={<BookOpen />} title="Dershaneler" />
                        <TargetCard icon={<School />} title="Etüt Merkezleri" />
                        <TargetCard icon={<Users />} title="Özel Okullar" />
                        <TargetCard icon={<Activity />} title="Koçluk Ofisleri" />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <CTASection />

            {/* Footer */}
            <footer className="border-t border-white/10 py-12 bg-[#050507]">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded bg-violet-600 flex items-center justify-center font-bold text-xs">S</div>
                            <span className="font-bold text-lg tracking-tight">StudyFlow</span>
                        </div>
                        <div className="text-gray-500 text-sm">
                            &copy; 2024 StudyFlow Inc. Tüm hakları saklıdır.
                        </div>
                        <div className="flex gap-6">
                            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Gizlilik Politikası</a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Kullanım Şartları</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Video Modal */}
            <AnimatePresence>
                {isVideoModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
                        onClick={() => setIsVideoModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsVideoModalOpen(false)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
                            >
                                <X size={20} />
                            </button>

                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/WKVQh0Re9Dk?autoplay=1"
                                title="StudyFlow Demo Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- Sub Components ---

const CTASection = () => {
    return (
        <section id="demo" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-violet-600/5 pointer-events-none" />
            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-3xl mx-auto bg-white/[0.03] border border-white/10 p-12 md:p-16 rounded-[2.5rem] shadow-2xl backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Kurumunuzda <span className="text-violet-400">Yeni Bir Çağ</span> Başlatın</h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            Türkiye'nin en modern eğitim yönetim sistemi ile tanışmaya hazır mısınız?
                            Sadece 2 dakikada form doldurarak size özel demomuzu inceleyebilirsiniz.
                        </p>

                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLScnWOqOeGJLErVxYNXZsnUgsOK-GrmoDdSUiIibXVl9OAvmFg/viewform?usp=header"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold py-5 px-10 rounded-full text-lg shadow-xl shadow-violet-900/40 transition-all hover:scale-105 active:scale-95 group"
                        >
                            Şimdi Ücretsiz Demo İsteyin
                            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                        </a>

                        <p className="mt-8 text-sm text-gray-500 flex items-center justify-center gap-2">
                            <CheckCircle2 size={16} className="text-violet-500" />
                            Kredi kartı gerekmez, kurulum 24 saat içinde tamamlanır.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

// Helper Components
const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 hover:bg-white/[0.07] transition-all group">
        <div className="mb-4 bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-violet-300 transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
);

const TargetCard = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
    <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all text-center gap-4 group cursor-default">
        <div className="text-gray-400 group-hover:text-white transition-colors">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {React.cloneElement(icon as React.ReactElement<any>, { size: 32 })}
        </div>
        <span className="font-medium text-gray-300 group-hover:text-white transition-colors">{title}</span>
    </div>
);

export default LandingPage;
