import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Menu, X, Instagram, MapPin, Phone, Clock, Star } from 'lucide-react';
import './App.css';

// --- بيانات الترجمة (i18n Data) ---
const translations = {
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      gallery: 'المعرض',
      shop: 'المتجر',
      booking: 'احجز موعدك',
    },
    hero: {
      title: 'تجربة حلاقة استثنائية',
      subtitle: 'حيث يجتمع الفن بالرفاهية لتقديم الأفضل لك.',
    },
    about: {
        title: 'لسنا مجرد صالون حلاقة، بل وجهة للأناقة.',
        p1: 'في ADIBOOS COIFFURE، نؤمن بأن الحلاقة فن وليست مجرد خدمة. كل تفصيل في صالوننا، من الديكور الأنيق إلى كراسي الحلاقة المريحة، تم اختياره بعناية ليمنحك تجربة استرخاء ورفاهية متكاملة.',
        p2: 'فريقنا من الخبراء يستخدمون أفضل المنتجات وأحدث التقنيات ليضمنوا لك مظهراً يتجاوز توقعاتك.',
    },
    servicesPreview: {
        title: 'خدماتنا المميزة',
        s1_title: 'حلاقة شعر و ذقن',
        s1_desc: 'اجمع بين حلاقة الشعر وتحديد الذقن لمظهر متكامل وأنيق.',
        s2_title: 'حلاقة Vip',
        s2_desc: 'تجربة حلاقة فاخرة مع اهتمام بأدق التفاصيل لراحة لا مثيل لها.',
        s3_title: 'حلاقة عرسان',
        s3_desc: 'باقة متكاملة للعريس تشمل كل ما يحتاجه ليوم زفافه المميز.',
        more: 'اعرف المزيد',
    },
    pageHeaders: {
        services: { title: 'قائمة خدماتنا', subtitle: 'نقدم مجموعة متكاملة من الخدمات المصممة لراحتك وأناقتك.'},
        gallery: { title: 'معرض أعمالنا', subtitle: 'شاهد الحرفية في كل قصة شعر وتصميم لحية.'},
        booking: { title: 'تواصل معنا واحجز موعدك', subtitle: 'نحن في انتظارك لتقديم تجربة لا تُنسى.'},
    },
    servicesList: {
        s1: { title: 'حلاقة أطفال', price: '5 د.ت', description: 'قصة شعر ممتعة وسريعة مصممة خصيصاً للأطفال.' },
        s2: { title: 'حلاقة شعر', price: '7 د.ت', description: 'قصة شعر عصرية أو كلاسيكية تناسب أسلوبك.' },
        s3: { title: 'حلاقة ذقن', price: '3 د.ت', description: 'تحديد وتهذيب احترافي لشعر الذقن.' },
        s4: { title: 'حلاقة شعر و ذقن', price: '10 د.ت', description: 'باقة تجمع بين حلاقة الشعر وتحديد الذقن لمظهر متكامل.' },
        s5: { title: 'حلاقة Vip', price: '35 د.ت', description: 'تجربة فاخرة تشمل حلاقة الشعر والذقن مع عناية خاصة ومنتجات بريميوم.' },
        s6: { title: 'خدمات حلاقة متنقلة', price: '25 د.ت', description: 'تجربة ADIBOOS الفاخرة تأتيك إلى منزلك، مكتبك، أو أي مكان تفضله.' },
        s7: { title: 'حلاقة عرسان', price: '80 د.ت', description: 'بروتين + عناية بالبشرة + حلاقة شعر و ذقن + خدمات راقية.', special: true },
    },
    bookingForm: {
        title: 'املأ النموذج لطلب حجز',
        subtitle: 'هذا الطلب مبدئي وسنتصل بك لتأكيد الموعد النهائي.',
        name: 'الاسم الكامل',
        phone: 'رقم الهاتف',
        service: 'اختر الخدمة',
        select_placeholder: '-- الرجاء اختيار خدمة --',
        submit: 'إرسال طلب الحجز',
    },
    contactInfo: {
        title: 'معلومات التواصل',
        address_label: 'العنوان:',
        address_value: '9 Rue bechir saoud, Houmt Souk 4180, Tunisia',
        phone_label: 'الهاتف:',
        hours_label: 'ساعات العمل:',
        hours_value: 'كامل أيام الأسبوع إلا يوم الإربعاء، من 09:00 صباحاً إلى 10:00 مساءً',
    },
    shop: {
        p1_name: 'زيت اللحية الفاخر', p1_price: '65 د.ت',
        p2_name: 'شمع تصفيف الشعر (Matte Wax)', p2_price: '45 د.ت',
        p3_name: 'شامبو منشط للشعر', p3_price: '55 د.ت',
        availability: 'متوفر للشراء في الصالون',
    },
    footer: {
        about: 'تجربة حلاقة استثنائية تجمع بين الفن والرفاهية.',
        contact: 'تواصل معنا',
        follow: 'تابعنا',
        copyright: 'جميع الحقوق محفوظة.',
        developer_link: 'رابط موقع المبرمج الذي برمج الموقع',
    }
  },
  fr: {
    dir: 'ltr',
    nav: {
      home: 'Accueil',
      services: 'Nos Services',
      gallery: 'Galerie',
      shop: 'Boutique',
      booking: 'Réserver',
    },
    hero: {
      title: 'Une Expérience de Coiffure Exceptionnelle',
      subtitle: "Là où l'art rencontre le luxe pour vous offrir le meilleur.",
    },
    about: {
        title: "Plus qu'un salon, une destination d'élégance.",
        p1: "Chez ADIBOOS COIFFURE, nous croyons que la coiffure est un art, pas seulement un service. Chaque détail de notre salon, du décor élégant aux fauteuils confortables, a été soigneusement choisi pour vous offrir une expérience de détente et de luxe complète.",
        p2: "Notre équipe d'experts utilise les meilleurs produits et les dernières techniques pour vous garantir un look qui dépasse vos attentes.",
    },
    servicesPreview: {
        title: 'Nos Services Vedettes',
        s1_title: 'Coupe & Barbe',
        s1_desc: 'Combinez une coupe de cheveux et une taille de barbe pour un look complet et soigné.',
        s2_title: 'Coupe VIP',
        s2_desc: 'Une expérience de luxe avec une attention aux moindres détails pour un confort inégalé.',
        s3_title: 'Forfait Marié',
        s3_desc: "Un forfait complet pour le marié incluant tout ce dont il a besoin pour son jour spécial.",
        more: 'En savoir plus',
    },
    pageHeaders: {
        services: { title: 'Liste de Nos Services', subtitle: 'Nous offrons une gamme complète de services conçus pour votre confort et votre élégance.'},
        gallery: { title: 'Notre Galerie', subtitle: 'Découvrez le savoir-faire dans chaque coupe de cheveux et style de barbe.'},
        booking: { title: 'Contactez-nous et Réservez', subtitle: 'Nous vous attendons pour vous offrir une expérience inoubliable.'},
    },
    servicesList: {
        s1: { title: 'Coupe Enfant', price: '5 DT', description: 'Une coupe de cheveux amusante et rapide conçue spécialement pour les enfants.' },
        s2: { title: 'Coupe Homme', price: '7 DT', description: 'Une coupe de cheveux moderne ou classique qui correspond à votre style.' },
        s3: { title: 'Taille de Barbe', price: '3 DT', description: 'Définition et taille professionnelles de la barbe.' },
        s4: { title: 'Coupe & Barbe', price: '10 DT', description: 'Un forfait combinant coupe de cheveux et taille de barbe pour un look complet.' },
        s5: { title: 'Coupe VIP', price: '35 DT', description: 'Une expérience de luxe incluant coupe, barbe, soins spéciaux et produits premium.' },
        s6: { title: 'Service à Domicile', price: '25 DT', description: "L'expérience de luxe ADIBOOS livrée à votre domicile, bureau ou n'importe où." },
        s7: { title: 'Forfait Marié', price: '80 DT', description: 'Protéine + Soin du visage + Coupe & Barbe + Services haut de gamme.', special: true },
    },
    bookingForm: {
        title: 'Remplissez le formulaire pour réserver',
        subtitle: 'Ceci est une demande préliminaire. Nous vous appellerons pour confirmer le rendez-vous final.',
        name: 'Nom complet',
        phone: 'Numéro de téléphone',
        service: 'Choisissez un service',
        select_placeholder: '-- Veuillez choisir un service --',
        submit: 'Envoyer la demande',
    },
    contactInfo: {
        title: 'Informations de Contact',
        address_label: 'Adresse :',
        address_value: '9 Rue bechir saoud, Houmt Souk 4180, Tunisia',
        phone_label: 'Téléphone :',
        hours_label: 'Heures d\'ouverture :',
        hours_value: 'Toute la semaine sauf le Mercredi, de 09:00 à 22:00',
    },
    shop: {
        p1_name: 'Huile à Barbe de Luxe', p1_price: '65 DT',
        p2_name: 'Cire Coiffante (Matte Wax)', p2_price: '45 DT',
        p3_name: 'Shampooing Revitalisant', p3_price: '55 DT',
        availability: 'Disponible à l\'achat au salon',
    },
    footer: {
        about: 'Une expérience de coiffure exceptionnelle où l\'art rencontre le luxe.',
        contact: 'Contactez-nous',
        follow: 'Suivez-nous',
        copyright: 'Tous droits réservés.',
        developer_link: 'Lien vers le site du développeur',
    }
  },
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      services: 'Our Services',
      gallery: 'Gallery',
      shop: 'Shop',
      booking: 'Book Now',
    },
    hero: {
      title: 'An Exceptional Barber Experience',
      subtitle: 'Where art meets luxury to bring you the best.',
    },
    about: {
        title: "More than a salon, a destination for elegance.",
        p1: "At ADIBOOS COIFFURE, we believe that hairdressing is an art, not just a service. Every detail in our salon, from the elegant decor to the comfortable barber chairs, has been carefully selected to provide you with a complete experience of relaxation and luxury.",
        p2: "Our team of experts uses the best products and the latest techniques to ensure you a look that exceeds your expectations.",
    },
    servicesPreview: {
        title: 'Our Featured Services',
        s1_title: 'Haircut & Beard Trim',
        s1_desc: 'Combine a haircut and a beard trim for a complete and neat look.',
        s2_title: 'VIP Haircut',
        s2_desc: 'A luxury experience with attention to the smallest details for unparalleled comfort.',
        s3_title: 'Groom Package',
        s3_desc: "A complete package for the groom including everything he needs for his special day.",
    },
    pageHeaders: {
        services: { title: 'Our Services List', subtitle: 'We offer a full range of services designed for your comfort and elegance.'},
        gallery: { title: 'Our Gallery', subtitle: 'See the craftsmanship in every haircut and beard design.'},
        booking: { title: 'Contact Us & Book Now', subtitle: 'We are waiting to give you an unforgettable experience.'},
    },
    servicesList: {
        s1: { title: 'Kids Haircut', price: '5 TND', description: 'A fun and quick haircut designed especially for children.' },
        s2: { title: 'Men\'s Haircut', price: '7 TND', description: 'A modern or classic haircut that matches your style.' },
        s3: { title: 'Beard Trim', price: '3 TND', description: 'Professional beard trimming and shaping.' },
        s4: { title: 'Haircut & Beard Trim', price: '10 TND', description: 'A package combining a haircut and beard trim for a complete look.' },
        s5: { title: 'VIP Haircut', price: '35 TND', description: 'A luxury experience including haircut, beard trim, special care, and premium products.' },
        s6: { title: 'Mobile Barber Service', price: '25 TND', description: 'The ADIBOOS luxury experience delivered to your home, office, or anywhere you prefer.' },
        s7: { title: 'Groom Package', price: '80 TND', description: 'Protein + Skincare + Haircut & Beard Trim + High-end services.', special: true },
    },
    bookingForm: {
        title: 'Fill the form to request a booking',
        subtitle: 'This is a preliminary request. We will call you to confirm the final appointment.',
        name: 'Full Name',
        phone: 'Phone Number',
        service: 'Choose a service',
        select_placeholder: '-- Please choose a service --',
        submit: 'Send Booking Request',
    },
    contactInfo: {
        title: 'Contact Information',
        address_label: 'Address:',
        address_value: '9 Rue bechir saoud, Houmt Souk 4180, Tunisia',
        phone_label: 'Phone:',
        hours_label: 'Opening Hours:',
        hours_value: 'All week except Wednesday, from 09:00 AM to 10:00 PM',
    },
    shop: {
        p1_name: 'Luxury Beard Oil', p1_price: '65 TND',
        p2_name: 'Styling Wax (Matte)', p2_price: '45 TND',
        p3_name: 'Revitalizing Shampoo', p3_price: '55 TND',
        availability: 'Available for purchase at the salon',
    },
    footer: {
        about: 'An exceptional barber experience where art meets luxury.',
        contact: 'Contact Us',
        follow: 'Follow Us',
        copyright: 'All rights reserved.',
        developer_link: 'Developer Website Link',
    }
  },
};

