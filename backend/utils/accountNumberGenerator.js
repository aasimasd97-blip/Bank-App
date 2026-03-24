// Generate unique account number
function generateAccountNumber() {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, '0');
  return `ACC${timestamp}${random}`;
}

module.exports = {
  generateAccountNumber
};
