import React, { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createTipOrder, verifyTipPayment } from '../../api/tips';
import { loadRazorpayScript } from '../../utils/razorpay';

const AMOUNTS = [20, 50, 100, 200];

export function TipModal({ isOpen, onClose, postId, creatorName }) {
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, processing, success, error

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setStatus('idle');
      setAmount(50);
      setIsCustom(false);
      setCustomAmount('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAmountClick = (val) => {
    setIsCustom(false);
    setAmount(val);
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount(Number(e.target.value) || 0);
  };

  const handleSubmit = async () => {
    if (amount < 20 || amount > 10000) {
      return toast.error("Tip amount must be between ₹20 and ₹10,000");
    }

    try {
      setStatus('processing');
      const isScriptLoaded = await loadRazorpayScript();
      
      if (!isScriptLoaded) {
        setStatus('error');
        return toast.error("Failed to load payment gateway. Please check your internet connection.");
      }

      // Create Order
      const orderData = await createTipOrder(postId, amount);
      const { keyId, orderId, currency, amount: orderAmountPaise } = orderData.data;

      const options = {
        key: keyId,
        amount: orderAmountPaise,
        currency,
        name: "Zymio",
        description: `Tip for ${creatorName}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            await verifyTipPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            setStatus('success');
          } catch (err) {
            console.error(err);
            setStatus('error');
            toast.error("Payment verification failed");
          }
        },
        theme: {
          color: "#FF9F1C"
        },
        modal: {
          ondismiss: function() {
            if (status !== 'success' && status !== 'error') {
              setStatus('idle');
            }
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      
      paymentObject.on('payment.failed', function (response){
        console.error('Payment Failed:', response.error);
        setStatus('error');
        toast.error("Payment wasn't completed. Your tip was not recorded.");
      });
      
      paymentObject.open();

    } catch (error) {
      console.error("Payment failed", error);
      setStatus('error');
      toast.error(error.response?.data?.message || "Failed to initiate payment");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div 
        className="bg-surface w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-text-primary">Support @{creatorName}</h2>
              <p className="text-sm text-text-secondary mt-1">Send a tip to support the creator.</p>
            </div>
            <button 
              onClick={onClose}
              disabled={status === 'processing'}
              className="p-2 text-text-secondary hover:bg-surface-hover rounded-full transition-colors disabled:opacity-50"
            >
              <X size={20} />
            </button>
          </div>

          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">✓ Tip sent!</h3>
              <p className="text-gray-600 mb-4">You sent ₹{amount} to @{creatorName}.</p>
              <p className="text-xs text-gray-400 mb-6">Test transaction — no real money was transferred.</p>
              <button 
                onClick={onClose}
                className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary-hover transition-colors"
              >
                Close
              </button>
            </div>
          ) : status === 'error' ? (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <X className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Failed</h3>
              <p className="text-gray-600 mb-6">Payment wasn't completed. Your tip was not recorded as earnings.</p>
              <div className="space-y-3">
                <button 
                  onClick={() => setStatus('idle')}
                  className="w-full bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary-hover transition-colors"
                >
                  Try Again
                </button>
                <button 
                  onClick={onClose}
                  className="w-full bg-surface-hover text-text-primary font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {AMOUNTS.map(val => (
                  <button
                    key={val}
                    onClick={() => handleAmountClick(val)}
                    className={`py-3 rounded-xl font-semibold border-2 transition-all ${
                      amount === val && !isCustom
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-surface hover:border-primary/50 text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    ₹{val}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setIsCustom(true)}
                  className={`w-full py-3 rounded-xl font-semibold border-2 transition-all ${
                    isCustom
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-surface hover:border-primary/50 text-text-secondary hover:text-text-primary'
                  }`}
                >
                  Other Amount
                </button>
                
                {isCustom && (
                  <div className="relative mt-3 animate-in fade-in slide-in-from-top-2">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-gray-500 font-semibold">₹</span>
                    </div>
                    <input
                      type="number"
                      min="20"
                      max="10000"
                      placeholder="Amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="w-full pl-8 pr-4 py-3 bg-surface border-2 border-primary/30 rounded-xl focus:border-primary focus:ring-0 outline-none transition-colors"
                      autoFocus
                    />
                  </div>
                )}
              </div>

              <div className="bg-yellow-50/80 border border-yellow-200/50 p-3 rounded-lg flex items-center justify-center text-xs text-yellow-800">
                <span>Demo Test Mode. No real money will be charged.</span>
              </div>

              <button
                onClick={handleSubmit}
                disabled={status === 'processing' || amount < 20 || amount > 10000}
                className="w-full bg-primary text-white font-semibold py-3.5 rounded-xl shadow-md hover:bg-primary-hover transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'processing' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Send Tip (₹${amount})`
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
