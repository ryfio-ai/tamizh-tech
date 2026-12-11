#!/usr/bin/env node
/**
 * Submits priority & updated URLs to Bing / IndexNow after production deployment.
 * Key verification file hosted at:
 *   https://www.tamizhtech.in/c8f29e4a71b3486da2091c5e8f3b7241.txt
 *
 * Usage:
 *   node scripts/submitIndexNow.mjs
 */

const HOST = "www.tamizhtech.in";
const KEY = "c8f29e4a71b3486da2091c5e8f3b7241";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const DEFAULT_URLS = [
  `https://${HOST}/`,
  `https://${HOST}/services/pcb-design-fabrication-assembly`,
  `https://${HOST}/pcb-assembly-tamil-nadu`,
  `https://${HOST}/embedded-systems-coimbatore`,
  `https://${HOST}/services/3d-printing`,
  `https://${HOST}/services/laser-cutting`,
  `https://${HOST}/services/robotics-automation`,
  `https://${HOST}/services/product-development`,
  `https://${HOST}/blog/pcb-engineering/pcb-board-dimensions-area-guide`,
  `https://${HOST}/blog/pcb-engineering/pcb-design-requirements-checklist`,
  `https://${HOST}/blog/pcb-engineering/pcb-fabrication-vs-assembly-pcba`,
  `https://${HOST}/blog/education/how-to-setup-school-stem-robotics-lab-india`,
  `https://${HOST}/blog/education/best-robotics-kits-engineering-students-india`,
  `https://${HOST}/about`,
  `https://${HOST}/contact`,
];

async function run() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: DEFAULT_URLS,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response status: ${res.status} ${res.statusText}`);
  const text = await res.text();
  if (text) console.log(text);
  if (!res.ok) process.exit(1);
}

run().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
