import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-600">
            VivahBio Studio
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome to your application
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            The project structure is ready. Add your application components and
            business logic to continue building VivahBio Studio.
          </p>
          <button
            className="mt-6 rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700"
            onClick={() => setCount((value) => value + 1)}
          >
            Interactions: {count}
          </button>
        </div>
      </section>
    </main>
  )
}
