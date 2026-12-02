import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { routes } from './lib/routes'
import Home from './pages/Home'
import About from './pages/About'
import Treatments from './pages/Treatments'
import Doctors from './pages/Doctors'
import Results from './pages/Results'
import Journal from './pages/Journal'
import JournalArticle from './pages/Journal/Article'
import Contact from './pages/Contact'
import Consultation from './pages/Consultation'
import { DisclaimerPage, PrivacyPage, TermsPage } from './pages/Legal'
import { Layout } from './components/layout/Layout'
import { PlaceholderPage } from './components/shared/PlaceholderPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route path={routes.home} element={<Home />} />
          <Route path={routes.about} element={<About />} />
          <Route path={routes.treatments} element={<Treatments />} />
          <Route path="/treatments/:category" element={<Treatments />} />
          <Route path="/treatments/:category/:treatment" element={<Treatments />} />
          <Route path={routes.doctors} element={<Doctors />} />
          <Route path="/doctors/:slug" element={<Doctors />} />
          <Route path={routes.results} element={<Results />} />
          <Route path={routes.journal} element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalArticle />} />
          <Route path={routes.contact} element={<Contact />} />
          <Route path={routes.consultation} element={<Consultation />} />
          <Route path={routes.privacy} element={<PrivacyPage />} />
          <Route path={routes.terms} element={<TermsPage />} />
          <Route path={routes.disclaimer} element={<DisclaimerPage />} />
          <Route path="/admin/*" element={<PlaceholderPage title="Admin" phase="Booking system, needs Supabase" />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" phase="404" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
