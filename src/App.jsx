import React, { useState } from 'react'
import Welcome from './components/Welcome'
import SignIn from './components/SignIn'
import CreateAccount from './components/CreateAccount'
import AccountSettings from './components/AccountSettings'

function App() {
  const [currentPage, setCurrentPage] = useState('welcome')
  const [user, setUser] = useState(null)

  const handleNavigate = (page, userData = null) => {
    if (userData) {
      setUser(userData)
    }
    setCurrentPage(page)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <Welcome onNavigate={handleNavigate} />
      case 'signin':
        return <SignIn onNavigate={handleNavigate} />
      case 'createaccount':
        return <CreateAccount onNavigate={handleNavigate} />
      case 'accountsettings':
        return <AccountSettings onNavigate={handleNavigate} user={user} />
      default:
        return <Welcome onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen bg-[#eef2f7]">
      {renderPage()}
    </div>
  )
}

export default App
