import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { AuthModalProvider } from '@/features/auth'
import {
  AboutPage,
  FeaturesPage,
  HomePage,
  OpenAuthPage,
  PricingPage,
  ServicesPage,
} from '@/pages'

function App() {
  return (
    <BrowserRouter>
      <AuthModalProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="login" element={<OpenAuthPage mode="login" />} />
            <Route path="register" element={<OpenAuthPage mode="register" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthModalProvider>
    </BrowserRouter>
  )
}

export default App
