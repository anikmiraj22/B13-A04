let jobContainer = document.getElementById("jobContainer");
let totalCount = document.getElementById("totalCount");
let interviewCount = document.getElementById("interviewCount");
let rejectedCount = document.getElementById("rejectedCount");
let tabCount = document.getElementById("tabCount");

function renderJobs() {
  jobContainer.innerHTML = "";
  let jobsToShow = getJobsByTab();

  tabCount.innerText = jobsToShow.length;
  if (jobsToShow.length === 0) {
    jobContainer.innerHTML = `
  <div class="col-span-full text-center py-16">
    <div class="text-6xl mb-4">blank</div>
    <h3 class="text-xl font-bold">No Jobs Available</h3>
    <p class="text-gray-500">
      There are no jobs in this category yet.
    </p>
  </div>
`;

    return;
  }

  for (var i = 0; i < jobsToShow.length; i++) {
    let job = jobsToShow[i];
    let card = document.createElement("div");
    card.className = "card bg-base-100 shadow-xl";

    card.innerHTML = `
    <div class="card-body">
     <h2 class="card-title">${job.position}</h2>

      <p><strong>Company:</strong> ${job.companyName}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p><strong>Type:</strong> ${job.type}</p>
      <p><strong>Salary:</strong> ${job.salary}</p>
      <p class="text-sm text-gray-600">${job.description}</p>

    <div class="card-actions justify-between mt-4">
      <button class="btn btn-primary btn-sm interview-btn">Interview</button>
      <button class="btn btn-error btn-sm rejected-btn">Rejected</button>
      <button class="btn btn-neutral btn-sm delete-btn">Delete</button>
    </div>
  </div>
  `;

    let interviewBtn = card.querySelector(".interview-btn");
    let rejectedBtn = card.querySelector(".rejected-btn");
    let deleteBtn = card.querySelector(".delete-btn");

    interviewBtn.addEventListener(
      "click",
      (function (id) {
        return function () {
          updateStatus(id, "interview");
          refreshUI();
        };
      })(job.id),
    );

    rejectedBtn.addEventListener(
      "click",
      (function (id) {
        return function () {
          updateStatus(id, "rejected");
          refreshUI();
        };
      })(job.id),
    );

    deleteBtn.addEventListener(
      "click",
      (function (id) {
        return function () {
          deleteJob(id);
          refreshUI();
        };
      })(job.id),
    );

    jobContainer.appendChild(card);
  }
}

function updateDashboard() {
  let counts = getCounts();

  totalCount.innerText = counts.total;
  interviewCount.innerText = counts.interview;
  rejectedCount.innerText = counts.rejected;
}

function refreshUI() {
  updateDashboard();
  renderJobs();
}

let tabs = document.querySelectorAll(".tab");

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove("tab-active");
    }

    this.classList.add("tab-active");
    currentTab = this.getAttribute("data-tab");
    renderJobs();
  });
}

refreshUI();
