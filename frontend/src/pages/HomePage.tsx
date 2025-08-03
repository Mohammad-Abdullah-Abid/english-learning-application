import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Target, Zap, Globe, Award } from 'lucide-react';

const HomePage: React.FC = () => {
  // Hero section styles
  const heroStyle = {
    backgroundImage: `url(../img/hero.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // CTA section styles
  const ctaStyle = {
    backgroundImage: `url(../img/mpg-banner.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Interactive Lessons',
      description: 'Learn English tenses through engaging, interactive lessons with real-world examples.'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: '3D Tense Map',
      description: 'Visualize all English tenses in an immersive 3D environment for better understanding.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Multiplayer Games',
      description: 'Challenge friends and other learners in real-time multiplayer quiz games.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Smart Notepad',
      description: 'Save words, notes, and track your progress with our intelligent notepad system.'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Dictionary Integration',
      description: 'Double-click any word to get instant definitions and save them to your word bank.'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Progress Tracking',
      description: 'Monitor your learning progress with detailed analytics and performance reports.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section style={heroStyle} className="relative text-white min-h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Master English Tenses
              <span className="block text-primary-light">Like Never Before</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 animate-slide-up">
              Learn English verb tenses through interactive lessons, 3D visualizations, 
              and multiplayer games. Perfect for students, teachers, and language enthusiasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link
                to="/register"
                className="btn bg-white text-primary hover:bg-primary-light hover:text-primary-dark px-8 py-3 text-lg font-semibold transition-all duration-300"
              >
                Get Started Free
              </Link>
              <Link
                to="/tense-map"
                className="btn border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold transition-all duration-300"
              >
                Explore 3D Tense Map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Why Choose English Learning Pro?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Our comprehensive platform combines cutting-edge technology with proven 
              learning methodologies to make English tense learning engaging and effective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary-light text-primary rounded-lg">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={ctaStyle} className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary-dark/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your English Learning Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who have already improved their English 
            with our innovative platform.
          </p>
          <Link
            to="/register"
            className="btn btn-primary px-8 py-3 text-lg font-semibold"
          >
            Start Learning Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 