import React, { useState } from 'react'

export default function CreateAccount({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Account creation:', formData)
    onNavigate('signin')
  }

  return (
    <div className="min-h-screen bg-[#eef2f7] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-[360px] min-h-[calc(100vh-80px)] bg-white rounded-[40px] shadow-2xl p-6 border border-gray-200">
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="inline-flex items-center gap-2 text-sm text-gray-600 font-medium mb-6"
        >
          <span className="inline-block w-3 h-3 border-t border-l border-gray-600 rotate-[-45deg]" />
          Back
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Create your PopX account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">Phone number *</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">Email address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">Company name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="py-3">
            <p className="text-gray-700 font-medium text-sm mb-2">Are you an Agency? *</p>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                  className="w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700 text-sm">Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                  className="w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700 text-sm">No</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-2xl mt-2"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
