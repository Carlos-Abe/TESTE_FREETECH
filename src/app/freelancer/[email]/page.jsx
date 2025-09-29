"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { getJobs } from "@/utils/jobs"

export default function FreelancerPublicProfile() {
  const { email } = useParams()
  const [mounted, setMounted] = useState(false)
  const [freelancer, setFreelancer] = useState(null)
  const [portfolio, setPortfolio] = useState([])
  const [reviews, setReviews] = useState([])
  const [appliedJobs, setAppliedJobs] = useState([])

  useEffect(() => {
    setMounted(true)

    if (email) {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const found = users.find((u) => u.email === email && u.role === "freelancer")

      if (found) {
        const profile = JSON.parse(localStorage.getItem(`profile-${found.email}`) || "{}")
        const portfolioData = JSON.parse(localStorage.getItem(`portfolio-${found.email}`) || "[]")
        const reviewsData = JSON.parse(localStorage.getItem(`reviews-${found.email}`) || "[]")

        // pegar todos os jobs e filtrar os que esse freelancer se candidatou
        const jobs = getJobs()
        const applied = jobs.filter((job) =>
          job.candidates?.some((c) => c.email === found.email)
        )

        setFreelancer({ ...found, ...profile })
        setPortfolio(portfolioData)
        setReviews(reviewsData)
        setAppliedJobs(applied)
      }
    }
  }, [email])

  if (!mounted) return null

  if (!freelancer) {
    return (
      <main style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
        <h1>Freelancer não encontrado</h1>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
      <h1>👤 Perfil do Freelancer</h1>
      <div className="card" style={{ padding: 20, marginBottom: 30 }}>
        <h2>{freelancer.name}</h2>
        <p><b>Email:</b> {freelancer.email}</p>
        {freelancer.skills && <p><b>Habilidades:</b> {freelancer.skills}</p>}
        {freelancer.bio && <p style={{ color: "var(--muted)" }}>{freelancer.bio}</p>}
      </div>

      <section style={{ marginBottom: 30 }}>
        <h2>📂 Portfólio</h2>
        {portfolio.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Nenhum trabalho publicado ainda.</p>
        ) : (
          <ul>
            {portfolio.map((w) => (
              <li key={w.id} style={{ marginBottom: 8 }}>
                <a href={w.link} target="_blank" style={{ color: "var(--accent)" }}>
                  {w.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ marginBottom: 30 }}>
        <h2>📝 Trabalhos Candidatados</h2>
        {appliedJobs.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Ainda não se candidatou a nenhum serviço.</p>
        ) : (
          <div className="grid">
            {appliedJobs.map((job) => (
              <div key={job.id} className="card" style={{ padding: 16 }}>
                <h3>{job.title}</h3>
                <p>{job.description}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>Publicado por: {job.client}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>⭐ Avaliações</h2>
        {reviews.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Nenhuma avaliação recebida.</p>
        ) : (
          <div className="grid">
            {reviews.map((r) => (
              <div key={r.id} className="card" style={{ padding: 16 }}>
                <p><b>De:</b> {r.from}</p>
                <p>{"⭐".repeat(r.rating)} ({r.rating}/5)</p>
                <p style={{ color: "var(--muted)" }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
