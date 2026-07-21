import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Body from './components/body'
import Footer from './components/footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Body />
        </main>
        <Footer />
    </div>
  );
}

export default App


