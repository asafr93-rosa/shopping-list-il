import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import SearchPage from './pages/SearchPage'
import ListPage from './pages/ListPage'
import BottomNav from './components/layout/BottomNav'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col" style={{ height: '100%', background: '#0D1117' }}>
        <main className="flex-1 overflow-hidden" style={{ paddingBottom: '64px' }}>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/list" element={<ListPage />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#161B22',
            color: '#E6EDF3',
            border: '1px solid #30363D',
            fontFamily: "'Sora', system-ui, sans-serif",
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#00D4AA', secondary: '#0D1117' },
          },
          error: {
            iconTheme: { primary: '#F85149', secondary: '#0D1117' },
          },
        }}
      />
    </BrowserRouter>
  )
}
