"use client"

import { useState, useEffect } from "react"
import { useRole } from "@/utils/useRole"

export default function PessoaProfile() {
  const allowed = useRole("pessoa")
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)

  const [serviceNeed, setServiceNeed] = useState("")

  useEffect(() => {
    setMounted(true)
    const current = JSON.parse(localStorage.getItem("currentUser") || "null")
    if (current) {
      setUser(current)

      const saved = JSON.parse(localStorage.getItem(`profile-${current.email}`) || "{}")
      if (saved.serviceNeed) setServiceNeed(saved.serviceNeed)
    }
  }, [])

  if (!mounted || !allowed || !user) return null

  function saveProfile(e) {
    e.preventDefault()
    const profileData = { serviceNeed }
    localStorage.setItem(`profile-${user.email}`, JSON.stringify(profileData))
    alert("Perfil salvo com sucesso!")
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1>🙋 Meu Perfil</h1>
      <p><b>Nome:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      <form onSubmit={saveProfile} className="card" style={{ marginTop: 20 }}>
        <div className="form-row">
          <label>Necessidade de Serviço</label>
          <input
            className="input"
            value={serviceNeed}
            onChange={(e) => setServiceNeed(e.target.value)}
            placeholder="Ex: Aplicativo de entregas"
          />
        </div>
        <button className="button" style={{ width: "100%" }}>Salvar alterações</button>
      </form>
    </main>
  )
}
