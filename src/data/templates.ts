export interface EmailTemplate {
  id: string
  title: string
  badge: string
  image: string
  subject: string
  body: string
}

export const COLD_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'snapchat-brevity',
    title: 'The 3-Bullet Brevity Pitch',
    badge: 'Replied by Snapchat CEO',
    image: '/templates/snapchat-template.jpg',
    subject: '[Role / Internship]',
    body: `Hey [Founder First Name], my name's [Your Name].

I understand your time is valuable. I'll only write three bullet points.

[Your strongest proof of work / years building].

Have most experience working in [Your Core Tech Stack].

Want to join [Company Name] as a [Role] this [Season / Month]. How?

Thanks,
[Your Name]`,
  },
  {
    id: 'lovable-pain-point',
    title: 'The Product Pain-Point Pitch',
    badge: 'Replied by Lovable Co-Founder',
    image: '/templates/lovable-template.jpg',
    subject: '[Company Name] [Role / Internship]?',
    body: `Hello [Founder First Name]!

I've been following [Company Name] closely and love what you're building! :) I'm available between [Start Date] and [End Date] and wanted to check if there might be an opportunity to work with you.

Recently I tried using [Company Name / Related Workflow] to [describe specific use case or integration], and noticed [specific friction point or missing feature].

I imagine how incredibly nice it would be to [describe your proposed solution / improvement].

I'd be happy to take on the task of implementing this, or help with something else if it suits better. Would that work?

This is me BTW:
[Your Portfolio / GitHub URL]

Please lmk, so I know you received the email.

Best,
[Your Name]`,
  },
]
