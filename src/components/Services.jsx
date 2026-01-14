import { services } from '../data/services'

const Services = ({ onDemo }) => (
  <section id="services" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Our Premium Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-5xl mb-4 text-center">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{service.headline}</h3>
            <p className="text-gray-600 mb-6 text-center">{service.description}</p>
            <button
              onClick={() => onDemo(service.demo)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
            >
              Try Demo
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Services