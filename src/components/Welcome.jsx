import React from 'react'

export default function Welcome({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#eef2f7] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-[360px] min-h-[calc(100vh-80px)] bg-white rounded-[40px] shadow-2xl p-6 border border-gray-200 flex flex-col justify-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to PopX</h2>

          <p className="text-gray-500 text-sm mb-8 leading-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div>
          <button
            onClick={() => onNavigate('createaccount')}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-2xl mb-3"
          >
            Create Account
          </button>

          <button
            onClick={() => onNavigate('signin')}
            className="w-full bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold py-3 rounded-2xl"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  )
}
