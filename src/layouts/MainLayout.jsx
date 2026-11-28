import { Outlet } from 'react-router-dom'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingVisit from '../components/FloatingVisit'

export default function MainLayout() {
  return <><TopBar /><Navbar /><main><Outlet /></main><Footer /><FloatingVisit /></>
}
