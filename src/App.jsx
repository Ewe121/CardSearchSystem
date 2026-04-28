import { useState } from 'react'
import Header from './components/Header'
import Card from './components/Card'

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Card searchQuery={searchQuery} />
    </>
  )
}

export default App