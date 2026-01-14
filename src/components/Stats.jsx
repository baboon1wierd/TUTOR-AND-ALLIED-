import { stats } from '../data/stats'

const Stats = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white bg-opacity-70 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="text-4xl font-bold text-green-600 mb-2">{stat.value}</div>
            <div className="text-gray-700 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Stats