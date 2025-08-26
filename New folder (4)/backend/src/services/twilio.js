const Twilio = require('twilio');
const client = new Twilio(process.env.TWILIO_SID || '', process.env.TWILIO_AUTH_TOKEN || '');

async function sendSMS(to, body){
  if(!process.env.TWILIO_FROM) throw new Error('TWILIO_FROM not set');
  return client.messages.create({ body, from: process.env.TWILIO_FROM, to });
}

module.exports = { sendSMS };
