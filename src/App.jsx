import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import StudyPlan from './components/StudyPlan';
import Methodology from './components/Methodology';
import Requirements from './components/Requirements';
import FinancialSection from './components/FinancialSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuickStats />
        <StudyPlan />
        <Methodology />
        <Requirements />
        <FinancialSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
