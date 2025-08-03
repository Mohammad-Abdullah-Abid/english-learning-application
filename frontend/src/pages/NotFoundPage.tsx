import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        {/* 404 Text */}
        <div className="relative">
          <h1 className="text-9xl font-bold text-primary-600/20">404</h1>
          <p className="mt-4 w-full text-center top-1/2 -translate-y-1/2 text-2xl font-semibold text-text-primary">
            Page Not Found
          </p>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <p className="text-lg text-text-primary font-medium">
            Oops! We couldn't find what you're looking for.
          </p>
          <p className="text-text-secondary">
            The page you requested might have been moved, deleted, or might never have existed.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="w-full sm:w-auto flex items-center justify-center gap-2"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            Go Back
          </Button>
          <Button
            onClick={() => navigate('/')}
            variant="primary"
            className="w-full sm:w-auto flex items-center justify-center gap-2"
          >
            <HomeIcon className="h-5 w-5" />
            Return Home
          </Button>
        </div>

        {/* Helpful Links */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-text-secondary mb-4">
            You might want to check out:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <button
              onClick={() => navigate('/tense-map')}
              className="text-primary hover:text-primary-dark transition-colors"
            >
              3D Tense Map
            </button>
            <button
              onClick={() => navigate('/games')}
              className="text-primary hover:text-primary-dark transition-colors"
            >
              Learning Games
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
