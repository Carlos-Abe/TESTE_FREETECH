"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("freelancer");

  // campo extra para empresas
  const [agreeVerification, setAgreeVerification] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  function handleRegister(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u) => u.email === email)) {
      alert("Esse email já está cadastrado.");
      return;
    }

    // 🔒 validação para empresas
    if (role === "empresa" && !agreeVerification) {
      alert(
        "Para registrar uma empresa, você deve concordar com os termos de verificação."
      );
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role,
      verified: role === "empresa" ? agreeVerification : true,
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    if (role === "freelancer") router.push("/freelancer/dashboard");
    if (role === "empresa") router.push("/empresa/dashboard");
    if (role === "pessoa") router.push("/pessoa/dashboard");
  }

  return (
    <main style={{ maxWidth: 460, margin: "60px auto", padding: "0 20px" }}>
      <h1 style={{ textAlign: "center" }}>Criar Conta</h1>
      <form
        onSubmit={handleRegister}
        className="card"
        style={{ marginTop: 20 }}
      >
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
                Ao se cadastrar como <b>Empresa Contratante</b> na FreeTech,
                você declara que os dados fornecidos no cadastro (razão social,
                CNPJ, endereço, contatos) são verdadeiros e atualizados.
              </p>

              <p style={{ marginTop: 8 }}>
                A FreeTech atua como intermediadora entre empresas e
                freelancers, oferecendo os meios para conexão e realização de
                projetos, mas não se responsabiliza pelas informações prestadas
                pelos usuários nem garante a qualidade dos serviços além do que
                for acordado diretamente entre as partes.
              </p>

              <ul style={{ marginLeft: 20, marginTop: 6 }}>
                <li>
                  Utilizar a plataforma exclusivamente para contratar serviços
                  de forma legítima e de boa fé;
                </li>
                <li>
                  Fornecer informações corretas e completas sobre a empresa e os
                  projetos publicados;
                </li>
                <li>
                  Cumprir com os pagamentos de acordo com os valores e prazos
                  estabelecidos nos projetos;
                </li>
                <li>
                  Não utilizar a plataforma para atividades ilícitas,
                  fraudulentas ou que infrinjam direitos de terceiros;
                </li>
                <li>
                  Garantir que a contratação respeite a legislação trabalhista,
                  fiscal e de propriedade intelectual aplicável;
                </li>
                <li>
                  Não criar contas falsas, duplicadas ou em nome de terceiros
                  sem autorização.
                </li>
              </ul>

              <p style={{ marginTop: 8 }}>
                A empresa contratante é responsável por toda atividade realizada
                em sua conta. A FreeTech não se responsabiliza por danos, perdas
                ou conflitos resultantes de má conduta dos usuários, cabendo à
                empresa avaliar os freelancers antes da contratação.
              </p>

              <p style={{ marginTop: 8 }}>
                O descumprimento destes termos poderá resultar em advertência,
                suspensão temporária ou exclusão definitiva da conta, sem
                prejuízo das medidas legais cabíveis.
              </p>

              <p style={{ marginTop: 8 }}>
                Ao marcar a caixa abaixo, a empresa confirma que leu, entendeu e
                concorda com os Termos de Verificação de Contratante - Empresa,
                autorizando a FreeTech a realizar, quando necessário, a checagem
                de suas informações para garantir a segurança da comunidade.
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

        {role === "freelancer" && (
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
                <b>Termos de Verificação de freelancer</b>
              </p>
              <p style={{ marginTop: 8 }}>
                Ao se cadastrar como <b>Freelancer</b> na plataforma FreeTech,
                você declara que todas as informações fornecidas são
                verdadeiras, atualizadas e correspondem à sua identidade real. A
                FreeTech atua como intermediadora entre você e os contratantes,
                mas não se responsabiliza por informações falsas ou omissas
                fornecidas no cadastro.
              </p>
              <ul style={{ marginLeft: 20, marginTop: 6 }}>
                <li>
                  Fornecer dados pessoais e profissionais corretos (nome,
                  CPF/CNPJ, contatos, especialidade);
                </li>
                <li>
                  Não criar perfis falsos, duplicados ou se passar por outra
                  pessoa;
                </li>
                <li>
                  Prestar serviços de forma profissional, ética e dentro da
                  legislação vigente;
                </li>
                <li>
                  Cumprir prazos, condições e acordos estabelecidos diretamente
                  com os contratantes;
                </li>
                <li>
                  Não utilizar a plataforma para atividades ilícitas, enganosas
                  ou que infrinjam direitos de terceiros;
                </li>
                <li>
                  Manter suas informações de pagamento atualizadas e compatíveis
                  com a titularidade do cadastro.
                </li>
              </ul>
              <p style={{ marginTop: 8 }}>
                O descumprimento destes termos pode resultar em advertência,
                suspensão temporária ou exclusão definitiva da conta, a critério
                da FreeTech.
              </p>

              <p style={{ marginTop: 8 }}>
                Ao marcar a caixa abaixo, você confirma que leu, entendeu e
                concorda com os Termos de Verificação de Freelancers,
                autorizando a FreeTech a realizar, quando necessário, a checagem
                de suas informações para garantir a segurança da comunidade.
              </p>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={agreeVerification}
                onChange={(e) => setAgreeVerification(e.target.checked)}
              />
              Concordo com os Termos de Verificação de freelancer
            </label>
          </div>
        )}

        {role === "pessoa" && (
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
                <b>Termos de Verificação de "Pessoa Física"</b>
              </p>
              <p style={{ marginTop: 8 }}>
                Ao se cadastrar como <b>Pessoa Física Contratante</b> na
                FreeTech, você declara que os dados fornecidos no cadastro (nome
                completo, CPF, endereço, contatos) são verdadeiros e
                atualizados.
              </p>

              <p style={{ marginTop: 8 }}>
                A FreeTech atua como intermediadora entre pessoas físicas e
                freelancers, oferecendo os meios para conexão e realização de
                projetos, mas não se responsabiliza pelas informações prestadas
                pelos usuários nem garante a qualidade dos serviços além do que
                for acordado diretamente entre as partes.
              </p>

              <ul style={{ marginLeft: 20, marginTop: 6 }}>
                <li>
                  Utilizar a plataforma apenas para contratar serviços de forma
                  legítima e de boa fé;
                </li>
                <li>
                  Fornecer informações pessoais corretas e completas para
                  viabilizar a contratação;
                </li>
                <li>
                  Cumprir com os pagamentos de acordo com os valores e prazos
                  estabelecidos nos projetos;
                </li>
                <li>
                  Não utilizar a plataforma para atividades ilícitas,
                  fraudulentas ou que infrinjam direitos de terceiros;
                </li>
                <li>
                  Respeitar a privacidade, os direitos e a dignidade dos
                  freelancers contratados;
                </li>
                <li>
                  Não criar contas falsas, duplicadas ou em nome de terceiros
                  sem autorização.
                </li>
              </ul>

              <p style={{ marginTop: 8 }}>
                O contratante pessoa física é responsável por toda atividade
                realizada em sua conta. A FreeTech não se responsabiliza por
                danos, perdas ou conflitos resultantes de má conduta dos
                usuários, cabendo ao contratante avaliar os freelancers antes da
                contratação.
              </p>

              <p style={{ marginTop: 8 }}>
                O descumprimento destes termos poderá resultar em advertência,
                suspensão temporária ou exclusão definitiva da conta, sem
                prejuízo das medidas legais cabíveis.
              </p>

              <p style={{ marginTop: 8 }}>
                Ao marcar a caixa abaixo, você confirma que leu, entendeu e
                concorda com os Termos de Verificação de Contratante - Pessoa
                Física, autorizando a FreeTech a realizar, quando necessário, a
                checagem de suas informações para garantir a segurança da
                comunidade.
              </p>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={agreeVerification}
                onChange={(e) => setAgreeVerification(e.target.checked)}
              />
              Concordo com os Termos de Verificação de Pessoa
            </label>
          </div>
        )}

        <button className="button" style={{ width: "100%", marginTop: 20 }}>
          Registrar
        </button>
      </form>
    </main>
  );
}
