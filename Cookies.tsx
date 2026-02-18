
import React from 'react';

const Cookies: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Cookies Policy</h1>
      <div className="prose prose-slate lg:prose-lg max-w-none">
        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What Are Cookies?</h2>
        <p className="text-slate-600 mb-6">
          Cookies are small text files stored on your device that help websites remember your preferences and improve your experience.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How We Use Cookies</h2>
        <p className="text-slate-600 mb-6">
          Thrift Trip uses strictly necessary cookies to maintain session state and remember your last search parameters (origin city) for a smoother return experience. We may also use anonymous analytics cookies to understand how our site is used.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Managing Cookies</h2>
        <p className="text-slate-600 mb-6">
          You can manage or disable cookies through your browser settings. However, some features of our site (like remembering your origin city) may not function correctly without cookies enabled.
        </p>
      </div>
    </div>
  );
};

export default Cookies;
