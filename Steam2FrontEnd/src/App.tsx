import { BrowserRouter } from 'react-router'
import { AppRouter } from './router/AppRouter'
import { CartProvider } from './presentation/stores'

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRouter />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App