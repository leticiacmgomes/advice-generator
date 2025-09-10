import { useState, useEffect } from 'react'
import axios from 'axios'



import { AdviceBox } from './components/AdviceBox'
import { Loading } from './components/Loading'

import './App.css'

function App() {
  const [currentAdvice, setCurrentAdvice] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchAdivice = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get('https://api.adviceslip.com/advice')
        setCurrentAdvice(response.data.slip)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAdivice()
  }, [])

  return (
    <div className='App'>
      {isLoading && <Loading />}
      {!isLoading && currentAdvice && (
        <AdviceBox 
          currentAdvice={currentAdvice}
          getRandomAdvice={fetchAdivice}
        />
      )}
    </div>
  )
}

export default App
