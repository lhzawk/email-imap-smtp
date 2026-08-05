"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/config.ts
var import_sdk, pluginConfigSchematics;
var init_config = __esm({
  "src/config.ts"() {
    "use strict";
    import_sdk = require("@lmstudio/sdk");
    pluginConfigSchematics = (0, import_sdk.createConfigSchematics)().field("account1Label", "string", {
      displayName: "Account 1 \u2014 Label",
      subtitle: "Friendly name shown in tool responses (e.g. Work, Personal, Gmail)."
    }, "Personal").field("account1ImapHost", "string", {
      displayName: "Account 1 \u2014 IMAP Host",
      subtitle: "e.g. imap.gmail.com \xB7 outlook.office365.com \xB7 imap.mail.yahoo.com"
    }, "").field("account1ImapPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 1 \u2014 IMAP Port",
      subtitle: "993 = SSL (recommended) \xB7 143 = STARTTLS"
    }, 993).field("account1User", "string", {
      displayName: "Account 1 \u2014 Email Address",
      subtitle: "Your full email address (used as IMAP/SMTP username)."
    }, "").field("account1Password", "string", {
      displayName: "Account 1 \u2014 Password / App Password",
      subtitle: "Gmail: create an App Password at myaccount.google.com/apppasswords."
    }, "").field("account1SmtpHost", "string", {
      displayName: "Account 1 \u2014 SMTP Host",
      subtitle: "e.g. smtp.gmail.com \xB7 smtp-mail.outlook.com. Leave blank to disable sending."
    }, "").field("account1SmtpPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 1 \u2014 SMTP Port",
      subtitle: "587 = STARTTLS (recommended) \xB7 465 = SSL"
    }, 587).field("account2Label", "string", {
      displayName: "Account 2 \u2014 Label",
      subtitle: "Friendly name. Leave blank to disable this account slot."
    }, "").field("account2ImapHost", "string", {
      displayName: "Account 2 \u2014 IMAP Host",
      subtitle: "e.g. imap.gmail.com"
    }, "").field("account2ImapPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 2 \u2014 IMAP Port"
    }, 993).field("account2User", "string", {
      displayName: "Account 2 \u2014 Email Address"
    }, "").field("account2Password", "string", {
      displayName: "Account 2 \u2014 Password / App Password"
    }, "").field("account2SmtpHost", "string", {
      displayName: "Account 2 \u2014 SMTP Host",
      subtitle: "Leave blank to disable sending for this account."
    }, "").field("account2SmtpPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 2 \u2014 SMTP Port"
    }, 587).field("account3Label", "string", {
      displayName: "Account 3 \u2014 Label",
      subtitle: "Friendly name. Leave blank to disable this account slot."
    }, "").field("account3ImapHost", "string", {
      displayName: "Account 3 \u2014 IMAP Host"
    }, "").field("account3ImapPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 3 \u2014 IMAP Port"
    }, 993).field("account3User", "string", {
      displayName: "Account 3 \u2014 Email Address"
    }, "").field("account3Password", "string", {
      displayName: "Account 3 \u2014 Password / App Password"
    }, "").field("account3SmtpHost", "string", {
      displayName: "Account 3 \u2014 SMTP Host",
      subtitle: "Leave blank to disable sending for this account."
    }, "").field("account3SmtpPort", "numeric", {
      int: true,
      min: 1,
      max: 65535,
      displayName: "Account 3 \u2014 SMTP Port"
    }, 587).field("defaultFolder", "string", {
      displayName: "Default Folder",
      subtitle: "Mailbox folder to search by default (INBOX, All Mail, Sent, etc.)."
    }, "INBOX").field("maxResults", "numeric", {
      int: true,
      min: 1,
      max: 200,
      displayName: "Max Results",
      subtitle: "Maximum emails returned per search or list call.",
      slider: { min: 5, max: 100, step: 5 }
    }, 20).build();
  }
});

// src/accounts.ts
function slot(cfg, n) {
  const label = cfg.get(`account${n}Label`).trim();
  const host = cfg.get(`account${n}ImapHost`).trim();
  const user = cfg.get(`account${n}User`).trim();
  const password = cfg.get(`account${n}Password`);
  if (!host || !user || !password) return null;
  const smtpHost = cfg.get(`account${n}SmtpHost`).trim();
  return {
    slot: n,
    label: label || `Account ${n}`,
    imap: { host, port: cfg.get(`account${n}ImapPort`), user, password },
    smtp: smtpHost ? { host: smtpHost, port: cfg.get(`account${n}SmtpPort`), user, password } : null
  };
}
function getConfiguredAccounts(cfg) {
  return [1, 2, 3].map((n) => slot(cfg, n)).filter((a) => a !== null);
}
function resolveAccount(cfg, accountRef) {
  const accounts = getConfiguredAccounts(cfg);
  if (accounts.length === 0) {
    throw new Error("No email accounts configured. Add IMAP Host, Email Address, and Password for at least one account in plugin settings.");
  }
  if (!accountRef || accountRef === "1" || accountRef.toLowerCase() === "default") {
    return accounts[0];
  }
  const n = parseInt(accountRef, 10);
  if (!isNaN(n) && n >= 1 && n <= 3) {
    const found = accounts.find((a) => a.slot === n);
    if (!found) throw new Error(`Account ${n} is not configured. Check plugin settings.`);
    return found;
  }
  const byLabel = accounts.find((a) => a.label.toLowerCase() === accountRef.toLowerCase());
  if (byLabel) return byLabel;
  const list = accounts.map((a) => `${a.slot} (${a.label})`).join(", ");
  throw new Error(`Account "${accountRef}" not found. Configured accounts: ${list}`);
}
var init_accounts = __esm({
  "src/accounts.ts"() {
    "use strict";
  }
});

// src/imap.ts
function makeClient(cfg) {
  return new import_imapflow.ImapFlow({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 993,
    auth: { user: cfg.user, pass: cfg.password },
    logger: false
  });
}
async function listFolders(cfg) {
  const client2 = makeClient(cfg);
  await client2.connect();
  try {
    const list = await client2.list();
    return list.map((f) => f.path).sort();
  } finally {
    await client2.logout();
  }
}
async function searchEmails(cfg, folder, options) {
  const client2 = makeClient(cfg);
  await client2.connect();
  try {
    await client2.mailboxOpen(folder);
    const searchCriteria = {};
    if (options.query) {
      searchCriteria.or = [
        { subject: options.query },
        { body: options.query },
        { from: options.query },
        { to: options.query }
      ];
    }
    if (options.from) searchCriteria.from = options.from;
    if (options.to) searchCriteria.to = options.to;
    if (options.subject) searchCriteria.subject = options.subject;
    if (options.since) searchCriteria.since = options.since;
    if (options.before) searchCriteria.before = options.before;
    if (options.unseen) searchCriteria.seen = false;
    if (Object.keys(searchCriteria).length === 0) {
      searchCriteria.all = true;
    }
    const searchResult = await client2.search(searchCriteria, { uid: true });
    const uids = Array.isArray(searchResult) ? searchResult : [];
    const allNewestFirst = [...uids].reverse();
    const total = allNewestFirst.length;
    const offset = options.offset ?? 0;
    const limited = allNewestFirst.slice(offset, offset + options.limit);
    if (limited.length === 0) {
      return {
        emails: [],
        total,
        offset,
        hasMore: false
      };
    }
    const summaries = [];
    for await (const msg of client2.fetch(limited, {
      uid: true,
      envelope: true,
      bodyStructure: true,
      bodyParts: ["1"]
    }, { uid: true })) {
      const env = msg.envelope;
      if (!env) continue;
      const fromAddr = env.from?.[0];
      const toAddr = env.to?.[0];
      const hasAtt = !!(msg.bodyStructure && JSON.stringify(msg.bodyStructure).includes("attachment"));
      let snippet = "";
      try {
        const partRaw = msg.bodyParts?.get("1");
        if (partRaw) {
          const chunks = [];
          for await (const chunk of partRaw) chunks.push(chunk);
          snippet = Buffer.concat(chunks).toString("utf8").replace(/\s+/g, " ").slice(0, 200);
        }
      } catch {
      }
      summaries.push({
        uid: msg.uid,
        messageId: env.messageId ?? "",
        subject: env.subject ?? "(no subject)",
        from: fromAddr ? `${fromAddr.name ?? ""} <${fromAddr.address ?? ""}>`.trim() : "",
        to: toAddr ? `${toAddr.name ?? ""} <${toAddr.address ?? ""}>`.trim() : "",
        date: env.date?.toISOString() ?? "",
        snippet,
        hasAttachments: hasAtt,
        folder
      });
    }
    return {
      emails: summaries,
      total,
      offset: options.offset ?? 0,
      hasMore: (options.offset ?? 0) + options.limit < total
    };
  } finally {
    await client2.logout();
  }
}
async function moveToTrash(cfg, folder, uids, trashFolder) {
  const client2 = makeClient(cfg);
  await client2.connect();
  try {
    let trash = trashFolder?.trim() || "";
    if (!trash) {
      const allFolders = await client2.list();
      const paths = allFolders.map((f) => f.path);
      const special = allFolders.find((f) => f.specialUse === "\\Trash");
      if (special) {
        trash = special.path;
      } else {
        trash = TRASH_CANDIDATES.find((c) => paths.includes(c)) ?? "Trash";
      }
    }
    await client2.mailboxOpen(folder);
    await client2.messageMove(uids, trash, { uid: true });
    return { moved: uids.length, trashFolder: trash };
  } finally {
    await client2.logout();
  }
}
async function readEmail(cfg, folder, uid) {
  const client2 = makeClient(cfg);
  await client2.connect();
  try {
    await client2.mailboxOpen(folder);
    let rawBuffer = Buffer.alloc(0);
    for await (const msg of client2.fetch([uid], { source: true }, { uid: true })) {
      const chunks = [];
      for await (const chunk of msg.source) chunks.push(chunk);
      rawBuffer = Buffer.concat(chunks);
    }
    const parsed = await (0, import_mailparser.simpleParser)(rawBuffer);
    const from = parsed.from?.text ?? "";
    const to = Array.isArray(parsed.to) ? parsed.to.map((a) => a.text).join(", ") : parsed.to?.text ?? "";
    const cc = Array.isArray(parsed.cc) ? parsed.cc.map((a) => a.text).join(", ") : parsed.cc?.text ?? "";
    return {
      uid,
      messageId: parsed.messageId ?? "",
      subject: parsed.subject ?? "(no subject)",
      from,
      to,
      cc,
      replyTo: parsed.replyTo?.text ?? "",
      date: parsed.date?.toISOString() ?? "",
      body: parsed.text ?? "",
      html: parsed.html || "",
      snippet: (parsed.text ?? "").replace(/\s+/g, " ").slice(0, 200),
      hasAttachments: (parsed.attachments?.length ?? 0) > 0,
      attachments: (parsed.attachments ?? []).map((a) => `${a.filename ?? "unnamed"} (${a.contentType}, ${Math.round(a.size / 1024)}KB)`),
      folder,
      references: (Array.isArray(parsed.references) ? parsed.references.join(" ") : parsed.references) ?? "",
      inReplyTo: parsed.inReplyTo ?? ""
    };
  } finally {
    await client2.logout();
  }
}
var import_imapflow, import_mailparser, TRASH_CANDIDATES;
var init_imap = __esm({
  "src/imap.ts"() {
    "use strict";
    import_imapflow = require("imapflow");
    import_mailparser = require("mailparser");
    TRASH_CANDIDATES = ["Trash", "[Gmail]/Trash", "Deleted Items", "Deleted Messages", "INBOX.Trash"];
  }
});

// src/smtp.ts
async function sendEmail(cfg, draft) {
  const transport = import_nodemailer.default.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.port === 465,
    auth: { user: cfg.user, pass: cfg.password }
  });
  const info = await transport.sendMail({
    from: draft.from,
    to: draft.to,
    cc: draft.cc,
    subject: draft.subject,
    text: draft.body,
    inReplyTo: draft.inReplyTo,
    references: draft.references
  });
  return info.messageId;
}
var import_nodemailer;
var init_smtp = __esm({
  "src/smtp.ts"() {
    "use strict";
    import_nodemailer = __toESM(require("nodemailer"));
  }
});

