const OLD_DESCRIPTION = "Water taps need changing. Please share your estimate.";

const DESCRIPTION =
  "Hi, I'm Allen Donald, a home services specialist with a passion for making homes run smoothly. With years of experience under my belt, I take pride in helping homeowners with everything from plumbing and electrical repairs to carpentry and appliance installations. Whether it's fixing a leaky faucet, assembling furniture, or installing a new appliance, I'm committed to delivering quality work with attention to detail and a focus on your needs.";

const offers = [400, "Walk-In", "Walk-In", 400, 400].map((estimate, i) => ({
  id: i,
  name: "Allen Donald",
  speciality: "Interior Specialist",
  estimate,
}));

function makeJobs(count, status, start) {
  return Array.from({ length: count }, (_, i) => ({
    id: new Date(2024, 4, 2).getTime() + start + i,
    title: "We need a plumber for a kitchen",
    category: "Plumbing",
    location: "Wilson Road, California , USA",
    description: DESCRIPTION,
    status,
    estimate: status === "Active" ? undefined : status === "In Progress" && i % 2 ? "Walk-In" : 400,
  }));
}

function addSamples(jobs, key, samples) {
  if (localStorage.getItem(key)) return jobs;
  localStorage.setItem(key, "yes");
  const list = [...jobs, ...samples];
  saveJobs(list);
  return list;
}

export function getJobs() {
  let jobs = JSON.parse(localStorage.getItem("jobs") || "[]");
  jobs = addSamples(jobs, "jobsSeeded", makeJobs(4, "Active", 0));
  jobs = addSamples(jobs, "progressSeeded", makeJobs(8, "In Progress", 100));
  jobs = addSamples(jobs, "completedSeeded", makeJobs(4, "Completed", 200));
  return jobs.map((j) => ({
    status: "Active",
    offers,
    ...j,
    description: j.description === OLD_DESCRIPTION ? DESCRIPTION : j.description,
  }));
}

export function saveJobs(jobs) {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}

export const formatDate = (id) =>
  new Date(id).toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric" });