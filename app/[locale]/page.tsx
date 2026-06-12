'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import OriginalPage from '@/components/pages/OriginalPage'
import CollectivePage from '@/components/pages/CollectivePage'
import Footer from '@/components/Footer'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('original')

  return (
    <div>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      {currentPage === 'original' && <OriginalPage />}
      {currentPage === 'collective' && <CollectivePage />}
      <Footer />
    </div>
  )
}
