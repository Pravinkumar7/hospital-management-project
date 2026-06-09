import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTop) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [location.state]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(125,211,252,0.14),_transparent_20%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Pravin Health Nexus
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Modern care system for hospital teams.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Pravin Health Nexus delivers a clean, responsive experience for healthcare teams that want fast insights, elegant screens, and intuitive controls across every device.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  onClick={() => navigate("/login")}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  Get started
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Preview dashboard
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-md sm:p-8">
              <div className="grid gap-5">
                <div className="rounded-[1.75rem] bg-slate-950/90 p-6 ring-1 ring-white/10">
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Live preview</p>
                  <p className="mt-4 text-3xl font-semibold text-white">See performance at a glance</p>
                  <div className="mt-5 space-y-4">
                    <div className="rounded-3xl bg-slate-900/80 p-4">
                      <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                        <span>Uptime</span>
                        <span className="font-semibold text-white">99.9%</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                        <div className="h-2 w-[94%] rounded-full bg-cyan-400" />
                      </div>
                    </div>
                    <div className="rounded-3xl bg-slate-900/80 p-4">
                      <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                        <span>Mobile score</span>
                        <span className="font-semibold text-white">A+</span>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                        <div className="h-2 w-[88%] rounded-full bg-cyan-400" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] bg-white/5 p-5 ring-1 ring-white/10">
                    <p className="text-sm text-slate-400">Trusted teams</p>
                    <p className="mt-3 text-2xl font-semibold text-white">140+</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/5 p-5 ring-1 ring-white/10">
                    <p className="text-sm text-slate-400">Positive feedback</p>
                    <p className="mt-3 text-2xl font-semibold text-white">4.8/5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-slate-950/20 backdrop-blur-md">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[1.75rem] bg-slate-950/90 p-6 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Fast launch</p>
                <p className="mt-4 text-xl font-semibold text-white">Ready in minutes</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">A polished onboarding flow that removes friction and keeps teams moving.</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-950/90 p-6 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Every screen</p>
                <p className="mt-4 text-xl font-semibold text-white">Adaptive layout</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">Clean visual structure for small phones through wide desktop displays.</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-950/90 p-6 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Insight first</p>
                <p className="mt-4 text-xl font-semibold text-white">Clear metrics</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">Focus on meaningful data with a dashboard designed for fast decisions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Facilities */}
        <section id="facilities" className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
          <div className="rounded-[2rem] border border-white/8 bg-slate-900/80 p-8 shadow-lg shadow-slate-950/20">
            <div className="lg:flex lg:items-start lg:justify-between lg:gap-8">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Our Facilities</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Comprehensive care, always available</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">A concise overview of services and facilities available to patients and clinical teams.</p>
              </div>

              <div className="mt-6 lg:mt-0 lg:flex-1">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
                  {[
                    '24/7 Emergency Care',
                    'Advanced Diagnostic Center',
                    'Modern Operation Theaters',
                    'Expert Specialist Doctors',
                    'ICU & Critical Care Units',
                    'Pharmacy & Blood Bank',
                    'Online Appointment Booking',
                    'Ambulance Services',
                    'Physiotherapy & Rehabilitation',
                    'Comfortable Patient Rooms',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <p className="text-sm text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities categories */}
        <section id="facilities-categories" className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
          <div className="rounded-[2rem] border border-white/8 bg-slate-900/80 p-8 shadow-lg shadow-slate-950/20">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: '🚗 Additional Amenities',
                  items: ['Comfortable Patient Rooms', 'Pharmacy & Blood Bank', 'Ambulance Services'],
                },
                {
                  title: '💻 Digital Services',
                  items: ['Online Appointment Booking', 'Telemedicine', 'Patient Portal & Records'],
                },
                {
                  title: '🛏️ Patient Care Facilities',
                  items: ['ICU & Critical Care Units', 'Physiotherapy & Rehabilitation', 'Nursing Support'],
                },
                {
                  title: '🏥 Medical Facilities',
                  items: ['Advanced Diagnostic Center', 'Operation Theaters', 'Laboratory Services'],
                },
                {
                  title: '👨‍⚕️ Specialist Departments',
                  items: ['Expert Specialist Doctors', 'Surgery', 'Cardiology & Neurology'],
                },
                {
                  title: '🔬 Diagnostic Services',
                  items: ['Imaging (X-ray, MRI)', 'Pathology & Lab Tests', 'Point-of-care testing'],
                },
              ].map((card) => (
                <div key={card.title} className="rounded-lg bg-slate-950/90 p-6 ring-1 ring-white/6">
                  <h3 className="flex items-center gap-3 text-lg font-semibold text-white">{card.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Departments & Services (detailed) */}
        <section id="departments" className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
          <div className="rounded-[2rem] border border-white/8 bg-slate-900/80 p-8 shadow-lg shadow-slate-950/20">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Large checklist card */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Advanced Medical Facilities</p>
                <h3 className="mt-4 text-xl font-semibold text-white">Robust specialty centers & advanced care</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Robotic Surgery',
                    'Organ Transplant Unit',
                    'Dialysis Center',
                    'Cancer Treatment Center',
                    'Heart Care Center',
                    'Stroke Care Unit',
                    'Pain Management Clinic',
                    'Sleep Disorder Clinic',
                    'Fertility & IVF Center',
                    'Mental Health & Counseling Services',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Women's & Children's Care */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Women's & Children's Care</p>
                <h3 className="mt-4 text-xl font-semibold text-white">Maternity, pediatrics and newborn care</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Maternity Services',
                    'Prenatal & Postnatal Care',
                    'Labor & Delivery Suites',
                    'Pediatric Intensive Care Unit (PICU)',
                    'Child Vaccination Programs',
                    'Lactation Counseling',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Senior & Emergency */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Senior & Emergency Care</p>
                <h3 className="mt-4 text-xl font-semibold text-white">Critical, geriatric and emergency services</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Geriatric Care',
                    'Home Healthcare Services',
                    'Chronic Disease Management',
                    'Palliative Care',
                    'Air Ambulance Coordination',
                    'Trauma & Burn Care',
                    'Poison Treatment Center',
                    'Disaster Response Team',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {/* Patient Convenience */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Patient Convenience</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Online Doctor Consultation',
                    'Appointment Scheduling',
                    'Digital Prescriptions',
                    'Health Records Access',
                    'Cashless Insurance Support',
                    'International Patient Services',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Comfort & Hospitality */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Comfort & Hospitality</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Cafeteria & Food Court',
                    'Prayer/Meditation Room',
                    'Family Waiting Areas',
                    'Children\'s Play Area',
                    'ATM Facility',
                    'Gift Shop',
                    'Accommodation for Attendants',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Safety & Wellness */}
              <div className="rounded-[1.5rem] bg-slate-950/90 p-6 ring-1 ring-white/6">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Safety, Quality & Wellness</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    'Infection Control Program',
                    'NABH/JCI Accredited Services',
                    '24/7 Security',
                    'Fire Safety Systems',
                    'Patient Safety Monitoring',
                    'Preventive Health Checkups',
                    'Yoga & Wellness Sessions',
                    'Nutrition Counseling',
                    'Smoking & Alcohol Cessation Programs',
                  ].map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L8 11.172 4.707 7.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mt-8 rounded-[1.5rem] bg-gradient-to-r from-slate-900/90 to-slate-800/80 p-6 ring-1 ring-white/6">
              <h3 className="text-lg font-semibold text-white">Why Choose Us</h3>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  '24/7 Emergency & Trauma Care',
                  '100+ Experienced Doctors',
                  'Advanced ICU & Critical Care',
                  'Modern MRI, CT Scan & Diagnostics',
                  'Cashless Insurance Support',
                  'Online Appointments & Telemedicine',
                  'Patient-Centered Care',
                  'NABH Accredited Quality Standards',
                  'State-of-the-Art Operation Theaters',
                  'Ambulance Services Available Round the Clock',
                ].map((it) => (
                  <div key={it} className="flex items-center gap-3 text-sm text-slate-200">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 text-slate-950">✔</span>
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 pb-16 lg:px-8 min-h-screen flex items-center">
          <div className="rounded-[2rem] border border-white/8 bg-slate-900/80 p-8 shadow-lg shadow-slate-950/20">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-white-300">About</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">About Pravin Health Nexus</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">Pravin Health Nexus is a lightweight hospital management interface built to improve patient flow, streamline appointments, and give care teams a unified operations view. Designed for performance, accessibility, and responsive use across devices.</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-3"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-400" /> Patient & appointment management</li>
                  <li className="flex items-start gap-3"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-400" /> Real-time dashboard & alerts</li>
                  <li className="flex items-start gap-3"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-400" /> Secure role-based access</li>
                </ul>
              </div>
              <div className="rounded-[1.5rem] bg-white/5 p-6 ring-1 ring-white/6">
                <p className="text-sm text-slate-400">Core features</p>
                <div className="mt-4 grid gap-4">
                  <div className="rounded-lg bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-300">Appointment scheduling, cancellations and reminders</p>
                  </div>
                  <div className="rounded-lg bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-300">Patient records and quick lookup</p>
                  </div>
                  <div className="rounded-lg bg-slate-900/80 p-4">
                    <p className="text-sm text-slate-300">Performance metrics and operational insights</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8 min-h-screen flex items-center">
          <div className="rounded-[2rem] border border-white/8 bg-gradient-to-tr from-slate-900/80 to-slate-850/70 p-8 shadow-xl shadow-slate-950/30">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Contact</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Get in touch with Pravin</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">For demos, integrations, or custom deployments, contact Pravin Rathod. We can tailor a solution for your hospital's needs.</p>
                <div className="mt-6 space-y-3 text-sm text-slate-300">
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="mt-1 font-semibold text-white">pravin.rathod@example.com</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="mt-1 font-semibold text-white">+91 12345 67890</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] bg-white/5 p-6 ring-1 ring-white/6">
                <p className="text-sm text-slate-400">Send a message</p>
                <form className="mt-4 grid gap-3">
                  <input aria-label="Name" placeholder="Your name" className="w-full rounded-lg bg-slate-900/80 px-4 py-3 text-white outline-none" />
                  <input aria-label="Email" placeholder="you@example.com" className="w-full rounded-lg bg-slate-900/80 px-4 py-3 text-white outline-none" />
                  <textarea aria-label="Message" placeholder="How can we help?" rows={4} className="w-full rounded-lg bg-slate-900/80 px-4 py-3 text-white outline-none" />
                  <button type="button" className="mt-2 inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Send message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
