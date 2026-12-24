import nodemailer from "nodemailer";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxMessageLength = 4000;

function cleanSingleLine(value) {
  return value.trim().replace(/[\r\n\t]+/g, " ");
}

function readFormValues(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { name, email, subject, message } = body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return null;
  }

  const values = {
    name: cleanSingleLine(name),
    email: cleanSingleLine(email).toLowerCase(),
    subject: cleanSingleLine(subject),
    message: message.trim().replace(/\0/g, ""),
  };

  if (
    values.name.length < 2 ||
    values.name.length > 100 ||
    values.email.length > 254 ||
    !emailPattern.test(values.email) ||
    values.subject.length < 3 ||
    values.subject.length > 120 ||
    values.message.length < 10 ||
    values.message.length > maxMessageLength
  ) {
    return null;
  }

  return values;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return res.status(415).json({ error: "JSON request body required." });
  }

  const contentLength = Number(req.headers["content-length"] ?? 0);
  if (contentLength > 12_000) {
    return res.status(413).json({ error: "Message is too large." });
  }

  const formValues = readFormValues(req.body);
  if (!formValues) {
    return res.status(400).json({ error: "Please check the submitted fields." });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!gmailUser || !gmailAppPassword || !emailPattern.test(gmailUser)) {
    return res.status(503).json({
      error: "Email delivery is not configured.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `Portfolio Contact <${gmailUser}>`,
      to: gmailUser,
      replyTo: formValues.email,
      subject: `Portfolio message: ${formValues.subject}`,
      text: [
        `Name: ${formValues.name}`,
        `Email: ${formValues.email}`,
        `Subject: ${formValues.subject}`,
        "",
        "Message:",
        formValues.message,
      ].join("\n"),
    });

    return res.status(202).json({ success: true });
  } catch (error) {
    console.error("Gmail message delivery failed.", error);
    return res.status(502).json({ error: "Email delivery failed." });
  }
}
