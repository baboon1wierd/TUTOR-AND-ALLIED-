import { demos } from '../data/demos'

const DemoSimulator = ({ demoId, onClose }) => {
  const demo = demos[demoId]
  if (!demo) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
        >
          ×
        </button>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">{demo.title}</h3>
        <p className="text-gray-600 mb-6">{demo.content}</p>
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <p className="text-sm text-gray-500">Demo UI Placeholder</p>
          {/* Here you can add mock UI elements */}
        </div>
        <button
          onClick={onClose}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
        >
          Close Demo
        </button>
      </div>
    </div>
  )
}

export default DemoSimulator