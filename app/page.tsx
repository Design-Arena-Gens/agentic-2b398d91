'use client';

import { MapPin, Phone, CheckCircle, Building2, Trees, Zap, Shield, Car, Plane, Clock, MapPinned } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    plotSize: '200-300',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open WhatsApp with pre-filled message
    const message = `Hi! I'm interested in Bhogapuram plots.%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0APreferred Plot Size: ${formData.plotSize} Sq. Yards`;
    window.open(`https://wa.me/917013806196?text=${message}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-yellow-400 text-blue-900 rounded-full font-semibold text-sm">
              🎉 Limited Time Offer
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Bhogapuram
              <span className="block text-yellow-300">Your Gateway to Smart Investment</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Exclusive Gated Community Plots near International Airport
            </p>
            <div className="bg-white text-blue-900 rounded-lg p-6 inline-block shadow-2xl">
              <div className="text-4xl font-bold mb-2">₹18,500/- Per Sq. Yard</div>
              <div className="text-lg text-blue-700">Plot Sizes: 200 to 600 Sq. Yards</div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-12 fill-white">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </header>

      {/* Project Highlights */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-900">
            Project Highlights
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <FeatureCard
              icon={<CheckCircle className="w-12 h-12" />}
              title="VMRDA Approved"
              description="Fully approved layout ensuring legal safety"
              color="text-green-600"
            />
            <FeatureCard
              icon={<Car className="w-12 h-12" />}
              title="6-Lane Highway"
              description="Prime NH-16 / AH-45 highway plots"
              color="text-blue-600"
            />
            <FeatureCard
              icon={<Trees className="w-12 h-12" />}
              title="Avenue Plantations"
              description="Beautiful greenery on all roads"
              color="text-emerald-600"
            />
            <FeatureCard
              icon={<Zap className="w-12 h-12" />}
              title="24x7 Electricity"
              description="Uninterrupted power supply"
              color="text-yellow-600"
            />
            <FeatureCard
              icon={<Shield className="w-12 h-12" />}
              title="Fully Secured"
              description="Gated community with compound wall"
              color="text-red-600"
            />
            <FeatureCard
              icon={<Building2 className="w-12 h-12" />}
              title="Tech Hub Proximity"
              description="Near Miracle Software Park & Gum City"
              color="text-purple-600"
            />
            <FeatureCard
              icon={<Plane className="w-12 h-12" />}
              title="Airport Access"
              description="Close to Greenfield International Airport"
              color="text-sky-600"
            />
            <FeatureCard
              icon={<MapPinned className="w-12 h-12" />}
              title="Prime Location"
              description="Directly on NH-16 (AH-45)"
              color="text-orange-600"
            />
          </div>
        </div>
      </section>

      {/* Location Advantages */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-900">
            Location Advantages
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <LocationCard
              icon={<Car className="w-8 h-8" />}
              title="National Highway Access"
              description="Situated directly on NH-16 (AH-45)"
            />
            <LocationCard
              icon={<Building2 className="w-8 h-8" />}
              title="IT Hub Connection"
              description="Very close to 900-acre Miracle Software Park & Gum City"
            />
            <LocationCard
              icon={<Plane className="w-8 h-8" />}
              title="International Airport"
              description="Near Greenfield International Airport, Bhogapuram"
            />
            <LocationCard
              icon={<Clock className="w-8 h-8" />}
              title="40 Minutes to Visakhapatnam"
              description="Just a short drive to the city center"
            />
            <LocationCard
              icon={<MapPin className="w-8 h-8" />}
              title="25 Minutes from Madhurawada"
              description="Quick access to key residential areas"
            />
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-blue-900">
              Book Your Plot Today
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Fill in your details and we'll get back to you shortly
            </p>
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-xl border border-blue-100">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label htmlFor="plotSize" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Plot Size
                  </label>
                  <select
                    id="plotSize"
                    name="plotSize"
                    value={formData.plotSize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  >
                    <option value="200-300">200-300 Sq. Yards</option>
                    <option value="300-400">300-400 Sq. Yards</option>
                    <option value="400-500">400-500 Sq. Yards</option>
                    <option value="500-600">500-600 Sq. Yards</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Contact via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Don't Miss This Opportunity!</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Limited plots available in this exclusive gated community. Contact us today to secure your investment.
          </p>
          <a
            href="tel:7013806196"
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            <Phone className="w-6 h-6" />
            Call: 7013806196
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 Bhogapuram Plots. All rights reserved.
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            VMRDA Approved | NH-16 Highway Plots | Near International Airport
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className={`${color} mb-4`}>{icon}</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function LocationCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex items-start gap-4 border border-blue-100">
      <div className="text-blue-600 flex-shrink-0">{icon}</div>
      <div>
        <h3 className="text-xl font-bold mb-1 text-gray-900">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
