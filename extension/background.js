chrome.runtime.onInstalled.addListener(() => {
    console.log("Resume Intelligence Copilot installed");
  });
  
  /**
   * Receives JD text from content scripts
   * Opens the web app with context
   */
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "OPEN_JOB_SESSION") {
      const url =
        "http://localhost:3000/session?jd=" +
        encodeURIComponent(message.jobDescription);
  
      chrome.tabs.create({ url });
    }
  });
  
  