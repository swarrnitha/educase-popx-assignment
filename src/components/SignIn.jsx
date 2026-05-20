import React, { useState } from 'react'
import profileImage from '../assets/profileImage.jpeg'

export default function SignIn({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    console.log('Login attempt:', { email, password })
    onNavigate('accountsettings', { email, password, avatar: profileImage })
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

        <h1 className="text-3xl font-bold text-gray-900 mb-1">Signin to your</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">PopX account</h2>

        <p className="text-gray-500 text-sm mb-6 leading-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-purple-600 font-semibold text-xs mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-2xl mt-4"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
