"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { getJobs, saveJobs } from "@/utils/jobs"

export default function FreelancerDashboard() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [jobs, setJobs] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    setMounted(true)
    const u = localStorage.getItem("currentUser")
    if (u) {
      const parsed = JSON.parse(u)
      setUser(parsed)
      setJobs(getJobs())
    }
  }, [])

  if (!mounted || !allowed) return null

  function applyToJob(jobId) {
    const allJobs = getJobs()
    const updated = allJobs.map((job) => {
      if (job.id === jobId) {
        const alreadyApplied = job.candidates?.some(
          (c) => c.email === user.email
        )
        if (!alreadyApplied) {
          const newCandidates = [...(job.candidates || []), { email: user.email, name: user.name }]
          return { ...job, candidates: newCandidates }
        }
      }
      return job
    })
    saveJobs(updated)
    setJobs(updated)
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>👨‍💻 Painel do Freelancer</h1>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>
        Veja os serviços disponíveis e candidate-se.
      </p>

      {jobs.length === 0 ? (
        <p>Nenhum serviço disponível no momento.</p>
      ) : (
        <div className="grid">
          {jobs.map((job, idx) => {
            const alreadyApplied = job.candidates?.some(
              (c) => c.email === user.email
            )

            return (
              <div key={job.id || `job-${idx}`} className="card" style={{ padding: 20 }}>
                <h3>{job.title}</h3>
                <p>{job.description}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>
                  Publicado por: {job.client}
                </p>

                {alreadyApplied ? (
                  <p style={{ marginTop: 10, fontWeight: "bold", color: "green" }}>
                    ✅ Você já se candidatou
                  </p>
                ) : (
                  <button
                    className="button"
                    style={{ marginTop: 10 }}
                    onClick={() => applyToJob(job.id)}
                  >
                    Candidatar-se
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
