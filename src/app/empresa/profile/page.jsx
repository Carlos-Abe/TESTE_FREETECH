"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function EmpresaProfile() {
  const allowed = useRole("empresa")
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)

  const [area, setArea] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    setMounted(true)
    const current = JSON.parse(localStorage.getItem("currentUser") || "null")
    if (current) {
      setUser(current)

      const saved = JSON.parse(localStorage.getItem(`profile-${current.email}`) || "{}")
      if (saved.area) setArea(saved.area)
      if (saved.description) setDescription(saved.description)
    }
  }, [])

  if (!mounted || !allowed || !user) return null

  function saveProfile(e) {
    e.preventDefault()
    const profileData = { area, description }
    localStorage.setItem(`profile-${user.email}`, JSON.stringify(profileData))
    alert("Perfil salvo com sucesso!")
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1>🏢 Perfil da Empresa</h1>
      <p><b>Nome:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      <form onSubmit={saveProfile} className="card" style={{ marginTop: 20 }}>
        <div className="form-row">
          <label>Área de Atuação</label>
          <input
            className="input"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Ex: Desenvolvimento de Software"
          />
        </div>
        <div className="form-row">
          <label>Descrição da Empresa</label>
          <textarea
            className="input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Fale um pouco sobre a empresa"
          />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>
    </main>
  )
}
