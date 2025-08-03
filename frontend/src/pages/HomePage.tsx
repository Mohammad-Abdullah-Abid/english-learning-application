import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Target, Zap, Globe, Award } from 'lucide-react';
import heroImage from '../img/hero.png';
import mpgBannerImage from '../img/mpg-banner.png';
import logoImage from '../img/logo.jpg';

const HomePage: React.FC = () => {
  // Hero section styles
  const heroStyle = {
    backgroundImage: `url(${heroImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // CTA section styles
  const ctaStyle = {
    backgroundImage: `url(${mpgBannerImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Interactive Lessons',
      description: 'Master language skills through engaging, interactive lessons with professional real-world examples.'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: '3D Tense Map',
      description: 'Visualize all language tenses in an immersive 3D environment for comprehensive understanding.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaborative Learning',
      description: 'Connect with colleagues and language experts in real-time interactive practice sessions.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Smart Notepad',
      description: 'Document key phrases, create personal notes, and track your progress with our intelligent system.'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Dictionary Integration',
      description: 'Access comprehensive definitions and contextual examples with our integrated linguistic resources.'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Progress Analytics',
      description: 'Monitor your professional development with detailed analytics and performance metrics.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section style={heroStyle} className="relative text-white min-h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/90 to-[#3730A3]/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Master Language Skills
              <span className="block text-[#EEF2FF]">With Professional Precision</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 animate-slide-up">
              Elevate your English proficiency through interactive lessons, 3D visualizations, 
              and collaborative learning. Designed for professionals, students, and language enthusiasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link
                to="/register"
                className="px-8 py-3 bg-white text-[#4F46E5] hover:bg-[#EEF2FF] rounded-md shadow-lg font-semibold transition-all duration-300"
              >
                Begin Your Journey
              </Link>
              <Link
                to="/tense-map"
                className="px-8 py-3 border-2 border-white text-white hover:bg-white/10 rounded-md font-semibold transition-all duration-300"
              >
                Explore 3D Tense Map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
              Why Choose Linguistic?
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Our professional platform combines advanced technology with proven 
              learning methodologies to make language acquisition engaging and effective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg hover:shadow-xl border border-[#E5E7EB] transition-all duration-300 p-8 text-center"
              >
                <div className="flex justify-center mb-5">
                  <div className="p-4 bg-[#EEF2FF] text-[#4F46E5] rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#111827] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#6B7280]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={ctaStyle} className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4F46E5]/90 via-[#4F46E5]/80 to-[#3730A3]/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Elevate Your Language Proficiency?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have already enhanced their communication skills
            with our innovative platform.
          </p>
          <Link
            to="/register"
            className="px-8 py-4 bg-white text-[#4F46E5] hover:bg-[#EEF2FF] rounded-md shadow-lg text-lg font-semibold transition-all duration-300"
          >
            Begin Your Professional Growth
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 