import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div>

      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-500 text-lg mt-3">Last updated: February 2026</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            When you visit Pressed. or use our services, we may collect personal information such as your name, email address, phone number, and delivery address. This information is collected when you place an order, submit a catering enquiry, sign up for our newsletter, or contact us through our website.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We use the information we collect to process and fulfil your orders, respond to your enquiries, send you marketing communications (with your consent), improve our services, and comply with legal obligations. We will never sell your personal information to third parties.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cookies & Analytics</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our website uses cookies and similar tracking technologies to enhance your browsing experience and collect analytics data. This helps us understand how visitors use our site so we can improve it. You can manage your cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Services</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We may use third-party services such as payment processors, delivery platforms, and analytics providers. These services have their own privacy policies, and we encourage you to review them. We only share the minimum information necessary for these services to function.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We take reasonable measures to protect your personal information from unauthorised access, use, or disclosure. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            You have the right to access, correct, or delete your personal information at any time. You may also opt out of marketing communications by clicking the unsubscribe link in any email or contacting us directly.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact Us</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="bg-[#FAFAF5] p-6 rounded-xl">
            <p className="text-gray-700 font-medium">Pressed. & Co.</p>
            <p className="text-gray-500 text-sm mt-1">Myer Centre, Rundle Mall, UG Level, Adelaide SA 5000</p>
            <p className="text-gray-500 text-sm">Email: hello@pressed.com.au</p>
            <p className="text-gray-500 text-sm">Phone: (08) 8223 1456</p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
