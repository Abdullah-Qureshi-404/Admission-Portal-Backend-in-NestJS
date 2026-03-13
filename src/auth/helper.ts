import * as crypto from 'crypto';
import * as nodemailer from 'nodemailer';

export function generateOTP(): string {
  const otp = crypto.randomInt(100000, 999999).toString();
  return otp;
}

export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendMail(email: string, otp: string): Promise<void> {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to:email,
    subject: 'Your OTP code for forget Password request',
    html: `<p> our OTP code is ${otp}.<br>
    This code will expire in 10 minutes</p>`,
  });
}
