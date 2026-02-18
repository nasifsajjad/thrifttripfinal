
import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-slate lg:prose-lg max-w-none">
        <p className="text-lg text-slate-600 mb-6">Last Updated: December 2024</p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Information We Collect</h2>
        <p className="text-slate-600 mb-6">
          At Thrift Trip, we collect minimal data required to provide our travel search services. This includes origin location (if auto-detected via IP), search parameters (dates, duration, passengers), and basic technical information about your device and browser.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. How We Use Your Information</h2>
        <p className="text-slate-600 mb-6">
          We use your search parameters to query travel providers and our AI matching engine. We do not store your search history or personal identification information unless you explicitly provide it for newsletter subscriptions.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Data Security</h2>
        <p className="text-slate-600 mb-6">
          We implement industry-standard security measures to protect the integrity of our platform. Your connection to Thrift Trip is encrypted using SSL/TLS technology.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Third-Party Links</h2>
        <p className="text-slate-600 mb-6">
          Our service provides direct links to Google Flights and Google Hotels. Once you leave our site, the privacy policies of those respective services apply.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
