
import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Terms of Service</h1>
      <div className="prose prose-slate lg:prose-lg max-w-none">
        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Acceptance of Terms</h2>
        <p className="text-slate-600 mb-6">
          By accessing Thrift Trip, you agree to be bound by these terms. Our service is provided "as is" for informational purposes to help you discover budget travel deals.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Accuracy of Information</h2>
        <p className="text-slate-600 mb-6">
          While we strive to find the most accurate and up-to-date pricing, travel costs are highly volatile. Thrift Trip does not guarantee the availability or price of any flight or hotel shown. All bookings are made directly with third-party providers.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. User Responsibility</h2>
        <p className="text-slate-600 mb-6">
          Users are responsible for verifying all travel requirements, including visas, health regulations, and baggage policies, before booking any travel found through our service.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Limitation of Liability</h2>
        <p className="text-slate-600 mb-6">
          Thrift Trip is not a travel agency. We are not responsible for any issues arising from bookings made through external links, including cancellations, delays, or service quality.
        </p>
      </div>
    </div>
  );
};

export default Terms;
