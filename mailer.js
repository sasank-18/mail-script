const fs = require("fs");
const xlsx = require("xlsx");
const nodemailer = require("nodemailer");
const { exit } = require("process");

// Load your Excel file
const workbook = xlsx.readFile("./list.xlsx"); // Path for the sheet in your local folder
const sheetName = "Bytedance"; // Change to the name of your sheet
const worksheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(worksheet);

// Email configuration
const newTransporter = () => {
  return nodemailer.createTransport({
    pool: true,
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "sasank45prajapati@gmail.com",
      pass: "zikk llep mgal fnun", // App password (not normal Gmail password)
    },
  });
};

const transporter = newTransporter();

const sendEmail = async (row) => {
  const { Name, Company, Email, Role, Link } = row; // Adjust column names accordingly
  const nameParts = Name && Name.split(" ");
  const name = Array.isArray(nameParts) ? nameParts[0] : "Sir/Madam";

  const mailOptions = {
    from: "Sasank Prajapati <sasank45prajapati@gmail.com>",
    to: Email,
    subject: `Request for an Interview Opportunity - ${Role} at ${Company}`,
    html: `
<p>Dear ${name},</p>

<p>I'm <b>Sasank Prajapati</b>, a Software Developer at Urbano Infotech. I came across your post regarding an opening for <b>${Role}</b> at <b>${Company}</b> and wanted to express my interest in exploring this opportunity.</p>

<p>Here’s a quick overview of my background:</p>
<ul>
  <li><b>1+ year</b> of hands-on experience in <b>Frontend Development</b></li>
  <li>Strong expertise in <b>JavaScript, TypeScript, React, and Next.js</b></li>
  <li>Experience with <b>Redux, React Query, REST APIs, and real-time communication</b></li>
  <li>B.Tech in Computer Science from <b>Amity University, 2024</b></li>
</ul>

<p>I have recently <b>completed my notice period</b> and am currently <b>exploring new opportunities</b>. 
I’ve <b>received one offer</b> but am still open to the right opportunity where I can contribute effectively and grow further — and I believe ${Company} could be a great fit.</p>

<p>
Please find my <b><a href="https://drive.google.com/file/d/1F63Xt11QRlywdcIDrLF_t-3dk5GsJLR9/view?usp=sharing">Resume</a></b> and 
<b><a href="https://www.linkedin.com/in/sasank-prajapati-8073a5196/">LinkedIn Profile</a></b> ${
      Link ? `& the <b><a href="${Link}">${Role}</a></b> opening` : ""
    } for your reference.
</p>

<p>If my profile aligns, I’d be truly grateful for a chance to interview with ${Company}.</p>

<p>
Thank you for your time and consideration.<br>
Best regards,<br>
<b>Sasank Prajapati</b><br>
📞 <b>+91 6370508882</b><br>
</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent to:", Email);
  } catch (error) {
    console.error("❌ Error sending email to:", Email, "\n", error.message);
  }
};

const sendEmailsSynchronously = async () => {
  for (const row of data) {
    await sendEmail(row);
    // Wait between 30 to 90 seconds (randomized) to avoid Gmail limits
    const delay = Math.floor(30000 + Math.random() * 60000);
    console.log(`⏳ Waiting ${delay / 1000} seconds before next email...`);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  console.log("🎉 Done sending all emails.");
  exit();
};

// Start sending emails
sendEmailsSynchronously();
