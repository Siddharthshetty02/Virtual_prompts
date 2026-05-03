import { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  CheckCircle, 
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Vote,
  Landmark
} from 'lucide-react';
import './index.css';

const faqs = [
  {
    question: "Who is eligible to vote in India?",
    answer: "Any Indian citizen who is 18 years of age or older on the qualifying date (usually January 1st of the election year) and is enrolled in the voter list (electoral roll) is eligible to vote. Certain individuals may be disqualified due to specific legal reasons."
  },
  {
    question: "How do I register to vote?",
    answer: "You can register online through the Voter Service Portal (voters.eci.gov.in) by filling out Form 6. You can also apply offline by submitting Form 6 to the Electoral Registration Officer (ERO) of your constituency."
  },
  {
    question: "What documents do I need to vote?",
    answer: "To vote, you need your Voter ID card (EPIC). If you don't have it, the Election Commission usually allows alternative photo ID documents like an Aadhaar card, PAN card, Passport, or Driving License, provided your name is on the voter list."
  },
  {
    question: "What is an EVM?",
    answer: "EVM stands for Electronic Voting Machine. It is an electronic device used for casting votes. It consists of a Control Unit and a Balloting Unit, ensuring a secure and fast voting process while eliminating invalid votes."
  }
];

function App() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <nav className="navbar">
        <div className="container flex justify-between items-center">
          <div className="nav-logo">
            <Vote size={32} />
            <span>DemocraLearn</span>
          </div>
          <div className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#process" className="nav-link">The Process</a>
            <a href="#importance" className="nav-link">Why Vote?</a>
            <a href="#faq" className="nav-link">FAQ</a>
          </div>
          <button aria-label="Register Now on ECI portal" className="btn btn-primary" onClick={() => window.open('https://voters.eci.gov.in/', '_blank')}>
            Register Now
          </button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="container flex items-center justify-between gap-8">
          <div className="hero-content">
            <h1>Empowering Voices Through <span className="text-primary">Electoral Education</span></h1>
            <p>Understand the democratic process, know your rights, and make your voice heard. A complete guide to the Indian election system.</p>
            <div className="flex gap-4">
              <a href="#process" className="btn btn-primary">
                Explore Process <ArrowRight size={20} />
              </a>
              <a href="#importance" className="btn btn-outline">
                Why it Matters
              </a>
            </div>
          </div>
          <div className="hero-image">
            {/* Using lucide icons to create a composite hero illustration */}
            <div style={{ position: 'relative', width: '300px', height: '300px' }}>
               <div style={{ position: 'absolute', top: '10%', left: '10%', padding: '2rem', background: 'white', borderRadius: '50%', boxShadow: 'var(--shadow-lg)', zIndex: 3 }}>
                 <Vote size={64} color="var(--primary)" />
               </div>
               <div style={{ position: 'absolute', top: '40%', right: '0', padding: '1.5rem', background: 'white', borderRadius: '50%', boxShadow: 'var(--shadow-lg)', zIndex: 2 }}>
                 <Users size={48} color="var(--secondary)" />
               </div>
               <div style={{ position: 'absolute', bottom: '10%', left: '30%', padding: '1.5rem', background: 'white', borderRadius: '50%', boxShadow: 'var(--shadow-lg)', zIndex: 1 }}>
                 <Landmark size={48} color="var(--text-main)" />
               </div>
               <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '50%', zIndex: 0 }}></div>
            </div>
          </div>
        </div>
      </section>

      <section id="importance" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Why Your Vote Matters</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="card">
              <div className="card-icon">
                <Users size={24} />
              </div>
              <h3>Shape the Future</h3>
              <p className="text-muted mt-2">Voting is your chance to stand up for the issues you care about like public transportation, raising minimum wage, or funding local schools.</p>
            </div>
            <div className="card">
              <div className="card-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)' }}>
                <ShieldCheck size={24} />
              </div>
              <h3>Democratic Right</h3>
              <p className="text-muted mt-2">It is a fundamental right granted by the constitution. Many fought for this right, and exercising it honors that legacy.</p>
            </div>
            <div className="card">
              <div className="card-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B' }}>
                <CheckCircle size={24} />
              </div>
              <h3>Accountability</h3>
              <p className="text-muted mt-2">Elections hold elected officials accountable for their actions and decisions while in office.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section">
        <div className="container">
          <h2 className="section-title">The Electoral Process</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>1. Voter Registration</h3>
                <p>Ensure your name is on the electoral roll. Apply via Form 6 online or offline if you are 18+.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2. Announcement of Elections</h3>
                <p>The Election Commission of India (ECI) announces the schedule, dates, and phases of the elections.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>3. Nomination of Candidates</h3>
                <p>Political parties and independent candidates file their nomination papers with the Returning Officer.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>4. Campaigning</h3>
                <p>Candidates present their manifestos and campaign to the public. This ends 48 hours before polling.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>5. Polling Day</h3>
                <p>Voters visit their designated polling booths and cast their votes using Electronic Voting Machines (EVMs).</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>6. Counting & Results</h3>
                <p>Votes are counted under strict supervision, and the candidate with the highest votes is declared the winner.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="section">
        <div className="container">
          <h2 className="section-title">Election Commission of India</h2>
          <div style={{ width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <iframe 
              title="Election Commission of India Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1643444453535!2d77.2119102150824!3d28.62483108242083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd34c2ab1589%3A0xc6fb04c86b245e39!2sElection%20Commission%20of%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </section>

      <section id="faq" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="accordion">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`accordion-item ${activeFaq === index ? 'active' : ''}`}
              >
                <div 
                  className="accordion-header"
                  onClick={() => toggleFaq(index)}
                  role="button"
                  aria-expanded={activeFaq === index}
                  tabIndex={0}
                  onKeyDown={(e) => { if(e.key === 'Enter') toggleFaq(index) }}
                >
                  {faq.question}
                  {activeFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                <div className="accordion-content">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ backgroundColor: 'var(--dark)', color: 'white', padding: '3rem 0', textAlign: 'center' }}>
        <div className="container">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Vote size={24} color="var(--primary)" />
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>DemocraLearn</span>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Educating citizens for a stronger democracy.
          </p>
          <div style={{ borderTop: '1px solid #1E293B', paddingTop: '2rem', color: '#64748B', fontSize: '0.875rem' }}>
            © 2026 DemocraLearn. Built for educational purposes.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
