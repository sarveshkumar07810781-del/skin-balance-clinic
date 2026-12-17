import {useState} from 'react';
import {AppointmentForm} from './components/AppointmentForm';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {TransformationsSection} from './components/TransformationsSection';
import {TREATMENTS, TreatmentsSection} from './components/TreatmentsSection';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(TREATMENTS[0].title);

  const scrollToAppointment = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setSelectedTreatment(treatmentTitle);
    }
    const target = document.getElementById('appointment');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F6F1E7]">
      <Navbar onBookClick={() => scrollToAppointment()} />
      <main className="flex-1">
        <Hero onBookClick={() => scrollToAppointment()} />
        <TreatmentsSection onSelectTreatment={(title) => scrollToAppointment(title)} />
        <TransformationsSection />
        <AppointmentForm selectedTreatment={selectedTreatment} />
      </main>
      <Footer />
    </div>
  );
}
