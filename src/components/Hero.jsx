const Hero = () => (
  <section id="home" className="bg-gradient-to-br from-green-600 via-red-500 to-black text-white py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-black bg-opacity-20"></div>
    <div className="container mx-auto text-center relative z-10 px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Empowering Kenyan Education Through Technology
      </h1>
      <p className="text-xl md:text-2xl mb-8 opacity-90">
        Smart Systems for Smarter Schools
      </p>
      <p className="text-lg mb-10 opacity-80">
        Built for Kenyan Education • Technology That Understands Our Classrooms
      </p>
      <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 rounded-lg shadow-lg transition transform hover:scale-105">
          Request Demo
        </button>
        <button className="bg-white hover:bg-gray-100 text-black font-semibold px-8 py-4 rounded-lg shadow-lg transition transform hover:scale-105">
          Pay via M-Pesa
        </button>
      </div>
    </div>
  </section>
)

export default Hero