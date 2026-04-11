'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    work: '',
    email: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.work) {
      alert('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('YOUR_FORMSPREE_ENDPOINT_HERE', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', work: '', email: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <span className="font-bold text-2xl tracking-tight text-gray-900">SVANI</span>
            <span className="font-medium text-emerald-600 ml-1">GROUPS</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#services" className="hover:text-emerald-600 transition">Services</a>
            <a href="#why-us" className="hover:text-emerald-600 transition">Why Us</a>
            <a href="#contact" className="hover:text-emerald-600 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center pt-16 md:pt-20 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/assets/hero.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 text-white relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
              Expert Deep Cleaning,<br className="hidden md:block" />Tiling & Construction
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-emerald-100 mb-10">
              Transforming homes since 2019 with precision and care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" 
                 className="bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-4 rounded-full font-semibold text-base md:text-lg text-center transition">
                Request a Free Quote
              </a>
              <a href="#services" 
                 className="border-2 border-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-base md:text-lg text-center transition">
                Our Services
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 text-sm">
              <div>
                <span className="block text-3xl font-semibold text-white">150+</span>
                <span className="text-emerald-100 text-xs sm:text-sm">Skilled Workers</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold text-white">5+</span>
                <span className="text-emerald-100 text-xs sm:text-sm">Experienced Engineers</span>
              </div>
              <div>
                <span className="block text-3xl font-semibold text-white">2019</span>
                <span className="text-emerald-100 text-xs sm:text-sm">Est. Bengaluru</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services, Why Us, Footer sections remain the same as before */}
      {/* ... (I kept them short for brevity - use your previous working version) */}

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="font-bold text-2xl text-white">SVANI GROUPS</span>
          </div>
          
          <p className="text-sm mb-4">
            Site No 261/22 LIG, 5th Phase, Yelahanka New Town, Bengaluru, Karnataka 560064
          </p>
          
          <div className="text-sm space-y-1">
            <p className="flex items-center justify-center gap-2">
              📞 <span>97403 67260</span> | <span>99001 82518</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              ✉️ <a href="mailto:svanigroup4@gmail.com" className="hover:text-white transition">svanigroup4@gmail.com</a>
            </p>
          </div>

          <p className="text-xs mt-10 opacity-60">© 2026 SVANI GROUPS. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}