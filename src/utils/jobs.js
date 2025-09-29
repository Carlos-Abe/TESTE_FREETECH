// utilitário de gerenciamento de vagas

export function getJobs() {
  const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")

  // 🔑 Corrigir jobs antigos sem id
  const fixedJobs = jobs.map((job) => {
    if (!job.id) {
      return { ...job, id: crypto.randomUUID() }
    }
    return job
  })

  // se corrigiu algum, salvar de volta
  if (fixedJobs.some((j, i) => j.id !== jobs[i].id)) {
    saveJobs(fixedJobs)
  }

  return fixedJobs
}

export function saveJobs(jobs) {
  localStorage.setItem("jobs", JSON.stringify(jobs))
}

export function addJob(job) {
  const jobs = getJobs()
  jobs.push({ ...job, id: crypto.randomUUID() }) // sempre cria id
  saveJobs(jobs)
}

export function removeJob(id) {
  const jobs = getJobs().filter((j) => j.id !== id)
  saveJobs(jobs)
}

export function getJobsByUser(email) {
  const jobs = getJobs()
  return jobs.filter((j) => j.createdBy === email)
}
