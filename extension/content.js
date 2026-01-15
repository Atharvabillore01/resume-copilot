chrome.runtime.sendMessage({
    type: "OPEN_JOB_SESSION",
    jobDescription: document.body.innerText.slice(0, 6000)
  });
  