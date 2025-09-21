"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Register() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("freelancer")

  // campo extra para empresas
  const [agreeVerification, setAgreeVerification] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  function handleRegister(e) {
    e.preventDefault()

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    if (users.some((u) => u.email === email)) {
      alert("Esse email já está cadastrado.")
      return
    }

    // 🔒 validação para empresas
    if (role === "empresa" && !agreeVerification) {
      alert("Para registrar uma empresa, você deve concordar com os termos de verificação.")
      return
    }

    const newUser = {
      name,
      email,
      password,
      role,
      verified: role === "empresa" ? agreeVerification : true,
    }

    localStorage.setItem("users", JSON.stringify([...users, newUser]))
    localStorage.setItem("currentUser", JSON.stringify(newUser))

    if (role === "freelancer") router.push("/freelancer/dashboard")
    if (role === "empresa") router.push("/empresa/dashboard")
    if (role === "pessoa") router.push("/pessoa/dashboard")
  }

  return (
    <main style={{ maxWidth: 460, margin: "60px auto", padding: "0 20px" }}>
      <h1 style={{ textAlign: "center" }}>Criar Conta</h1>
      <form onSubmit={handleRegister} className="card" style={{ marginTop: 20 }}>
        <div className="form-row">
          <label>Nome</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label>Senha</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label>Tipo de Conta</label>
          <select
            className="input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="freelancer">Freelancer</option>
            <option value="empresa">Empresa</option>
            <option value="pessoa">Pessoa Física</option>
          </select>
        </div>

        {/* ✅ Campo de verificação só aparece se for empresa */}
        {role === "empresa" && (
          <div className="form-row" style={{ marginTop: 15 }}>
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "12px",
                fontSize: "14px",
                background: "#f9f9f9",
                marginBottom: 10,
                maxHeight: 180,
                overflowY: "auto",
              }}
            >
              <p>
                <b>Termos de Verificação de Empresa</b>
              </p>
              <p style={{ marginTop: 8 }}>
                Ao prosseguir com o cadastro como <b>Empresa</b>, você declara
                que as informações fornecidas são verdadeiras e correspondem a
                uma entidade legalmente registrada. O processo de verificação
                pode incluir, mas não se limita a:
              </p>
              <ul style={{ marginLeft: 20, marginTop: 6 }}>
                <li>Confirmação do CNPJ ou documento equivalente;</li>
                <li>Verificação de dados de contato e responsáveis;</li>
                <li>Validação de informações sobre a área de atuação.</li>
              </ul>
              <p style={{ marginTop: 8 }}>
                A não concordância com este processo impede a criação da conta
                de empresa. O não cumprimento poderá resultar na suspensão ou
                exclusão da conta a qualquer momento.
              </p>
              <p style={{ marginTop: 8 }}>
                Ao marcar a caixa abaixo, você confirma que leu, entendeu e
                concorda com os termos acima descritos, autorizando a
                verificação da sua empresa para uso desta plataforma.
              </p>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={agreeVerification}
                onChange={(e) => setAgreeVerification(e.target.checked)}
              />
              Concordo com os Termos de Verificação da Empresa
            </label>
          </div>
        )}

        <button className="button" style={{ width: "100%", marginTop: 20 }}>
          Registrar
        </button>
      </form>
    </main>
  )
}