// src/toolsProvider.ts
function json(obj) {
  return JSON.stringify(obj, null, 2);
}
function startOfLocalDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}
function shiftCalendarMonths(date, months) {
  const result = startOfLocalDay(date);
  const originalDay = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + months);
  const lastDayOfTargetMonth = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();
  result.setDate(Math.min(originalDay, lastDayOfTargetMonth));
  return result;
}
function parseEmailSearchDate(input, parameter) {
  const raw = input.trim();
  const normalized = raw.toLowerCase().replace(/\s+/g, " ");
  if (!normalized) {
    throw new Error(`${parameter} date cannot be empty.`);
  }
  const today = startOfLocalDay(/* @__PURE__ */ new Date());
  if (normalized === "today") {
    return today;
  }
  if (normalized === "yesterday") {
    const result2 = new Date(today);
    result2.setDate(result2.getDate() - 1);
    return result2;
  }
  if (normalized === "tomorrow") {
    const result2 = new Date(today);
    result2.setDate(result2.getDate() + 1);
    return result2;
  }
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalized);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    const result2 = new Date(year, month - 1, day);
    result2.setHours(0, 0, 0, 0);
    if (result2.getFullYear() !== year || result2.getMonth() !== month - 1 || result2.getDate() !== day) {
      throw new Error(
        `Invalid ${parameter} date "${raw}". Expected a real date in YYYY-MM-DD format.`
      );
    }
    return result2;
  }
  let amount;
  let unit;
  const agoMatch = /^(?:(\d+)|a|an|one)\s+(day|week|month|year)s?\s+ago$/.exec(
    normalized
  );
  if (agoMatch) {
    amount = agoMatch[1] ? Number(agoMatch[1]) : 1;
    unit = agoMatch[2];
  } else {
    const lastMatch = /^last\s+(?:(\d+)\s+)?(day|week|month|year)s?$/.exec(
      normalized
    );
    if (lastMatch) {
      amount = lastMatch[1] ? Number(lastMatch[1]) : 1;
      unit = lastMatch[2];
    }
  }
  if (amount === void 0 || unit === void 0) {
    throw new Error(
      `Unsupported ${parameter} date "${raw}". Use YYYY-MM-DD, today, yesterday, "2 weeks ago", or "last 2 weeks".`
    );
  }
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new Error(`Invalid ${parameter} date quantity in "${raw}".`);
  }
  let result;
  switch (unit) {
    case "day":
      result = new Date(today);
      result.setDate(result.getDate() - amount);
      break;
    case "week":
      result = new Date(today);
      result.setDate(result.getDate() - amount * 7);
      break;
    case "month":
      result = shiftCalendarMonths(today, -amount);
      break;
    case "year":
      result = shiftCalendarMonths(today, -amount * 12);
      break;
  }
  if (Number.isNaN(result.getTime())) {
    throw new Error(`The ${parameter} date "${raw}" is outside the supported range.`);
  }
  return result;
}
function safe_impl(name, fn) {
  return async (params, ctx) => {
    if (ctx.signal.aborted) {
      return JSON.stringify({ tool_error: true, tool: name, error: "cancelled" });
    }
    try {
      return await fn(params, ctx);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return JSON.stringify({ tool_error: true, tool: name, error: msg }, null, 2);
    }
  };
}
var import_sdk2, import_zod, ACCOUNT_PARAM, toolsProvider;
var init_toolsProvider = __esm({
  "src/toolsProvider.ts"() {
    "use strict";
    import_sdk2 = require("@lmstudio/sdk");
    import_zod = require("zod");
    init_config();
    init_accounts();
    init_imap();
    init_smtp();
    ACCOUNT_PARAM = import_zod.z.string().default("").describe(
      'Account to use: slot number ("1", "2", "3"), label (e.g. "Work"), or blank for the first configured account.'
    );
    toolsProvider = async (ctl) => {
      const cfg = ctl.getPluginConfig(pluginConfigSchematics);
      return [
        (0, import_sdk2.tool)({
          name: "email_accounts",
          description: import_sdk2.text`
        List all configured email accounts with their slot number and label.
        Call this first in any session to know which accounts are available and which
        account parameter to pass to other tools ("1", "2", "Work", "Personal", etc.).
      `,
          parameters: {},
          implementation: safe_impl("email_accounts", async (_params, ctx) => {
            ctx.status("Reading account config\u2026");
            const accounts = getConfiguredAccounts(cfg);
            if (accounts.length === 0) {
              return json({ error: "No accounts configured. Add credentials in plugin settings." });
            }
            return json({
              total: accounts.length,
              accounts: accounts.map((a) => ({
                slot: a.slot,
                label: a.label,
                user: a.imap.user,
                canSend: a.smtp !== null
              }))
            });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_list",
          description: import_sdk2.text`
        List recent emails from a mailbox folder.
        Returns the N most recent emails with subject, from, date, and snippet.
        account: slot number or label ("1", "Work", "Personal"). Blank = first account.
      `,
          parameters: {
            account: ACCOUNT_PARAM,
            folder: import_zod.z.string().default("").describe("Folder name. Blank = plugin default (INBOX)."),
            limit: import_zod.z.coerce.number().int().min(1).max(200).default(0).describe("Emails per page (0 = plugin default)."),
            offset: import_zod.z.coerce.number().int().min(0).default(0).describe("Skip this many emails. Use to page through results: 0 = first page, 10 = second page (if limit=10), etc."),
            unseen: import_zod.z.boolean().default(false).describe("Return only unread emails.")
          },
          implementation: safe_impl("email_list", async ({ account, folder, limit, offset, unseen }, ctx) => {
            const acc = resolveAccount(cfg, account);
            const folderName = folder || cfg.get("defaultFolder");
            const n = limit > 0 ? limit : cfg.get("maxResults");
            ctx.status(`[${acc.label}] Listing ${folderName} (offset ${offset})\u2026`);
            const result = await searchEmails(acc.imap, folderName, {
              unseen: unseen || void 0,
              limit: n,
              offset
            });
            return json({
              account: acc.label,
              folder: folderName,
              total: result.total,
              offset: result.offset,
              returned: result.emails.length,
              hasMore: result.hasMore,
              nextOffset: result.hasMore ? offset + n : null,
              emails: result.emails.map((e) => ({
                uid: e.uid,
                subject: e.subject,
                from: e.from,
                date: e.date,
                snippet: e.snippet,
                hasAttachments: e.hasAttachments
              }))
            });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_search",
          description: import_sdk2.text`
        Search emails by keywords, sender, subject, date range, or unread status.
        Returns matching emails with subject, from, date, and snippet.
        Use email_read(uid) to get the full body of a specific result.
        account: slot number or label. Blank = first account.

        Examples:
        - email_search(query="invoice March") — full-text search
        - email_search(from="sarah@co.com", account="Work") — sender filter on work account
        - email_search(subject="contract", since="2024-01-01") — subject + date
        - email_search(unseen=true, account="2") — unread in account 2
      `,
          parameters: {
            account: ACCOUNT_PARAM,
            query: import_zod.z.string().default("").describe("Full-text search string."),
            from: import_zod.z.string().default("").describe("Filter by sender name or email."),
            to: import_zod.z.string().default("").describe("Filter by recipient email."),
            subject: import_zod.z.string().default("").describe("Filter by subject keywords."),
            since: import_zod.z.string().default("").describe(
              'Inclusive lower date bound. Accepts YYYY-MM-DD, "today", "yesterday", "2 weeks ago", "a month ago", "last week", or "last 3 months".'
            ),
            before: import_zod.z.string().default("").describe(
              'Exclusive upper date bound. Accepts YYYY-MM-DD, "today", "tomorrow", "2 weeks ago", "a month ago", "last week", or "last 3 months".'
            ),
            folder: import_zod.z.string().default("").describe("Mailbox folder. Blank = plugin default."),
            unseen: import_zod.z.boolean().default(false).describe("Only unread emails."),
            limit: import_zod.z.coerce.number().int().min(1).max(200).default(0).describe("Emails per page (0 = plugin default)."),
            offset: import_zod.z.coerce.number().int().min(0).default(0).describe("Skip this many results for pagination. 0 = first page.")
          },
          implementation: safe_impl("email_search", async ({ account, query, from, to, subject, since, before, folder, unseen, limit, offset }, ctx) => {
            const acc = resolveAccount(cfg, account);
            const folderName = folder || cfg.get("defaultFolder");
            const n = limit > 0 ? limit : cfg.get("maxResults");
            ctx.status(`[${acc.label}] Searching ${folderName} (offset ${offset})\u2026`);
            const result = await searchEmails(acc.imap, folderName, {
              query: query || void 0,
              from: from || void 0,
              to: to || void 0,
              subject: subject || void 0,
              since: since ? parseEmailSearchDate(since, "since") : void 0,
              before: before ? parseEmailSearchDate(before, "before") : void 0,
              unseen: unseen || void 0,
              limit: n,
              offset
            });
            return json({
              account: acc.label,
              folder: folderName,
              total: result.total,
              offset: result.offset,
              returned: result.emails.length,
              hasMore: result.hasMore,
              nextOffset: result.hasMore ? offset + n : null,
              emails: result.emails.map((e) => ({
                uid: e.uid,
                subject: e.subject,
                from: e.from,
                to: e.to,
                date: e.date,
                snippet: e.snippet,
                hasAttachments: e.hasAttachments
              }))
            });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_read",
          description: import_sdk2.text`
        Read the full content of a specific email by its UID.
        Returns: subject, from, to, cc, date, full body text, and attachment list.
        Get the UID from email_search or email_list first.
        account: slot number or label matching the account where you found the email.
      `,
          parameters: {
            uid: import_zod.z.coerce.number().int().describe("Email UID from email_search or email_list."),
            account: ACCOUNT_PARAM,
            folder: import_zod.z.string().default("").describe("Folder containing the email. Blank = plugin default.")
          },
          implementation: safe_impl("email_read", async ({ uid, account, folder }, ctx) => {
            const acc = resolveAccount(cfg, account);
            const folderName = folder || cfg.get("defaultFolder");
            ctx.status(`[${acc.label}] Reading UID ${uid}\u2026`);
            const email = await readEmail(acc.imap, folderName, uid);
            return json({ account: acc.label, ...email });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_list_folders",
          description: import_sdk2.text`
        List all mailbox folders for an account (INBOX, Sent, Archive, custom folders).
        Call once to discover folder names before searching in a specific folder.
        account: slot number or label. Blank = first account.
      `,
          parameters: {
            account: ACCOUNT_PARAM
          },
          implementation: safe_impl("email_list_folders", async ({ account }, ctx) => {
            const acc = resolveAccount(cfg, account);
            ctx.status(`[${acc.label}] Fetching folder list\u2026`);
            const folders = await listFolders(acc.imap);
            return json({ account: acc.label, total: folders.length, folders });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_delete",
          description: import_sdk2.text`
        Move one or more emails to the Trash folder (recoverable).
        Emails are NOT permanently deleted — they land in Trash and can be restored.
        ALWAYS confirm with the user before calling — list what will be trashed.
        Get UIDs from email_search or email_list first.
        account: slot number or label. Blank = first account.
      `,
          parameters: {
            uids: import_zod.z.array(import_zod.z.coerce.number().int()).min(1).describe("One or more email UIDs to move to Trash."),
            account: ACCOUNT_PARAM,
            folder: import_zod.z.string().default("").describe("Source folder. Blank = plugin default (INBOX)."),
            trash_folder: import_zod.z.string().default("").describe("Override Trash folder name. Blank = auto-detect (recommended).")
          },
          implementation: safe_impl("email_delete", async ({ uids, account, folder, trash_folder }, ctx) => {
            const acc = resolveAccount(cfg, account);
            const folderName = folder || cfg.get("defaultFolder");
            ctx.status(`[${acc.label}] Moving ${uids.length} email(s) to Trash\u2026`);
            const result = await moveToTrash(acc.imap, folderName, uids, trash_folder);
            return json({
              success: true,
              account: acc.label,
              moved: result.moved,
              from: folderName,
              to: result.trashFolder,
              uids
            });
          })
        }),
        (0, import_sdk2.tool)({
          name: "email_send",
          description: import_sdk2.text`
        Send an email via SMTP. ALWAYS confirm with the user before calling — sending is irreversible.
        To reply, first call email_read to get the messageId, then pass it as reply_to_message_id.
        account: slot number or label for the sending account. Blank = first account.
        SMTP must be configured for the chosen account (smtpHost in settings).
      `,
          parameters: {
            account: ACCOUNT_PARAM,
            to: import_zod.z.string().describe("Recipient address(es), comma-separated."),
            subject: import_zod.z.string().describe("Email subject line."),
            body: import_zod.z.string().describe("Plain text body."),
            cc: import_zod.z.string().default("").describe("CC recipients, comma-separated."),
            reply_to_message_id: import_zod.z.string().default("").describe("MessageId of the email being replied to.")
          },
          implementation: safe_impl("email_send", async ({ account, to, subject, body, cc, reply_to_message_id }, ctx) => {
            const acc = resolveAccount(cfg, account);
            if (!acc.smtp) {
              throw new Error(`Account "${acc.label}" has no SMTP host configured. Add smtp host in plugin settings to enable sending.`);
            }
            ctx.status(`[${acc.label}] Sending to ${to}\u2026`);
            const messageId = await sendEmail(acc.smtp, {
              from: acc.imap.user,
              to,
              cc: cc || void 0,
              subject,
              body,
              inReplyTo: reply_to_message_id || void 0,
              references: reply_to_message_id || void 0
            });
            return json({ success: true, account: acc.label, messageId, to, subject });
          })
        })
      ];
    };
  }
});

// src/promptPreprocessor.ts
async function promptPreprocessor(ctl, userMessage) {
  const history = await ctl.pullHistory();
  if (history.length !== 0) return userMessage;
  const cfg = ctl.getPluginConfig(pluginConfigSchematics);
  const accounts = getConfiguredAccounts(cfg);
  let accountInfo;
  if (accounts.length === 0) {
    accountInfo = `

[Setup required: No email accounts configured. Add IMAP Host, Email Address, and Password for at least one account in plugin settings.]`;
  } else {
    const list = accounts.map((a) => `  \u2022 ${a.slot} \u2014 ${a.label} (${a.imap.user})${a.smtp ? " [send enabled]" : " [read-only]"}`).join("\n");
    accountInfo = `

[Configured accounts:
${list}]`;
  }
  return `${SYSTEM_RULES}${accountInfo}

${userMessage.getText()}`;
}
var SYSTEM_RULES;
var init_promptPreprocessor = __esm({
  "src/promptPreprocessor.ts"() {
    "use strict";
    init_config();
    init_accounts();
    SYSTEM_RULES = `[System: Email Plugin \u2014 Multi-Account]
\u2022 email_accounts \u2014 list configured accounts and their slot numbers/labels
\u2022 email_list(account) \u2014 recent emails from a folder
\u2022 email_search(account, query/from/subject/since/...) \u2014 search emails
\u2022 email_read(uid, account) \u2014 full email body + attachments
\u2022 email_list_folders(account) \u2014 all mailbox folders for an account
\u2022 email_delete(uids, account) \u2014 move email(s) to Trash (recoverable, confirm first)
\u2022 email_send(account, to, subject, body) \u2014 send/reply via SMTP

account param: slot number ("1","2","3"), label ("Work","Personal"), or blank for first account.
Always confirm with user before email_send \u2014 it is irreversible.
On tool_error "not configured": tell the user to add credentials in plugin settings.`;
  }
});

// src/index.ts
var src_exports = {};
__export(src_exports, {
  main: () => main
});
async function main(context) {
  context.withConfigSchematics(pluginConfigSchematics);
  context.withToolsProvider(toolsProvider);
  context.withPromptPreprocessor(promptPreprocessor);
}
var init_src = __esm({
  "src/index.ts"() {
    "use strict";
    init_toolsProvider();
    init_promptPreprocessor();
    init_config();
  }
});

// .lmstudio/entry.ts
var import_sdk3 = require("@lmstudio/sdk");
var clientIdentifier = process.env.LMS_PLUGIN_CLIENT_IDENTIFIER;
var clientPasskey = process.env.LMS_PLUGIN_CLIENT_PASSKEY;
var baseUrl = process.env.LMS_PLUGIN_BASE_URL;
var client = new import_sdk3.LMStudioClient({
  clientIdentifier,
  clientPasskey,
  baseUrl
});
globalThis.__LMS_PLUGIN_CONTEXT = true;
var predictionLoopHandlerSet = false;
var promptPreprocessorSet = false;
var configSchematicsSet = false;
var globalConfigSchematicsSet = false;
var toolsProviderSet = false;
var generatorSet = false;
var selfRegistrationHost = client.plugins.getSelfRegistrationHost();
var pluginContext = {
  withPredictionLoopHandler: (generate) => {
    if (predictionLoopHandlerSet) {
      throw new Error("PredictionLoopHandler already registered");
    }
    if (toolsProviderSet) {
      throw new Error("PredictionLoopHandler cannot be used with a tools provider");
    }
    predictionLoopHandlerSet = true;
    selfRegistrationHost.setPredictionLoopHandler(generate);
    return pluginContext;
  },
  withPromptPreprocessor: (preprocess) => {
    if (promptPreprocessorSet) {
      throw new Error("PromptPreprocessor already registered");
    }
    promptPreprocessorSet = true;
    selfRegistrationHost.setPromptPreprocessor(preprocess);
    return pluginContext;
  },
  withConfigSchematics: (configSchematics) => {
    if (configSchematicsSet) {
      throw new Error("Config schematics already registered");
    }
    configSchematicsSet = true;
    selfRegistrationHost.setConfigSchematics(configSchematics);
    return pluginContext;
  },
  withGlobalConfigSchematics: (globalConfigSchematics) => {
    if (globalConfigSchematicsSet) {
      throw new Error("Global config schematics already registered");
    }
    globalConfigSchematicsSet = true;
    selfRegistrationHost.setGlobalConfigSchematics(globalConfigSchematics);
    return pluginContext;
  },
  withToolsProvider: (toolsProvider2) => {
    if (toolsProviderSet) {
      throw new Error("Tools provider already registered");
    }
    if (predictionLoopHandlerSet) {
      throw new Error("Tools provider cannot be used with a predictionLoopHandler");
    }
    toolsProviderSet = true;
    selfRegistrationHost.setToolsProvider(toolsProvider2);
    return pluginContext;
  },
  withGenerator: (generator) => {
    if (generatorSet) {
      throw new Error("Generator already registered");
    }
    generatorSet = true;
    selfRegistrationHost.setGenerator(generator);
    return pluginContext;
  }
};
Promise.resolve().then(() => (init_src(), src_exports)).then(async (module2) => {
  return await module2.main(pluginContext);
}).then(() => {
  selfRegistrationHost.initCompleted();
}).catch((error) => {
  console.error("Failed to execute the main function of the plugin.");
  console.error(error);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2NvbmZpZy50cyIsICIuLi9zcmMvYWNjb3VudHMudHMiLCAiLi4vc3JjL2ltYXAudHMiLCAiLi4vc3JjL3NtdHAudHMiLCAiLi4vc3JjL3Rvb2xzUHJvdmlkZXIudHMiLCAiLi4vc3JjL3Byb21wdFByZXByb2Nlc3Nvci50cyIsICIuLi9zcmMvaW5kZXgudHMiLCAiZW50cnkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7IGNyZWF0ZUNvbmZpZ1NjaGVtYXRpY3MgfSBmcm9tIFwiQGxtc3R1ZGlvL3Nka1wiO1xuXG5leHBvcnQgY29uc3QgcGx1Z2luQ29uZmlnU2NoZW1hdGljcyA9IGNyZWF0ZUNvbmZpZ1NjaGVtYXRpY3MoKVxuICAvLyBcdTI1MDBcdTI1MDAgQWNjb3VudCAxIFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFxuICAuZmllbGQoXCJhY2NvdW50MUxhYmVsXCIsIFwic3RyaW5nXCIsIHtcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDEgXHUyMDE0IExhYmVsXCIsXG4gICAgc3VidGl0bGU6IFwiRnJpZW5kbHkgbmFtZSBzaG93biBpbiB0b29sIHJlc3BvbnNlcyAoZS5nLiBXb3JrLCBQZXJzb25hbCwgR21haWwpLlwiLFxuICB9LCBcIlBlcnNvbmFsXCIpXG4gIC5maWVsZChcImFjY291bnQxSW1hcEhvc3RcIiwgXCJzdHJpbmdcIiwge1xuICAgIGRpc3BsYXlOYW1lOiBcIkFjY291bnQgMSBcdTIwMTQgSU1BUCBIb3N0XCIsXG4gICAgc3VidGl0bGU6IFwiZS5nLiBpbWFwLmdtYWlsLmNvbSBcdTAwQjcgb3V0bG9vay5vZmZpY2UzNjUuY29tIFx1MDBCNyBpbWFwLm1haWwueWFob28uY29tXCIsXG4gIH0sIFwiXCIpXG4gIC5maWVsZChcImFjY291bnQxSW1hcFBvcnRcIiwgXCJudW1lcmljXCIsIHtcbiAgICBpbnQ6IHRydWUsIG1pbjogMSwgbWF4OiA2NTUzNSxcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDEgXHUyMDE0IElNQVAgUG9ydFwiLFxuICAgIHN1YnRpdGxlOiBcIjk5MyA9IFNTTCAocmVjb21tZW5kZWQpIFx1MDBCNyAxNDMgPSBTVEFSVFRMU1wiLFxuICB9LCA5OTMpXG4gIC5maWVsZChcImFjY291bnQxVXNlclwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAxIFx1MjAxNCBFbWFpbCBBZGRyZXNzXCIsXG4gICAgc3VidGl0bGU6IFwiWW91ciBmdWxsIGVtYWlsIGFkZHJlc3MgKHVzZWQgYXMgSU1BUC9TTVRQIHVzZXJuYW1lKS5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDFQYXNzd29yZFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAxIFx1MjAxNCBQYXNzd29yZCAvIEFwcCBQYXNzd29yZFwiLFxuICAgIHN1YnRpdGxlOiBcIkdtYWlsOiBjcmVhdGUgYW4gQXBwIFBhc3N3b3JkIGF0IG15YWNjb3VudC5nb29nbGUuY29tL2FwcHBhc3N3b3Jkcy5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDFTbXRwSG9zdFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAxIFx1MjAxNCBTTVRQIEhvc3RcIixcbiAgICBzdWJ0aXRsZTogXCJlLmcuIHNtdHAuZ21haWwuY29tIFx1MDBCNyBzbXRwLW1haWwub3V0bG9vay5jb20uIExlYXZlIGJsYW5rIHRvIGRpc2FibGUgc2VuZGluZy5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDFTbXRwUG9ydFwiLCBcIm51bWVyaWNcIiwge1xuICAgIGludDogdHJ1ZSwgbWluOiAxLCBtYXg6IDY1NTM1LFxuICAgIGRpc3BsYXlOYW1lOiBcIkFjY291bnQgMSBcdTIwMTQgU01UUCBQb3J0XCIsXG4gICAgc3VidGl0bGU6IFwiNTg3ID0gU1RBUlRUTFMgKHJlY29tbWVuZGVkKSBcdTAwQjcgNDY1ID0gU1NMXCIsXG4gIH0sIDU4NylcblxuICAvLyBcdTI1MDBcdTI1MDAgQWNjb3VudCAyIFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFxuICAuZmllbGQoXCJhY2NvdW50MkxhYmVsXCIsIFwic3RyaW5nXCIsIHtcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDIgXHUyMDE0IExhYmVsXCIsXG4gICAgc3VidGl0bGU6IFwiRnJpZW5kbHkgbmFtZS4gTGVhdmUgYmxhbmsgdG8gZGlzYWJsZSB0aGlzIGFjY291bnQgc2xvdC5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDJJbWFwSG9zdFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAyIFx1MjAxNCBJTUFQIEhvc3RcIixcbiAgICBzdWJ0aXRsZTogXCJlLmcuIGltYXAuZ21haWwuY29tXCIsXG4gIH0sIFwiXCIpXG4gIC5maWVsZChcImFjY291bnQySW1hcFBvcnRcIiwgXCJudW1lcmljXCIsIHtcbiAgICBpbnQ6IHRydWUsIG1pbjogMSwgbWF4OiA2NTUzNSxcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDIgXHUyMDE0IElNQVAgUG9ydFwiLFxuICB9LCA5OTMpXG4gIC5maWVsZChcImFjY291bnQyVXNlclwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAyIFx1MjAxNCBFbWFpbCBBZGRyZXNzXCIsXG4gIH0sIFwiXCIpXG4gIC5maWVsZChcImFjY291bnQyUGFzc3dvcmRcIiwgXCJzdHJpbmdcIiwge1xuICAgIGRpc3BsYXlOYW1lOiBcIkFjY291bnQgMiBcdTIwMTQgUGFzc3dvcmQgLyBBcHAgUGFzc3dvcmRcIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDJTbXRwSG9zdFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAyIFx1MjAxNCBTTVRQIEhvc3RcIixcbiAgICBzdWJ0aXRsZTogXCJMZWF2ZSBibGFuayB0byBkaXNhYmxlIHNlbmRpbmcgZm9yIHRoaXMgYWNjb3VudC5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDJTbXRwUG9ydFwiLCBcIm51bWVyaWNcIiwge1xuICAgIGludDogdHJ1ZSwgbWluOiAxLCBtYXg6IDY1NTM1LFxuICAgIGRpc3BsYXlOYW1lOiBcIkFjY291bnQgMiBcdTIwMTQgU01UUCBQb3J0XCIsXG4gIH0sIDU4NylcblxuICAvLyBcdTI1MDBcdTI1MDAgQWNjb3VudCAzIFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFx1MjUwMFxuICAuZmllbGQoXCJhY2NvdW50M0xhYmVsXCIsIFwic3RyaW5nXCIsIHtcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDMgXHUyMDE0IExhYmVsXCIsXG4gICAgc3VidGl0bGU6IFwiRnJpZW5kbHkgbmFtZS4gTGVhdmUgYmxhbmsgdG8gZGlzYWJsZSB0aGlzIGFjY291bnQgc2xvdC5cIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDNJbWFwSG9zdFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAzIFx1MjAxNCBJTUFQIEhvc3RcIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDNJbWFwUG9ydFwiLCBcIm51bWVyaWNcIiwge1xuICAgIGludDogdHJ1ZSwgbWluOiAxLCBtYXg6IDY1NTM1LFxuICAgIGRpc3BsYXlOYW1lOiBcIkFjY291bnQgMyBcdTIwMTQgSU1BUCBQb3J0XCIsXG4gIH0sIDk5MylcbiAgLmZpZWxkKFwiYWNjb3VudDNVc2VyXCIsIFwic3RyaW5nXCIsIHtcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDMgXHUyMDE0IEVtYWlsIEFkZHJlc3NcIixcbiAgfSwgXCJcIilcbiAgLmZpZWxkKFwiYWNjb3VudDNQYXNzd29yZFwiLCBcInN0cmluZ1wiLCB7XG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAzIFx1MjAxNCBQYXNzd29yZCAvIEFwcCBQYXNzd29yZFwiLFxuICB9LCBcIlwiKVxuICAuZmllbGQoXCJhY2NvdW50M1NtdHBIb3N0XCIsIFwic3RyaW5nXCIsIHtcbiAgICBkaXNwbGF5TmFtZTogXCJBY2NvdW50IDMgXHUyMDE0IFNNVFAgSG9zdFwiLFxuICAgIHN1YnRpdGxlOiBcIkxlYXZlIGJsYW5rIHRvIGRpc2FibGUgc2VuZGluZyBmb3IgdGhpcyBhY2NvdW50LlwiLFxuICB9LCBcIlwiKVxuICAuZmllbGQoXCJhY2NvdW50M1NtdHBQb3J0XCIsIFwibnVtZXJpY1wiLCB7XG4gICAgaW50OiB0cnVlLCBtaW46IDEsIG1heDogNjU1MzUsXG4gICAgZGlzcGxheU5hbWU6IFwiQWNjb3VudCAzIFx1MjAxNCBTTVRQIFBvcnRcIixcbiAgfSwgNTg3KVxuXG4gIC8vIFx1MjUwMFx1MjUwMCBTaGFyZWQgXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXHUyNTAwXG4gIC5maWVsZChcImRlZmF1bHRGb2xkZXJcIiwgXCJzdHJpbmdcIiwge1xuICAgIGRpc3BsYXlOYW1lOiBcIkRlZmF1bHQgRm9sZGVyXCIsXG4gICAgc3VidGl0bGU6IFwiTWFpbGJveCBmb2xkZXIgdG8gc2VhcmNoIGJ5IGRlZmF1bHQgKElOQk9YLCBBbGwgTWFpbCwgU2VudCwgZXRjLikuXCIsXG4gIH0sIFwiSU5CT1hcIilcbiAgLmZpZWxkKFwibWF4UmVzdWx0c1wiLCBcIm51bWVyaWNcIiwge1xuICAgIGludDogdHJ1ZSwgbWluOiAxLCBtYXg6IDIwMCxcbiAgICBkaXNwbGF5TmFtZTogXCJNYXggUmVzdWx0c1wiLFxuICAgIHN1YnRpdGxlOiBcIk1heGltdW0gZW1haWxzIHJldHVybmVkIHBlciBzZWFyY2ggb3IgbGlzdCBjYWxsLlwiLFxuICAgIHNsaWRlcjogeyBtaW46IDUsIG1heDogMTAwLCBzdGVwOiA1IH0sXG4gIH0sIDIwKVxuICAuYnVpbGQoKTtcbiIsICJpbXBvcnQgdHlwZSB7IEltYXBDb25maWcgfSBmcm9tIFwiLi9pbWFwXCI7XG5pbXBvcnQgdHlwZSB7IFNtdHBDb25maWcgfSBmcm9tIFwiLi9zbXRwXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWNjb3VudEluZm8ge1xuICBzbG90OiAxIHwgMiB8IDM7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGltYXA6IEltYXBDb25maWc7XG4gIHNtdHA6IFNtdHBDb25maWcgfCBudWxsO1xufVxuXG5mdW5jdGlvbiBzbG90KGNmZzogYW55LCBuOiAxIHwgMiB8IDMpOiBBY2NvdW50SW5mbyB8IG51bGwge1xuICBjb25zdCBsYWJlbDogc3RyaW5nID0gY2ZnLmdldChgYWNjb3VudCR7bn1MYWJlbGApLnRyaW0oKTtcbiAgY29uc3QgaG9zdDogc3RyaW5nID0gY2ZnLmdldChgYWNjb3VudCR7bn1JbWFwSG9zdGApLnRyaW0oKTtcbiAgY29uc3QgdXNlcjogc3RyaW5nID0gY2ZnLmdldChgYWNjb3VudCR7bn1Vc2VyYCkudHJpbSgpO1xuICBjb25zdCBwYXNzd29yZDogc3RyaW5nID0gY2ZnLmdldChgYWNjb3VudCR7bn1QYXNzd29yZGApO1xuICBpZiAoIWhvc3QgfHwgIXVzZXIgfHwgIXBhc3N3b3JkKSByZXR1cm4gbnVsbDtcblxuICBjb25zdCBzbXRwSG9zdDogc3RyaW5nID0gY2ZnLmdldChgYWNjb3VudCR7bn1TbXRwSG9zdGApLnRyaW0oKTtcbiAgcmV0dXJuIHtcbiAgICBzbG90OiBuLFxuICAgIGxhYmVsOiBsYWJlbCB8fCBgQWNjb3VudCAke259YCxcbiAgICBpbWFwOiB7IGhvc3QsIHBvcnQ6IGNmZy5nZXQoYGFjY291bnQke259SW1hcFBvcnRgKSBhcyBudW1iZXIsIHVzZXIsIHBhc3N3b3JkIH0sXG4gICAgc210cDogc210cEhvc3RcbiAgICAgID8geyBob3N0OiBzbXRwSG9zdCwgcG9ydDogY2ZnLmdldChgYWNjb3VudCR7bn1TbXRwUG9ydGApIGFzIG51bWJlciwgdXNlciwgcGFzc3dvcmQgfVxuICAgICAgOiBudWxsLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29uZmlndXJlZEFjY291bnRzKGNmZzogYW55KTogQWNjb3VudEluZm9bXSB7XG4gIHJldHVybiAoWzEsIDIsIDNdIGFzIGNvbnN0KS5tYXAobiA9PiBzbG90KGNmZywgbikpLmZpbHRlcigoYSk6IGEgaXMgQWNjb3VudEluZm8gPT4gYSAhPT0gbnVsbCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlQWNjb3VudChjZmc6IGFueSwgYWNjb3VudFJlZjogc3RyaW5nKTogQWNjb3VudEluZm8ge1xuICBjb25zdCBhY2NvdW50cyA9IGdldENvbmZpZ3VyZWRBY2NvdW50cyhjZmcpO1xuICBpZiAoYWNjb3VudHMubGVuZ3RoID09PSAwKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiTm8gZW1haWwgYWNjb3VudHMgY29uZmlndXJlZC4gQWRkIElNQVAgSG9zdCwgRW1haWwgQWRkcmVzcywgYW5kIFBhc3N3b3JkIGZvciBhdCBsZWFzdCBvbmUgYWNjb3VudCBpbiBwbHVnaW4gc2V0dGluZ3MuXCIpO1xuICB9XG5cbiAgaWYgKCFhY2NvdW50UmVmIHx8IGFjY291bnRSZWYgPT09IFwiMVwiIHx8IGFjY291bnRSZWYudG9Mb3dlckNhc2UoKSA9PT0gXCJkZWZhdWx0XCIpIHtcbiAgICByZXR1cm4gYWNjb3VudHNbMF07XG4gIH1cblxuICBjb25zdCBuID0gcGFyc2VJbnQoYWNjb3VudFJlZiwgMTApO1xuICBpZiAoIWlzTmFOKG4pICYmIG4gPj0gMSAmJiBuIDw9IDMpIHtcbiAgICBjb25zdCBmb3VuZCA9IGFjY291bnRzLmZpbmQoYSA9PiBhLnNsb3QgPT09IG4pO1xuICAgIGlmICghZm91bmQpIHRocm93IG5ldyBFcnJvcihgQWNjb3VudCAke259IGlzIG5vdCBjb25maWd1cmVkLiBDaGVjayBwbHVnaW4gc2V0dGluZ3MuYCk7XG4gICAgcmV0dXJuIGZvdW5kO1xuICB9XG5cbiAgLy8gTWF0Y2ggYnkgbGFiZWwgKGNhc2UtaW5zZW5zaXRpdmUpXG4gIGNvbnN0IGJ5TGFiZWwgPSBhY2NvdW50cy5maW5kKGEgPT4gYS5sYWJlbC50b0xvd2VyQ2FzZSgpID09PSBhY2NvdW50UmVmLnRvTG93ZXJDYXNlKCkpO1xuICBpZiAoYnlMYWJlbCkgcmV0dXJuIGJ5TGFiZWw7XG5cbiAgY29uc3QgbGlzdCA9IGFjY291bnRzLm1hcChhID0+IGAke2Euc2xvdH0gKCR7YS5sYWJlbH0pYCkuam9pbihcIiwgXCIpO1xuICB0aHJvdyBuZXcgRXJyb3IoYEFjY291bnQgXCIke2FjY291bnRSZWZ9XCIgbm90IGZvdW5kLiBDb25maWd1cmVkIGFjY291bnRzOiAke2xpc3R9YCk7XG59XG4iLCAiaW1wb3J0IHsgSW1hcEZsb3cgfSBmcm9tIFwiaW1hcGZsb3dcIjtcbmltcG9ydCB7IHNpbXBsZVBhcnNlciB9IGZyb20gXCJtYWlscGFyc2VyXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSW1hcENvbmZpZyB7XG4gIGhvc3Q6IHN0cmluZztcbiAgcG9ydDogbnVtYmVyO1xuICB1c2VyOiBzdHJpbmc7XG4gIHBhc3N3b3JkOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRW1haWxTdW1tYXJ5IHtcbiAgdWlkOiBudW1iZXI7XG4gIG1lc3NhZ2VJZDogc3RyaW5nO1xuICBzdWJqZWN0OiBzdHJpbmc7XG4gIGZyb206IHN0cmluZztcbiAgdG86IHN0cmluZztcbiAgZGF0ZTogc3RyaW5nO1xuICBzbmlwcGV0OiBzdHJpbmc7XG4gIGhhc0F0dGFjaG1lbnRzOiBib29sZWFuO1xuICBmb2xkZXI6IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBFbWFpbEZ1bGwgZXh0ZW5kcyBFbWFpbFN1bW1hcnkge1xuICBib2R5OiBzdHJpbmc7XG4gIGh0bWw6IHN0cmluZztcbiAgYXR0YWNobWVudHM6IHN0cmluZ1tdO1xuICBjYzogc3RyaW5nO1xuICByZXBseVRvOiBzdHJpbmc7XG4gIHJlZmVyZW5jZXM6IHN0cmluZztcbiAgaW5SZXBseVRvOiBzdHJpbmc7XG59XG5cbmZ1bmN0aW9uIG1ha2VDbGllbnQoY2ZnOiBJbWFwQ29uZmlnKTogSW1hcEZsb3cge1xuICByZXR1cm4gbmV3IEltYXBGbG93KHtcbiAgICBob3N0OiBjZmcuaG9zdCxcbiAgICBwb3J0OiBjZmcucG9ydCxcbiAgICBzZWN1cmU6IGNmZy5wb3J0ID09PSA5OTMsXG4gICAgYXV0aDogeyB1c2VyOiBjZmcudXNlciwgcGFzczogY2ZnLnBhc3N3b3JkIH0sXG4gICAgbG9nZ2VyOiBmYWxzZSxcbiAgfSk7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0Rm9sZGVycyhjZmc6IEltYXBDb25maWcpOiBQcm9taXNlPHN0cmluZ1tdPiB7XG4gIGNvbnN0IGNsaWVudCA9IG1ha2VDbGllbnQoY2ZnKTtcbiAgYXdhaXQgY2xpZW50LmNvbm5lY3QoKTtcbiAgdHJ5IHtcbiAgICBjb25zdCBsaXN0ID0gYXdhaXQgY2xpZW50Lmxpc3QoKTtcbiAgICByZXR1cm4gbGlzdC5tYXAoZiA9PiBmLnBhdGgpLnNvcnQoKTtcbiAgfSBmaW5hbGx5IHtcbiAgICBhd2FpdCBjbGllbnQubG9nb3V0KCk7XG4gIH1cbn1cblxuZXhwb3J0IGludGVyZmFjZSBTZWFyY2hFbWFpbHNSZXN1bHQge1xuICBlbWFpbHM6IEVtYWlsU3VtbWFyeVtdO1xuICB0b3RhbDogbnVtYmVyO1xuICBvZmZzZXQ6IG51bWJlcjtcbiAgaGFzTW9yZTogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNlYXJjaEVtYWlscyhcbiAgY2ZnOiBJbWFwQ29uZmlnLFxuICBmb2xkZXI6IHN0cmluZyxcbiAgb3B0aW9uczoge1xuICAgIHF1ZXJ5Pzogc3RyaW5nO1xuICAgIGZyb20/OiBzdHJpbmc7XG4gICAgdG8/OiBzdHJpbmc7XG4gICAgc3ViamVjdD86IHN0cmluZztcbiAgICBzaW5jZT86IERhdGU7XG4gICAgYmVmb3JlPzogRGF0ZTtcbiAgICB1bnNlZW4/OiBib29sZWFuO1xuICAgIGxpbWl0OiBudW1iZXI7XG4gICAgb2Zmc2V0PzogbnVtYmVyO1xuICB9XG4pOiBQcm9taXNlPFNlYXJjaEVtYWlsc1Jlc3VsdD4ge1xuICBjb25zdCBjbGllbnQgPSBtYWtlQ2xpZW50KGNmZyk7XG4gIGF3YWl0IGNsaWVudC5jb25uZWN0KCk7XG4gIHRyeSB7XG4gICAgYXdhaXQgY2xpZW50Lm1haWxib3hPcGVuKGZvbGRlcik7XG5cbmNvbnN0IHNlYXJjaENyaXRlcmlhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuXG4vLyBHZW5lcmljIGtleXdvcmQgc2VhcmNoIGFjcm9zcyB0aGUgbW9zdCB1c2VmdWwgc3RhbmRhcmQgZmllbGRzLlxuaWYgKG9wdGlvbnMucXVlcnkpIHtcbiAgc2VhcmNoQ3JpdGVyaWEub3IgPSBbXG4gICAgeyBzdWJqZWN0OiBvcHRpb25zLnF1ZXJ5IH0sXG4gICAgeyBib2R5OiBvcHRpb25zLnF1ZXJ5IH0sXG4gICAgeyBmcm9tOiBvcHRpb25zLnF1ZXJ5IH0sXG4gICAgeyB0bzogb3B0aW9ucy5xdWVyeSB9LFxuICBdO1xufVxuXG5pZiAob3B0aW9ucy5mcm9tKSBzZWFyY2hDcml0ZXJpYS5mcm9tID0gb3B0aW9ucy5mcm9tO1xuaWYgKG9wdGlvbnMudG8pIHNlYXJjaENyaXRlcmlhLnRvID0gb3B0aW9ucy50bztcbmlmIChvcHRpb25zLnN1YmplY3QpIHNlYXJjaENyaXRlcmlhLnN1YmplY3QgPSBvcHRpb25zLnN1YmplY3Q7XG5pZiAob3B0aW9ucy5zaW5jZSkgc2VhcmNoQ3JpdGVyaWEuc2luY2UgPSBvcHRpb25zLnNpbmNlO1xuaWYgKG9wdGlvbnMuYmVmb3JlKSBzZWFyY2hDcml0ZXJpYS5iZWZvcmUgPSBvcHRpb25zLmJlZm9yZTtcblxuLy8gSW1hcEZsb3cgcmVwcmVzZW50cyB1bnJlYWQgYXMgc2VlbjogZmFsc2UuXG5pZiAob3B0aW9ucy51bnNlZW4pIHNlYXJjaENyaXRlcmlhLnNlZW4gPSBmYWxzZTtcblxuLy8gRW1wdHkgY3JpdGVyaWEgbWVhbnMgYWxsIG1lc3NhZ2VzLlxuaWYgKE9iamVjdC5rZXlzKHNlYXJjaENyaXRlcmlhKS5sZW5ndGggPT09IDApIHtcbiAgc2VhcmNoQ3JpdGVyaWEuYWxsID0gdHJ1ZTtcbn1cblxuY29uc3Qgc2VhcmNoUmVzdWx0ID0gYXdhaXQgY2xpZW50LnNlYXJjaChzZWFyY2hDcml0ZXJpYSwgeyB1aWQ6IHRydWUgfSk7XG5cbi8vIEltYXBGbG93IGNhbiBsZWdhbGx5IHJldHVybiBmYWxzZS5cbmNvbnN0IHVpZHM6IG51bWJlcltdID0gQXJyYXkuaXNBcnJheShzZWFyY2hSZXN1bHQpXG4gID8gc2VhcmNoUmVzdWx0XG4gIDogW107XG5cbi8vIE5ld2VzdCBmaXJzdCwgdGhlbiBzbGljZSB0aGUgcmVxdWVzdGVkIHBhZ2UuXG5jb25zdCBhbGxOZXdlc3RGaXJzdCA9IFsuLi51aWRzXS5yZXZlcnNlKCk7XG5jb25zdCB0b3RhbCA9IGFsbE5ld2VzdEZpcnN0Lmxlbmd0aDtcbmNvbnN0IG9mZnNldCA9IG9wdGlvbnMub2Zmc2V0ID8/IDA7XG5jb25zdCBsaW1pdGVkID0gYWxsTmV3ZXN0Rmlyc3Quc2xpY2Uob2Zmc2V0LCBvZmZzZXQgKyBvcHRpb25zLmxpbWl0KTtcblxuLy8gRG8gbm90IGNhbGwgZmV0Y2goKSB3aXRoIGFuIGVtcHR5IFVJRCBjb2xsZWN0aW9uLlxuaWYgKGxpbWl0ZWQubGVuZ3RoID09PSAwKSB7XG4gIHJldHVybiB7XG4gICAgZW1haWxzOiBbXSxcbiAgICB0b3RhbCxcbiAgICBvZmZzZXQsXG4gICAgaGFzTW9yZTogZmFsc2UsXG4gIH07XG59XG5cbiAgICBjb25zdCBzdW1tYXJpZXM6IEVtYWlsU3VtbWFyeVtdID0gW107XG4gICAgZm9yIGF3YWl0IChjb25zdCBtc2cgb2YgY2xpZW50LmZldGNoKGxpbWl0ZWQsIHtcbiAgICAgIHVpZDogdHJ1ZSxcbiAgICAgIGVudmVsb3BlOiB0cnVlLFxuICAgICAgYm9keVN0cnVjdHVyZTogdHJ1ZSxcbiAgICAgIGJvZHlQYXJ0czogW1wiMVwiXSxcbiAgICB9LCB7IHVpZDogdHJ1ZSB9KSkge1xuICAgICAgY29uc3QgZW52ID0gbXNnLmVudmVsb3BlO1xuICAgICAgaWYgKCFlbnYpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZnJvbUFkZHIgPSBlbnYuZnJvbT8uWzBdO1xuICAgICAgY29uc3QgdG9BZGRyID0gZW52LnRvPy5bMF07XG4gICAgICBjb25zdCBoYXNBdHQgPSAhIShtc2cuYm9keVN0cnVjdHVyZSAmJiBKU09OLnN0cmluZ2lmeShtc2cuYm9keVN0cnVjdHVyZSkuaW5jbHVkZXMoXCJhdHRhY2htZW50XCIpKTtcblxuICAgICAgbGV0IHNuaXBwZXQgPSBcIlwiO1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGFydFJhdyA9IG1zZy5ib2R5UGFydHM/LmdldChcIjFcIik7XG4gICAgICAgIGlmIChwYXJ0UmF3KSB7XG4gICAgICAgICAgY29uc3QgY2h1bmtzOiBCdWZmZXJbXSA9IFtdO1xuICAgICAgICAgIGZvciBhd2FpdCAoY29uc3QgY2h1bmsgb2YgcGFydFJhdyBhcyBhbnkpIGNodW5rcy5wdXNoKGNodW5rKTtcbiAgICAgICAgICBzbmlwcGV0ID0gQnVmZmVyLmNvbmNhdChjaHVua3MpLnRvU3RyaW5nKFwidXRmOFwiKS5yZXBsYWNlKC9cXHMrL2csIFwiIFwiKS5zbGljZSgwLCAyMDApO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHsgLyogc25pcHBldCBpcyBvcHRpb25hbCAqLyB9XG5cbiAgICAgIHN1bW1hcmllcy5wdXNoKHtcbiAgICAgICAgdWlkOiBtc2cudWlkLFxuICAgICAgICBtZXNzYWdlSWQ6IGVudi5tZXNzYWdlSWQgPz8gXCJcIixcbiAgICAgICAgc3ViamVjdDogZW52LnN1YmplY3QgPz8gXCIobm8gc3ViamVjdClcIixcbiAgICAgICAgZnJvbTogZnJvbUFkZHIgPyBgJHtmcm9tQWRkci5uYW1lID8/IFwiXCJ9IDwke2Zyb21BZGRyLmFkZHJlc3MgPz8gXCJcIn0+YC50cmltKCkgOiBcIlwiLFxuICAgICAgICB0bzogdG9BZGRyID8gYCR7dG9BZGRyLm5hbWUgPz8gXCJcIn0gPCR7dG9BZGRyLmFkZHJlc3MgPz8gXCJcIn0+YC50cmltKCkgOiBcIlwiLFxuICAgICAgICBkYXRlOiBlbnYuZGF0ZT8udG9JU09TdHJpbmcoKSA/PyBcIlwiLFxuICAgICAgICBzbmlwcGV0LFxuICAgICAgICBoYXNBdHRhY2htZW50czogaGFzQXR0LFxuICAgICAgICBmb2xkZXIsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgZW1haWxzOiBzdW1tYXJpZXMsXG4gICAgICB0b3RhbCxcbiAgICAgIG9mZnNldDogb3B0aW9ucy5vZmZzZXQgPz8gMCxcbiAgICAgIGhhc01vcmU6IChvcHRpb25zLm9mZnNldCA/PyAwKSArIG9wdGlvbnMubGltaXQgPCB0b3RhbCxcbiAgICB9O1xuICB9IGZpbmFsbHkge1xuICAgIGF3YWl0IGNsaWVudC5sb2dvdXQoKTtcbiAgfVxufVxuXG4vLyBDb21tb24gVHJhc2ggZm9sZGVyIG5hbWVzIGFjcm9zcyBwcm92aWRlcnNcbmNvbnN0IFRSQVNIX0NBTkRJREFURVMgPSBbXCJUcmFzaFwiLCBcIltHbWFpbF0vVHJhc2hcIiwgXCJEZWxldGVkIEl0ZW1zXCIsIFwiRGVsZXRlZCBNZXNzYWdlc1wiLCBcIklOQk9YLlRyYXNoXCJdO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbW92ZVRvVHJhc2goXG4gIGNmZzogSW1hcENvbmZpZyxcbiAgZm9sZGVyOiBzdHJpbmcsXG4gIHVpZHM6IG51bWJlcltdLFxuICB0cmFzaEZvbGRlcj86IHN0cmluZyxcbik6IFByb21pc2U8eyBtb3ZlZDogbnVtYmVyOyB0cmFzaEZvbGRlcjogc3RyaW5nIH0+IHtcbiAgY29uc3QgY2xpZW50ID0gbWFrZUNsaWVudChjZmcpO1xuICBhd2FpdCBjbGllbnQuY29ubmVjdCgpO1xuICB0cnkge1xuICAgIC8vIERpc2NvdmVyIHRyYXNoIGZvbGRlciBpZiBub3Qgc3BlY2lmaWVkXG4gICAgbGV0IHRyYXNoID0gdHJhc2hGb2xkZXI/LnRyaW0oKSB8fCBcIlwiO1xuICAgIGlmICghdHJhc2gpIHtcbiAgICAgIGNvbnN0IGFsbEZvbGRlcnMgPSBhd2FpdCBjbGllbnQubGlzdCgpO1xuICAgICAgY29uc3QgcGF0aHMgPSBhbGxGb2xkZXJzLm1hcChmID0+IGYucGF0aCk7XG4gICAgICAvLyBQcmVmZXIgZm9sZGVyIHdpdGggXFxUcmFzaCBzcGVjaWFsLXVzZSBhdHRyaWJ1dGVcbiAgICAgIGNvbnN0IHNwZWNpYWwgPSBhbGxGb2xkZXJzLmZpbmQoZiA9PiAoZiBhcyBhbnkpLnNwZWNpYWxVc2UgPT09IFwiXFxcXFRyYXNoXCIpO1xuICAgICAgaWYgKHNwZWNpYWwpIHtcbiAgICAgICAgdHJhc2ggPSBzcGVjaWFsLnBhdGg7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0cmFzaCA9IFRSQVNIX0NBTkRJREFURVMuZmluZChjID0+IHBhdGhzLmluY2x1ZGVzKGMpKSA/PyBcIlRyYXNoXCI7XG4gICAgICB9XG4gICAgfVxuXG4gICAgYXdhaXQgY2xpZW50Lm1haWxib3hPcGVuKGZvbGRlcik7XG4gICAgYXdhaXQgY2xpZW50Lm1lc3NhZ2VNb3ZlKHVpZHMsIHRyYXNoLCB7IHVpZDogdHJ1ZSB9KTtcbiAgICByZXR1cm4geyBtb3ZlZDogdWlkcy5sZW5ndGgsIHRyYXNoRm9sZGVyOiB0cmFzaCB9O1xuICB9IGZpbmFsbHkge1xuICAgIGF3YWl0IGNsaWVudC5sb2dvdXQoKTtcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVhZEVtYWlsKFxuICBjZmc6IEltYXBDb25maWcsXG4gIGZvbGRlcjogc3RyaW5nLFxuICB1aWQ6IG51bWJlclxuKTogUHJvbWlzZTxFbWFpbEZ1bGw+IHtcbiAgY29uc3QgY2xpZW50ID0gbWFrZUNsaWVudChjZmcpO1xuICBhd2FpdCBjbGllbnQuY29ubmVjdCgpO1xuICB0cnkge1xuICAgIGF3YWl0IGNsaWVudC5tYWlsYm94T3Blbihmb2xkZXIpO1xuXG4gICAgbGV0IHJhd0J1ZmZlciA9IEJ1ZmZlci5hbGxvYygwKTtcbiAgICBmb3IgYXdhaXQgKGNvbnN0IG1zZyBvZiBjbGllbnQuZmV0Y2goW3VpZF0sIHsgc291cmNlOiB0cnVlIH0sIHsgdWlkOiB0cnVlIH0pKSB7XG4gICAgICBjb25zdCBjaHVua3M6IEJ1ZmZlcltdID0gW107XG4gICAgICBmb3IgYXdhaXQgKGNvbnN0IGNodW5rIG9mIG1zZy5zb3VyY2UgYXMgYW55KSBjaHVua3MucHVzaChjaHVuayk7XG4gICAgICByYXdCdWZmZXIgPSBCdWZmZXIuY29uY2F0KGNodW5rcyk7XG4gICAgfVxuXG4gICAgY29uc3QgcGFyc2VkID0gYXdhaXQgc2ltcGxlUGFyc2VyKHJhd0J1ZmZlcik7XG5cbiAgICBjb25zdCBmcm9tID0gcGFyc2VkLmZyb20/LnRleHQgPz8gXCJcIjtcbiAgICBjb25zdCB0byA9IEFycmF5LmlzQXJyYXkocGFyc2VkLnRvKSA/IHBhcnNlZC50by5tYXAoKGE6IHsgdGV4dDogc3RyaW5nIH0pID0+IGEudGV4dCkuam9pbihcIiwgXCIpIDogKHBhcnNlZC50bz8udGV4dCA/PyBcIlwiKTtcbiAgICBjb25zdCBjYyA9IEFycmF5LmlzQXJyYXkocGFyc2VkLmNjKSA/IHBhcnNlZC5jYy5tYXAoKGE6IHsgdGV4dDogc3RyaW5nIH0pID0+IGEudGV4dCkuam9pbihcIiwgXCIpIDogKHBhcnNlZC5jYz8udGV4dCA/PyBcIlwiKTtcblxuICAgIHJldHVybiB7XG4gICAgICB1aWQsXG4gICAgICBtZXNzYWdlSWQ6IHBhcnNlZC5tZXNzYWdlSWQgPz8gXCJcIixcbiAgICAgIHN1YmplY3Q6IHBhcnNlZC5zdWJqZWN0ID8/IFwiKG5vIHN1YmplY3QpXCIsXG4gICAgICBmcm9tLFxuICAgICAgdG8sXG4gICAgICBjYyxcbiAgICAgIHJlcGx5VG86IHBhcnNlZC5yZXBseVRvPy50ZXh0ID8/IFwiXCIsXG4gICAgICBkYXRlOiBwYXJzZWQuZGF0ZT8udG9JU09TdHJpbmcoKSA/PyBcIlwiLFxuICAgICAgYm9keTogcGFyc2VkLnRleHQgPz8gXCJcIixcbiAgICAgIGh0bWw6IHBhcnNlZC5odG1sIHx8IFwiXCIsXG4gICAgICBzbmlwcGV0OiAocGFyc2VkLnRleHQgPz8gXCJcIikucmVwbGFjZSgvXFxzKy9nLCBcIiBcIikuc2xpY2UoMCwgMjAwKSxcbiAgICAgIGhhc0F0dGFjaG1lbnRzOiAocGFyc2VkLmF0dGFjaG1lbnRzPy5sZW5ndGggPz8gMCkgPiAwLFxuICAgICAgYXR0YWNobWVudHM6IChwYXJzZWQuYXR0YWNobWVudHMgPz8gW10pLm1hcCgoYTogeyBmaWxlbmFtZT86IHN0cmluZzsgY29udGVudFR5cGU6IHN0cmluZzsgc2l6ZTogbnVtYmVyIH0pID0+IGAke2EuZmlsZW5hbWUgPz8gXCJ1bm5hbWVkXCJ9ICgke2EuY29udGVudFR5cGV9LCAke01hdGgucm91bmQoYS5zaXplIC8gMTAyNCl9S0IpYCksXG4gICAgICBmb2xkZXIsXG4gICAgICByZWZlcmVuY2VzOiAoQXJyYXkuaXNBcnJheShwYXJzZWQucmVmZXJlbmNlcykgPyBwYXJzZWQucmVmZXJlbmNlcy5qb2luKFwiIFwiKSA6IHBhcnNlZC5yZWZlcmVuY2VzKSA/PyBcIlwiLFxuICAgICAgaW5SZXBseVRvOiBwYXJzZWQuaW5SZXBseVRvID8/IFwiXCIsXG4gICAgfTtcbiAgfSBmaW5hbGx5IHtcbiAgICBhd2FpdCBjbGllbnQubG9nb3V0KCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgbm9kZW1haWxlciBmcm9tIFwibm9kZW1haWxlclwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNtdHBDb25maWcge1xuICBob3N0OiBzdHJpbmc7XG4gIHBvcnQ6IG51bWJlcjtcbiAgdXNlcjogc3RyaW5nO1xuICBwYXNzd29yZDogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIERyYWZ0T3B0aW9ucyB7XG4gIGZyb206IHN0cmluZztcbiAgdG86IHN0cmluZztcbiAgY2M/OiBzdHJpbmc7XG4gIHN1YmplY3Q6IHN0cmluZztcbiAgYm9keTogc3RyaW5nO1xuICBpblJlcGx5VG8/OiBzdHJpbmc7XG4gIHJlZmVyZW5jZXM/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZW5kRW1haWwoY2ZnOiBTbXRwQ29uZmlnLCBkcmFmdDogRHJhZnRPcHRpb25zKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgY29uc3QgdHJhbnNwb3J0ID0gbm9kZW1haWxlci5jcmVhdGVUcmFuc3BvcnQoe1xuICAgIGhvc3Q6IGNmZy5ob3N0LFxuICAgIHBvcnQ6IGNmZy5wb3J0LFxuICAgIHNlY3VyZTogY2ZnLnBvcnQgPT09IDQ2NSxcbiAgICBhdXRoOiB7IHVzZXI6IGNmZy51c2VyLCBwYXNzOiBjZmcucGFzc3dvcmQgfSxcbiAgfSk7XG5cbiAgY29uc3QgaW5mbyA9IGF3YWl0IHRyYW5zcG9ydC5zZW5kTWFpbCh7XG4gICAgZnJvbTogZHJhZnQuZnJvbSxcbiAgICB0bzogZHJhZnQudG8sXG4gICAgY2M6IGRyYWZ0LmNjLFxuICAgIHN1YmplY3Q6IGRyYWZ0LnN1YmplY3QsXG4gICAgdGV4dDogZHJhZnQuYm9keSxcbiAgICBpblJlcGx5VG86IGRyYWZ0LmluUmVwbHlUbyxcbiAgICByZWZlcmVuY2VzOiBkcmFmdC5yZWZlcmVuY2VzLFxuICB9KTtcblxuICByZXR1cm4gaW5mby5tZXNzYWdlSWQ7XG59XG4iLCAiaW1wb3J0IHsgdGV4dCwgdG9vbCwgdHlwZSBUb29sQ2FsbENvbnRleHQsIHR5cGUgVG9vbHNQcm92aWRlciB9IGZyb20gXCJAbG1zdHVkaW8vc2RrXCI7XG5pbXBvcnQgeyB6IH0gZnJvbSBcInpvZFwiO1xuaW1wb3J0IHsgcGx1Z2luQ29uZmlnU2NoZW1hdGljcyB9IGZyb20gXCIuL2NvbmZpZ1wiO1xuaW1wb3J0IHsgcmVzb2x2ZUFjY291bnQsIGdldENvbmZpZ3VyZWRBY2NvdW50cyB9IGZyb20gXCIuL2FjY291bnRzXCI7XG5pbXBvcnQgeyBzZWFyY2hFbWFpbHMsIHJlYWRFbWFpbCwgbGlzdEZvbGRlcnMsIG1vdmVUb1RyYXNoIH0gZnJvbSBcIi4vaW1hcFwiO1xuaW1wb3J0IHsgc2VuZEVtYWlsIH0gZnJvbSBcIi4vc210cFwiO1xuXG5mdW5jdGlvbiBqc29uKG9iajogdW5rbm93bik6IHN0cmluZyB7XG4gIHJldHVybiBKU09OLnN0cmluZ2lmeShvYmosIG51bGwsIDIpO1xufVxuXG50eXBlIFNlYXJjaERhdGVQYXJhbWV0ZXIgPSBcInNpbmNlXCIgfCBcImJlZm9yZVwiO1xudHlwZSBSZWxhdGl2ZURhdGVVbml0ID0gXCJkYXlcIiB8IFwid2Vla1wiIHwgXCJtb250aFwiIHwgXCJ5ZWFyXCI7XG5cbmZ1bmN0aW9uIHN0YXJ0T2ZMb2NhbERheShkYXRlOiBEYXRlKTogRGF0ZSB7XG4gIGNvbnN0IHJlc3VsdCA9IG5ldyBEYXRlKGRhdGUpO1xuICByZXN1bHQuc2V0SG91cnMoMCwgMCwgMCwgMCk7XG4gIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogU2hpZnQgYnkgY2FsZW5kYXIgbW9udGhzIHdoaWxlIGNsYW1waW5nIGludmFsaWQgZW5kLW9mLW1vbnRoIGRhdGVzLlxuICpcbiAqIEV4YW1wbGVzOlxuICogLSBNYXJjaCAzMSBtaW51cyBvbmUgbW9udGggLT4gRmVicnVhcnkgMjgvMjlcbiAqIC0gRmVicnVhcnkgMjkgbWludXMgb25lIHllYXIgLT4gRmVicnVhcnkgMjhcbiAqL1xuZnVuY3Rpb24gc2hpZnRDYWxlbmRhck1vbnRocyhkYXRlOiBEYXRlLCBtb250aHM6IG51bWJlcik6IERhdGUge1xuICBjb25zdCByZXN1bHQgPSBzdGFydE9mTG9jYWxEYXkoZGF0ZSk7XG4gIGNvbnN0IG9yaWdpbmFsRGF5ID0gcmVzdWx0LmdldERhdGUoKTtcblxuICAvLyBNb3ZlIHRvIGRheSAxIGZpcnN0IHNvIHNldE1vbnRoKCkgY2Fubm90IG92ZXJmbG93IGludG8gYW5vdGhlciBtb250aC5cbiAgcmVzdWx0LnNldERhdGUoMSk7XG4gIHJlc3VsdC5zZXRNb250aChyZXN1bHQuZ2V0TW9udGgoKSArIG1vbnRocyk7XG5cbiAgY29uc3QgbGFzdERheU9mVGFyZ2V0TW9udGggPSBuZXcgRGF0ZShcbiAgICByZXN1bHQuZ2V0RnVsbFllYXIoKSxcbiAgICByZXN1bHQuZ2V0TW9udGgoKSArIDEsXG4gICAgMFxuICApLmdldERhdGUoKTtcblxuICByZXN1bHQuc2V0RGF0ZShNYXRoLm1pbihvcmlnaW5hbERheSwgbGFzdERheU9mVGFyZ2V0TW9udGgpKTtcbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuLyoqXG4gKiBQYXJzZSBkYXRlcyBhY2NlcHRlZCBieSBlbWFpbF9zZWFyY2guXG4gKlxuICogU3VwcG9ydGVkIGV4YW1wbGVzOlxuICogLSAyMDI2LTA4LTA1XG4gKiAtIHRvZGF5XG4gKiAtIHllc3RlcmRheVxuICogLSB0b21vcnJvd1xuICogLSAyIGRheXMgYWdvXG4gKiAtIDIgd2Vla3MgYWdvXG4gKiAtIGEgbW9udGggYWdvXG4gKiAtIGxhc3Qgd2Vla1xuICogLSBsYXN0IDMgbW9udGhzXG4gKi9cbmZ1bmN0aW9uIHBhcnNlRW1haWxTZWFyY2hEYXRlKFxuICBpbnB1dDogc3RyaW5nLFxuICBwYXJhbWV0ZXI6IFNlYXJjaERhdGVQYXJhbWV0ZXJcbik6IERhdGUge1xuICBjb25zdCByYXcgPSBpbnB1dC50cmltKCk7XG4gIGNvbnN0IG5vcm1hbGl6ZWQgPSByYXcudG9Mb3dlckNhc2UoKS5yZXBsYWNlKC9cXHMrL2csIFwiIFwiKTtcblxuICBpZiAoIW5vcm1hbGl6ZWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYCR7cGFyYW1ldGVyfSBkYXRlIGNhbm5vdCBiZSBlbXB0eS5gKTtcbiAgfVxuXG4gIGNvbnN0IHRvZGF5ID0gc3RhcnRPZkxvY2FsRGF5KG5ldyBEYXRlKCkpO1xuXG4gIGlmIChub3JtYWxpemVkID09PSBcInRvZGF5XCIpIHtcbiAgICByZXR1cm4gdG9kYXk7XG4gIH1cblxuICBpZiAobm9ybWFsaXplZCA9PT0gXCJ5ZXN0ZXJkYXlcIikge1xuICAgIGNvbnN0IHJlc3VsdCA9IG5ldyBEYXRlKHRvZGF5KTtcbiAgICByZXN1bHQuc2V0RGF0ZShyZXN1bHQuZ2V0RGF0ZSgpIC0gMSk7XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuXG4gIGlmIChub3JtYWxpemVkID09PSBcInRvbW9ycm93XCIpIHtcbiAgICBjb25zdCByZXN1bHQgPSBuZXcgRGF0ZSh0b2RheSk7XG4gICAgcmVzdWx0LnNldERhdGUocmVzdWx0LmdldERhdGUoKSArIDEpO1xuICAgIHJldHVybiByZXN1bHQ7XG4gIH1cblxuICAvLyBQYXJzZSBZWVlZLU1NLUREIGV4cGxpY2l0bHkgYXMgbG9jYWwgdGltZS4gSmF2YVNjcmlwdCBvdGhlcndpc2UgdHJlYXRzXG4gIC8vIGJhcmUgSVNPIGRhdGVzIGFzIFVUQywgd2hpY2ggY2FuIGNhdXNlIHRpbWV6b25lIGJvdW5kYXJ5IHN1cnByaXNlcy5cbiAgY29uc3QgaXNvTWF0Y2ggPSAvXihcXGR7NH0pLShcXGR7Mn0pLShcXGR7Mn0pJC8uZXhlYyhub3JtYWxpemVkKTtcblxuICBpZiAoaXNvTWF0Y2gpIHtcbiAgICBjb25zdCB5ZWFyID0gTnVtYmVyKGlzb01hdGNoWzFdKTtcbiAgICBjb25zdCBtb250aCA9IE51bWJlcihpc29NYXRjaFsyXSk7XG4gICAgY29uc3QgZGF5ID0gTnVtYmVyKGlzb01hdGNoWzNdKTtcblxuICAgIGNvbnN0IHJlc3VsdCA9IG5ldyBEYXRlKHllYXIsIG1vbnRoIC0gMSwgZGF5KTtcbiAgICByZXN1bHQuc2V0SG91cnMoMCwgMCwgMCwgMCk7XG5cbiAgICAvLyBSZWplY3QgaW1wb3NzaWJsZSBkYXRlcyBzdWNoIGFzIDIwMjYtMDItMzEuXG4gICAgaWYgKFxuICAgICAgcmVzdWx0LmdldEZ1bGxZZWFyKCkgIT09IHllYXIgfHxcbiAgICAgIHJlc3VsdC5nZXRNb250aCgpICE9PSBtb250aCAtIDEgfHxcbiAgICAgIHJlc3VsdC5nZXREYXRlKCkgIT09IGRheVxuICAgICkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICBgSW52YWxpZCAke3BhcmFtZXRlcn0gZGF0ZSBcIiR7cmF3fVwiLiBFeHBlY3RlZCBhIHJlYWwgZGF0ZSBpbiBZWVlZLU1NLUREIGZvcm1hdC5gXG4gICAgICApO1xuICAgIH1cblxuICAgIHJldHVybiByZXN1bHQ7XG4gIH1cblxuICBsZXQgYW1vdW50OiBudW1iZXIgfCB1bmRlZmluZWQ7XG4gIGxldCB1bml0OiBSZWxhdGl2ZURhdGVVbml0IHwgdW5kZWZpbmVkO1xuXG4gIC8vIEV4YW1wbGVzOiBcIjIgd2Vla3MgYWdvXCIsIFwiMSBkYXkgYWdvXCIsIFwiYSBtb250aCBhZ29cIi5cbiAgY29uc3QgYWdvTWF0Y2ggPVxuICAgIC9eKD86KFxcZCspfGF8YW58b25lKVxccysoZGF5fHdlZWt8bW9udGh8eWVhcilzP1xccythZ28kLy5leGVjKFxuICAgICAgbm9ybWFsaXplZFxuICAgICk7XG5cbiAgaWYgKGFnb01hdGNoKSB7XG4gICAgYW1vdW50ID0gYWdvTWF0Y2hbMV0gPyBOdW1iZXIoYWdvTWF0Y2hbMV0pIDogMTtcbiAgICB1bml0ID0gYWdvTWF0Y2hbMl0gYXMgUmVsYXRpdmVEYXRlVW5pdDtcbiAgfSBlbHNlIHtcbiAgICAvLyBFeGFtcGxlczogXCJsYXN0IHdlZWtcIiwgXCJsYXN0IDIgd2Vla3NcIiwgXCJsYXN0IDMgbW9udGhzXCIuXG4gICAgY29uc3QgbGFzdE1hdGNoID1cbiAgICAgIC9ebGFzdFxccysoPzooXFxkKylcXHMrKT8oZGF5fHdlZWt8bW9udGh8eWVhcilzPyQvLmV4ZWMoXG4gICAgICAgIG5vcm1hbGl6ZWRcbiAgICAgICk7XG5cbiAgICBpZiAobGFzdE1hdGNoKSB7XG4gICAgICBhbW91bnQgPSBsYXN0TWF0Y2hbMV0gPyBOdW1iZXIobGFzdE1hdGNoWzFdKSA6IDE7XG4gICAgICB1bml0ID0gbGFzdE1hdGNoWzJdIGFzIFJlbGF0aXZlRGF0ZVVuaXQ7XG4gICAgfVxuICB9XG5cbiAgaWYgKGFtb3VudCA9PT0gdW5kZWZpbmVkIHx8IHVuaXQgPT09IHVuZGVmaW5lZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGBVbnN1cHBvcnRlZCAke3BhcmFtZXRlcn0gZGF0ZSBcIiR7cmF3fVwiLiBgICtcbiAgICAgIGBVc2UgWVlZWS1NTS1ERCwgdG9kYXksIHllc3RlcmRheSwgXCIyIHdlZWtzIGFnb1wiLCBvciBcImxhc3QgMiB3ZWVrc1wiLmBcbiAgICApO1xuICB9XG5cbiAgaWYgKCFOdW1iZXIuaXNTYWZlSW50ZWdlcihhbW91bnQpIHx8IGFtb3VudCA8IDApIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYEludmFsaWQgJHtwYXJhbWV0ZXJ9IGRhdGUgcXVhbnRpdHkgaW4gXCIke3Jhd31cIi5gKTtcbiAgfVxuXG4gIGxldCByZXN1bHQ6IERhdGU7XG5cbiAgc3dpdGNoICh1bml0KSB7XG4gICAgY2FzZSBcImRheVwiOlxuICAgICAgcmVzdWx0ID0gbmV3IERhdGUodG9kYXkpO1xuICAgICAgcmVzdWx0LnNldERhdGUocmVzdWx0LmdldERhdGUoKSAtIGFtb3VudCk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgXCJ3ZWVrXCI6XG4gICAgICByZXN1bHQgPSBuZXcgRGF0ZSh0b2RheSk7XG4gICAgICByZXN1bHQuc2V0RGF0ZShyZXN1bHQuZ2V0RGF0ZSgpIC0gYW1vdW50ICogNyk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgXCJtb250aFwiOlxuICAgICAgcmVzdWx0ID0gc2hpZnRDYWxlbmRhck1vbnRocyh0b2RheSwgLWFtb3VudCk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgXCJ5ZWFyXCI6XG4gICAgICByZXN1bHQgPSBzaGlmdENhbGVuZGFyTW9udGhzKHRvZGF5LCAtYW1vdW50ICogMTIpO1xuICAgICAgYnJlYWs7XG4gIH1cblxuICBpZiAoTnVtYmVyLmlzTmFOKHJlc3VsdC5nZXRUaW1lKCkpKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBUaGUgJHtwYXJhbWV0ZXJ9IGRhdGUgXCIke3Jhd31cIiBpcyBvdXRzaWRlIHRoZSBzdXBwb3J0ZWQgcmFuZ2UuYCk7XG4gIH1cblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG5mdW5jdGlvbiBzYWZlX2ltcGw8VCBleHRlbmRzIFJlY29yZDxzdHJpbmcsIHVua25vd24+PihcbiAgbmFtZTogc3RyaW5nLFxuICBmbjogKHBhcmFtczogVCwgY3R4OiBUb29sQ2FsbENvbnRleHQpID0+IFByb21pc2U8c3RyaW5nPlxuKTogKHBhcmFtczogVCwgY3R4OiBUb29sQ2FsbENvbnRleHQpID0+IFByb21pc2U8c3RyaW5nPiB7XG4gIHJldHVybiBhc3luYyAocGFyYW1zOiBULCBjdHg6IFRvb2xDYWxsQ29udGV4dCkgPT4ge1xuICAgIGlmIChjdHguc2lnbmFsLmFib3J0ZWQpIHtcbiAgICAgIHJldHVybiBKU09OLnN0cmluZ2lmeSh7IHRvb2xfZXJyb3I6IHRydWUsIHRvb2w6IG5hbWUsIGVycm9yOiBcImNhbmNlbGxlZFwiIH0pO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGZuKHBhcmFtcywgY3R4KTtcbiAgICB9IGNhdGNoIChlcnI6IHVua25vd24pIHtcbiAgICAgIGNvbnN0IG1zZyA9IGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKTtcbiAgICAgIHJldHVybiBKU09OLnN0cmluZ2lmeSh7IHRvb2xfZXJyb3I6IHRydWUsIHRvb2w6IG5hbWUsIGVycm9yOiBtc2cgfSwgbnVsbCwgMik7XG4gICAgfVxuICB9O1xufVxuXG5jb25zdCBBQ0NPVU5UX1BBUkFNID0gei5zdHJpbmcoKS5kZWZhdWx0KFwiXCIpLmRlc2NyaWJlKFxuICAnQWNjb3VudCB0byB1c2U6IHNsb3QgbnVtYmVyIChcIjFcIiwgXCIyXCIsIFwiM1wiKSwgbGFiZWwgKGUuZy4gXCJXb3JrXCIpLCBvciBibGFuayBmb3IgdGhlIGZpcnN0IGNvbmZpZ3VyZWQgYWNjb3VudC4nXG4pO1xuXG5leHBvcnQgY29uc3QgdG9vbHNQcm92aWRlcjogVG9vbHNQcm92aWRlciA9IGFzeW5jIChjdGwpID0+IHtcbiAgY29uc3QgY2ZnID0gY3RsLmdldFBsdWdpbkNvbmZpZyhwbHVnaW5Db25maWdTY2hlbWF0aWNzKTtcblxuICByZXR1cm4gW1xuXG4gICAgdG9vbCh7XG4gICAgICBuYW1lOiBcImVtYWlsX2FjY291bnRzXCIsXG4gICAgICBkZXNjcmlwdGlvbjogdGV4dGBcbiAgICAgICAgTGlzdCBhbGwgY29uZmlndXJlZCBlbWFpbCBhY2NvdW50cyB3aXRoIHRoZWlyIHNsb3QgbnVtYmVyIGFuZCBsYWJlbC5cbiAgICAgICAgQ2FsbCB0aGlzIGZpcnN0IGluIGFueSBzZXNzaW9uIHRvIGtub3cgd2hpY2ggYWNjb3VudHMgYXJlIGF2YWlsYWJsZSBhbmQgd2hpY2hcbiAgICAgICAgYWNjb3VudCBwYXJhbWV0ZXIgdG8gcGFzcyB0byBvdGhlciB0b29scyAoXCIxXCIsIFwiMlwiLCBcIldvcmtcIiwgXCJQZXJzb25hbFwiLCBldGMuKS5cbiAgICAgIGAsXG4gICAgICBwYXJhbWV0ZXJzOiB7fSxcbiAgICAgIGltcGxlbWVudGF0aW9uOiBzYWZlX2ltcGwoXCJlbWFpbF9hY2NvdW50c1wiLCBhc3luYyAoX3BhcmFtcywgY3R4KSA9PiB7XG4gICAgICAgIGN0eC5zdGF0dXMoXCJSZWFkaW5nIGFjY291bnQgY29uZmlnXHUyMDI2XCIpO1xuICAgICAgICBjb25zdCBhY2NvdW50cyA9IGdldENvbmZpZ3VyZWRBY2NvdW50cyhjZmcpO1xuICAgICAgICBpZiAoYWNjb3VudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgcmV0dXJuIGpzb24oeyBlcnJvcjogXCJObyBhY2NvdW50cyBjb25maWd1cmVkLiBBZGQgY3JlZGVudGlhbHMgaW4gcGx1Z2luIHNldHRpbmdzLlwiIH0pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBqc29uKHtcbiAgICAgICAgICB0b3RhbDogYWNjb3VudHMubGVuZ3RoLFxuICAgICAgICAgIGFjY291bnRzOiBhY2NvdW50cy5tYXAoYSA9PiAoe1xuICAgICAgICAgICAgc2xvdDogYS5zbG90LFxuICAgICAgICAgICAgbGFiZWw6IGEubGFiZWwsXG4gICAgICAgICAgICB1c2VyOiBhLmltYXAudXNlcixcbiAgICAgICAgICAgIGNhblNlbmQ6IGEuc210cCAhPT0gbnVsbCxcbiAgICAgICAgICB9KSksXG4gICAgICAgIH0pO1xuICAgICAgfSksXG4gICAgfSksXG5cbiAgICB0b29sKHtcbiAgICAgIG5hbWU6IFwiZW1haWxfbGlzdFwiLFxuICAgICAgZGVzY3JpcHRpb246IHRleHRgXG4gICAgICAgIExpc3QgcmVjZW50IGVtYWlscyBmcm9tIGEgbWFpbGJveCBmb2xkZXIuXG4gICAgICAgIFJldHVybnMgdGhlIE4gbW9zdCByZWNlbnQgZW1haWxzIHdpdGggc3ViamVjdCwgZnJvbSwgZGF0ZSwgYW5kIHNuaXBwZXQuXG4gICAgICAgIGFjY291bnQ6IHNsb3QgbnVtYmVyIG9yIGxhYmVsIChcIjFcIiwgXCJXb3JrXCIsIFwiUGVyc29uYWxcIikuIEJsYW5rID0gZmlyc3QgYWNjb3VudC5cbiAgICAgIGAsXG4gICAgICBwYXJhbWV0ZXJzOiB7XG4gICAgICAgIGFjY291bnQ6IEFDQ09VTlRfUEFSQU0sXG4gICAgICAgIGZvbGRlcjogei5zdHJpbmcoKS5kZWZhdWx0KFwiXCIpLmRlc2NyaWJlKFwiRm9sZGVyIG5hbWUuIEJsYW5rID0gcGx1Z2luIGRlZmF1bHQgKElOQk9YKS5cIiksXG4gICAgICAgIGxpbWl0OiB6LmNvZXJjZS5udW1iZXIoKS5pbnQoKS5taW4oMSkubWF4KDIwMCkuZGVmYXVsdCgwKS5kZXNjcmliZShcIkVtYWlscyBwZXIgcGFnZSAoMCA9IHBsdWdpbiBkZWZhdWx0KS5cIiksXG4gICAgICAgIG9mZnNldDogei5jb2VyY2UubnVtYmVyKCkuaW50KCkubWluKDApLmRlZmF1bHQoMCkuZGVzY3JpYmUoXCJTa2lwIHRoaXMgbWFueSBlbWFpbHMuIFVzZSB0byBwYWdlIHRocm91Z2ggcmVzdWx0czogMCA9IGZpcnN0IHBhZ2UsIDEwID0gc2Vjb25kIHBhZ2UgKGlmIGxpbWl0PTEwKSwgZXRjLlwiKSxcbiAgICAgICAgdW5zZWVuOiB6LmJvb2xlYW4oKS5kZWZhdWx0KGZhbHNlKS5kZXNjcmliZShcIlJldHVybiBvbmx5IHVucmVhZCBlbWFpbHMuXCIpLFxuICAgICAgfSxcbiAgICAgIGltcGxlbWVudGF0aW9uOiBzYWZlX2ltcGwoXCJlbWFpbF9saXN0XCIsIGFzeW5jICh7IGFjY291bnQsIGZvbGRlciwgbGltaXQsIG9mZnNldCwgdW5zZWVuIH0sIGN0eCkgPT4ge1xuICAgICAgICBjb25zdCBhY2MgPSByZXNvbHZlQWNjb3VudChjZmcsIGFjY291bnQpO1xuICAgICAgICBjb25zdCBmb2xkZXJOYW1lID0gZm9sZGVyIHx8IGNmZy5nZXQoXCJkZWZhdWx0Rm9sZGVyXCIpO1xuICAgICAgICBjb25zdCBuID0gbGltaXQgPiAwID8gbGltaXQgOiBjZmcuZ2V0KFwibWF4UmVzdWx0c1wiKTtcbiAgICAgICAgY3R4LnN0YXR1cyhgWyR7YWNjLmxhYmVsfV0gTGlzdGluZyAke2ZvbGRlck5hbWV9IChvZmZzZXQgJHtvZmZzZXR9KVx1MjAyNmApO1xuXG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHNlYXJjaEVtYWlscyhhY2MuaW1hcCwgZm9sZGVyTmFtZSwge1xuICAgICAgICAgIHVuc2VlbjogdW5zZWVuIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICBsaW1pdDogbixcbiAgICAgICAgICBvZmZzZXQsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBqc29uKHtcbiAgICAgICAgICBhY2NvdW50OiBhY2MubGFiZWwsXG4gICAgICAgICAgZm9sZGVyOiBmb2xkZXJOYW1lLFxuICAgICAgICAgIHRvdGFsOiByZXN1bHQudG90YWwsXG4gICAgICAgICAgb2Zmc2V0OiByZXN1bHQub2Zmc2V0LFxuICAgICAgICAgIHJldHVybmVkOiByZXN1bHQuZW1haWxzLmxlbmd0aCxcbiAgICAgICAgICBoYXNNb3JlOiByZXN1bHQuaGFzTW9yZSxcbiAgICAgICAgICBuZXh0T2Zmc2V0OiByZXN1bHQuaGFzTW9yZSA/IG9mZnNldCArIG4gOiBudWxsLFxuICAgICAgICAgIGVtYWlsczogcmVzdWx0LmVtYWlscy5tYXAoZSA9PiAoe1xuICAgICAgICAgICAgdWlkOiBlLnVpZCxcbiAgICAgICAgICAgIHN1YmplY3Q6IGUuc3ViamVjdCxcbiAgICAgICAgICAgIGZyb206IGUuZnJvbSxcbiAgICAgICAgICAgIGRhdGU6IGUuZGF0ZSxcbiAgICAgICAgICAgIHNuaXBwZXQ6IGUuc25pcHBldCxcbiAgICAgICAgICAgIGhhc0F0dGFjaG1lbnRzOiBlLmhhc0F0dGFjaG1lbnRzLFxuICAgICAgICAgIH0pKSxcbiAgICAgICAgfSk7XG4gICAgICB9KSxcbiAgICB9KSxcblxuICAgIHRvb2woe1xuICAgICAgbmFtZTogXCJlbWFpbF9zZWFyY2hcIixcbiAgICAgIGRlc2NyaXB0aW9uOiB0ZXh0YFxuICAgICAgICBTZWFyY2ggZW1haWxzIGJ5IGtleXdvcmRzLCBzZW5kZXIsIHN1YmplY3QsIGRhdGUgcmFuZ2UsIG9yIHVucmVhZCBzdGF0dXMuXG4gICAgICAgIFJldHVybnMgbWF0Y2hpbmcgZW1haWxzIHdpdGggc3ViamVjdCwgZnJvbSwgZGF0ZSwgYW5kIHNuaXBwZXQuXG4gICAgICAgIFVzZSBlbWFpbF9yZWFkKHVpZCkgdG8gZ2V0IHRoZSBmdWxsIGJvZHkgb2YgYSBzcGVjaWZpYyByZXN1bHQuXG4gICAgICAgIGFjY291bnQ6IHNsb3QgbnVtYmVyIG9yIGxhYmVsLiBCbGFuayA9IGZpcnN0IGFjY291bnQuXG5cbiAgICAgICAgRXhhbXBsZXM6XG4gICAgICAgIC0gZW1haWxfc2VhcmNoKHF1ZXJ5PVwiaW52b2ljZSBNYXJjaFwiKSBcdTIwMTQgZnVsbC10ZXh0IHNlYXJjaFxuICAgICAgICAtIGVtYWlsX3NlYXJjaChmcm9tPVwic2FyYWhAY28uY29tXCIsIGFjY291bnQ9XCJXb3JrXCIpIFx1MjAxNCBzZW5kZXIgZmlsdGVyIG9uIHdvcmsgYWNjb3VudFxuICAgICAgICAtIGVtYWlsX3NlYXJjaChzdWJqZWN0PVwiY29udHJhY3RcIiwgc2luY2U9XCIyMDI0LTAxLTAxXCIpIFx1MjAxNCBzdWJqZWN0ICsgZGF0ZVxuICAgICAgICAtIGVtYWlsX3NlYXJjaCh1bnNlZW49dHJ1ZSwgYWNjb3VudD1cIjJcIikgXHUyMDE0IHVucmVhZCBpbiBhY2NvdW50IDJcbiAgICAgIGAsXG4gICAgICBwYXJhbWV0ZXJzOiB7XG4gICAgICAgIGFjY291bnQ6IEFDQ09VTlRfUEFSQU0sXG4gICAgICAgIHF1ZXJ5OiB6LnN0cmluZygpLmRlZmF1bHQoXCJcIikuZGVzY3JpYmUoXCJGdWxsLXRleHQgc2VhcmNoIHN0cmluZy5cIiksXG4gICAgICAgIGZyb206IHouc3RyaW5nKCkuZGVmYXVsdChcIlwiKS5kZXNjcmliZShcIkZpbHRlciBieSBzZW5kZXIgbmFtZSBvciBlbWFpbC5cIiksXG4gICAgICAgIHRvOiB6LnN0cmluZygpLmRlZmF1bHQoXCJcIikuZGVzY3JpYmUoXCJGaWx0ZXIgYnkgcmVjaXBpZW50IGVtYWlsLlwiKSxcbiAgICAgICAgc3ViamVjdDogei5zdHJpbmcoKS5kZWZhdWx0KFwiXCIpLmRlc2NyaWJlKFwiRmlsdGVyIGJ5IHN1YmplY3Qga2V5d29yZHMuXCIpLFxuICAgICAgICBzaW5jZTogei5zdHJpbmcoKS5kZWZhdWx0KFwiXCIpLmRlc2NyaWJlKFxuICAgICAgICAnSW5jbHVzaXZlIGxvd2VyIGRhdGUgYm91bmQuIEFjY2VwdHMgWVlZWS1NTS1ERCwgXCJ0b2RheVwiLCBcInllc3RlcmRheVwiLCAnICtcbiAgICAgICAgJ1wiMiB3ZWVrcyBhZ29cIiwgXCJhIG1vbnRoIGFnb1wiLCBcImxhc3Qgd2Vla1wiLCBvciBcImxhc3QgMyBtb250aHNcIi4nKSxcbiAgICAgICAgYmVmb3JlOiB6LnN0cmluZygpLmRlZmF1bHQoXCJcIikuZGVzY3JpYmUoXG4gICAgICAgICdFeGNsdXNpdmUgdXBwZXIgZGF0ZSBib3VuZC4gQWNjZXB0cyBZWVlZLU1NLURELCBcInRvZGF5XCIsIFwidG9tb3Jyb3dcIiwgJyArXG4gICAgICAgICdcIjIgd2Vla3MgYWdvXCIsIFwiYSBtb250aCBhZ29cIiwgXCJsYXN0IHdlZWtcIiwgb3IgXCJsYXN0IDMgbW9udGhzXCIuJyksXG4gICAgICAgIGZvbGRlcjogei5zdHJpbmcoKS5kZWZhdWx0KFwiXCIpLmRlc2NyaWJlKFwiTWFpbGJveCBmb2xkZXIuIEJsYW5rID0gcGx1Z2luIGRlZmF1bHQuXCIpLFxuICAgICAgICB1bnNlZW46IHouYm9vbGVhbigpLmRlZmF1bHQoZmFsc2UpLmRlc2NyaWJlKFwiT25seSB1bnJlYWQgZW1haWxzLlwiKSxcbiAgICAgICAgbGltaXQ6IHouY29lcmNlLm51bWJlcigpLmludCgpLm1pbigxKS5tYXgoMjAwKS5kZWZhdWx0KDApLmRlc2NyaWJlKFwiRW1haWxzIHBlciBwYWdlICgwID0gcGx1Z2luIGRlZmF1bHQpLlwiKSxcbiAgICAgICAgb2Zmc2V0OiB6LmNvZXJjZS5udW1iZXIoKS5pbnQoKS5taW4oMCkuZGVmYXVsdCgwKS5kZXNjcmliZShcIlNraXAgdGhpcyBtYW55IHJlc3VsdHMgZm9yIHBhZ2luYXRpb24uIDAgPSBmaXJzdCBwYWdlLlwiKSxcbiAgICAgIH0sXG4gICAgICBpbXBsZW1lbnRhdGlvbjogc2FmZV9pbXBsKFwiZW1haWxfc2VhcmNoXCIsIGFzeW5jICh7IGFjY291bnQsIHF1ZXJ5LCBmcm9tLCB0bywgc3ViamVjdCwgc2luY2UsIGJlZm9yZSwgZm9sZGVyLCB1bnNlZW4sIGxpbWl0LCBvZmZzZXQgfSwgY3R4KSA9PiB7XG4gICAgICAgIGNvbnN0IGFjYyA9IHJlc29sdmVBY2NvdW50KGNmZywgYWNjb3VudCk7XG4gICAgICAgIGNvbnN0IGZvbGRlck5hbWUgPSBmb2xkZXIgfHwgY2ZnLmdldChcImRlZmF1bHRGb2xkZXJcIik7XG4gICAgICAgIGNvbnN0IG4gPSBsaW1pdCA+IDAgPyBsaW1pdCA6IGNmZy5nZXQoXCJtYXhSZXN1bHRzXCIpO1xuICAgICAgICBjdHguc3RhdHVzKGBbJHthY2MubGFiZWx9XSBTZWFyY2hpbmcgJHtmb2xkZXJOYW1lfSAob2Zmc2V0ICR7b2Zmc2V0fSlcdTIwMjZgKTtcblxuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBzZWFyY2hFbWFpbHMoYWNjLmltYXAsIGZvbGRlck5hbWUsIHtcbiAgICAgICAgICBxdWVyeTogcXVlcnkgfHwgdW5kZWZpbmVkLFxuICAgICAgICAgIGZyb206IGZyb20gfHwgdW5kZWZpbmVkLFxuICAgICAgICAgIHRvOiB0byB8fCB1bmRlZmluZWQsXG4gICAgICAgICAgc3ViamVjdDogc3ViamVjdCB8fCB1bmRlZmluZWQsXG4gICAgICAgICAgc2luY2U6IHNpbmNlID8gcGFyc2VFbWFpbFNlYXJjaERhdGUoc2luY2UsIFwic2luY2VcIikgOiB1bmRlZmluZWQsXG4gICAgICAgICAgYmVmb3JlOiBiZWZvcmUgPyBwYXJzZUVtYWlsU2VhcmNoRGF0ZShiZWZvcmUsIFwiYmVmb3JlXCIpIDogdW5kZWZpbmVkLFxuICAgICAgICAgIHVuc2VlbjogdW5zZWVuIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICBsaW1pdDogbixcbiAgICAgICAgICBvZmZzZXQsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBqc29uKHtcbiAgICAgICAgICBhY2NvdW50OiBhY2MubGFiZWwsXG4gICAgICAgICAgZm9sZGVyOiBmb2xkZXJOYW1lLFxuICAgICAgICAgIHRvdGFsOiByZXN1bHQudG90YWwsXG4gICAgICAgICAgb2Zmc2V0OiByZXN1bHQub2Zmc2V0LFxuICAgICAgICAgIHJldHVybmVkOiByZXN1bHQuZW1haWxzLmxlbmd0aCxcbiAgICAgICAgICBoYXNNb3JlOiByZXN1bHQuaGFzTW9yZSxcbiAgICAgICAgICBuZXh0T2Zmc2V0OiByZXN1bHQuaGFzTW9yZSA/IG9mZnNldCArIG4gOiBudWxsLFxuICAgICAgICAgIGVtYWlsczogcmVzdWx0LmVtYWlscy5tYXAoZSA9PiAoe1xuICAgICAgICAgICAgdWlkOiBlLnVpZCxcbiAgICAgICAgICAgIHN1YmplY3Q6IGUuc3ViamVjdCxcbiAgICAgICAgICAgIGZyb206IGUuZnJvbSxcbiAgICAgICAgICAgIHRvOiBlLnRvLFxuICAgICAgICAgICAgZGF0ZTogZS5kYXRlLFxuICAgICAgICAgICAgc25pcHBldDogZS5zbmlwcGV0LFxuICAgICAgICAgICAgaGFzQXR0YWNobWVudHM6IGUuaGFzQXR0YWNobWVudHMsXG4gICAgICAgICAgfSkpLFxuICAgICAgICB9KTtcbiAgICAgIH0pLFxuICAgIH0pLFxuXG4gICAgdG9vbCh7XG4gICAgICBuYW1lOiBcImVtYWlsX3JlYWRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiB0ZXh0YFxuICAgICAgICBSZWFkIHRoZSBmdWxsIGNvbnRlbnQgb2YgYSBzcGVjaWZpYyBlbWFpbCBieSBpdHMgVUlELlxuICAgICAgICBSZXR1cm5zOiBzdWJqZWN0LCBmcm9tLCB0bywgY2MsIGRhdGUsIGZ1bGwgYm9keSB0ZXh0LCBhbmQgYXR0YWNobWVudCBsaXN0LlxuICAgICAgICBHZXQgdGhlIFVJRCBmcm9tIGVtYWlsX3NlYXJjaCBvciBlbWFpbF9saXN0IGZpcnN0LlxuICAgICAgICBhY2NvdW50OiBzbG90IG51bWJlciBvciBsYWJlbCBtYXRjaGluZyB0aGUgYWNjb3VudCB3aGVyZSB5b3UgZm91bmQgdGhlIGVtYWlsLlxuICAgICAgYCxcbiAgICAgIHBhcmFtZXRlcnM6IHtcbiAgICAgICAgdWlkOiB6LmNvZXJjZS5udW1iZXIoKS5pbnQoKS5kZXNjcmliZShcIkVtYWlsIFVJRCBmcm9tIGVtYWlsX3NlYXJjaCBvciBlbWFpbF9saXN0LlwiKSxcbiAgICAgICAgYWNjb3VudDogQUNDT1VOVF9QQVJBTSxcbiAgICAgICAgZm9sZGVyOiB6LnN0cmluZygpLmRlZmF1bHQoXCJcIikuZGVzY3JpYmUoXCJGb2xkZXIgY29udGFpbmluZyB0aGUgZW1haWwuIEJsYW5rID0gcGx1Z2luIGRlZmF1bHQuXCIpLFxuICAgICAgfSxcbiAgICAgIGltcGxlbWVudGF0aW9uOiBzYWZlX2ltcGwoXCJlbWFpbF9yZWFkXCIsIGFzeW5jICh7IHVpZCwgYWNjb3VudCwgZm9sZGVyIH0sIGN0eCkgPT4ge1xuICAgICAgICBjb25zdCBhY2MgPSByZXNvbHZlQWNjb3VudChjZmcsIGFjY291bnQpO1xuICAgICAgICBjb25zdCBmb2xkZXJOYW1lID0gZm9sZGVyIHx8IGNmZy5nZXQoXCJkZWZhdWx0Rm9sZGVyXCIpO1xuICAgICAgICBjdHguc3RhdHVzKGBbJHthY2MubGFiZWx9XSBSZWFkaW5nIFVJRCAke3VpZH1cdTIwMjZgKTtcbiAgICAgICAgY29uc3QgZW1haWwgPSBhd2FpdCByZWFkRW1haWwoYWNjLmltYXAsIGZvbGRlck5hbWUsIHVpZCk7XG4gICAgICAgIHJldHVybiBqc29uKHsgYWNjb3VudDogYWNjLmxhYmVsLCAuLi5lbWFpbCB9KTtcbiAgICAgIH0pLFxuICAgIH0pLFxuXG4gICAgdG9vbCh7XG4gICAgICBuYW1lOiBcImVtYWlsX2xpc3RfZm9sZGVyc1wiLFxuICAgICAgZGVzY3JpcHRpb246IHRleHRgXG4gICAgICAgIExpc3QgYWxsIG1haWxib3ggZm9sZGVycyBmb3IgYW4gYWNjb3VudCAoSU5CT1gsIFNlbnQsIEFyY2hpdmUsIGN1c3RvbSBmb2xkZXJzKS5cbiAgICAgICAgQ2FsbCBvbmNlIHRvIGRpc2NvdmVyIGZvbGRlciBuYW1lcyBiZWZvcmUgc2VhcmNoaW5nIGluIGEgc3BlY2lmaWMgZm9sZGVyLlxuICAgICAgICBhY2NvdW50OiBzbG90IG51bWJlciBvciBsYWJlbC4gQmxhbmsgPSBmaXJzdCBhY2NvdW50LlxuICAgICAgYCxcbiAgICAgIHBhcmFtZXRlcnM6IHtcbiAgICAgICAgYWNjb3VudDogQUNDT1VOVF9QQVJBTSxcbiAgICAgIH0sXG4gICAgICBpbXBsZW1lbnRhdGlvbjogc2FmZV9pbXBsKFwiZW1haWxfbGlzdF9mb2xkZXJzXCIsIGFzeW5jICh7IGFjY291bnQgfSwgY3R4KSA9PiB7XG4gICAgICAgIGNvbnN0IGFjYyA9IHJlc29sdmVBY2NvdW50KGNmZywgYWNjb3VudCk7XG4gICAgICAgIGN0eC5zdGF0dXMoYFske2FjYy5sYWJlbH1dIEZldGNoaW5nIGZvbGRlciBsaXN0XHUyMDI2YCk7XG4gICAgICAgIGNvbnN0IGZvbGRlcnMgPSBhd2FpdCBsaXN0Rm9sZGVycyhhY2MuaW1hcCk7XG4gICAgICAgIHJldHVybiBqc29uKHsgYWNjb3VudDogYWNjLmxhYmVsLCB0b3RhbDogZm9sZGVycy5sZW5ndGgsIGZvbGRlcnMgfSk7XG4gICAgICB9KSxcbiAgICB9KSxcblxuICAgIHRvb2woe1xuICAgICAgbmFtZTogXCJlbWFpbF9kZWxldGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiB0ZXh0YFxuICAgICAgICBNb3ZlIG9uZSBvciBtb3JlIGVtYWlscyB0byB0aGUgVHJhc2ggZm9sZGVyIChyZWNvdmVyYWJsZSkuXG4gICAgICAgIEVtYWlscyBhcmUgTk9UIHBlcm1hbmVudGx5IGRlbGV0ZWQgXHUyMDE0IHRoZXkgbGFuZCBpbiBUcmFzaCBhbmQgY2FuIGJlIHJlc3RvcmVkLlxuICAgICAgICBBTFdBWVMgY29uZmlybSB3aXRoIHRoZSB1c2VyIGJlZm9yZSBjYWxsaW5nIFx1MjAxNCBsaXN0IHdoYXQgd2lsbCBiZSB0cmFzaGVkLlxuICAgICAgICBHZXQgVUlEcyBmcm9tIGVtYWlsX3NlYXJjaCBvciBlbWFpbF9saXN0IGZpcnN0LlxuICAgICAgICBhY2NvdW50OiBzbG90IG51bWJlciBvciBsYWJlbC4gQmxhbmsgPSBmaXJzdCBhY2NvdW50LlxuICAgICAgYCxcbiAgICAgIHBhcmFtZXRlcnM6IHtcbiAgICAgICAgdWlkczogei5hcnJheSh6LmNvZXJjZS5udW1iZXIoKS5pbnQoKSkubWluKDEpLmRlc2NyaWJlKFwiT25lIG9yIG1vcmUgZW1haWwgVUlEcyB0byBtb3ZlIHRvIFRyYXNoLlwiKSxcbiAgICAgICAgYWNjb3VudDogQUNDT1VOVF9QQVJBTSxcbiAgICAgICAgZm9sZGVyOiB6LnN0cmluZygpLmRlZmF1bHQoXCJcIikuZGVzY3JpYmUoXCJTb3VyY2UgZm9sZGVyLiBCbGFuayA9IHBsdWdpbiBkZWZhdWx0IChJTkJPWCkuXCIpLFxuICAgICAgICB0cmFzaF9mb2xkZXI6IHouc3RyaW5nKCkuZGVmYXVsdChcIlwiKS5kZXNjcmliZShcIk92ZXJyaWRlIFRyYXNoIGZvbGRlciBuYW1lLiBCbGFuayA9IGF1dG8tZGV0ZWN0IChyZWNvbW1lbmRlZCkuXCIpLFxuICAgICAgfSxcbiAgICAgIGltcGxlbWVudGF0aW9uOiBzYWZlX2ltcGwoXCJlbWFpbF9kZWxldGVcIiwgYXN5bmMgKHsgdWlkcywgYWNjb3VudCwgZm9sZGVyLCB0cmFzaF9mb2xkZXIgfSwgY3R4KSA9PiB7XG4gICAgICAgIGNvbnN0IGFjYyA9IHJlc29sdmVBY2NvdW50KGNmZywgYWNjb3VudCk7XG4gICAgICAgIGNvbnN0IGZvbGRlck5hbWUgPSBmb2xkZXIgfHwgY2ZnLmdldChcImRlZmF1bHRGb2xkZXJcIik7XG4gICAgICAgIGN0eC5zdGF0dXMoYFske2FjYy5sYWJlbH1dIE1vdmluZyAke3VpZHMubGVuZ3RofSBlbWFpbChzKSB0byBUcmFzaFx1MjAyNmApO1xuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBtb3ZlVG9UcmFzaChhY2MuaW1hcCwgZm9sZGVyTmFtZSwgdWlkcywgdHJhc2hfZm9sZGVyKTtcbiAgICAgICAgcmV0dXJuIGpzb24oe1xuICAgICAgICAgIHN1Y2Nlc3M6IHRydWUsXG4gICAgICAgICAgYWNjb3VudDogYWNjLmxhYmVsLFxuICAgICAgICAgIG1vdmVkOiByZXN1bHQubW92ZWQsXG4gICAgICAgICAgZnJvbTogZm9sZGVyTmFtZSxcbiAgICAgICAgICB0bzogcmVzdWx0LnRyYXNoRm9sZGVyLFxuICAgICAgICAgIHVpZHMsXG4gICAgICAgIH0pO1xuICAgICAgfSksXG4gICAgfSksXG5cbiAgICB0b29sKHtcbiAgICAgIG5hbWU6IFwiZW1haWxfc2VuZFwiLFxuICAgICAgZGVzY3JpcHRpb246IHRleHRgXG4gICAgICAgIFNlbmQgYW4gZW1haWwgdmlhIFNNVFAuIEFMV0FZUyBjb25maXJtIHdpdGggdGhlIHVzZXIgYmVmb3JlIGNhbGxpbmcgXHUyMDE0IHNlbmRpbmcgaXMgaXJyZXZlcnNpYmxlLlxuICAgICAgICBUbyByZXBseSwgZmlyc3QgY2FsbCBlbWFpbF9yZWFkIHRvIGdldCB0aGUgbWVzc2FnZUlkLCB0aGVuIHBhc3MgaXQgYXMgcmVwbHlfdG9fbWVzc2FnZV9pZC5cbiAgICAgICAgYWNjb3VudDogc2xvdCBudW1iZXIgb3IgbGFiZWwgZm9yIHRoZSBzZW5kaW5nIGFjY291bnQuIEJsYW5rID0gZmlyc3QgYWNjb3VudC5cbiAgICAgICAgU01UUCBtdXN0IGJlIGNvbmZpZ3VyZWQgZm9yIHRoZSBjaG9zZW4gYWNjb3VudCAoc210cEhvc3QgaW4gc2V0dGluZ3MpLlxuICAgICAgYCxcbiAgICAgIHBhcmFtZXRlcnM6IHtcbiAgICAgICAgYWNjb3VudDogQUNDT1VOVF9QQVJBTSxcbiAgICAgICAgdG86IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJSZWNpcGllbnQgYWRkcmVzcyhlcyksIGNvbW1hLXNlcGFyYXRlZC5cIiksXG4gICAgICAgIHN1YmplY3Q6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJFbWFpbCBzdWJqZWN0IGxpbmUuXCIpLFxuICAgICAgICBib2R5OiB6LnN0cmluZygpLmRlc2NyaWJlKFwiUGxhaW4gdGV4dCBib2R5LlwiKSxcbiAgICAgICAgY2M6IHouc3RyaW5nKCkuZGVmYXVsdChcIlwiKS5kZXNjcmliZShcIkNDIHJlY2lwaWVudHMsIGNvbW1hLXNlcGFyYXRlZC5cIiksXG4gICAgICAgIHJlcGx5X3RvX21lc3NhZ2VfaWQ6IHouc3RyaW5nKCkuZGVmYXVsdChcIlwiKS5kZXNjcmliZShcIk1lc3NhZ2VJZCBvZiB0aGUgZW1haWwgYmVpbmcgcmVwbGllZCB0by5cIiksXG4gICAgICB9LFxuICAgICAgaW1wbGVtZW50YXRpb246IHNhZmVfaW1wbChcImVtYWlsX3NlbmRcIiwgYXN5bmMgKHsgYWNjb3VudCwgdG8sIHN1YmplY3QsIGJvZHksIGNjLCByZXBseV90b19tZXNzYWdlX2lkIH0sIGN0eCkgPT4ge1xuICAgICAgICBjb25zdCBhY2MgPSByZXNvbHZlQWNjb3VudChjZmcsIGFjY291bnQpO1xuICAgICAgICBpZiAoIWFjYy5zbXRwKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBBY2NvdW50IFwiJHthY2MubGFiZWx9XCIgaGFzIG5vIFNNVFAgaG9zdCBjb25maWd1cmVkLiBBZGQgc210cCBob3N0IGluIHBsdWdpbiBzZXR0aW5ncyB0byBlbmFibGUgc2VuZGluZy5gKTtcbiAgICAgICAgfVxuICAgICAgICBjdHguc3RhdHVzKGBbJHthY2MubGFiZWx9XSBTZW5kaW5nIHRvICR7dG99XHUyMDI2YCk7XG4gICAgICAgIGNvbnN0IG1lc3NhZ2VJZCA9IGF3YWl0IHNlbmRFbWFpbChhY2Muc210cCwge1xuICAgICAgICAgIGZyb206IGFjYy5pbWFwLnVzZXIsXG4gICAgICAgICAgdG8sXG4gICAgICAgICAgY2M6IGNjIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICBzdWJqZWN0LFxuICAgICAgICAgIGJvZHksXG4gICAgICAgICAgaW5SZXBseVRvOiByZXBseV90b19tZXNzYWdlX2lkIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgICByZWZlcmVuY2VzOiByZXBseV90b19tZXNzYWdlX2lkIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiBqc29uKHsgc3VjY2VzczogdHJ1ZSwgYWNjb3VudDogYWNjLmxhYmVsLCBtZXNzYWdlSWQsIHRvLCBzdWJqZWN0IH0pO1xuICAgICAgfSksXG4gICAgfSksXG5cbiAgXTtcbn07XG4iLCAiaW1wb3J0IHsgdHlwZSBDaGF0TWVzc2FnZSwgdHlwZSBQcm9tcHRQcmVwcm9jZXNzb3JDb250cm9sbGVyIH0gZnJvbSBcIkBsbXN0dWRpby9zZGtcIjtcbmltcG9ydCB7IHBsdWdpbkNvbmZpZ1NjaGVtYXRpY3MgfSBmcm9tIFwiLi9jb25maWdcIjtcbmltcG9ydCB7IGdldENvbmZpZ3VyZWRBY2NvdW50cyB9IGZyb20gXCIuL2FjY291bnRzXCI7XG5cbmNvbnN0IFNZU1RFTV9SVUxFUyA9IGBcXFxuW1N5c3RlbTogRW1haWwgUGx1Z2luIFx1MjAxNCBNdWx0aS1BY2NvdW50XVxuXHUyMDIyIGVtYWlsX2FjY291bnRzIFx1MjAxNCBsaXN0IGNvbmZpZ3VyZWQgYWNjb3VudHMgYW5kIHRoZWlyIHNsb3QgbnVtYmVycy9sYWJlbHNcblx1MjAyMiBlbWFpbF9saXN0KGFjY291bnQpIFx1MjAxNCByZWNlbnQgZW1haWxzIGZyb20gYSBmb2xkZXJcblx1MjAyMiBlbWFpbF9zZWFyY2goYWNjb3VudCwgcXVlcnkvZnJvbS9zdWJqZWN0L3NpbmNlLy4uLikgXHUyMDE0IHNlYXJjaCBlbWFpbHNcblx1MjAyMiBlbWFpbF9yZWFkKHVpZCwgYWNjb3VudCkgXHUyMDE0IGZ1bGwgZW1haWwgYm9keSArIGF0dGFjaG1lbnRzXG5cdTIwMjIgZW1haWxfbGlzdF9mb2xkZXJzKGFjY291bnQpIFx1MjAxNCBhbGwgbWFpbGJveCBmb2xkZXJzIGZvciBhbiBhY2NvdW50XG5cdTIwMjIgZW1haWxfZGVsZXRlKHVpZHMsIGFjY291bnQpIFx1MjAxNCBtb3ZlIGVtYWlsKHMpIHRvIFRyYXNoIChyZWNvdmVyYWJsZSwgY29uZmlybSBmaXJzdClcblx1MjAyMiBlbWFpbF9zZW5kKGFjY291bnQsIHRvLCBzdWJqZWN0LCBib2R5KSBcdTIwMTQgc2VuZC9yZXBseSB2aWEgU01UUFxuXG5hY2NvdW50IHBhcmFtOiBzbG90IG51bWJlciAoXCIxXCIsXCIyXCIsXCIzXCIpLCBsYWJlbCAoXCJXb3JrXCIsXCJQZXJzb25hbFwiKSwgb3IgYmxhbmsgZm9yIGZpcnN0IGFjY291bnQuXG5BbHdheXMgY29uZmlybSB3aXRoIHVzZXIgYmVmb3JlIGVtYWlsX3NlbmQgXHUyMDE0IGl0IGlzIGlycmV2ZXJzaWJsZS5cbk9uIHRvb2xfZXJyb3IgXCJub3QgY29uZmlndXJlZFwiOiB0ZWxsIHRoZSB1c2VyIHRvIGFkZCBjcmVkZW50aWFscyBpbiBwbHVnaW4gc2V0dGluZ3MuYDtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHByb21wdFByZXByb2Nlc3NvcihcbiAgY3RsOiBQcm9tcHRQcmVwcm9jZXNzb3JDb250cm9sbGVyLFxuICB1c2VyTWVzc2FnZTogQ2hhdE1lc3NhZ2UsXG4pOiBQcm9taXNlPHN0cmluZyB8IENoYXRNZXNzYWdlPiB7XG4gIGNvbnN0IGhpc3RvcnkgPSBhd2FpdCBjdGwucHVsbEhpc3RvcnkoKTtcbiAgaWYgKGhpc3RvcnkubGVuZ3RoICE9PSAwKSByZXR1cm4gdXNlck1lc3NhZ2U7XG5cbiAgY29uc3QgY2ZnID0gY3RsLmdldFBsdWdpbkNvbmZpZyhwbHVnaW5Db25maWdTY2hlbWF0aWNzKTtcbiAgY29uc3QgYWNjb3VudHMgPSBnZXRDb25maWd1cmVkQWNjb3VudHMoY2ZnKTtcblxuICBsZXQgYWNjb3VudEluZm86IHN0cmluZztcbiAgaWYgKGFjY291bnRzLmxlbmd0aCA9PT0gMCkge1xuICAgIGFjY291bnRJbmZvID0gYFxcblxcbltTZXR1cCByZXF1aXJlZDogTm8gZW1haWwgYWNjb3VudHMgY29uZmlndXJlZC4gQWRkIElNQVAgSG9zdCwgRW1haWwgQWRkcmVzcywgYW5kIFBhc3N3b3JkIGZvciBhdCBsZWFzdCBvbmUgYWNjb3VudCBpbiBwbHVnaW4gc2V0dGluZ3MuXWA7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgbGlzdCA9IGFjY291bnRzLm1hcChhID0+IGAgIFx1MjAyMiAke2Euc2xvdH0gXHUyMDE0ICR7YS5sYWJlbH0gKCR7YS5pbWFwLnVzZXJ9KSR7YS5zbXRwID8gXCIgW3NlbmQgZW5hYmxlZF1cIiA6IFwiIFtyZWFkLW9ubHldXCJ9YCkuam9pbihcIlxcblwiKTtcbiAgICBhY2NvdW50SW5mbyA9IGBcXG5cXG5bQ29uZmlndXJlZCBhY2NvdW50czpcXG4ke2xpc3R9XWA7XG4gIH1cblxuICByZXR1cm4gYCR7U1lTVEVNX1JVTEVTfSR7YWNjb3VudEluZm99XFxuXFxuJHt1c2VyTWVzc2FnZS5nZXRUZXh0KCl9YDtcbn1cbiIsICJpbXBvcnQgeyB0eXBlIFBsdWdpbkNvbnRleHQgfSBmcm9tIFwiQGxtc3R1ZGlvL3Nka1wiO1xuaW1wb3J0IHsgdG9vbHNQcm92aWRlciB9IGZyb20gXCIuL3Rvb2xzUHJvdmlkZXJcIjtcbmltcG9ydCB7IHByb21wdFByZXByb2Nlc3NvciB9IGZyb20gXCIuL3Byb21wdFByZXByb2Nlc3NvclwiO1xuaW1wb3J0IHsgcGx1Z2luQ29uZmlnU2NoZW1hdGljcyB9IGZyb20gXCIuL2NvbmZpZ1wiO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbWFpbihjb250ZXh0OiBQbHVnaW5Db250ZXh0KSB7XG4gIGNvbnRleHQud2l0aENvbmZpZ1NjaGVtYXRpY3MocGx1Z2luQ29uZmlnU2NoZW1hdGljcyk7XG4gIGNvbnRleHQud2l0aFRvb2xzUHJvdmlkZXIodG9vbHNQcm92aWRlcik7XG4gIGNvbnRleHQud2l0aFByb21wdFByZXByb2Nlc3Nvcihwcm9tcHRQcmVwcm9jZXNzb3IpO1xufVxuIiwgImltcG9ydCB7IExNU3R1ZGlvQ2xpZW50LCB0eXBlIFBsdWdpbkNvbnRleHQgfSBmcm9tIFwiQGxtc3R1ZGlvL3Nka1wiO1xuXG5kZWNsYXJlIHZhciBwcm9jZXNzOiBhbnk7XG5cbi8vIFdlIHJlY2VpdmUgcnVudGltZSBpbmZvcm1hdGlvbiBpbiB0aGUgZW52aXJvbm1lbnQgdmFyaWFibGVzLlxuY29uc3QgY2xpZW50SWRlbnRpZmllciA9IHByb2Nlc3MuZW52LkxNU19QTFVHSU5fQ0xJRU5UX0lERU5USUZJRVI7XG5jb25zdCBjbGllbnRQYXNza2V5ID0gcHJvY2Vzcy5lbnYuTE1TX1BMVUdJTl9DTElFTlRfUEFTU0tFWTtcbmNvbnN0IGJhc2VVcmwgPSBwcm9jZXNzLmVudi5MTVNfUExVR0lOX0JBU0VfVVJMO1xuXG5jb25zdCBjbGllbnQgPSBuZXcgTE1TdHVkaW9DbGllbnQoe1xuICBjbGllbnRJZGVudGlmaWVyLFxuICBjbGllbnRQYXNza2V5LFxuICBiYXNlVXJsLFxufSk7XG5cbihnbG9iYWxUaGlzIGFzIGFueSkuX19MTVNfUExVR0lOX0NPTlRFWFQgPSB0cnVlO1xuXG5sZXQgcHJlZGljdGlvbkxvb3BIYW5kbGVyU2V0ID0gZmFsc2U7XG5sZXQgcHJvbXB0UHJlcHJvY2Vzc29yU2V0ID0gZmFsc2U7XG5sZXQgY29uZmlnU2NoZW1hdGljc1NldCA9IGZhbHNlO1xubGV0IGdsb2JhbENvbmZpZ1NjaGVtYXRpY3NTZXQgPSBmYWxzZTtcbmxldCB0b29sc1Byb3ZpZGVyU2V0ID0gZmFsc2U7XG5sZXQgZ2VuZXJhdG9yU2V0ID0gZmFsc2U7XG5cbmNvbnN0IHNlbGZSZWdpc3RyYXRpb25Ib3N0ID0gY2xpZW50LnBsdWdpbnMuZ2V0U2VsZlJlZ2lzdHJhdGlvbkhvc3QoKTtcblxuY29uc3QgcGx1Z2luQ29udGV4dDogUGx1Z2luQ29udGV4dCA9IHtcbiAgd2l0aFByZWRpY3Rpb25Mb29wSGFuZGxlcjogKGdlbmVyYXRlKSA9PiB7XG4gICAgaWYgKHByZWRpY3Rpb25Mb29wSGFuZGxlclNldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiUHJlZGljdGlvbkxvb3BIYW5kbGVyIGFscmVhZHkgcmVnaXN0ZXJlZFwiKTtcbiAgICB9XG4gICAgaWYgKHRvb2xzUHJvdmlkZXJTZXQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlByZWRpY3Rpb25Mb29wSGFuZGxlciBjYW5ub3QgYmUgdXNlZCB3aXRoIGEgdG9vbHMgcHJvdmlkZXJcIik7XG4gICAgfVxuXG4gICAgcHJlZGljdGlvbkxvb3BIYW5kbGVyU2V0ID0gdHJ1ZTtcbiAgICBzZWxmUmVnaXN0cmF0aW9uSG9zdC5zZXRQcmVkaWN0aW9uTG9vcEhhbmRsZXIoZ2VuZXJhdGUpO1xuICAgIHJldHVybiBwbHVnaW5Db250ZXh0O1xuICB9LFxuICB3aXRoUHJvbXB0UHJlcHJvY2Vzc29yOiAocHJlcHJvY2VzcykgPT4ge1xuICAgIGlmIChwcm9tcHRQcmVwcm9jZXNzb3JTZXQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlByb21wdFByZXByb2Nlc3NvciBhbHJlYWR5IHJlZ2lzdGVyZWRcIik7XG4gICAgfVxuICAgIHByb21wdFByZXByb2Nlc3NvclNldCA9IHRydWU7XG4gICAgc2VsZlJlZ2lzdHJhdGlvbkhvc3Quc2V0UHJvbXB0UHJlcHJvY2Vzc29yKHByZXByb2Nlc3MpO1xuICAgIHJldHVybiBwbHVnaW5Db250ZXh0O1xuICB9LFxuICB3aXRoQ29uZmlnU2NoZW1hdGljczogKGNvbmZpZ1NjaGVtYXRpY3MpID0+IHtcbiAgICBpZiAoY29uZmlnU2NoZW1hdGljc1NldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiQ29uZmlnIHNjaGVtYXRpY3MgYWxyZWFkeSByZWdpc3RlcmVkXCIpO1xuICAgIH1cbiAgICBjb25maWdTY2hlbWF0aWNzU2V0ID0gdHJ1ZTtcbiAgICBzZWxmUmVnaXN0cmF0aW9uSG9zdC5zZXRDb25maWdTY2hlbWF0aWNzKGNvbmZpZ1NjaGVtYXRpY3MpO1xuICAgIHJldHVybiBwbHVnaW5Db250ZXh0O1xuICB9LFxuICB3aXRoR2xvYmFsQ29uZmlnU2NoZW1hdGljczogKGdsb2JhbENvbmZpZ1NjaGVtYXRpY3MpID0+IHtcbiAgICBpZiAoZ2xvYmFsQ29uZmlnU2NoZW1hdGljc1NldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiR2xvYmFsIGNvbmZpZyBzY2hlbWF0aWNzIGFscmVhZHkgcmVnaXN0ZXJlZFwiKTtcbiAgICB9XG4gICAgZ2xvYmFsQ29uZmlnU2NoZW1hdGljc1NldCA9IHRydWU7XG4gICAgc2VsZlJlZ2lzdHJhdGlvbkhvc3Quc2V0R2xvYmFsQ29uZmlnU2NoZW1hdGljcyhnbG9iYWxDb25maWdTY2hlbWF0aWNzKTtcbiAgICByZXR1cm4gcGx1Z2luQ29udGV4dDtcbiAgfSxcbiAgd2l0aFRvb2xzUHJvdmlkZXI6ICh0b29sc1Byb3ZpZGVyKSA9PiB7XG4gICAgaWYgKHRvb2xzUHJvdmlkZXJTZXQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlRvb2xzIHByb3ZpZGVyIGFscmVhZHkgcmVnaXN0ZXJlZFwiKTtcbiAgICB9XG4gICAgaWYgKHByZWRpY3Rpb25Mb29wSGFuZGxlclNldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiVG9vbHMgcHJvdmlkZXIgY2Fubm90IGJlIHVzZWQgd2l0aCBhIHByZWRpY3Rpb25Mb29wSGFuZGxlclwiKTtcbiAgICB9XG5cbiAgICB0b29sc1Byb3ZpZGVyU2V0ID0gdHJ1ZTtcbiAgICBzZWxmUmVnaXN0cmF0aW9uSG9zdC5zZXRUb29sc1Byb3ZpZGVyKHRvb2xzUHJvdmlkZXIpO1xuICAgIHJldHVybiBwbHVnaW5Db250ZXh0O1xuICB9LFxuICB3aXRoR2VuZXJhdG9yOiAoZ2VuZXJhdG9yKSA9PiB7XG4gICAgaWYgKGdlbmVyYXRvclNldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiR2VuZXJhdG9yIGFscmVhZHkgcmVnaXN0ZXJlZFwiKTtcbiAgICB9XG5cbiAgICBnZW5lcmF0b3JTZXQgPSB0cnVlO1xuICAgIHNlbGZSZWdpc3RyYXRpb25Ib3N0LnNldEdlbmVyYXRvcihnZW5lcmF0b3IpO1xuICAgIHJldHVybiBwbHVnaW5Db250ZXh0O1xuICB9LFxufTtcblxuaW1wb3J0KFwiLi8uLi9zcmMvaW5kZXgudHNcIikudGhlbihhc3luYyBtb2R1bGUgPT4ge1xuICByZXR1cm4gYXdhaXQgbW9kdWxlLm1haW4ocGx1Z2luQ29udGV4dCk7XG59KS50aGVuKCgpID0+IHtcbiAgc2VsZlJlZ2lzdHJhdGlvbkhvc3QuaW5pdENvbXBsZXRlZCgpO1xufSkuY2F0Y2goKGVycm9yKSA9PiB7XG4gIGNvbnNvbGUuZXJyb3IoXCJGYWlsZWQgdG8gZXhlY3V0ZSB0aGUgbWFpbiBmdW5jdGlvbiBvZiB0aGUgcGx1Z2luLlwiKTtcbiAgY29uc29sZS5lcnJvcihlcnJvcik7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsZ0JBRWE7QUFGYjtBQUFBO0FBQUE7QUFBQSxpQkFBdUM7QUFFaEMsSUFBTSw2QkFBeUIsbUNBQXVCLEVBRTFELE1BQU0saUJBQWlCLFVBQVU7QUFBQSxNQUNoQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLFVBQVUsRUFDWixNQUFNLG9CQUFvQixVQUFVO0FBQUEsTUFDbkMsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1osR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsV0FBVztBQUFBLE1BQ3BDLEtBQUs7QUFBQSxNQUFNLEtBQUs7QUFBQSxNQUFHLEtBQUs7QUFBQSxNQUN4QixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEdBQUcsRUFDTCxNQUFNLGdCQUFnQixVQUFVO0FBQUEsTUFDL0IsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1osR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsVUFBVTtBQUFBLE1BQ25DLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaLEdBQUcsRUFBRSxFQUNKLE1BQU0sb0JBQW9CLFVBQVU7QUFBQSxNQUNuQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEVBQUUsRUFDSixNQUFNLG9CQUFvQixXQUFXO0FBQUEsTUFDcEMsS0FBSztBQUFBLE1BQU0sS0FBSztBQUFBLE1BQUcsS0FBSztBQUFBLE1BQ3hCLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxJQUNaLEdBQUcsR0FBRyxFQUdMLE1BQU0saUJBQWlCLFVBQVU7QUFBQSxNQUNoQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEVBQUUsRUFDSixNQUFNLG9CQUFvQixVQUFVO0FBQUEsTUFDbkMsYUFBYTtBQUFBLE1BQ2IsVUFBVTtBQUFBLElBQ1osR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsV0FBVztBQUFBLE1BQ3BDLEtBQUs7QUFBQSxNQUFNLEtBQUs7QUFBQSxNQUFHLEtBQUs7QUFBQSxNQUN4QixhQUFhO0FBQUEsSUFDZixHQUFHLEdBQUcsRUFDTCxNQUFNLGdCQUFnQixVQUFVO0FBQUEsTUFDL0IsYUFBYTtBQUFBLElBQ2YsR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsVUFBVTtBQUFBLE1BQ25DLGFBQWE7QUFBQSxJQUNmLEdBQUcsRUFBRSxFQUNKLE1BQU0sb0JBQW9CLFVBQVU7QUFBQSxNQUNuQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEVBQUUsRUFDSixNQUFNLG9CQUFvQixXQUFXO0FBQUEsTUFDcEMsS0FBSztBQUFBLE1BQU0sS0FBSztBQUFBLE1BQUcsS0FBSztBQUFBLE1BQ3hCLGFBQWE7QUFBQSxJQUNmLEdBQUcsR0FBRyxFQUdMLE1BQU0saUJBQWlCLFVBQVU7QUFBQSxNQUNoQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEVBQUUsRUFDSixNQUFNLG9CQUFvQixVQUFVO0FBQUEsTUFDbkMsYUFBYTtBQUFBLElBQ2YsR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsV0FBVztBQUFBLE1BQ3BDLEtBQUs7QUFBQSxNQUFNLEtBQUs7QUFBQSxNQUFHLEtBQUs7QUFBQSxNQUN4QixhQUFhO0FBQUEsSUFDZixHQUFHLEdBQUcsRUFDTCxNQUFNLGdCQUFnQixVQUFVO0FBQUEsTUFDL0IsYUFBYTtBQUFBLElBQ2YsR0FBRyxFQUFFLEVBQ0osTUFBTSxvQkFBb0IsVUFBVTtBQUFBLE1BQ25DLGFBQWE7QUFBQSxJQUNmLEdBQUcsRUFBRSxFQUNKLE1BQU0sb0JBQW9CLFVBQVU7QUFBQSxNQUNuQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLEVBQUUsRUFDSixNQUFNLG9CQUFvQixXQUFXO0FBQUEsTUFDcEMsS0FBSztBQUFBLE1BQU0sS0FBSztBQUFBLE1BQUcsS0FBSztBQUFBLE1BQ3hCLGFBQWE7QUFBQSxJQUNmLEdBQUcsR0FBRyxFQUdMLE1BQU0saUJBQWlCLFVBQVU7QUFBQSxNQUNoQyxhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsSUFDWixHQUFHLE9BQU8sRUFDVCxNQUFNLGNBQWMsV0FBVztBQUFBLE1BQzlCLEtBQUs7QUFBQSxNQUFNLEtBQUs7QUFBQSxNQUFHLEtBQUs7QUFBQSxNQUN4QixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixRQUFRLEVBQUUsS0FBSyxHQUFHLEtBQUssS0FBSyxNQUFNLEVBQUU7QUFBQSxJQUN0QyxHQUFHLEVBQUUsRUFDSixNQUFNO0FBQUE7QUFBQTs7O0FDM0ZULFNBQVMsS0FBSyxLQUFVLEdBQWtDO0FBQ3hELFFBQU0sUUFBZ0IsSUFBSSxJQUFJLFVBQVUsQ0FBQyxPQUFPLEVBQUUsS0FBSztBQUN2RCxRQUFNLE9BQWUsSUFBSSxJQUFJLFVBQVUsQ0FBQyxVQUFVLEVBQUUsS0FBSztBQUN6RCxRQUFNLE9BQWUsSUFBSSxJQUFJLFVBQVUsQ0FBQyxNQUFNLEVBQUUsS0FBSztBQUNyRCxRQUFNLFdBQW1CLElBQUksSUFBSSxVQUFVLENBQUMsVUFBVTtBQUN0RCxNQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxTQUFVLFFBQU87QUFFeEMsUUFBTSxXQUFtQixJQUFJLElBQUksVUFBVSxDQUFDLFVBQVUsRUFBRSxLQUFLO0FBQzdELFNBQU87QUFBQSxJQUNMLE1BQU07QUFBQSxJQUNOLE9BQU8sU0FBUyxXQUFXLENBQUM7QUFBQSxJQUM1QixNQUFNLEVBQUUsTUFBTSxNQUFNLElBQUksSUFBSSxVQUFVLENBQUMsVUFBVSxHQUFhLE1BQU0sU0FBUztBQUFBLElBQzdFLE1BQU0sV0FDRixFQUFFLE1BQU0sVUFBVSxNQUFNLElBQUksSUFBSSxVQUFVLENBQUMsVUFBVSxHQUFhLE1BQU0sU0FBUyxJQUNqRjtBQUFBLEVBQ047QUFDRjtBQUVPLFNBQVMsc0JBQXNCLEtBQXlCO0FBQzdELFNBQVEsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxFQUFZLElBQUksT0FBSyxLQUFLLEtBQUssQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDLE1BQXdCLE1BQU0sSUFBSTtBQUMvRjtBQUVPLFNBQVMsZUFBZSxLQUFVLFlBQWlDO0FBQ3hFLFFBQU0sV0FBVyxzQkFBc0IsR0FBRztBQUMxQyxNQUFJLFNBQVMsV0FBVyxHQUFHO0FBQ3pCLFVBQU0sSUFBSSxNQUFNLHVIQUF1SDtBQUFBLEVBQ3pJO0FBRUEsTUFBSSxDQUFDLGNBQWMsZUFBZSxPQUFPLFdBQVcsWUFBWSxNQUFNLFdBQVc7QUFDL0UsV0FBTyxTQUFTLENBQUM7QUFBQSxFQUNuQjtBQUVBLFFBQU0sSUFBSSxTQUFTLFlBQVksRUFBRTtBQUNqQyxNQUFJLENBQUMsTUFBTSxDQUFDLEtBQUssS0FBSyxLQUFLLEtBQUssR0FBRztBQUNqQyxVQUFNLFFBQVEsU0FBUyxLQUFLLE9BQUssRUFBRSxTQUFTLENBQUM7QUFDN0MsUUFBSSxDQUFDLE1BQU8sT0FBTSxJQUFJLE1BQU0sV0FBVyxDQUFDLDRDQUE0QztBQUNwRixXQUFPO0FBQUEsRUFDVDtBQUdBLFFBQU0sVUFBVSxTQUFTLEtBQUssT0FBSyxFQUFFLE1BQU0sWUFBWSxNQUFNLFdBQVcsWUFBWSxDQUFDO0FBQ3JGLE1BQUksUUFBUyxRQUFPO0FBRXBCLFFBQU0sT0FBTyxTQUFTLElBQUksT0FBSyxHQUFHLEVBQUUsSUFBSSxLQUFLLEVBQUUsS0FBSyxHQUFHLEVBQUUsS0FBSyxJQUFJO0FBQ2xFLFFBQU0sSUFBSSxNQUFNLFlBQVksVUFBVSxxQ0FBcUMsSUFBSSxFQUFFO0FBQ25GO0FBdkRBO0FBQUE7QUFBQTtBQUFBO0FBQUE7OztBQ2dDQSxTQUFTLFdBQVcsS0FBMkI7QUFDN0MsU0FBTyxJQUFJLHlCQUFTO0FBQUEsSUFDbEIsTUFBTSxJQUFJO0FBQUEsSUFDVixNQUFNLElBQUk7QUFBQSxJQUNWLFFBQVEsSUFBSSxTQUFTO0FBQUEsSUFDckIsTUFBTSxFQUFFLE1BQU0sSUFBSSxNQUFNLE1BQU0sSUFBSSxTQUFTO0FBQUEsSUFDM0MsUUFBUTtBQUFBLEVBQ1YsQ0FBQztBQUNIO0FBRUEsZUFBc0IsWUFBWSxLQUFvQztBQUNwRSxRQUFNQSxVQUFTLFdBQVcsR0FBRztBQUM3QixRQUFNQSxRQUFPLFFBQVE7QUFDckIsTUFBSTtBQUNGLFVBQU0sT0FBTyxNQUFNQSxRQUFPLEtBQUs7QUFDL0IsV0FBTyxLQUFLLElBQUksT0FBSyxFQUFFLElBQUksRUFBRSxLQUFLO0FBQUEsRUFDcEMsVUFBRTtBQUNBLFVBQU1BLFFBQU8sT0FBTztBQUFBLEVBQ3RCO0FBQ0Y7QUFTQSxlQUFzQixhQUNwQixLQUNBLFFBQ0EsU0FXNkI7QUFDN0IsUUFBTUEsVUFBUyxXQUFXLEdBQUc7QUFDN0IsUUFBTUEsUUFBTyxRQUFRO0FBQ3JCLE1BQUk7QUFDRixVQUFNQSxRQUFPLFlBQVksTUFBTTtBQUVuQyxVQUFNLGlCQUEwQyxDQUFDO0FBR2pELFFBQUksUUFBUSxPQUFPO0FBQ2pCLHFCQUFlLEtBQUs7QUFBQSxRQUNsQixFQUFFLFNBQVMsUUFBUSxNQUFNO0FBQUEsUUFDekIsRUFBRSxNQUFNLFFBQVEsTUFBTTtBQUFBLFFBQ3RCLEVBQUUsTUFBTSxRQUFRLE1BQU07QUFBQSxRQUN0QixFQUFFLElBQUksUUFBUSxNQUFNO0FBQUEsTUFDdEI7QUFBQSxJQUNGO0FBRUEsUUFBSSxRQUFRLEtBQU0sZ0JBQWUsT0FBTyxRQUFRO0FBQ2hELFFBQUksUUFBUSxHQUFJLGdCQUFlLEtBQUssUUFBUTtBQUM1QyxRQUFJLFFBQVEsUUFBUyxnQkFBZSxVQUFVLFFBQVE7QUFDdEQsUUFBSSxRQUFRLE1BQU8sZ0JBQWUsUUFBUSxRQUFRO0FBQ2xELFFBQUksUUFBUSxPQUFRLGdCQUFlLFNBQVMsUUFBUTtBQUdwRCxRQUFJLFFBQVEsT0FBUSxnQkFBZSxPQUFPO0FBRzFDLFFBQUksT0FBTyxLQUFLLGNBQWMsRUFBRSxXQUFXLEdBQUc7QUFDNUMscUJBQWUsTUFBTTtBQUFBLElBQ3ZCO0FBRUEsVUFBTSxlQUFlLE1BQU1BLFFBQU8sT0FBTyxnQkFBZ0IsRUFBRSxLQUFLLEtBQUssQ0FBQztBQUd0RSxVQUFNLE9BQWlCLE1BQU0sUUFBUSxZQUFZLElBQzdDLGVBQ0EsQ0FBQztBQUdMLFVBQU0saUJBQWlCLENBQUMsR0FBRyxJQUFJLEVBQUUsUUFBUTtBQUN6QyxVQUFNLFFBQVEsZUFBZTtBQUM3QixVQUFNLFNBQVMsUUFBUSxVQUFVO0FBQ2pDLFVBQU0sVUFBVSxlQUFlLE1BQU0sUUFBUSxTQUFTLFFBQVEsS0FBSztBQUduRSxRQUFJLFFBQVEsV0FBVyxHQUFHO0FBQ3hCLGFBQU87QUFBQSxRQUNMLFFBQVEsQ0FBQztBQUFBLFFBQ1Q7QUFBQSxRQUNBO0FBQUEsUUFDQSxTQUFTO0FBQUEsTUFDWDtBQUFBLElBQ0Y7QUFFSSxVQUFNLFlBQTRCLENBQUM7QUFDbkMscUJBQWlCLE9BQU9BLFFBQU8sTUFBTSxTQUFTO0FBQUEsTUFDNUMsS0FBSztBQUFBLE1BQ0wsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsV0FBVyxDQUFDLEdBQUc7QUFBQSxJQUNqQixHQUFHLEVBQUUsS0FBSyxLQUFLLENBQUMsR0FBRztBQUNqQixZQUFNLE1BQU0sSUFBSTtBQUNoQixVQUFJLENBQUMsSUFBSztBQUNWLFlBQU0sV0FBVyxJQUFJLE9BQU8sQ0FBQztBQUM3QixZQUFNLFNBQVMsSUFBSSxLQUFLLENBQUM7QUFDekIsWUFBTSxTQUFTLENBQUMsRUFBRSxJQUFJLGlCQUFpQixLQUFLLFVBQVUsSUFBSSxhQUFhLEVBQUUsU0FBUyxZQUFZO0FBRTlGLFVBQUksVUFBVTtBQUNkLFVBQUk7QUFDRixjQUFNLFVBQVUsSUFBSSxXQUFXLElBQUksR0FBRztBQUN0QyxZQUFJLFNBQVM7QUFDWCxnQkFBTSxTQUFtQixDQUFDO0FBQzFCLDJCQUFpQixTQUFTLFFBQWdCLFFBQU8sS0FBSyxLQUFLO0FBQzNELG9CQUFVLE9BQU8sT0FBTyxNQUFNLEVBQUUsU0FBUyxNQUFNLEVBQUUsUUFBUSxRQUFRLEdBQUcsRUFBRSxNQUFNLEdBQUcsR0FBRztBQUFBLFFBQ3BGO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFBNEI7QUFFcEMsZ0JBQVUsS0FBSztBQUFBLFFBQ2IsS0FBSyxJQUFJO0FBQUEsUUFDVCxXQUFXLElBQUksYUFBYTtBQUFBLFFBQzVCLFNBQVMsSUFBSSxXQUFXO0FBQUEsUUFDeEIsTUFBTSxXQUFXLEdBQUcsU0FBUyxRQUFRLEVBQUUsS0FBSyxTQUFTLFdBQVcsRUFBRSxJQUFJLEtBQUssSUFBSTtBQUFBLFFBQy9FLElBQUksU0FBUyxHQUFHLE9BQU8sUUFBUSxFQUFFLEtBQUssT0FBTyxXQUFXLEVBQUUsSUFBSSxLQUFLLElBQUk7QUFBQSxRQUN2RSxNQUFNLElBQUksTUFBTSxZQUFZLEtBQUs7QUFBQSxRQUNqQztBQUFBLFFBQ0EsZ0JBQWdCO0FBQUEsUUFDaEI7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBRUEsV0FBTztBQUFBLE1BQ0wsUUFBUTtBQUFBLE1BQ1I7QUFBQSxNQUNBLFFBQVEsUUFBUSxVQUFVO0FBQUEsTUFDMUIsVUFBVSxRQUFRLFVBQVUsS0FBSyxRQUFRLFFBQVE7QUFBQSxJQUNuRDtBQUFBLEVBQ0YsVUFBRTtBQUNBLFVBQU1BLFFBQU8sT0FBTztBQUFBLEVBQ3RCO0FBQ0Y7QUFLQSxlQUFzQixZQUNwQixLQUNBLFFBQ0EsTUFDQSxhQUNpRDtBQUNqRCxRQUFNQSxVQUFTLFdBQVcsR0FBRztBQUM3QixRQUFNQSxRQUFPLFFBQVE7QUFDckIsTUFBSTtBQUVGLFFBQUksUUFBUSxhQUFhLEtBQUssS0FBSztBQUNuQyxRQUFJLENBQUMsT0FBTztBQUNWLFlBQU0sYUFBYSxNQUFNQSxRQUFPLEtBQUs7QUFDckMsWUFBTSxRQUFRLFdBQVcsSUFBSSxPQUFLLEVBQUUsSUFBSTtBQUV4QyxZQUFNLFVBQVUsV0FBVyxLQUFLLE9BQU0sRUFBVSxlQUFlLFNBQVM7QUFDeEUsVUFBSSxTQUFTO0FBQ1gsZ0JBQVEsUUFBUTtBQUFBLE1BQ2xCLE9BQU87QUFDTCxnQkFBUSxpQkFBaUIsS0FBSyxPQUFLLE1BQU0sU0FBUyxDQUFDLENBQUMsS0FBSztBQUFBLE1BQzNEO0FBQUEsSUFDRjtBQUVBLFVBQU1BLFFBQU8sWUFBWSxNQUFNO0FBQy9CLFVBQU1BLFFBQU8sWUFBWSxNQUFNLE9BQU8sRUFBRSxLQUFLLEtBQUssQ0FBQztBQUNuRCxXQUFPLEVBQUUsT0FBTyxLQUFLLFFBQVEsYUFBYSxNQUFNO0FBQUEsRUFDbEQsVUFBRTtBQUNBLFVBQU1BLFFBQU8sT0FBTztBQUFBLEVBQ3RCO0FBQ0Y7QUFFQSxlQUFzQixVQUNwQixLQUNBLFFBQ0EsS0FDb0I7QUFDcEIsUUFBTUEsVUFBUyxXQUFXLEdBQUc7QUFDN0IsUUFBTUEsUUFBTyxRQUFRO0FBQ3JCLE1BQUk7QUFDRixVQUFNQSxRQUFPLFlBQVksTUFBTTtBQUUvQixRQUFJLFlBQVksT0FBTyxNQUFNLENBQUM7QUFDOUIscUJBQWlCLE9BQU9BLFFBQU8sTUFBTSxDQUFDLEdBQUcsR0FBRyxFQUFFLFFBQVEsS0FBSyxHQUFHLEVBQUUsS0FBSyxLQUFLLENBQUMsR0FBRztBQUM1RSxZQUFNLFNBQW1CLENBQUM7QUFDMUIsdUJBQWlCLFNBQVMsSUFBSSxPQUFlLFFBQU8sS0FBSyxLQUFLO0FBQzlELGtCQUFZLE9BQU8sT0FBTyxNQUFNO0FBQUEsSUFDbEM7QUFFQSxVQUFNLFNBQVMsVUFBTSxnQ0FBYSxTQUFTO0FBRTNDLFVBQU0sT0FBTyxPQUFPLE1BQU0sUUFBUTtBQUNsQyxVQUFNLEtBQUssTUFBTSxRQUFRLE9BQU8sRUFBRSxJQUFJLE9BQU8sR0FBRyxJQUFJLENBQUMsTUFBd0IsRUFBRSxJQUFJLEVBQUUsS0FBSyxJQUFJLElBQUssT0FBTyxJQUFJLFFBQVE7QUFDdEgsVUFBTSxLQUFLLE1BQU0sUUFBUSxPQUFPLEVBQUUsSUFBSSxPQUFPLEdBQUcsSUFBSSxDQUFDLE1BQXdCLEVBQUUsSUFBSSxFQUFFLEtBQUssSUFBSSxJQUFLLE9BQU8sSUFBSSxRQUFRO0FBRXRILFdBQU87QUFBQSxNQUNMO0FBQUEsTUFDQSxXQUFXLE9BQU8sYUFBYTtBQUFBLE1BQy9CLFNBQVMsT0FBTyxXQUFXO0FBQUEsTUFDM0I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsU0FBUyxPQUFPLFNBQVMsUUFBUTtBQUFBLE1BQ2pDLE1BQU0sT0FBTyxNQUFNLFlBQVksS0FBSztBQUFBLE1BQ3BDLE1BQU0sT0FBTyxRQUFRO0FBQUEsTUFDckIsTUFBTSxPQUFPLFFBQVE7QUFBQSxNQUNyQixVQUFVLE9BQU8sUUFBUSxJQUFJLFFBQVEsUUFBUSxHQUFHLEVBQUUsTUFBTSxHQUFHLEdBQUc7QUFBQSxNQUM5RCxpQkFBaUIsT0FBTyxhQUFhLFVBQVUsS0FBSztBQUFBLE1BQ3BELGNBQWMsT0FBTyxlQUFlLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBZ0UsR0FBRyxFQUFFLFlBQVksU0FBUyxLQUFLLEVBQUUsV0FBVyxLQUFLLEtBQUssTUFBTSxFQUFFLE9BQU8sSUFBSSxDQUFDLEtBQUs7QUFBQSxNQUM1TDtBQUFBLE1BQ0EsYUFBYSxNQUFNLFFBQVEsT0FBTyxVQUFVLElBQUksT0FBTyxXQUFXLEtBQUssR0FBRyxJQUFJLE9BQU8sZUFBZTtBQUFBLE1BQ3BHLFdBQVcsT0FBTyxhQUFhO0FBQUEsSUFDakM7QUFBQSxFQUNGLFVBQUU7QUFDQSxVQUFNQSxRQUFPLE9BQU87QUFBQSxFQUN0QjtBQUNGO0FBOVBBLHFCQUNBLG1CQWdMTTtBQWpMTjtBQUFBO0FBQUE7QUFBQSxzQkFBeUI7QUFDekIsd0JBQTZCO0FBZ0w3QixJQUFNLG1CQUFtQixDQUFDLFNBQVMsaUJBQWlCLGlCQUFpQixvQkFBb0IsYUFBYTtBQUFBO0FBQUE7OztBQzlKdEcsZUFBc0IsVUFBVSxLQUFpQixPQUFzQztBQUNyRixRQUFNLFlBQVksa0JBQUFDLFFBQVcsZ0JBQWdCO0FBQUEsSUFDM0MsTUFBTSxJQUFJO0FBQUEsSUFDVixNQUFNLElBQUk7QUFBQSxJQUNWLFFBQVEsSUFBSSxTQUFTO0FBQUEsSUFDckIsTUFBTSxFQUFFLE1BQU0sSUFBSSxNQUFNLE1BQU0sSUFBSSxTQUFTO0FBQUEsRUFDN0MsQ0FBQztBQUVELFFBQU0sT0FBTyxNQUFNLFVBQVUsU0FBUztBQUFBLElBQ3BDLE1BQU0sTUFBTTtBQUFBLElBQ1osSUFBSSxNQUFNO0FBQUEsSUFDVixJQUFJLE1BQU07QUFBQSxJQUNWLFNBQVMsTUFBTTtBQUFBLElBQ2YsTUFBTSxNQUFNO0FBQUEsSUFDWixXQUFXLE1BQU07QUFBQSxJQUNqQixZQUFZLE1BQU07QUFBQSxFQUNwQixDQUFDO0FBRUQsU0FBTyxLQUFLO0FBQ2Q7QUF0Q0E7QUFBQTtBQUFBO0FBQUE7QUFBQSx3QkFBdUI7QUFBQTtBQUFBOzs7QUNPdkIsU0FBUyxLQUFLLEtBQXNCO0FBQ2xDLFNBQU8sS0FBSyxVQUFVLEtBQUssTUFBTSxDQUFDO0FBQ3BDO0FBS0EsU0FBUyxnQkFBZ0IsTUFBa0I7QUFDekMsUUFBTSxTQUFTLElBQUksS0FBSyxJQUFJO0FBQzVCLFNBQU8sU0FBUyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQzFCLFNBQU87QUFDVDtBQVNBLFNBQVMsb0JBQW9CLE1BQVksUUFBc0I7QUFDN0QsUUFBTSxTQUFTLGdCQUFnQixJQUFJO0FBQ25DLFFBQU0sY0FBYyxPQUFPLFFBQVE7QUFHbkMsU0FBTyxRQUFRLENBQUM7QUFDaEIsU0FBTyxTQUFTLE9BQU8sU0FBUyxJQUFJLE1BQU07QUFFMUMsUUFBTSx1QkFBdUIsSUFBSTtBQUFBLElBQy9CLE9BQU8sWUFBWTtBQUFBLElBQ25CLE9BQU8sU0FBUyxJQUFJO0FBQUEsSUFDcEI7QUFBQSxFQUNGLEVBQUUsUUFBUTtBQUVWLFNBQU8sUUFBUSxLQUFLLElBQUksYUFBYSxvQkFBb0IsQ0FBQztBQUMxRCxTQUFPO0FBQ1Q7QUFnQkEsU0FBUyxxQkFDUCxPQUNBLFdBQ007QUFDTixRQUFNLE1BQU0sTUFBTSxLQUFLO0FBQ3ZCLFFBQU0sYUFBYSxJQUFJLFlBQVksRUFBRSxRQUFRLFFBQVEsR0FBRztBQUV4RCxNQUFJLENBQUMsWUFBWTtBQUNmLFVBQU0sSUFBSSxNQUFNLEdBQUcsU0FBUyx3QkFBd0I7QUFBQSxFQUN0RDtBQUVBLFFBQU0sUUFBUSxnQkFBZ0Isb0JBQUksS0FBSyxDQUFDO0FBRXhDLE1BQUksZUFBZSxTQUFTO0FBQzFCLFdBQU87QUFBQSxFQUNUO0FBRUEsTUFBSSxlQUFlLGFBQWE7QUFDOUIsVUFBTUMsVUFBUyxJQUFJLEtBQUssS0FBSztBQUM3QixJQUFBQSxRQUFPLFFBQVFBLFFBQU8sUUFBUSxJQUFJLENBQUM7QUFDbkMsV0FBT0E7QUFBQSxFQUNUO0FBRUEsTUFBSSxlQUFlLFlBQVk7QUFDN0IsVUFBTUEsVUFBUyxJQUFJLEtBQUssS0FBSztBQUM3QixJQUFBQSxRQUFPLFFBQVFBLFFBQU8sUUFBUSxJQUFJLENBQUM7QUFDbkMsV0FBT0E7QUFBQSxFQUNUO0FBSUEsUUFBTSxXQUFXLDRCQUE0QixLQUFLLFVBQVU7QUFFNUQsTUFBSSxVQUFVO0FBQ1osVUFBTSxPQUFPLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFDL0IsVUFBTSxRQUFRLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFDaEMsVUFBTSxNQUFNLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFFOUIsVUFBTUEsVUFBUyxJQUFJLEtBQUssTUFBTSxRQUFRLEdBQUcsR0FBRztBQUM1QyxJQUFBQSxRQUFPLFNBQVMsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUcxQixRQUNFQSxRQUFPLFlBQVksTUFBTSxRQUN6QkEsUUFBTyxTQUFTLE1BQU0sUUFBUSxLQUM5QkEsUUFBTyxRQUFRLE1BQU0sS0FDckI7QUFDQSxZQUFNLElBQUk7QUFBQSxRQUNSLFdBQVcsU0FBUyxVQUFVLEdBQUc7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFFQSxXQUFPQTtBQUFBLEVBQ1Q7QUFFQSxNQUFJO0FBQ0osTUFBSTtBQUdKLFFBQU0sV0FDSix1REFBdUQ7QUFBQSxJQUNyRDtBQUFBLEVBQ0Y7QUFFRixNQUFJLFVBQVU7QUFDWixhQUFTLFNBQVMsQ0FBQyxJQUFJLE9BQU8sU0FBUyxDQUFDLENBQUMsSUFBSTtBQUM3QyxXQUFPLFNBQVMsQ0FBQztBQUFBLEVBQ25CLE9BQU87QUFFTCxVQUFNLFlBQ0osZ0RBQWdEO0FBQUEsTUFDOUM7QUFBQSxJQUNGO0FBRUYsUUFBSSxXQUFXO0FBQ2IsZUFBUyxVQUFVLENBQUMsSUFBSSxPQUFPLFVBQVUsQ0FBQyxDQUFDLElBQUk7QUFDL0MsYUFBTyxVQUFVLENBQUM7QUFBQSxJQUNwQjtBQUFBLEVBQ0Y7QUFFQSxNQUFJLFdBQVcsVUFBYSxTQUFTLFFBQVc7QUFDOUMsVUFBTSxJQUFJO0FBQUEsTUFDUixlQUFlLFNBQVMsVUFBVSxHQUFHO0FBQUEsSUFFdkM7QUFBQSxFQUNGO0FBRUEsTUFBSSxDQUFDLE9BQU8sY0FBYyxNQUFNLEtBQUssU0FBUyxHQUFHO0FBQy9DLFVBQU0sSUFBSSxNQUFNLFdBQVcsU0FBUyxzQkFBc0IsR0FBRyxJQUFJO0FBQUEsRUFDbkU7QUFFQSxNQUFJO0FBRUosVUFBUSxNQUFNO0FBQUEsSUFDWixLQUFLO0FBQ0gsZUFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixhQUFPLFFBQVEsT0FBTyxRQUFRLElBQUksTUFBTTtBQUN4QztBQUFBLElBRUYsS0FBSztBQUNILGVBQVMsSUFBSSxLQUFLLEtBQUs7QUFDdkIsYUFBTyxRQUFRLE9BQU8sUUFBUSxJQUFJLFNBQVMsQ0FBQztBQUM1QztBQUFBLElBRUYsS0FBSztBQUNILGVBQVMsb0JBQW9CLE9BQU8sQ0FBQyxNQUFNO0FBQzNDO0FBQUEsSUFFRixLQUFLO0FBQ0gsZUFBUyxvQkFBb0IsT0FBTyxDQUFDLFNBQVMsRUFBRTtBQUNoRDtBQUFBLEVBQ0o7QUFFQSxNQUFJLE9BQU8sTUFBTSxPQUFPLFFBQVEsQ0FBQyxHQUFHO0FBQ2xDLFVBQU0sSUFBSSxNQUFNLE9BQU8sU0FBUyxVQUFVLEdBQUcsbUNBQW1DO0FBQUEsRUFDbEY7QUFFQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTLFVBQ1AsTUFDQSxJQUNzRDtBQUN0RCxTQUFPLE9BQU8sUUFBVyxRQUF5QjtBQUNoRCxRQUFJLElBQUksT0FBTyxTQUFTO0FBQ3RCLGFBQU8sS0FBSyxVQUFVLEVBQUUsWUFBWSxNQUFNLE1BQU0sTUFBTSxPQUFPLFlBQVksQ0FBQztBQUFBLElBQzVFO0FBQ0EsUUFBSTtBQUNGLGFBQU8sTUFBTSxHQUFHLFFBQVEsR0FBRztBQUFBLElBQzdCLFNBQVMsS0FBYztBQUNyQixZQUFNLE1BQU0sZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUc7QUFDM0QsYUFBTyxLQUFLLFVBQVUsRUFBRSxZQUFZLE1BQU0sTUFBTSxNQUFNLE9BQU8sSUFBSSxHQUFHLE1BQU0sQ0FBQztBQUFBLElBQzdFO0FBQUEsRUFDRjtBQUNGO0FBbE1BLElBQUFDLGFBQ0EsWUFtTU0sZUFJTztBQXhNYjtBQUFBO0FBQUE7QUFBQSxJQUFBQSxjQUFxRTtBQUNyRSxpQkFBa0I7QUFDbEI7QUFDQTtBQUNBO0FBQ0E7QUErTEEsSUFBTSxnQkFBZ0IsYUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEVBQUU7QUFBQSxNQUMzQztBQUFBLElBQ0Y7QUFFTyxJQUFNLGdCQUErQixPQUFPLFFBQVE7QUFDekQsWUFBTSxNQUFNLElBQUksZ0JBQWdCLHNCQUFzQjtBQUV0RCxhQUFPO0FBQUEsWUFFTCxrQkFBSztBQUFBLFVBQ0gsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFLYixZQUFZLENBQUM7QUFBQSxVQUNiLGdCQUFnQixVQUFVLGtCQUFrQixPQUFPLFNBQVMsUUFBUTtBQUNsRSxnQkFBSSxPQUFPLDhCQUF5QjtBQUNwQyxrQkFBTSxXQUFXLHNCQUFzQixHQUFHO0FBQzFDLGdCQUFJLFNBQVMsV0FBVyxHQUFHO0FBQ3pCLHFCQUFPLEtBQUssRUFBRSxPQUFPLDhEQUE4RCxDQUFDO0FBQUEsWUFDdEY7QUFDQSxtQkFBTyxLQUFLO0FBQUEsY0FDVixPQUFPLFNBQVM7QUFBQSxjQUNoQixVQUFVLFNBQVMsSUFBSSxRQUFNO0FBQUEsZ0JBQzNCLE1BQU0sRUFBRTtBQUFBLGdCQUNSLE9BQU8sRUFBRTtBQUFBLGdCQUNULE1BQU0sRUFBRSxLQUFLO0FBQUEsZ0JBQ2IsU0FBUyxFQUFFLFNBQVM7QUFBQSxjQUN0QixFQUFFO0FBQUEsWUFDSixDQUFDO0FBQUEsVUFDSCxDQUFDO0FBQUEsUUFDSCxDQUFDO0FBQUEsWUFFRCxrQkFBSztBQUFBLFVBQ0gsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFLYixZQUFZO0FBQUEsWUFDVixTQUFTO0FBQUEsWUFDVCxRQUFRLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsOENBQThDO0FBQUEsWUFDdEYsT0FBTyxhQUFFLE9BQU8sT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsRUFBRSxJQUFJLEdBQUcsRUFBRSxRQUFRLENBQUMsRUFBRSxTQUFTLHVDQUF1QztBQUFBLFlBQzFHLFFBQVEsYUFBRSxPQUFPLE9BQU8sRUFBRSxJQUFJLEVBQUUsSUFBSSxDQUFDLEVBQUUsUUFBUSxDQUFDLEVBQUUsU0FBUywwR0FBMEc7QUFBQSxZQUNySyxRQUFRLGFBQUUsUUFBUSxFQUFFLFFBQVEsS0FBSyxFQUFFLFNBQVMsNEJBQTRCO0FBQUEsVUFDMUU7QUFBQSxVQUNBLGdCQUFnQixVQUFVLGNBQWMsT0FBTyxFQUFFLFNBQVMsUUFBUSxPQUFPLFFBQVEsT0FBTyxHQUFHLFFBQVE7QUFDakcsa0JBQU0sTUFBTSxlQUFlLEtBQUssT0FBTztBQUN2QyxrQkFBTSxhQUFhLFVBQVUsSUFBSSxJQUFJLGVBQWU7QUFDcEQsa0JBQU0sSUFBSSxRQUFRLElBQUksUUFBUSxJQUFJLElBQUksWUFBWTtBQUNsRCxnQkFBSSxPQUFPLElBQUksSUFBSSxLQUFLLGFBQWEsVUFBVSxZQUFZLE1BQU0sU0FBSTtBQUVyRSxrQkFBTSxTQUFTLE1BQU0sYUFBYSxJQUFJLE1BQU0sWUFBWTtBQUFBLGNBQ3RELFFBQVEsVUFBVTtBQUFBLGNBQ2xCLE9BQU87QUFBQSxjQUNQO0FBQUEsWUFDRixDQUFDO0FBRUQsbUJBQU8sS0FBSztBQUFBLGNBQ1YsU0FBUyxJQUFJO0FBQUEsY0FDYixRQUFRO0FBQUEsY0FDUixPQUFPLE9BQU87QUFBQSxjQUNkLFFBQVEsT0FBTztBQUFBLGNBQ2YsVUFBVSxPQUFPLE9BQU87QUFBQSxjQUN4QixTQUFTLE9BQU87QUFBQSxjQUNoQixZQUFZLE9BQU8sVUFBVSxTQUFTLElBQUk7QUFBQSxjQUMxQyxRQUFRLE9BQU8sT0FBTyxJQUFJLFFBQU07QUFBQSxnQkFDOUIsS0FBSyxFQUFFO0FBQUEsZ0JBQ1AsU0FBUyxFQUFFO0FBQUEsZ0JBQ1gsTUFBTSxFQUFFO0FBQUEsZ0JBQ1IsTUFBTSxFQUFFO0FBQUEsZ0JBQ1IsU0FBUyxFQUFFO0FBQUEsZ0JBQ1gsZ0JBQWdCLEVBQUU7QUFBQSxjQUNwQixFQUFFO0FBQUEsWUFDSixDQUFDO0FBQUEsVUFDSCxDQUFDO0FBQUEsUUFDSCxDQUFDO0FBQUEsWUFFRCxrQkFBSztBQUFBLFVBQ0gsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQVliLFlBQVk7QUFBQSxZQUNWLFNBQVM7QUFBQSxZQUNULE9BQU8sYUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEVBQUUsU0FBUywwQkFBMEI7QUFBQSxZQUNqRSxNQUFNLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsaUNBQWlDO0FBQUEsWUFDdkUsSUFBSSxhQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsRUFBRSxTQUFTLDRCQUE0QjtBQUFBLFlBQ2hFLFNBQVMsYUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEVBQUUsU0FBUyw2QkFBNkI7QUFBQSxZQUN0RSxPQUFPLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFO0FBQUEsY0FDOUI7QUFBQSxZQUNnRTtBQUFBLFlBQ2hFLFFBQVEsYUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLEVBQUU7QUFBQSxjQUMvQjtBQUFBLFlBQ2dFO0FBQUEsWUFDaEUsUUFBUSxhQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsRUFBRSxTQUFTLHlDQUF5QztBQUFBLFlBQ2pGLFFBQVEsYUFBRSxRQUFRLEVBQUUsUUFBUSxLQUFLLEVBQUUsU0FBUyxxQkFBcUI7QUFBQSxZQUNqRSxPQUFPLGFBQUUsT0FBTyxPQUFPLEVBQUUsSUFBSSxFQUFFLElBQUksQ0FBQyxFQUFFLElBQUksR0FBRyxFQUFFLFFBQVEsQ0FBQyxFQUFFLFNBQVMsdUNBQXVDO0FBQUEsWUFDMUcsUUFBUSxhQUFFLE9BQU8sT0FBTyxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsRUFBRSxRQUFRLENBQUMsRUFBRSxTQUFTLHdEQUF3RDtBQUFBLFVBQ3JIO0FBQUEsVUFDQSxnQkFBZ0IsVUFBVSxnQkFBZ0IsT0FBTyxFQUFFLFNBQVMsT0FBTyxNQUFNLElBQUksU0FBUyxPQUFPLFFBQVEsUUFBUSxRQUFRLE9BQU8sT0FBTyxHQUFHLFFBQVE7QUFDNUksa0JBQU0sTUFBTSxlQUFlLEtBQUssT0FBTztBQUN2QyxrQkFBTSxhQUFhLFVBQVUsSUFBSSxJQUFJLGVBQWU7QUFDcEQsa0JBQU0sSUFBSSxRQUFRLElBQUksUUFBUSxJQUFJLElBQUksWUFBWTtBQUNsRCxnQkFBSSxPQUFPLElBQUksSUFBSSxLQUFLLGVBQWUsVUFBVSxZQUFZLE1BQU0sU0FBSTtBQUV2RSxrQkFBTSxTQUFTLE1BQU0sYUFBYSxJQUFJLE1BQU0sWUFBWTtBQUFBLGNBQ3RELE9BQU8sU0FBUztBQUFBLGNBQ2hCLE1BQU0sUUFBUTtBQUFBLGNBQ2QsSUFBSSxNQUFNO0FBQUEsY0FDVixTQUFTLFdBQVc7QUFBQSxjQUNwQixPQUFPLFFBQVEscUJBQXFCLE9BQU8sT0FBTyxJQUFJO0FBQUEsY0FDdEQsUUFBUSxTQUFTLHFCQUFxQixRQUFRLFFBQVEsSUFBSTtBQUFBLGNBQzFELFFBQVEsVUFBVTtBQUFBLGNBQ2xCLE9BQU87QUFBQSxjQUNQO0FBQUEsWUFDRixDQUFDO0FBRUQsbUJBQU8sS0FBSztBQUFBLGNBQ1YsU0FBUyxJQUFJO0FBQUEsY0FDYixRQUFRO0FBQUEsY0FDUixPQUFPLE9BQU87QUFBQSxjQUNkLFFBQVEsT0FBTztBQUFBLGNBQ2YsVUFBVSxPQUFPLE9BQU87QUFBQSxjQUN4QixTQUFTLE9BQU87QUFBQSxjQUNoQixZQUFZLE9BQU8sVUFBVSxTQUFTLElBQUk7QUFBQSxjQUMxQyxRQUFRLE9BQU8sT0FBTyxJQUFJLFFBQU07QUFBQSxnQkFDOUIsS0FBSyxFQUFFO0FBQUEsZ0JBQ1AsU0FBUyxFQUFFO0FBQUEsZ0JBQ1gsTUFBTSxFQUFFO0FBQUEsZ0JBQ1IsSUFBSSxFQUFFO0FBQUEsZ0JBQ04sTUFBTSxFQUFFO0FBQUEsZ0JBQ1IsU0FBUyxFQUFFO0FBQUEsZ0JBQ1gsZ0JBQWdCLEVBQUU7QUFBQSxjQUNwQixFQUFFO0FBQUEsWUFDSixDQUFDO0FBQUEsVUFDSCxDQUFDO0FBQUEsUUFDSCxDQUFDO0FBQUEsWUFFRCxrQkFBSztBQUFBLFVBQ0gsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQU1iLFlBQVk7QUFBQSxZQUNWLEtBQUssYUFBRSxPQUFPLE9BQU8sRUFBRSxJQUFJLEVBQUUsU0FBUyw0Q0FBNEM7QUFBQSxZQUNsRixTQUFTO0FBQUEsWUFDVCxRQUFRLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsc0RBQXNEO0FBQUEsVUFDaEc7QUFBQSxVQUNBLGdCQUFnQixVQUFVLGNBQWMsT0FBTyxFQUFFLEtBQUssU0FBUyxPQUFPLEdBQUcsUUFBUTtBQUMvRSxrQkFBTSxNQUFNLGVBQWUsS0FBSyxPQUFPO0FBQ3ZDLGtCQUFNLGFBQWEsVUFBVSxJQUFJLElBQUksZUFBZTtBQUNwRCxnQkFBSSxPQUFPLElBQUksSUFBSSxLQUFLLGlCQUFpQixHQUFHLFFBQUc7QUFDL0Msa0JBQU0sUUFBUSxNQUFNLFVBQVUsSUFBSSxNQUFNLFlBQVksR0FBRztBQUN2RCxtQkFBTyxLQUFLLEVBQUUsU0FBUyxJQUFJLE9BQU8sR0FBRyxNQUFNLENBQUM7QUFBQSxVQUM5QyxDQUFDO0FBQUEsUUFDSCxDQUFDO0FBQUEsWUFFRCxrQkFBSztBQUFBLFVBQ0gsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFLYixZQUFZO0FBQUEsWUFDVixTQUFTO0FBQUEsVUFDWDtBQUFBLFVBQ0EsZ0JBQWdCLFVBQVUsc0JBQXNCLE9BQU8sRUFBRSxRQUFRLEdBQUcsUUFBUTtBQUMxRSxrQkFBTSxNQUFNLGVBQWUsS0FBSyxPQUFPO0FBQ3ZDLGdCQUFJLE9BQU8sSUFBSSxJQUFJLEtBQUssOEJBQXlCO0FBQ2pELGtCQUFNLFVBQVUsTUFBTSxZQUFZLElBQUksSUFBSTtBQUMxQyxtQkFBTyxLQUFLLEVBQUUsU0FBUyxJQUFJLE9BQU8sT0FBTyxRQUFRLFFBQVEsUUFBUSxDQUFDO0FBQUEsVUFDcEUsQ0FBQztBQUFBLFFBQ0gsQ0FBQztBQUFBLFlBRUQsa0JBQUs7QUFBQSxVQUNILE1BQU07QUFBQSxVQUNOLGFBQWE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxVQU9iLFlBQVk7QUFBQSxZQUNWLE1BQU0sYUFBRSxNQUFNLGFBQUUsT0FBTyxPQUFPLEVBQUUsSUFBSSxDQUFDLEVBQUUsSUFBSSxDQUFDLEVBQUUsU0FBUywwQ0FBMEM7QUFBQSxZQUNqRyxTQUFTO0FBQUEsWUFDVCxRQUFRLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsZ0RBQWdEO0FBQUEsWUFDeEYsY0FBYyxhQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsRUFBRSxTQUFTLGdFQUFnRTtBQUFBLFVBQ2hIO0FBQUEsVUFDQSxnQkFBZ0IsVUFBVSxnQkFBZ0IsT0FBTyxFQUFFLE1BQU0sU0FBUyxRQUFRLGFBQWEsR0FBRyxRQUFRO0FBQ2hHLGtCQUFNLE1BQU0sZUFBZSxLQUFLLE9BQU87QUFDdkMsa0JBQU0sYUFBYSxVQUFVLElBQUksSUFBSSxlQUFlO0FBQ3BELGdCQUFJLE9BQU8sSUFBSSxJQUFJLEtBQUssWUFBWSxLQUFLLE1BQU0sMEJBQXFCO0FBQ3BFLGtCQUFNLFNBQVMsTUFBTSxZQUFZLElBQUksTUFBTSxZQUFZLE1BQU0sWUFBWTtBQUN6RSxtQkFBTyxLQUFLO0FBQUEsY0FDVixTQUFTO0FBQUEsY0FDVCxTQUFTLElBQUk7QUFBQSxjQUNiLE9BQU8sT0FBTztBQUFBLGNBQ2QsTUFBTTtBQUFBLGNBQ04sSUFBSSxPQUFPO0FBQUEsY0FDWDtBQUFBLFlBQ0YsQ0FBQztBQUFBLFVBQ0gsQ0FBQztBQUFBLFFBQ0gsQ0FBQztBQUFBLFlBRUQsa0JBQUs7QUFBQSxVQUNILE1BQU07QUFBQSxVQUNOLGFBQWE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFNYixZQUFZO0FBQUEsWUFDVixTQUFTO0FBQUEsWUFDVCxJQUFJLGFBQUUsT0FBTyxFQUFFLFNBQVMseUNBQXlDO0FBQUEsWUFDakUsU0FBUyxhQUFFLE9BQU8sRUFBRSxTQUFTLHFCQUFxQjtBQUFBLFlBQ2xELE1BQU0sYUFBRSxPQUFPLEVBQUUsU0FBUyxrQkFBa0I7QUFBQSxZQUM1QyxJQUFJLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsaUNBQWlDO0FBQUEsWUFDckUscUJBQXFCLGFBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxFQUFFLFNBQVMsMENBQTBDO0FBQUEsVUFDakc7QUFBQSxVQUNBLGdCQUFnQixVQUFVLGNBQWMsT0FBTyxFQUFFLFNBQVMsSUFBSSxTQUFTLE1BQU0sSUFBSSxvQkFBb0IsR0FBRyxRQUFRO0FBQzlHLGtCQUFNLE1BQU0sZUFBZSxLQUFLLE9BQU87QUFDdkMsZ0JBQUksQ0FBQyxJQUFJLE1BQU07QUFDYixvQkFBTSxJQUFJLE1BQU0sWUFBWSxJQUFJLEtBQUssb0ZBQW9GO0FBQUEsWUFDM0g7QUFDQSxnQkFBSSxPQUFPLElBQUksSUFBSSxLQUFLLGdCQUFnQixFQUFFLFFBQUc7QUFDN0Msa0JBQU0sWUFBWSxNQUFNLFVBQVUsSUFBSSxNQUFNO0FBQUEsY0FDMUMsTUFBTSxJQUFJLEtBQUs7QUFBQSxjQUNmO0FBQUEsY0FDQSxJQUFJLE1BQU07QUFBQSxjQUNWO0FBQUEsY0FDQTtBQUFBLGNBQ0EsV0FBVyx1QkFBdUI7QUFBQSxjQUNsQyxZQUFZLHVCQUF1QjtBQUFBLFlBQ3JDLENBQUM7QUFDRCxtQkFBTyxLQUFLLEVBQUUsU0FBUyxNQUFNLFNBQVMsSUFBSSxPQUFPLFdBQVcsSUFBSSxRQUFRLENBQUM7QUFBQSxVQUMzRSxDQUFDO0FBQUEsUUFDSCxDQUFDO0FBQUEsTUFFSDtBQUFBLElBQ0Y7QUFBQTtBQUFBOzs7QUNwYkEsZUFBc0IsbUJBQ3BCLEtBQ0EsYUFDK0I7QUFDL0IsUUFBTSxVQUFVLE1BQU0sSUFBSSxZQUFZO0FBQ3RDLE1BQUksUUFBUSxXQUFXLEVBQUcsUUFBTztBQUVqQyxRQUFNLE1BQU0sSUFBSSxnQkFBZ0Isc0JBQXNCO0FBQ3RELFFBQU0sV0FBVyxzQkFBc0IsR0FBRztBQUUxQyxNQUFJO0FBQ0osTUFBSSxTQUFTLFdBQVcsR0FBRztBQUN6QixrQkFBYztBQUFBO0FBQUE7QUFBQSxFQUNoQixPQUFPO0FBQ0wsVUFBTSxPQUFPLFNBQVMsSUFBSSxPQUFLLFlBQU8sRUFBRSxJQUFJLFdBQU0sRUFBRSxLQUFLLEtBQUssRUFBRSxLQUFLLElBQUksSUFBSSxFQUFFLE9BQU8sb0JBQW9CLGNBQWMsRUFBRSxFQUFFLEtBQUssSUFBSTtBQUNySSxrQkFBYztBQUFBO0FBQUE7QUFBQSxFQUE4QixJQUFJO0FBQUEsRUFDbEQ7QUFFQSxTQUFPLEdBQUcsWUFBWSxHQUFHLFdBQVc7QUFBQTtBQUFBLEVBQU8sWUFBWSxRQUFRLENBQUM7QUFDbEU7QUFyQ0EsSUFJTTtBQUpOO0FBQUE7QUFBQTtBQUNBO0FBQ0E7QUFFQSxJQUFNLGVBQWU7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTs7O0FDSnJCO0FBQUE7QUFBQTtBQUFBO0FBS0EsZUFBc0IsS0FBSyxTQUF3QjtBQUNqRCxVQUFRLHFCQUFxQixzQkFBc0I7QUFDbkQsVUFBUSxrQkFBa0IsYUFBYTtBQUN2QyxVQUFRLHVCQUF1QixrQkFBa0I7QUFDbkQ7QUFUQTtBQUFBO0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFBQTtBQUFBOzs7QUNIQSxJQUFBQyxjQUFtRDtBQUtuRCxJQUFNLG1CQUFtQixRQUFRLElBQUk7QUFDckMsSUFBTSxnQkFBZ0IsUUFBUSxJQUFJO0FBQ2xDLElBQU0sVUFBVSxRQUFRLElBQUk7QUFFNUIsSUFBTSxTQUFTLElBQUksMkJBQWU7QUFBQSxFQUNoQztBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0YsQ0FBQztBQUVBLFdBQW1CLHVCQUF1QjtBQUUzQyxJQUFJLDJCQUEyQjtBQUMvQixJQUFJLHdCQUF3QjtBQUM1QixJQUFJLHNCQUFzQjtBQUMxQixJQUFJLDRCQUE0QjtBQUNoQyxJQUFJLG1CQUFtQjtBQUN2QixJQUFJLGVBQWU7QUFFbkIsSUFBTSx1QkFBdUIsT0FBTyxRQUFRLHdCQUF3QjtBQUVwRSxJQUFNLGdCQUErQjtBQUFBLEVBQ25DLDJCQUEyQixDQUFDLGFBQWE7QUFDdkMsUUFBSSwwQkFBMEI7QUFDNUIsWUFBTSxJQUFJLE1BQU0sMENBQTBDO0FBQUEsSUFDNUQ7QUFDQSxRQUFJLGtCQUFrQjtBQUNwQixZQUFNLElBQUksTUFBTSw0REFBNEQ7QUFBQSxJQUM5RTtBQUVBLCtCQUEyQjtBQUMzQix5QkFBcUIseUJBQXlCLFFBQVE7QUFDdEQsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUNBLHdCQUF3QixDQUFDLGVBQWU7QUFDdEMsUUFBSSx1QkFBdUI7QUFDekIsWUFBTSxJQUFJLE1BQU0sdUNBQXVDO0FBQUEsSUFDekQ7QUFDQSw0QkFBd0I7QUFDeEIseUJBQXFCLHNCQUFzQixVQUFVO0FBQ3JELFdBQU87QUFBQSxFQUNUO0FBQUEsRUFDQSxzQkFBc0IsQ0FBQyxxQkFBcUI7QUFDMUMsUUFBSSxxQkFBcUI7QUFDdkIsWUFBTSxJQUFJLE1BQU0sc0NBQXNDO0FBQUEsSUFDeEQ7QUFDQSwwQkFBc0I7QUFDdEIseUJBQXFCLG9CQUFvQixnQkFBZ0I7QUFDekQsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUNBLDRCQUE0QixDQUFDLDJCQUEyQjtBQUN0RCxRQUFJLDJCQUEyQjtBQUM3QixZQUFNLElBQUksTUFBTSw2Q0FBNkM7QUFBQSxJQUMvRDtBQUNBLGdDQUE0QjtBQUM1Qix5QkFBcUIsMEJBQTBCLHNCQUFzQjtBQUNyRSxXQUFPO0FBQUEsRUFDVDtBQUFBLEVBQ0EsbUJBQW1CLENBQUNDLG1CQUFrQjtBQUNwQyxRQUFJLGtCQUFrQjtBQUNwQixZQUFNLElBQUksTUFBTSxtQ0FBbUM7QUFBQSxJQUNyRDtBQUNBLFFBQUksMEJBQTBCO0FBQzVCLFlBQU0sSUFBSSxNQUFNLDREQUE0RDtBQUFBLElBQzlFO0FBRUEsdUJBQW1CO0FBQ25CLHlCQUFxQixpQkFBaUJBLGNBQWE7QUFDbkQsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUNBLGVBQWUsQ0FBQyxjQUFjO0FBQzVCLFFBQUksY0FBYztBQUNoQixZQUFNLElBQUksTUFBTSw4QkFBOEI7QUFBQSxJQUNoRDtBQUVBLG1CQUFlO0FBQ2YseUJBQXFCLGFBQWEsU0FBUztBQUMzQyxXQUFPO0FBQUEsRUFDVDtBQUNGO0FBRUEsd0RBQTRCLEtBQUssT0FBTUMsWUFBVTtBQUMvQyxTQUFPLE1BQU1BLFFBQU8sS0FBSyxhQUFhO0FBQ3hDLENBQUMsRUFBRSxLQUFLLE1BQU07QUFDWix1QkFBcUIsY0FBYztBQUNyQyxDQUFDLEVBQUUsTUFBTSxDQUFDLFVBQVU7QUFDbEIsVUFBUSxNQUFNLG9EQUFvRDtBQUNsRSxVQUFRLE1BQU0sS0FBSztBQUNyQixDQUFDOyIsCiAgIm5hbWVzIjogWyJjbGllbnQiLCAibm9kZW1haWxlciIsICJyZXN1bHQiLCAiaW1wb3J0X3NkayIsICJpbXBvcnRfc2RrIiwgInRvb2xzUHJvdmlkZXIiLCAibW9kdWxlIl0KfQo=
