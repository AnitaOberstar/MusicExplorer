const axios = require('axios');

async function getCountryFromIP() {
  const res = await axios.get(`https://ipapi.co/json/`);
  return {
    countryCode: res.data.country,
    countryName: res.data.country_name
  };
}

module.exports = getCountryFromIP;