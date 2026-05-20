import React from 'react'
import profileImage from '../assets/profileImage.jpeg'

export default function AccountSettings({ onNavigate, user }) {
  return (
    <div className="min-h-screen bg-[#eef2f7] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-[360px] min-h-[calc(100vh-80px)] bg-white rounded-[40px] shadow-2xl p-6 border border-gray-200">
        <div className="border-b border-gray-200 pb-4 mb-6">
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className="inline-flex items-center gap-2 text-sm text-gray-600 font-medium mb-4"
          >
            <span className="inline-block w-3 h-3 border-t border-l border-gray-600 rotate-[-45deg]" />
            Back
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Account Settings</h1>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-shrink-0">
            <img
              src={user?.avatar || profileImage}
              alt={user?.email || 'User avatar'}
              className="w-20 h-20 rounded-full object-cover border border-gray-200"
            />
            <div className="absolute -bottom-1 -right-1 w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm-7 3V6a2 2 0 012-2h2.3l1-1h5.4l1 1H19a2 2 0 012 2v4h-2V6H5v4H3zm9 2a2 2 0 11-4 0 2 2 0 014 0zm-5 7h6v-2H9v2z" />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">{user?.email || 'User Name'}</h2>
            <p className="text-sm text-gray-600">{user?.email || 'user@email.com'}</p>
          </div>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  )
}