// --- أيقونات SVG ---
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

// --- المكونات ---

const LanguageSwitcher = ({ language, setLanguage }) => (
    <div className="flex space-x-2">
        <Button 
            variant={language === 'ar' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => setLanguage('ar')}
            className="text-xs"
        >
            AR
        </Button>
        <Button 
            variant={language === 'fr' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => setLanguage('fr')}
            className="text-xs"
        >
            FR
        </Button>
        <Button 
            variant={language === 'en' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => setLanguage('en')}
            className="text-xs"
        >
            EN
        </Button>
    </div>
);

const Navbar = ({ setCurrentPage, language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[language].nav;

  const handleLinkClick = (page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleLinkClick('home')} 
              className="text-2xl font-bold text-amber-500 hover:text-amber-400 transition-colors"
            >
              ADIBOOS COIFFURE
            </button>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('services')}
              className="text-gray-300 hover:text-white"
            >
              {t.services}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('gallery')}
              className="text-gray-300 hover:text-white"
            >
              {t.gallery}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('shop')}
              className="text-gray-300 hover:text-white"
            >
              {t.shop}
            </Button>
            <Button 
              onClick={() => handleLinkClick('booking')}
              className="bg-amber-500 text-gray-900 hover:bg-amber-400 ml-4"
            >
              {t.booking}
            </Button>
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
          </nav>
          <div className="flex items-center md:hidden">
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-400 hover:text-white ml-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('home')}
              className="text-gray-300 hover:text-white w-full justify-start"
            >
              {t.home}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('services')}
              className="text-gray-300 hover:text-white w-full justify-start"
            >
              {t.services}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('gallery')}
              className="text-gray-300 hover:text-white w-full justify-start"
            >
              {t.gallery}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleLinkClick('shop')}
              className="text-gray-300 hover:text-white w-full justify-start"
            >
              {t.shop}
            </Button>
            <Button 
              onClick={() => handleLinkClick('booking')}
              className="bg-amber-500 text-gray-900 hover:bg-amber-400 w-full justify-start mt-2"
            >
              {t.booking}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

