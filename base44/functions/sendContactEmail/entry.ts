import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();

    const { name, email, phone, company, service_interest, message } = body;

    // Save to entity using service role (works for public/unauthenticated visitors)
    await base44.asServiceRole.entities.ContactSubmission.create({
      name, email, phone, company, service_interest, message, status: "new"
    });

    // Send email notification
    await base44.asServiceRole.integrations.Core.SendEmail({
      to: "emery4072@gmail.com",
      subject: `New Project Inquiry from ${name}`,
      body: `You have a new contact form submission:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "N/A"}\nService Interest: ${service_interest || "N/A"}\n\nMessage:\n${message}`
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});