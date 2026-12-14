import type { TaskPriority } from '@life-ledger/shared-types';

export interface TaskReminderData {
  title: string;
  list: string;
  priority: TaskPriority;
  dueOn: string; // YYYY-MM-DD
  appUrl: string;
}

export interface RenderedMail {
  subject: string;
  html: string;
  text: string;
}

// Email clients drop <style> blocks and CSS variables, so every colour is inline.
const C = {
  lavender: '#A78BFA',
  lavenderSoft: '#EDE7FE',
  canvas: '#FAF7FF',
  ink: '#3B3355',
  inkMuted: '#7A7295',
  white: '#FFFFFF',
};
const PRIORITY: Record<TaskPriority, { bg: string; fg: string }> = {
  high: { bg: '#FEECEF', fg: '#B4324F' },
  medium: { bg: '#FFF1E6', fg: '#A3541C' },
  low: { bg: '#E3FBF1', fg: '#1F7A55' },
};

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ] ?? c,
  );

const prettyDate = (ymd: string) =>
  new Date(`${ymd}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export function renderTaskReminder(d: TaskReminderData): RenderedMail {
  const title = escapeHtml(d.title);
  const when = prettyDate(d.dueOn);
  const tint = PRIORITY[d.priority];
  const link = `${d.appUrl.replace(/\/$/, '')}/tasks`;

  const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Reminder</title></head>
<body style="margin:0;padding:0;background:${C.canvas};font-family:Segoe UI,Helvetica,Arial,sans-serif;color:${C.ink};">
<span style="display:none;max-height:0;overflow:hidden;">${title} is due tomorrow, ${when}.</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.canvas};padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:${C.white};border-radius:20px;overflow:hidden;box-shadow:0 8px 24px rgba(59,51,85,.08);">
  <tr><td style="background:${C.lavenderSoft};padding:28px 32px;">
    <div style="font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.lavender};">LifeLedger</div>
    <div style="font-size:24px;font-weight:800;margin-top:6px;">Heads up, this is due tomorrow</div>
  </td></tr>
  <tr><td style="padding:28px 32px 8px;">
    <div style="font-size:20px;font-weight:700;line-height:1.35;">${title}</div>
    <div style="margin-top:14px;">
      <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:${tint.bg};color:${tint.fg};font-size:12px;font-weight:700;text-transform:capitalize;">${d.priority} priority</span>
      <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:${C.lavenderSoft};color:${C.ink};font-size:12px;font-weight:600;margin-left:6px;">${escapeHtml(d.list)}</span>
    </div>
    <div style="margin-top:18px;font-size:15px;color:${C.inkMuted};">Due <strong style="color:${C.ink};">${when}</strong></div>
  </td></tr>
  <tr><td style="padding:24px 32px 32px;">
    <a href="${link}" style="display:inline-block;background:${C.lavender};color:${C.ink};text-decoration:none;font-weight:700;font-size:15px;padding:12px 24px;border-radius:12px;">Open in LifeLedger</a>
  </td></tr>
</table>
<div style="max-width:520px;font-size:12px;color:${C.inkMuted};padding:16px 8px;">You get one reminder per task, the day before it is due. Tick it off and no more emails come for it.</div>
</td></tr></table>
</body></html>`;

  const text = [
    `Heads up, this is due tomorrow`,
    ``,
    `${d.title}`,
    `Due: ${when}`,
    `List: ${d.list}   Priority: ${d.priority}`,
    ``,
    `Open in LifeLedger: ${link}`,
  ].join('\n');

  return { subject: `Due tomorrow: ${d.title}`, html, text };
}
