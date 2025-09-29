"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { getJobsByUser } from "@/utils/jobs"

export default function EmpresaPublicProfile() {
  const { email } = useParams()
  const [mounted, setMounted] = useState(false)
  const [empresa, setEmpresa] = useState(null)
  const [jobs, setJobs] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    setMounted(true)

    if (email) {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const found = users.find((u) => u.email === email && u.role === "empresa")

      if (found) {
        const profile = JSON.parse(localStorage.getItem(`profile-${found.email}`) || "{}")
        const reviewsData = JSON.parse(localStorage.getItem(`reviews-${found.email}`) || "[]")
        const jobsData = getJobsByUser(found.email)

        setEmpresa({ ...found, ...profile })
        setJobs(jobsData)
        setReviews(reviewsData)
      }
    }
  }, [email])

  if (!mounted) return null

  if (!empresa) {
    return (
      <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
        <p>Empresa não encontrada.</p>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
      <h1>🏢 {empresa.name}{" "}
        {empresa.verified && (
          <span style={{ color: "green", fontSize: "16px" }}>✅ Empresa Verificada</span>
        )}
      </h1>
      <p style={{ color: "var(--muted)" }}>Email: {empresa.email}</p>

      {/* Serviços publicados */}
      <h2 style={{ marginTop: 30 }}>📝 Serviços publicados</h2>
      {jobs.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Nenhum serviço publicado ainda.</p>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <div key={job.id} className="card" style={{ padding: 20 }}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>

              {/* Candidatos */}
              {job.candidates && job.candidates.length > 0 && (
                <div style={{ marginTop: 10 }}>
                  <h4>Candidatos:</h4>
                  <ul style={{ paddingLeft: 18 }}>
                    {job.candidates.map((c) => (
                      <li key={c.email}>
                        <a href={`/freelancer/${c.email}`} style={{ color: "var(--accent)" }}>
                          {c.name}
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

      {/* Avaliações */}
      <h2 style={{ marginTop: 30 }}>⭐ Avaliações</h2>
      {reviews.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Ainda sem avaliações.</p>
      ) : (
        <div className="grid">
          {reviews.map((r) => (
            <div key={r.id} className="card" style={{ padding: 20 }}>
              <h3>De: {r.from}</h3>
              <p>{"⭐".repeat(r.rating)} ({r.rating}/5)</p>
              <p style={{ color: "var(--muted)" }}>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
