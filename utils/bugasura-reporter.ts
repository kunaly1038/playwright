
// const axios = require('axios');

// async function reportBug(testTitle, error) {
//   try {
//     await axios.post(
//       'https://api.bugasura.io/api/v1/issues',
//       {
//         title: `❌ Playwright Failure: ${testTitle}`,
//         description: `
// Test Failed

// Test: ${testTitle}

// Error:
// ${error}
//         `,
//         priority: 'High'
//       },
//       {
//         headers: {
//           Authorization: 'Token 473a6422990b533e60ba283c89ca51e4548038cf', // ✅ FIXED
//           'Content-Type': 'application/json'
//         }
//       }
//     );

//     console.log('✅ Bug reported to Bugasura');
//   } catch (err) {
//     console.log('❌ Failed to report bug:', error.response?.data || error.message);
//   }
// }

// module.exports = { reportBug };