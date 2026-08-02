import { BrowserRouter } from 'react-router'
import { AppRouter } from './router/AppRouter'
import { CartProvider } from './presentation/stores'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PayPalProvider } from '@paypal/react-paypal-js/sdk-v6';

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PayPalProvider
      clientId={import.meta.env.VITE_PAYPAL_CLIENT_ID}
      environment="sandbox"
      components={["paypal-payments"]}
      >
        <BrowserRouter>
          <CartProvider>
            <AppRouter />
          </CartProvider>
        </BrowserRouter> 
      </PayPalProvider>
    </QueryClientProvider>
  )
}

export default App