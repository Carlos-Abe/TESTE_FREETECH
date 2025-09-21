"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"
import { getJobs } from "@/utils/jobs"

export default function FreelancerProfile() {
  const allowed = useRole("freelancer")
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)

  const [skills, setSkills] = useState("")
  const [bio, setBio] = useState("")
  const [appliedJobs, setAppliedJobs] = useState([])

  useEffect(() => {
    setMounted(true)
    const current = JSON.parse(localStorage.getItem("currentUser") || "null")
    if (current) {
      setUser(current)

      // perfil salvo
      const saved = JSON.parse(localStorage.getItem(`profile-${current.email}`) || "{}")
      if (saved.skills) setSkills(saved.skills)
      if (saved.bio) setBio(saved.bio)

      // buscar jobs e filtrar os que o freelancer aplicou
      const jobs = getJobs()
      const applied = jobs.filter((job) =>
        job.candidates?.some((c) => c.email === current.email)
      )
      setAppliedJobs(applied)
    }
  }, [])

  if (!mounted || !allowed || !user) return null

  function saveProfile(e) {
    e.preventDefault()
    const profileData = { skills, bio }
    localStorage.setItem(`profile-${user.email}`, JSON.stringify(profileData))
    alert("Perfil salvo com sucesso!")
  }

  return (
    <main style={{ maxWidth: 700, margin: "40px auto", padding: 20 }}>
      <h1>👨‍💻 Meu Perfil</h1>
      <p><b>Nome:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      <form onSubmit={saveProfile} className="card" style={{ marginTop: 20, marginBottom: 30 }}>
        <div className="form-row">
          <label>Minhas Habilidades</label>
          <input
            className="input"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Ex: React, Node.js, Figma..."
          />
        </div>
        <div className="form-row">
          <label>Sobre mim</label>
          <textarea
            className="input"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Fale um pouco sobre sua experiência"
          />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>

      <section>
        <h2>📌 Minhas Candidaturas</h2>
        {appliedJobs.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Você ainda não se candidatou a nenhum serviço.</p>
        ) : (
          <div className="grid">
            {appliedJobs.map((job) => (
              <div key={job.id} className="card" style={{ padding: 16 }}>
                <h3>{job.title}</h3>
                <p>{job.description}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>Área: {job.area}</p>
                <p style={{ fontSize: 14, color: "var(--muted)" }}>
                  Publicado por:{" "}
                  <a href={`/${job.role}/${job.createdBy}`} style={{ color: "var(--accent)" }}>
                    {job.client}
                  </a>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