const HeroSection = ({ language }) => {
  const t = translations[language].hero;
  const dir = translations[language].dir;

  return (
    <section className={`relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-amber-900 ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 text-white text-center max-w-4xl mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 animate-fade-in">
          {t.title}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-200 animate-fade-in">
          {t.subtitle}
        </p>
        <Button 
          size="lg"
          className="bg-amber-500 text-gray-900 hover:bg-amber-400 px-8 py-3 text-lg font-bold transition-all duration-300 transform hover:scale-105 animate-fade-in"
        >
          {translations[language].nav.booking}
        </Button>
      </div>
    </section>
  );
};

const AboutSection = ({ language }) => {
    const t = translations[language].about;
    const dir = translations[language].dir;

    return (
        <section className={`py-16 bg-gray-900 text-gray-300 ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl sm:text-4xl font-bold text-amber-500 mb-6">
                            {t.title}
                        </h2>
                        <p className="text-lg leading-relaxed">
                            {t.p1}
                        </p>
                        <p className="text-lg leading-relaxed">
                            {t.p2}
                        </p>
                    </div>
                    <div className="relative">
                        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg p-1">
                            <div className="bg-gray-800 rounded-lg p-8 text-center">
                                <div className="text-4xl font-bold text-amber-500 mb-2">4.5</div>
                                <div className="flex justify-center mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-5 h-5 ${i < 4 ? 'text-amber-500 fill-current' : 'text-gray-400'}`} />
                                    ))}
                                </div>
                                <p className="text-gray-300">Customer Rating</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ServicesPreview = ({ language, setCurrentPage }) => {
    const t = translations[language].servicesPreview;
    const dir = translations[language].dir;

    const services = [
        { title: t.s1_title, desc: t.s1_desc },
        { title: t.s2_title, desc: t.s2_desc },
        { title: t.s3_title, desc: t.s3_desc }
    ];

    return (
        <section className={`py-16 bg-gray-800 text-gray-300 ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-amber-500 mb-12">
                    {t.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {services.map((service, index) => (
                        <Card key={index} className="bg-gray-900 border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
                            <CardHeader>
                                <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-300">{service.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <Button
                    onClick={() => setCurrentPage('services')}
                    size="lg"
                    className="bg-amber-500 text-gray-900 hover:bg-amber-400 px-8 py-3 text-lg font-bold transition-all duration-300 transform hover:scale-105"
                >
                    {t.more}
                </Button>
            </div>
        </section>
    );
};

const PageHeader = ({ title, subtitle, language }) => {
    const dir = translations[language].dir;
    return (
        <section className={`py-16 bg-gray-900 text-center ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-amber-500 mb-4">{title}</h1>
                <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">{subtitle}</p>
            </div>
        </section>
    );
};

const ServicesPage = ({ language }) => {
    const t = translations[language].servicesList;
    const pageHeader = translations[language].pageHeaders.services;
    const dir = translations[language].dir;

    const services = [
        t.s1, t.s2, t.s3, t.s4, t.s5, t.s6, t.s7
    ];

    return (
        <div className={`${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <PageHeader title={pageHeader.title} subtitle={pageHeader.subtitle} language={language} />
            <section className="py-16 bg-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <Card key={index} className="bg-gray-900 border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-xl text-amber-500">{service.title}</CardTitle>
                                        {service.special && (
                                            <Badge className="bg-blue-600 text-white">Special</Badge>
                                        )}
                                    </div>
                                    <CardDescription className="text-2xl font-bold text-white">{service.price}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-300">{service.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

const GalleryPage = ({ language }) => {
    const pageHeader = translations[language].pageHeaders.gallery;
    const dir = translations[language].dir;

    const images = [
        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800',
        'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800',
        'https://images.unsplash.com/photo-1622286346003-c8b4473f4c0c?w=800',
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800',
        'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=800',
    ];

    return (
        <div className={`${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <PageHeader title={pageHeader.title} subtitle={pageHeader.subtitle} language={language} />
            <section className="py-16 bg-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                        {images.map((src, index) => (
                            <div key={index} className="overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                                <img src={src} alt={`Gallery Image ${index + 1}`} className="w-full h-64 object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

const ShopPage = ({ language }) => {
    const t = translations[language].shop;
    const pageHeader = translations[language].pageHeaders.shop;
    const dir = translations[language].dir;

    const products = [
        { name: t.p1_name, price: t.p1_price, image: 'https://images.unsplash.com/photo-1564536920-8b7b3b7b3b7b?w=400' },
        { name: t.p2_name, price: t.p2_price, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400' },
        { name: t.p3_name, price: t.p3_price, image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400' },
    ];

    return (
        <div className={`${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <PageHeader title={pageHeader.title} subtitle={pageHeader.subtitle} language={language} />
            <section className="py-16 bg-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => (
                            <Card key={index} className="bg-gray-900 border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:scale-105">
                                <CardHeader className="p-0">
                                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-t-lg" />
                                </CardHeader>
                                <CardContent className="p-6 text-center">
                                    <CardTitle className="text-xl text-amber-500 mb-2">{product.name}</CardTitle>
                                    <CardDescription className="text-2xl font-bold text-white mb-4">{product.price}</CardDescription>
                                    <p className="text-gray-400">{t.availability}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

const BookingPage = ({ language }) => {
    const t = translations[language].bookingForm;
    const contact = translations[language].contactInfo;
    const pageHeader = translations[language].pageHeaders.booking;
    const services = translations[language].servicesList;
    const dir = translations[language].dir;

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
    });

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("https://3dhkilced895.manus.space/api/book", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message);
                setFormData({
                    name: '',
                    phone: '',
                    service: '',
                });
            } else {
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            alert('An error occurred while submitting your booking. Please try again later.');
        }
    };

    return (
        <div className={`${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <PageHeader title={pageHeader.title} subtitle={pageHeader.subtitle} language={language} />
            <section className="py-16 bg-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Booking Form */}
                        <Card className="bg-gray-900 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-2xl text-amber-500">{t.title}</CardTitle>
                                <CardDescription className="text-gray-400">{t.subtitle}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <Label htmlFor="name" className="text-gray-300">{t.name}</Label>
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            className="bg-gray-700 border-gray-600 text-white mt-2"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="phone" className="text-gray-300">{t.phone}</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => handleChange('phone', e.target.value)}
                                            className="bg-gray-700 border-gray-600 text-white mt-2"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="service" className="text-gray-300">{t.service}</Label>
                                        <Select onValueChange={(value) => handleChange('service', value)} required>
                                            <SelectTrigger className="bg-gray-700 border-gray-600 text-white mt-2">
                                                <SelectValue placeholder={t.select_placeholder} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Object.values(services).map((service, index) => (
                                                    <SelectItem key={index} value={service.title}>
                                                        {service.title} - {service.price}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full bg-amber-500 text-gray-900 hover:bg-amber-400"
                                        size="lg"
                                    >
                                        {t.submit}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Contact Info */}
                        <Card className="bg-gray-900 border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-2xl text-amber-500">{contact.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-start space-x-3">
                                    <MapPin className="w-5 h-5 text-amber-500 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-300">{contact.address_label}</p>
                                        <p className="text-gray-400">{contact.address_value}</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Phone className="w-5 h-5 text-amber-500 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-300">{contact.phone_label}</p>
                                        <p className="text-gray-400">+216 24 886 861</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Clock className="w-5 h-5 text-amber-500 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-300">{contact.hours_label}</p>
                                        <p className="text-gray-400">{contact.hours_value}</p>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <h3 className="text-lg font-bold text-gray-300 mb-3">{translations[language].footer.follow}</h3>
                                    <div className="flex space-x-4">
                                        <a 
                                            href="https://www.instagram.com/adib_350?igsh=aHFkbW04eG82cnBp" 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="text-gray-400 hover:text-amber-500 transition-colors"
                                        >
                                            <Instagram className="w-6 h-6" />
                                        </a>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

const Footer = ({ language }) => {
    const t = translations[language].footer;
    const contact = translations[language].contactInfo;
    const dir = translations[language].dir;

    return (
        <footer className={`bg-gray-900 text-gray-400 py-12 border-t border-gray-800 ${dir === 'rtl' ? 'rtl' : 'ltr'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-amber-500 mb-4">ADIBOOS COIFFURE</h3>
                        <p className="text-gray-300">{t.about}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">{t.contact}</h3>
                        <div className="space-y-2">
                            <p className="text-gray-300">{contact.address_value}</p>
                            <p className="text-gray-300">+216 24 886 861</p>
                            <p className="text-gray-300">contact@adibooscoiffure.com</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">{t.follow}</h3>
                        <div className="flex space-x-4">
                            <a 
                                href="https://www.instagram.com/adib_350?igsh=aHFkbW04eG82cnBp" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-gray-400 hover:text-amber-500 transition-colors"
                            >
                                <Instagram className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                    <p>&copy; 2023 ADIBOOS COIFFURE. {t.copyright}</p>
                    <p className="mt-2">
                        <a 
                            href="https://devloperman.wuaze.com/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-gray-400 hover:text-amber-500 transition-colors"
                        >
                            {t.developer_link}
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

const App = () => {
  const [language, setLanguage] = useState('ar');
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = translations[language].dir;
  }, [language]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroSection language={language} />
            <AboutSection language={language} />
            <ServicesPreview language={language} setCurrentPage={setCurrentPage} />
          </>
        );
      case 'services':
        return <ServicesPage language={language} />;
      case 'gallery':
        return <GalleryPage language={language} />;
      case 'shop':
        return <ShopPage language={language} />;
      case 'booking':
        return <BookingPage language={language} />;
      default:
        return (
          <>
            <HeroSection language={language} />
            <AboutSection language={language} />
            <ServicesPreview language={language} setCurrentPage={setCurrentPage} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-800 font-sans">
      <Navbar setCurrentPage={setCurrentPage} language={language} setLanguage={setLanguage} />
      <main>
        {renderPage()}
      </main>
      <Footer language={language} />
    </div>
  );
};

export default App;

