const Pricing = () => (
  <section id="pricing" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Choose Your Plan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
          <h3 className="text-2xl font-bold mb-4 text-center">Starter</h3>
          <p className="text-gray-600 mb-6 text-center">Perfect for Primary Schools</p>
          <div className="text-4xl font-bold text-green-600 mb-6 text-center">KSh 5,000<span className="text-lg font-normal">/month</span></div>
          <ul className="text-left mb-8 space-y-2">
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic School Website</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Student Registry</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Email Support</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Basic Analytics</li>
          </ul>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
            Get Started
          </button>
        </div>
        <div className="bg-green-50 p-8 rounded-xl shadow-lg border-2 border-green-600 relative hover:shadow-xl transition duration-300">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </div>
          <h3 className="text-2xl font-bold mb-4 text-center">Professional</h3>
          <p className="text-gray-600 mb-6 text-center">Ideal for High Schools</p>
          <div className="text-4xl font-bold text-green-600 mb-6 text-center">KSh 15,000<span className="text-lg font-normal">/month</span></div>
          <ul className="text-left mb-8 space-y-2">
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Full LMS</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Biometric Attendance</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Teachers & Parents Portal</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Priority Support</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Advanced Analytics</li>
          </ul>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
            Get Started
          </button>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300">
          <h3 className="text-2xl font-bold mb-4 text-center">Enterprise</h3>
          <p className="text-gray-600 mb-6 text-center">For Large Institutions</p>
          <div className="text-4xl font-bold text-green-600 mb-6 text-center">Custom<span className="text-lg font-normal"> Pricing</span></div>
          <ul className="text-left mb-8 space-y-2">
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> All Features Included</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Custom Integrations</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Dedicated Account Manager</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 24/7 Support</li>
            <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> On-site Training</li>
          </ul>
          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  </section>
)

export default Pricing