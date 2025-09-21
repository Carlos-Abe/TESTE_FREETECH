"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { addJob, getJobsByUser, removeJob } from "@/utils/jobs"

export default function PessoaNewJob() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [area, setArea] = useState("")
  const [jobs, setJobs] = useState([])
  const [user, setUser] = useState(null)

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

  function handleSubmit(e) {
    e.preventDefault()
    if (!title || !description || !area) {
      alert("Preencha todos os campos!")
      return
    }

    addJob({
      title,
      description,
      area,
      createdBy: user.email,
      client: user.name,
      role: user.role,
    })

    setJobs(getJobsByUser(user.email))
    setTitle("")
    setDescription("")
    setArea("")
  }

  function deleteJob(id) {
    removeJob(id)
    setJobs(getJobsByUser(user.email))
  }

  return (
    <main style={{ maxWidth: 800, margin: "30px auto", padding: "0 20px" }}>
      <h1>📝 Contratar Serviço</h1>
      <form onSubmit={handleSubmit} className="card" style={{ marginBottom: 30 }}>
        <div className="form-row">
          <label>Título</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Descrição</label>
          <textarea
            className="input"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Área</label>
          <input className="input" value={area} onChange={(e) => setArea(e.target.value)} />
        </div>
        <button className="button">Publicar</button>
      </form>

      <h2>📌 Meus Serviços</h2>
      {jobs.length === 0 ? (
        <p>Nenhum serviço publicado.</p>
      ) : (
        <div className="grid">
          {jobs.map((job, idx) => (
            <div key={`${job.id}-${idx}`} className="card" style={{ padding: 20 }}>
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
                  <ul style={{ paddingLeft: 18 }}>
                    {job.candidates.map((c, cidx) => (
                      <li key={`${job.id}-cand-${c.email}-${cidx}`}>
                        <a href={`/freelancer/${c.email}`} style={{ color: "var(--accent)" }}>
                          {c.name} ({c.email})
                        </a>
                      </li>
                    ))}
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
