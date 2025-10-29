import { sendEmail } from "./src/utils/mailer.js";

sendEmail({
  to: "avanthikasanil6@gmail.com",
  subject: "Test Email",
  html: "<h1>Hello from NodeMailer!</h1><p>If you see this, it works!</p>",
});
