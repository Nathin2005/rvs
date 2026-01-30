import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { CreditCard, Download, Clock, CheckCircle, AlertCircle, TrendingUp, Calendar, ExternalLink, Smartphone, Globe } from 'lucide-react'

export const FeesPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Payment gateway configurations
  const paymentMethods = [
    {
      name: 'Razorpay',
      color: 'blue',
      icon: '💳',
      url: 'https://razorpay.com',
      appUrl: 'razorpay://pay',
      description: 'UPI, Cards, Net Banking',
      isPopular: true
    },
    {
      name: 'PayU',
      color: 'green',
      icon: '💰',
      url: 'https://payu.in',
      appUrl: 'payu://pay',
      description: 'All payment methods',
      isPopular: false
    },
    {
      name: 'Stripe',
      color: 'purple',
      icon: '🌐',
      url: 'https://stripe.com',
      appUrl: 'stripe://pay',
      description: 'International payments',
      isPopular: false
    },
    {
      name: 'Google Pay',
      color: 'red',
      icon: '📱',
      url: 'https://pay.google.com',
      appUrl: 'tez://upi/pay',
      description: 'UPI & Quick payments',
      isPopular: true
    },
    {
      name: 'PhonePe',
      color: 'indigo',
      icon: '📲',
      url: 'https://phonepe.com',
      appUrl: 'phonepe://pay',
      description: 'UPI, Wallet, Cards',
      isPopular: true
    }
  ]

  // Function to handle payment method selection
  const handlePaymentMethodClick = (method: typeof paymentMethods[0]) => {
    setSelectedPaymentMethod(method.name)
    
    // Try to open the mobile app first, fallback to web
    const tryOpenApp = () => {
      // Create a hidden iframe to try opening the app
      const iframe = document.createElement('iframe')
      iframe.style.display = 'none'
      iframe.src = method.appUrl
      document.body.appendChild(iframe)
      
      // Remove iframe after attempt
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 1000)
      
      // Fallback to web after a short delay
      setTimeout(() => {
        window.open(method.url, '_blank', 'noopener,noreferrer')
      }, 1500)
    }

    // Show confirmation dialog
    const confirmed = window.confirm(
      `Redirect to ${method.name} for payment?\n\nAmount: ₹25,000\nFor: Semester 6 Fees\n\nThis will open ${method.name} app or website.`
    )
    
    if (confirmed) {
      tryOpenApp()
    }
    
    // Reset selection after a delay
    setTimeout(() => {
      setSelectedPaymentMethod(null)
    }, 3000)
  }

  // Function to handle direct payment
  const handleDirectPayment = (amount: string, description: string) => {
    const confirmed = window.confirm(
      `Proceed with payment?\n\nAmount: ${amount}\nFor: ${description}\n\nYou will be redirected to select a payment method.`
    )
    
    if (confirmed) {
      // Scroll to payment methods section
      const paymentSection = document.getElementById('payment-methods')
      if (paymentSection) {
        paymentSection.scrollIntoView({ behavior: 'smooth' })
        // Highlight the payment methods section
        paymentSection.classList.add('ring-4', 'ring-blue-300', 'ring-opacity-50')
        setTimeout(() => {
          paymentSection.classList.remove('ring-4', 'ring-blue-300', 'ring-opacity-50')
        }, 3000)
      }
    }
  }

  const feeStats = [
    {
      title: 'Total Fees',
      amount: '₹85,000',
      subtitle: 'Academic Year 2023-24',
      icon: CreditCard,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Paid Amount',
      amount: '₹60,000',
      subtitle: '70% completed',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Pending Amount',
      amount: '₹25,000',
      subtitle: 'Due: March 15, 2024',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    }
  ]

  const paymentHistory = [
    {
      date: 'Jan 15, 2024',
      description: 'Semester 5 Fees',
      amount: '₹30,000',
      status: 'Paid',
      id: 'TXN001'
    },
    {
      date: 'Sep 10, 2023',
      description: 'Semester 4 Fees',
      amount: '₹30,000',
      status: 'Paid',
      id: 'TXN002'
    }
  ]

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse-slow"></div>
            <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full animate-blob"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Fee Management</h1>
                <p className="text-green-100 text-lg">Manage your fee payments and view payment history</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fee Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {feeStats.map((stat, index) => (
          <div
            key={stat.title}
            className={`transform transition-all duration-700 hover:scale-105 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ animationDelay: `${300 + index * 200}ms` }}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.amount}
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{stat.title}</h3>
              <p className="text-sm text-gray-500">{stat.subtitle}</p>
              
              {/* Progress bar for paid amount */}
              {stat.title === 'Paid Amount' && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-1500 ease-out"
                      style={{ width: isVisible ? '70%' : '0%' }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pending Payments */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '900ms' }}>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Clock className="w-6 h-6 mr-2 text-orange-600" />
              Pending Payments
            </h3>
            <button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => handleDirectPayment('₹25,000', 'Pending Fees')}
            >
              Pay Now
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl hover:shadow-md transition-all duration-300 transform hover:scale-102 group">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Semester 6 Fees</h4>
                  <p className="text-sm text-gray-600">Due Date: March 15, 2024</p>
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                    <span className="text-xs text-red-600 font-medium">15 days remaining</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-red-600">₹25,000</p>
                <button 
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 mt-2"
                  onClick={() => handleDirectPayment('₹25,000', 'Semester 6 Fees')}
                >
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Payment Methods */}
      <div 
        id="payment-methods"
        className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} 
        style={{ animationDelay: '1100ms' }}
      >
        <div className="glass-strong rounded-3xl p-8 hover-lift relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full -translate-y-16 translate-x-16 animate-morphing"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center animate-slide-in-left">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 animate-glow">
                <CreditCard className="w-6 h-6 text-white animate-bounce-gentle" />
              </div>
              <span className="gradient-text-blue">Payment Methods</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paymentMethods.map((method, index) => (
                <div
                  key={method.name}
                  className={`relative interactive-card p-6 rounded-2xl glass hover:glass-strong transition-all duration-500 cursor-pointer group hover:scale-110 animate-fade-in-up overflow-hidden ${
                    selectedPaymentMethod === method.name ? 'ring-4 ring-blue-300 ring-opacity-50' : ''
                  }`}
                  style={{ animationDelay: `${1200 + index * 100}ms` }}
                  onClick={() => handlePaymentMethodClick(method)}
                >
                  {/* Popular badge */}
                  {method.isPopular && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse-slow">
                      Popular
                    </div>
                  )}
                  
                  {/* Loading indicator when selected */}
                  {selectedPaymentMethod === method.name && (
                    <div className="absolute inset-0 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                  
                  {/* Background animation */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-${method.color}-400/10 to-${method.color}-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}></div>
                  
                  {/* Floating particles */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full animate-particle-float animation-delay-2000"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-br from-${method.color}-100 to-${method.color}-200 rounded-2xl flex items-center justify-center group-hover:scale-125 transition-all duration-500 animate-glow`}>
                        <span className="text-2xl">{method.icon}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Smartphone className={`w-4 h-4 text-${method.color}-600 group-hover:animate-bounce-gentle`} />
                        <Globe className={`w-4 h-4 text-${method.color}-600 group-hover:animate-bounce-gentle animation-delay-200`} />
                        <ExternalLink className={`w-4 h-4 text-${method.color}-600 group-hover:animate-bounce-gentle animation-delay-400`} />
                      </div>
                    </div>
                    
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                      {method.name}
                    </h4>
                    <p className="text-gray-600 text-sm group-hover:text-gray-500 transition-colors duration-300 mb-4">
                      {method.description}
                    </p>
                    
                    {/* Payment features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className={`px-2 py-1 bg-${method.color}-100 text-${method.color}-700 text-xs rounded-full font-medium`}>
                        Secure
                      </span>
                      <span className={`px-2 py-1 bg-${method.color}-100 text-${method.color}-700 text-xs rounded-full font-medium`}>
                        Fast
                      </span>
                      {method.isPopular && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">
                          Recommended
                        </span>
                      )}
                    </div>
                    
                    {/* Action button */}
                    <button className={`w-full bg-gradient-to-r from-${method.color}-500 to-${method.color}-600 text-white py-3 rounded-xl font-semibold hover:from-${method.color}-600 hover:to-${method.color}-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:shadow-lg`}>
                      <span>Pay with {method.name}</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Hover effect indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${method.color}-500 to-${method.color}-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl`}></div>
                </div>
              ))}
            </div>
            
            {/* Payment security notice */}
            <div className="mt-8 p-6 glass rounded-2xl animate-fade-in-up animation-delay-1800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Secure Payment</h4>
                  <p className="text-sm text-gray-600">All payments are processed through secure, encrypted channels. Your financial information is protected.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1300ms' }}>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
            Payment History
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Receipt</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paymentHistory.map((payment, index) => (
                  <tr 
                    key={payment.id}
                    className={`hover:bg-gray-50 transition-colors duration-200 animate-slide-in-left`}
                    style={{ animationDelay: `${1400 + index * 100}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{payment.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{payment.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline transition-colors duration-200 group">
                        <Download className="w-4 h-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}