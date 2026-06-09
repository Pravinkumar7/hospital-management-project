import React from "react";

function Dashboard() {
  const stats = [
    { label: "Total Doctors", value: "128", delta: "+14%" },
    { label: "Total Patients", value: "4,560", delta: "+8%" },
    { label: "Appointments", value: "312", delta: "+22%" },
    { label: "Open Tickets", value: "18", delta: "-4%" },
  ];

  const cards = [
    {
      title: "Upcoming Appointments",
      description: "Your next appointments are lined up and ready to manage.",
      highlight: "12 scheduled today",
    },
    {
      title: "Patient Satisfaction",
      description: "Track feedback and satisfaction trends across the care team.",
      highlight: "94% positive",
    },
    {
      title: "System Alerts",
      description: "Review alerts to keep operations running smoothly.",
      highlight: "3 new warnings",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_25px_80px_-50px_rgba(15,23,42,0.35)] lg:flex-row lg:items-center lg:justify-between lg:gap-0">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Dashboard</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">Pravin Health Nexus Console</h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600">A modern dashboard experience with real-time health insights, quick actions, and responsive layout for every screen.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:w-[360px]">
            <div className="rounded-3xl bg-slate-950 p-4 text-slate-100 shadow-lg shadow-slate-900/10">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Active session</p>
              <p className="mt-3 text-2xl font-semibold">Admin</p>
            </div>
            <div className="rounded-3xl bg-white p-4 text-slate-900 shadow-lg shadow-slate-900/5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Status</p>
              <p className="mt-3 text-2xl font-semibold text-cyan-600">All systems nominal</p>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <div className="mt-4 flex items-end justify-between gap-4">
                <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">{stat.delta}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.85fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Today&apos;s summary</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-900">Key metrics at a glance</h2>
                </div>
                <button className="inline-flex items-center justify-center rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500">
                  Refresh data
                </button>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Completed tasks</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">82%</p>
                </div>
                <div className="rounded-[1.5rem] bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Response time</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">240ms</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {cards.map((card) => (
                <div key={card.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{card.title}</p>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{card.description}</p>
                  <p className="mt-5 text-lg font-semibold text-slate-900">{card.highlight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-cyan-600 to-slate-900 p-6 text-white shadow-xl shadow-cyan-600/10">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Action panel</p>
              <h2 className="mt-4 text-2xl font-semibold">Run daily operations</h2>
              <p className="mt-4 text-sm text-cyan-100/85">Review patient intake, update appointment schedules, and assign tasks for your care teams from one board.</p>
              <div className="mt-6 grid gap-3">
                <button className="rounded-3xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Review schedule</button>
                <button className="rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">View alerts</button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Recent updates</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">Live operations feed</h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">4 min ago</span>
              </div>
              <ul className="mt-6 space-y-4 text-sm text-slate-600">
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">New patient registration completed in Cardiology.</li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">Team notified about the updated scheduling window.</li>
                <li className="rounded-3xl border border-slate-200 bg-slate-50 p-4">All systems are operating within expected health thresholds.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard