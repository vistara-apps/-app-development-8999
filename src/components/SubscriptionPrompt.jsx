import React from 'react'
import { Crown, ArrowRight } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export const SubscriptionPrompt = ({ message }) => {
  const { upgradeSubscription } = useUser()

  const plans = [
    {
      name: 'Pro',
      price: '$10',
      tier: 'pro',
      features: ['Unlimited animations', 'More storage', 'Advanced templates'],
    },
    {
      name: 'Creator',
      price: '$25',
      tier: 'creator',
      features: ['Pro features', 'Priority support', 'Exclusive templates'],
      popular: true,
    },
  ]

  return (
    <div className="card bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <Crown className="w-8 h-8 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900">Upgrade to Continue</h3>
          <p className="text-gray-600">{message}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {plans.map((plan) => (
            <div
              key={plan.tier}
              className={`p-4 rounded-lg border-2 transition-colors ${
                plan.popular
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">{plan.name}</h4>
                  {plan.popular && (
                    <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {plan.price}<span className="text-sm font-normal text-gray-600">/month</span>
                </div>
                <ul className="space-y-1 text-sm text-gray-600">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <ArrowRight className="w-3 h-3 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => upgradeSubscription(plan.tier)}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? 'bg-primary text-white hover:bg-primary/90'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}