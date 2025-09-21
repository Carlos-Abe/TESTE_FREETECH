"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { getJobsByUser, removeJob } from "@/utils/jobs"

export default function PessoaDashboard() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    setMounted(true)
    const u = localStorage.getItem("currentUser")
    if (u) {
      const parsed = JSON.parse(u)
      setUser(parsed)
      setJobs(getJobsByUser(parsed.email))
    }
  }, [])

  if (!mounted || !allowed) return null

  function deleteJob(id) {
    removeJob(id)
    if (user) setJobs(getJobsByUser(user.email))
  }

  function getCandidateDetails(email) {
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const found = users.find((u) => u.email === email)
    return found ? found : { name: email, email }
  }

  return (
    <main style={{ maxWidth: 900, margin: "30px auto", padding: "0 20px" }}>
      <h1>🙋‍♂️ Painel da Pessoa Física</h1>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>
        Gerencie seus serviços publicados e veja os freelancers que se candidataram.
      </p>

      {jobs.length === 0 ? (
        <p>Nenhum serviço publicado ainda.</p>
      ) : (
        <div className="grid">
          {jobs.map((job, idx) => (
            <div key={job.id || `job-${idx}`} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>

              <button
                className="button"
                style={{ background: "crimson", border: "none", marginTop: 10 }}
                onClick={() => deleteJob(job.id)}
              >
                Excluir
              </button>

              {job.candidates && job.candidates.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <p style={{ fontWeight: "bold" }}>
                    Candidatos ({job.candidates.length}):
                  </p>
                  <ul style={{ paddingLeft: 18, fontSize: 14 }}>
                    {job.candidates.map((c, i) => {
                      const cand = getCandidateDetails(c.email || c)
                      return (
                        <li key={`${job.id || idx}-${cand.email}-${i}`}>
                          <a
                            href={`/freelancer/${cand.email}`}
                            style={{ color: "var(--accent)" }}
                          >
                            {cand.name} ({cand.email})
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
