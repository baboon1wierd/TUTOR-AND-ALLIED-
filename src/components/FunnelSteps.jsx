const FunnelSteps = () => (
  <section className="py-16 bg-gray-100">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
        Our Seamless Process
      </h2>
      <div className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-6">
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">1</div>
          <h3 className="text-lg font-semibold mb-2">Discover</h3>
          <p className="text-gray-600 text-sm">Explore our solutions tailored for Kenyan schools</p>
        </div>
        <div className="hidden md:block text-2xl text-gray-400">→</div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">2</div>
          <h3 className="text-lg font-semibold mb-2">Demo</h3>
          <p className="text-gray-600 text-sm">Try interactive demos of our systems</p>
        </div>
        <div className="hidden md:block text-2xl text-gray-400">→</div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">3</div>
          <h3 className="text-lg font-semibold mb-2">Onboarding</h3>
          <p className="text-gray-600 text-sm">Smooth setup and training</p>
        </div>
        <div className="hidden md:block text-2xl text-gray-400">→</div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">4</div>
          <h3 className="text-lg font-semibold mb-2">M-Pesa Payment</h3>
          <p className="text-gray-600 text-sm">Secure and easy payment</p>
        </div>
        <div className="hidden md:block text-2xl text-gray-400">→</div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">5</div>
          <h3 className="text-lg font-semibold mb-2">Deployment</h3>
          <p className="text-gray-600 text-sm">Go live with full support</p>
        </div>
        <div className="hidden md:block text-2xl text-gray-400">→</div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex-1 max-w-xs">
          <div className="text-2xl font-bold text-green-600 mb-2">6</div>
          <h3 className="text-lg font-semibold mb-2">Ongoing Support</h3>
          <p className="text-gray-600 text-sm">Continuous assistance and updates</p>
        </div>
      </div>
    </div>
  </section>
)

export default FunnelSteps