import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Checkout: React.FC = () => {
  const [paymentId, setPaymentId] = useState('');
  const navigate = useNavigate();

  const handlePayment = async () => {
    // Mock Razorpay integration
    const options = {
      key: 'your-razorpay-key-id',
      amount: 10000, // Amount in paisa
      currency: 'INR',
      name: 'Mahendra College Canteen',
      description: 'Order Payment',
      handler: function (response: any) {
        setPaymentId(response.razorpay_payment_id);
        // Call backend to verify payment and create order
        verifyPayment(response);
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const verifyPayment = async (response: any) => {
    try {
      const res = await fetch('http://localhost:8000/orders/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        }),
      });
      if (res.ok) {
        navigate('/orders');
      }
    } catch (error) {
      console.error('Payment verification failed:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
        <p className="mb-4">Total Amount: ₹100</p>
        <button
          onClick={handlePayment}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          Pay with Razorpay
        </button>
      </div>
    </div>
  );
};

export default Checkout;
