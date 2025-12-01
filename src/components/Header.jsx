import { useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
        <div
          onClick={() => navigate('/')}
          className="cursor-pointer touch-manipulation flex items-center"
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 text-right" dir="rtl">
            فاني للألمنيوم والزجاج والستائر
          </h1>
        </div>
      </div>
    </header>
  )
}

export default Header

