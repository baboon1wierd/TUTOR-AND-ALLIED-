import { reviews } from '../data/reviews'

const Reviews = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        What Our Clients Say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
            <div className="border-t pt-4">
              <div className="font-semibold text-gray-800">{review.name}</div>
              <div className="text-gray-600 text-sm">{review.role}, {review.school}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Reviews