import { useState } from 'react'
import { simulateMpesaPayment } from '../utils/mpesa'

const MpesaCTA = () => {
  const [phone, setPhone] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handlePayment = async () => {
    if (!phone || !amount) return
    setLoading(true)
    setResult(null)
    try {
      const res = await simulateMpesaPayment(phone, amount)
      setResult(res)
    } catch (error) {
      setResult({ success: false, error: 'Payment failed' })
    }
    setLoading(false)
  }

  return (
    <section className="py-16 bg-green-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          Pay Securely via M-Pesa
        </h2>
        <p className="text-xl mb-10 opacity-90">
          Experience the ease of Kenyan mobile payments
        </p>
        <div className="max-w-md mx-auto bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-xl shadow-lg">
          <div className="mb-6">
            <input
              type="text"
              placeholder="Phone Number (e.g. 0712345678)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 rounded-lg text-black mb-4"
            />
            <input
              type="number"
              placeholder="Amount (KSh)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 rounded-lg text-black"
            />
          </div>
          <button
            onClick={handlePayment}
            disabled={loading || !phone || !amount}
            className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-black font-semibold py-3 px-4 rounded-lg transition duration-300 mb-4"
          >
            {loading ? 'Processing Payment...' : 'Pay via M-Pesa'}
          </button>
          {result && (
            <div className={`p-4 rounded-lg ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {result.success ? (
                <div>
                  <p className="font-semibold">Payment Successful!</p>
                  <p>Transaction ID: {result.transactionId}</p>
                  <p className="text-sm mt-2">A confirmation SMS has been sent to your phone.</p>
                </div>
              ) : (
                <p>Payment failed. Please try again.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default MpesaCTA