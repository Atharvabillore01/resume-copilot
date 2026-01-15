// A simple mock API to simulate backend interaction
// This helps keep your UI logic clean even before the backend exists

export const fetchSessions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, role: 'Senior Backend Engineer', company: 'TechCorp', match: 85, date: '2023-10-25' },
        { id: 2, role: 'Frontend Lead', company: 'Creative Agency', match: 60, date: '2023-10-22' }
      ]);
    }, 500);
  });
};

export const uploadMasterResume = async (file) => {
  // Simulate multipart upload
  console.log("Uploading:", file.name);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, parsedData: { name: 'Atharva' } });
    }, 1500);
  });
};