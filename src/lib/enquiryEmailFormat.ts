import { projectBySlug } from "@/lib/utils";

export type EnquiryEmailData = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget?: string;
  message: string;
  interest?: string;
};

type EnquirySections = {
  services: string;
  scope: string;
  budget: string;
  launch: string;
  location: string;
  description: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Pull structured lines out of the composed contact message when present. */
export function parseEnquiryMessage(message: string): EnquirySections {
  const lines = message.replace(/\r\n/g, "\n").split("\n");
  const get = (label: string) => {
    const row = lines.find((line) =>
      line.toLowerCase().startsWith(`${label.toLowerCase()}:`),
    );
    return row ? row.slice(label.length + 1).trim() : "";
  };

  const marker = lines.findIndex((line) =>
    /^project description:?$/i.test(line.trim()),
  );
  const description =
    marker >= 0
      ? lines
          .slice(marker + 1)
          .join("\n")
          .trim()
      : message.trim();

  return {
    services: get("Services"),
    scope: get("Scope"),
    budget: get("Budget"),
    launch: get("Launch"),
    location: get("Location"),
    description,
  };
}

export function enquirySubject(data: EnquiryEmailData) {
  const project = data.interest ? projectBySlug(data.interest) : undefined;
  if (project) return `New enquiry · ${project.name} · ${data.name}`;
  return `New enquiry · ${data.projectType} · ${data.name}`;
}

export function buildEnquiryPlainText(data: EnquiryEmailData) {
  const project = data.interest ? projectBySlug(data.interest) : undefined;
  const sections = parseEnquiryMessage(data.message);
  const budget = data.budget || sections.budget || "—";

  const lines = [
    "NEW PROJECT ENQUIRY",
    "————————————————————",
    "",
    "CONTACT",
    `Name      ${data.name}`,
    `Email     ${data.email}`,
    `Company   ${data.company?.trim() || "—"}`,
    "",
    "PROJECT",
    `Type      ${data.projectType}`,
    sections.services ? `Services  ${sections.services}` : null,
    sections.scope ? `Scope     ${sections.scope}` : null,
    `Budget    ${budget}`,
    sections.launch ? `Launch    ${sections.launch}` : null,
    sections.location ? `Location  ${sections.location}` : null,
    project ? `Related   ${project.name}` : null,
    "",
    "DESCRIPTION",
    sections.description || "—",
    "",
    "————————————————————",
    "Reply directly to this email to reach the client.",
  ];

  return lines.filter((line) => line !== null).join("\n");
}

function metaRow(label: string, value: string) {
  if (!value.trim() || value.trim() === "—") return "";
  return `
    <tr>
      <td style="padding:10px 16px 10px 0;width:108px;vertical-align:top;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#8a847c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 0;vertical-align:top;font-size:15px;line-height:1.45;color:#171513;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

/** Modern HTML body for Resend / clients that render HTML. */
export function buildEnquiryHtml(data: EnquiryEmailData) {
  const project = data.interest ? projectBySlug(data.interest) : undefined;
  const sections = parseEnquiryMessage(data.message);
  const budget = data.budget || sections.budget || "—";
  const description = escapeHtml(sections.description || "—").replaceAll(
    "\n",
    "<br />",
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>New project enquiry</title>
</head>
<body style="margin:0;padding:0;background:#f3f0ea;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f0ea;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid rgba(23,21,19,0.08);">
          <tr>
            <td style="padding:28px 28px 22px;background:#171513;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#ff4d1c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
                Portfolio enquiry
              </p>
              <h1 style="margin:0;font-size:22px;line-height:1.25;letter-spacing:-0.03em;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-weight:700;">
                ${escapeHtml(data.name)} wants to talk
              </h1>
              <p style="margin:10px 0 0;font-size:14px;line-height:1.5;color:rgba(255,255,255,0.72);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
                ${escapeHtml(data.projectType)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 4px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${metaRow("Email", data.email)}
                ${metaRow("Company", data.company?.trim() || "")}
                ${metaRow("Services", sections.services)}
                ${metaRow("Scope", sections.scope)}
                ${metaRow("Budget", budget)}
                ${metaRow("Launch", sections.launch)}
                ${metaRow("Location", sections.location)}
                ${metaRow("Related", project?.name || "")}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 28px 28px;">
              <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#8a847c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
                Description
              </p>
              <div style="padding:16px 18px;border-radius:14px;background:#f7f4ef;border:1px solid rgba(23,21,19,0.06);font-size:15px;line-height:1.6;color:#171513;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
                ${description}
              </div>
              <p style="margin:18px 0 0;font-size:13px;line-height:1.5;color:#8a847c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
                Reply to this email to reach
                <a href="mailto:${escapeHtml(data.email)}" style="color:#ff4d1c;text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
