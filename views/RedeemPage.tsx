import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/UI';
import { useData } from '../contexts/DataContext';
import { AppRoute } from '../types';
import { ChevronLeft, Coins, CheckCircle, Clock, XCircle, Wallet, ArrowRight } from 'lucide-react';

export const RedeemPage: React.FC = () => {
  const navigate = useNavigate();
  const { userPoints, requestRedemption, redemptionRequests, paymentMethods } = useData();
  
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [paymentDetails, setPaymentDetails] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState<number | ''>('');
  const [error, setError] = useState('');

  // Filter history for current user 'u1'
  const myRequests = redemptionRequests.filter(r => r.userId === 'u1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!withdrawAmount || Number(withdrawAmount) < 100) {
        setError('Minimum withdrawal is 100 coins.');
        return;
    }
    if (Number(withdrawAmount) > userPoints) {
        setError('Insufficient balance.');
        return;
    }
    if (!selectedMethod) {
        setError('Please select a payment method.');
        return;
    }
    
    requestRedemption(Number(withdrawAmount), selectedMethod, paymentDetails);
    setWithdrawAmount('');
    setPaymentDetails('');
    setSelectedMethod('');
    alert('Redemption request submitted successfully!');
  };

  return (
    <Layout hideBlobs showBottomNav>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        {/* Header */}
        <div className="pt-8 pb-6 px-6 bg-gradient-to-br from-primary to-accent rounded-b-[40px] shadow-premium z-20 text-white relative overflow-hidden flex-shrink-0">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="flex items-center gap-4 mb-6 relative z-10">
                <button 
                    onClick={() => navigate(AppRoute.HOME)}
                    className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
                >
                    <ChevronLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Redeem</h1>
            </div>

            <div className="flex flex-col items-center relative z-10 mb-2">
                <p className="text-white/80 text-sm font-medium mb-1">Available Balance</p>
                <h2 className="text-5xl font-bold flex items-center gap-2">
                    <Coins size={32} className="text-yellow-300" />
                    {userPoints}
                </h2>
                <p className="text-sm bg-white/20 px-3 py-1 rounded-full mt-3 backdrop-blur-md">
                    Value: ₹{userPoints / 10}
                </p>
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 pb-4 no-scrollbar">
          
          {/* Withdrawal Form */}
          <div className="bg-white rounded-[24px] p-6 shadow-card mb-6 relative z-30">
             <h3 className="text-lg font-bold text-dark mb-4">Withdraw Coins</h3>
             
             <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                {/* Payment Method Selector */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-500 ml-1">Select Payment Method</label>
                    <div className="grid grid-cols-2 gap-2">
                        {paymentMethods.map(method => (
                            <button
                                key={method.id}
                                type="button"
                                onClick={() => setSelectedMethod(method.name)}
                                className={`p-3 rounded-xl border text-sm font-bold transition-all ${selectedMethod === method.name ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                            >
                                {method.name}
                            </button>
                        ))}
                    </div>
                </div>

                {selectedMethod && (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-500 ml-1">Enter {selectedMethod} Details</label>
                            <div className="relative">
                                <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input 
                                    type="text"
                                    value={paymentDetails}
                                    onChange={(e) => setPaymentDetails(e.target.value)}
                                    placeholder={`Enter your ${selectedMethod} ID/Number`}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-[16px] py-3.5 pl-12 pr-4 font-medium text-dark focus:outline-none focus:border-primary"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-500 ml-1">Amount to Withdraw</label>
                            <input 
                                type="number"
                                value={withdrawAmount}
                                onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                                placeholder="Min 100 coins"
                                className="w-full bg-gray-50 border border-gray-200 rounded-[16px] py-3.5 px-4 font-medium text-dark focus:outline-none focus:border-primary"
                                required
                            />
                        </div>
                    </div>
                )}

                {error && <p className="text-red-500 text-sm font-medium text-center bg-red-50 py-2 rounded-lg">{error}</p>}

                <Button type="submit" className="mt-2 shadow-lg" disabled={!selectedMethod}>
                    Request Withdrawal
                </Button>
             </form>
          </div>

          {/* History Section */}
          <div>
              <h3 className="text-lg font-bold text-dark mb-4 flex items-center justify-between">
                  History 
                  <span className="text-xs font-normal bg-gray-100 px-2 py-1 rounded-full text-gray-500">Last 30 Days</span>
              </h3>
              
              {myRequests.length === 0 ? (
                  <div className="text-center text-gray-400 py-8 bg-white rounded-[24px]">
                      <p>No transactions yet.</p>
                  </div>
              ) : (
                  <div className="flex flex-col gap-3">
                      {myRequests.map((req) => (
                          <div key={req.id} className="bg-white p-4 rounded-[20px] shadow-sm border border-gray-50 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                      req.status === 'approved' ? 'bg-green-100 text-green-500' :
                                      req.status === 'rejected' ? 'bg-red-100 text-red-500' :
                                      'bg-yellow-100 text-yellow-600'
                                  }`}>
                                      {req.status === 'approved' ? <CheckCircle size={20} /> :
                                       req.status === 'rejected' ? <XCircle size={20} /> :
                                       <Clock size={20} />}
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-dark text-sm">{req.amount} Coins</h4>
                                      <p className="text-xs text-gray-400">{req.paymentMethodName} • {req.date}</p>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <span className={`text-xs font-bold px-2 py-1 rounded-full capitalize ${
                                       req.status === 'approved' ? 'bg-green-50 text-green-600' :
                                       req.status === 'rejected' ? 'bg-red-50 text-red-600' :
                                       'bg-yellow-50 text-yellow-600'
                                  }`}>
                                      {req.status}
                                  </span>
                                  {(req.adminNote && req.status !== 'pending') && (
                                      <p className="text-[10px] text-gray-400 mt-1 max-w-[100px] truncate">
                                          {req.status === 'approved' ? 'Proof: ' : 'Reason: '}{req.adminNote}
                                      </p>
                                  )}
                              </div>
                          </div>
                      ))}
                  </div>
              )}
          </div>

        </div>
      </div>
    </Layout>
  );
};