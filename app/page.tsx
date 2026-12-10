'use client';

import { useState } from 'react';
import Image from 'next/image';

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
      const response = await fetch('https://formspree.io/f/xreondng', {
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
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-2 flex justify-between items-center">
          <div className="flex items-center">
            <a href="#" className="flex items-center">
              <Image 
                src="/logo.png" 
                alt="SVANI GROUPS Logo" 
                width={180} 
                height={62} 
                priority 
                className="object-contain h-14 w-auto"
              />
            </a>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <a href="#services" className="hover:text-emerald-600 transition"><b>Services</b></a>
            <a href="#why-us" className="hover:text-emerald-600 transition"><b>Why Us</b></a>
            <a href="#contact" className="hover:text-emerald-600 transition"><b>Contact</b></a>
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

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Premium Services for Your Home
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto">
              From deep cleaning to complete construction — we handle it all with perfection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-white border border-gray-400 rounded-3xl overflow-hidden">
              <img src="/assets/cleaning.jpg" alt="Deep Cleaning" className="w-full h-52 md:h-56 object-cover" />
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">Deep Cleaning</h3>
                <p className="text-gray-600 text-sm md:text-base">Thorough, professional cleaning that restores your space to pristine condition.</p>
              </div>
            </div>

            <div className="bg-white border border-gray-400 rounded-3xl overflow-hidden">
              <img src="/assets/tiling.jpg" alt="Tiling & Epoxy Grouting" className="w-full h-52 md:h-56 object-cover" />
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">Tiling & Epoxy Grouting</h3>
                <p className="text-gray-600 text-sm md:text-base">Expert ceramic, vitrified & epoxy grouting for lasting beauty and hygiene.</p>
              </div>
            </div>

            <div className="bg-white border border-gray-400 rounded-3xl overflow-hidden">
              <img src="/assets/furniture.jpg" alt="Furniture" className="w-full h-52 md:h-56 object-cover" />
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">Furniture & Interiors</h3>
                <p className="text-gray-600 text-sm md:text-base">Custom furniture solutions and elegant interior enhancements.</p>
              </div>
            </div>

            <div className="bg-white border border-gray-400 rounded-3xl overflow-hidden">
              <img src="/assets/construction.jpg" alt="Construction" className="w-full h-52 md:h-56 object-cover" />
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900">Building Construction</h3>
                <p className="text-gray-600 text-sm md:text-base">Reliable residential and commercial construction with quality materials.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us + Contact Form */}
      <section id="why-us" className="py-16 md:py-24 bg-[#f8faf5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6">
                Why Choose SVANI GROUPS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8 text-gray-900">
                Trusted Professionals Since 2019
              </h2>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">👷</div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2 text-gray-900">150+ Skilled Team</h4>
                    <p className="text-gray-600">Dedicated workers and 5+ experienced engineers ensuring top-quality results.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">🏆</div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2 text-gray-900">Quality Guaranteed</h4>
                    <p className="text-gray-600">Premium materials, meticulous execution, and clean handover every time.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">📍</div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2 text-gray-900">Bengaluru Based</h4>
                    <p className="text-gray-600">
                      Site No 261/22 LIG, 5th Phase, Yelahanka New Town, Bengaluru, Karnataka 560064
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div id="contact" className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
              <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-900">
                Tell us about your project
              </h3>

              {submitStatus === 'success' ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="text-2xl font-semibold text-gray-900 mb-2">Thank You!</h4>
                  <p className="text-gray-600">Your request has been received successfully.</p>
                  <p className="text-emerald-600 mt-2">Our team will contact you within 24 hours.</p>
                  <button 
                    onClick={() => setSubmitStatus('idle')}
                    className="mt-8 px-6 py-3 text-emerald-600 hover:text-emerald-700 font-medium border border-emerald-600 rounded-full"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Full Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-emerald-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-emerald-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Work Required <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={formData.work}
                      onChange={(e) => setFormData({ ...formData, work: e.target.value })}
                      className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-emerald-500 text-gray-900"
                    >
                      <option value="">Select Service</option>
                      <option value="Deep Cleaning">Deep Cleaning</option>
                      <option value="Tiling & Epoxy Grouting">Tiling & Epoxy Grouting</option>
                      <option value="Furniture & Interiors">Furniture & Interiors</option>
                      <option value="Building Construction">Building Construction</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Email (optional)</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-emerald-500 text-gray-900"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white py-5 rounded-2xl font-semibold text-lg transition"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Request →"}
                  </button>
                </form>
              )}

              {submitStatus === 'error' && (
                <p className="text-red-600 text-center mt-4">Failed to submit. Please try again.</p>
              )}

              {submitStatus !== 'success' && (
                <p className="text-center text-xs text-gray-500 mt-6">
                  Our team will contact you within 24 hours
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
          {/* Footer Logo - Clean white card badge matching header logo */}
          <div className="mb-6 bg-white px-6 py-3 rounded-2xl shadow-md inline-flex items-center justify-center">
            <Image 
              src="/logo.png" 
              alt="SVANI GROUPS Logo" 
              width={260} 
              height={90} 
              className="object-contain h-16 w-auto"
            />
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