const WINDOW_SIZE = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5;

// Store user request timestamps
const userRequests = {};
const rejectedCounts = {};

function isAllowed(userId) {
  const currentTime = Date.now();

  if (!userRequests[userId]) {
    userRequests[userId] = [];
    rejectedCounts[userId] = 0;
  }

  // Remove old timestamps (older than 1 min)
  userRequests[userId] = userRequests[userId].filter(
    (timestamp) => currentTime - timestamp < WINDOW_SIZE
  );

  if (userRequests[userId].length < MAX_REQUESTS) {
    // Accept request
    userRequests[userId].push(currentTime);
    return { allowed: true };
  } else {
    // Reject request
    rejectedCounts[userId]++;
    return { allowed: false };
  }
}

function getStats() {
  const stats = {};

  for (let userId in userRequests) {
    stats[userId] = {
      accepted_requests: userRequests[userId].length,
      rejected_requests: rejectedCounts[userId] || 0,
    };
  }

  return stats;
}

module.exports = {
  isAllowed,
  getStats,
};