// Job Data Store
const jobs = [
  {
    id: 1,
    companyName: "TechNova Solutions",
    position: "Frontend Developer",
    location: "Dhaka",
    type: "Full-time",
    salary: "40,000 BDT",
    description: "Build responsive web interfaces using modern frameworks.",
    status: "all",
  },
  {
    id: 2,
    companyName: "Skyline IT",
    position: "Backend Developer",
    location: "Chattogram",
    type: "Full-time",
    salary: "50,000 BDT",
    description: "Develop REST APIs and manage server architecture.",
    status: "all",
  },
  {
    id: 3,
    companyName: "Creative Apps",
    position: "UI/UX Designer",
    location: "Remote",
    type: "Contract",
    salary: "30,000 BDT",
    description: "Design modern and user-friendly mobile applications.",
    status: "all",
  },
  {
    id: 4,
    companyName: "DataSoft",
    position: "Data Analyst",
    location: "Dhaka",
    type: "Full-time",
    salary: "45,000 BDT",
    description: "Analyze business data and prepare performance reports.",
    status: "all",
  },
  {
    id: 5,
    companyName: "CloudCore",
    position: "DevOps Engineer",
    location: "Remote",
    type: "Full-time",
    salary: "60,000 BDT",
    description: "Maintain cloud infrastructure and CI/CD pipelines.",
    status: "all",
  },
  {
    id: 6,
    companyName: "Bright Future Ltd",
    position: "QA Engineer",
    location: "Khulna",
    type: "Full-time",
    salary: "35,000 BDT",
    description: "Test software systems to ensure product quality.",
    status: "all",
  },
  {
    id: 7,
    companyName: "NextGen AI",
    position: "Machine Learning Engineer",
    location: "Dhaka",
    type: "Full-time",
    salary: "70,000 BDT",
    description: "Develop and optimize AI models for real-world problems.",
    status: "all",
  },
  {
    id: 8,
    companyName: "DigitalWave",
    position: "Product Manager",
    location: "Remote",
    type: "Full-time",
    salary: "65,000 BDT",
    description: "Lead product strategy and cross-team collaboration.",
    status: "all",
  },
];

let currentTab = "all";

function getJobsByTab() {
  if (currentTab === "all") {
    return jobs;
  }
  return jobs.filter((job) => job.status === currentTab);
}

function updateStatus(id, newStatus) {
  const job = jobs.find((j) => j.id === id);
  if (job) {
    job.status = newStatus;
  }
}

function deleteJob(id) {
  const idx = jobs.findIndex((j) => j.id === id);
  if (idx !== -1) {
    jobs.splice(idx, 1);
  }
}

function getCounts() {
  return {
    total: jobs.length,
    interview: jobs.filter((j) => j.status === "interview").length,
    rejected: jobs.filter((j) => j.status === "rejected").length,
  };
}
