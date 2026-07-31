import { BrowserRouter } from 'react-router'
import { AppRouter } from './router/AppRouter'
import { CartProvider } from './presentation/stores'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <CartProvider>
          <AppRouter />
        </CartProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App