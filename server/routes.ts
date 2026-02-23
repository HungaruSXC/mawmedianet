import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);

      if (resend) {
        try {
          await resend.emails.send({
            from: "MAW Media <onboarding@resend.dev>",
            to: "mawmedia@gmail.com",
            subject: `New Contact Form Submission: ${input.name}`,
            html: `
              <h1>New Contact Message</h1>
              <p><strong>Name:</strong> ${input.name}</p>
              <p><strong>Email:</strong> ${input.email}</p>
              <p><strong>Message:</strong></p>
              <p>${input.message}</p>
            `,
          });
        } catch (emailErr) {
          console.error("Failed to send email:", emailErr);
          // Don't fail the request if email sending fails
        }
      }

      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
