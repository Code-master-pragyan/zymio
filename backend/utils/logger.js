const info = (message) => {
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
};

const error = (message, err) => {
  console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, err || "");
};

module.exports = { info, error };
