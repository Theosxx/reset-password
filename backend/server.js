require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend Running",
  });
});

app.post("/api/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email wajib diisi",
      });
    }

    const resetCode = Math.floor(
      100000 + Math.random() * 900000
    );

    await transporter.sendMail({
      from: `"Reset Password App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Password Request",
      html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
      </head>
      <body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">
        
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" style="padding:40px 20px;">
              
              <table width="600" cellpadding="0" cellspacing="0"
                style="
                  background:#ffffff;
                  border-radius:12px;
                  overflow:hidden;
                  box-shadow:0 4px 20px rgba(0,0,0,.08);
                ">
                
                <tr>
                  <td
                    style="
                      background:#2563eb;
                      color:#ffffff;
                      padding:30px;
                      text-align:center;
                    "
                  >
                    <h1 style="margin:0;">
                      Reset Password
                    </h1>
                  </td>
                </tr>

                <tr>
                  <td style="padding:30px;">
                    
                    <p style="font-size:16px;">
                      Halo,
                    </p>

                    <p style="font-size:16px;line-height:1.6;">
                      Kami menerima permintaan untuk mengatur ulang password akun Anda.
                    </p>

                    <p style="font-size:16px;line-height:1.6;">
                      Gunakan kode berikut untuk melanjutkan proses reset password:
                    </p>

                    <div
                      style="
                        background:#eff6ff;
                        border:2px dashed #2563eb;
                        text-align:center;
                        padding:20px;
                        border-radius:10px;
                        margin:25px 0;
                      "
                    >
                      <h2
                        style="
                          margin:0;
                          letter-spacing:6px;
                          color:#2563eb;
                        "
                      >
                        ${resetCode}
                      </h2>
                    </div>

                    <p style="font-size:15px;color:#64748b;">
                      Kode ini hanya untuk demonstrasi aplikasi mobile reset password.
                    </p>

                    <hr
                      style="
                        border:none;
                        border-top:1px solid #e5e7eb;
                        margin:30px 0;
                      "
                    />

                    <p
                      style="
                        color:#94a3b8;
                        font-size:13px;
                      "
                    >
                      Jika Anda tidak meminta reset password,
                      abaikan email ini.
                    </p>

                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
      </html>
      `,
    });

    console.log("================================");
    console.log("EMAIL TERKIRIM");
    console.log("Tujuan :", email);
    console.log("Kode   :", resetCode);
    console.log("================================");

    res.json({
      success: true,
      message: "Email reset password berhasil dikirim",
      code: resetCode,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Gagal mengirim email",
      error: error.message,
    });
  }
});

app.listen(process.env.PORT, "0.0.0.0", () => {
  console.log(
    `Server running on http://localhost:${process.env.PORT}`
  );
});