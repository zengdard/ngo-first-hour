/* Bilingual content for 9:14 — The First Hour.
   Two games: #1 first-hour triage (malicious attachment),
   #2 hands-on workshop (compromised treasurer email).
   English and French share the same structure. */

const CONTENT = {
  en: {
    ui: {
      brandSubtitle: "The First Hour",
      navHome: "Home",
      navGame1: "Game #1",
      navGame2: "Game #2",
      footer: "Cybersecurity for NGOs — Session 3 · No account · No data stored",
      homeEyebrow: "Cybersecurity for NGOs · Session 3",
      homeTitle: "9:14 — The First Hour",
      homeLede: "An incident just started. You have one hour to spot it, contain it, call the right people and write it down.",
      homeCore: "<strong>Core message:</strong> If in doubt, report it. Speed and a written record matter more than technical expertise.",
      homeNoAccount: "<strong>No account, no data stored.</strong> Everything runs in the browser. Use the QR code on the projected screen to open the player mode.",
      demoLink: "Demo links"
    },
    common: {
      presenter: "Presenter mode",
      player: "Player mode",
      presenterBadge: "Presenter",
      playerBadge: "Player",
      cueLabel: "Presenter cue",
      start: "Start",
      next: "Next minute",
      close: "Close",
      backHome: "Back to home",
      replay: "Replay",
      score: "Score",
      points: "pts",
      good: "Right reflex",
      partial: "Partly right",
      bad: "Costly choice",
      legalTitle: "Legal clocks",
      legalNotice: "GDPR/CNPD: 72 h if personal data is at risk. NIS2: 24 h / 72 h / 1 month only if in scope, to ILR/CSSF via SERIMA. CIRCL: report as soon as possible.",
      fiveTitle: "Five reflexes",
      five: [
        "Spot: an unexpected attachment, a window that flashes, files that rename themselves.",
        "Stop: cut the network. Do not reboot, do not delete, do not pay.",
        "Tell: Director and IT by mobile phone, from a clean device.",
        "Record: time, facts, systems affected, actions. No blame, no passwords.",
        "Escalate: CIRCL for the technique, CNPD within 72 h if personal data."
      ],
      demoTitle: "Demo links",
      demoText: "Open a game directly. Use these URLs to generate the QR codes for the slides.",
      copy: "Copy",
      copied: "Copied",
      simulation: "Simulation"
    },
    g1: {
      label: "Game #1",
      title: "The Malicious Attachment",
      subtitle: "First-Hour Triage — Friday, 16:10, ASBL Solidarité",
      cardNote: "5 decisions · 30 seconds each · 3 live meters",
      introTitle: "Friday, 16:10 — ASBL Solidarité",
      introBody: "An email from the “Ministry of Family Affairs” brings an attachment, <span class=\"mono\">Grant_Audit_Urgent.zip</span>. A volunteer opens it. A terminal window flashes for two seconds and closes. On the shared drive, file names start turning into <span class=\"mono\">.locked</span>.",
      introHowTitle: "How the hour works",
      introHow: [
        "5 decision points, 30 seconds each. The room picks an object on the screen — or votes with the A/B/C/D cards.",
        "Three meters react to the majority choice: beneficiary privacy, grant money, systems online.",
        "Presenter mode for the projected screen; player mode on a phone through the QR code."
      ],
      introNote: "<strong>Zero setup:</strong> no login, no installation, nothing stored. Reload the page to start again.",
      start: "Start the first hour",
      stageOf: "Decision {n} of 5",
      clockTitle: "Room decision",
      timeUp: "Time is up — lock in your choice",
      voteHint: "Lock in your choice.",
      pickHint: "Click the object that matches the room's decision.",
      youPicked: "You picked:",
      meters: [
        {
          id: "privacy",
          label: "Beneficiary privacy"
        },
        {
          id: "grant",
          label: "Grant money"
        },
        {
          id: "systems",
          label: "Systems online"
        }
      ],
      stages: [
        {
          minute: "Minute 02",
          clock: "16:10",
          step: "SPOT",
          ref: "LO1 · spot the signs",
          scene: "ASBL Solidarité, Friday afternoon. An email marked “Ministry of Family Affairs — Grant audit 2026 — URGENT” arrives with an attachment. A volunteer opens it. A terminal window flashes for two seconds and closes. On the shared drive, file names start turning into .locked. The volunteer says: “It is probably a Windows update.”",
          question: "What do you do in the next thirty seconds?",
          cue: "Ask the room first: what are the three signs that this is not a Windows update? Take the majority vote on the cards.",
          options: [
            {
              id: "a",
              label: "Treat it as an incident: tell the volunteer to stop using the laptop, warn the person in charge, and note the time.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 0,
                grant: 0,
                systems: -5
              },
              feedback: "The room spots it at 16:10. Two minutes of the hour are gone, not fifteen. From here the clock works for you.",
              icon: "📞",
              short: "Call the person in charge",
              where: "Desk phone"
            },
            {
              id: "b",
              label: "Nothing new — ask the volunteer to open the zip again, the file may be corrupted.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: -10,
                systems: -25
              },
              feedback: "Every extra click gives the ransomware more files. At 16:14 the finance folder is locked too.",
              icon: "📎",
              short: "Open the zip again",
              where: "The attachment"
            },
            {
              id: "c",
              label: "Close the window and carry on; it can wait until Monday.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -15,
                grant: -15,
                systems: -20
              },
              feedback: "Nothing is contained, nobody is warned. Over the weekend the backups run on top of encrypted files.",
              icon: "✕",
              short: "Close",
              where: "Top right"
            },
            {
              id: "d",
              label: "Reply to the email to check that it really comes from the Ministry.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: -5,
                systems: -15
              },
              feedback: "The reply confirms the sender is fake — and tells the attacker the mailbox is live. Recognition came late.",
              icon: "↩",
              short: "Reply to the sender",
              where: "Mail toolbar"
            }
          ],
          frame: {
            kind: "mail",
            title: "Ministère de la Famille — Grant audit 2026",
            sub: "16:10 · from ministere@famille.gouv.lu · attachment Grant_Audit_Urgent.zip",
            body: "Inbox · 1 unread · the attachment was opened at 16:10 — files are renaming in the background."
          }
        },
        {
          minute: "Minute 05",
          clock: "16:13",
          step: "STOP",
          ref: "LO2 · NIST 800-61: containment",
          scene: "16:13. Three folders on the shared drive now show 0 bytes. A window appears on the volunteer's laptop: “Your documents are encrypted. Send €800 in Bitcoin within 48 hours.” The Director's assistant is about to reboot the machine.",
          question: "How do you stop it from spreading?",
          cue: "Ask: what is the first physical action — and why not a reboot?",
          options: [
            {
              id: "a",
              label: "Cut the network first: Wi-Fi off and network cable out on the infected laptop; the colleague next to it does the same. No restart, no shutdown.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 5
              },
              feedback: "The encryption stops where it is. The machine stays on, so the evidence stays readable for the IT provider and CIRCL.",
              icon: "🔌",
              short: "Cut the network",
              where: "Cable and Wi-Fi"
            },
            {
              id: "b",
              label: "Reboot the laptop — a restart usually clears this kind of problem.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: 0,
                grant: -5,
                systems: -20
              },
              feedback: "The laptop comes back and keeps encrypting. The reboot also wipes the memory traces the IT provider needed.",
              icon: "⏻",
              short: "Restart the laptop",
              where: "Power button"
            },
            {
              id: "c",
              label: "Delete the encrypted files and empty the recycle bin, so the malware has nothing left to lock.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: 0,
                systems: -15
              },
              feedback: "The files are gone, and so is the evidence. Containment means isolating the machine, not erasing it.",
              icon: "🗑",
              short: "Delete the files",
              where: "Recycle bin"
            },
            {
              id: "d",
              label: "Pay the €800 quickly to get the files back before the weekend.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: 0,
                grant: -30,
                systems: -10
              },
              feedback: "Paying proves the NGO pays. In most cases the files stay locked — and the attacker comes back.",
              icon: "₿",
              short: "Pay the €800",
              where: "Ransom page"
            }
          ],
          frame: {
            kind: "ransom",
            title: "Your documents are encrypted",
            sub: "16:13 · 48 hours · €800 in Bitcoin",
            body: "Ransom notice · 48:00:00 remaining · 3 folders locked · 0 bytes."
          }
        },
        {
          minute: "Minute 12",
          clock: "16:20",
          step: "TELL & SECURE",
          ref: "LO2 · NIS2 · clean device",
          scene: "16:20. The locked folder holds the beneficiary records: 250 people, names, addresses, case notes. The volunteer wants to warn the whole team immediately — from the laptop.",
          question: "How do you warn people and secure the accounts?",
          cue: "Ask: which device do you use to change a password — and which one do you never use?",
          options: [
            {
              id: "a",
              label: "Call the Director and the IT provider from a mobile phone, away from the infected laptop. From a clean device, change the shared-drive and mailbox passwords and revoke active sessions.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 5,
                grant: 0,
                systems: 5
              },
              feedback: "Two phone calls, two passwords, one clean device. The attacker loses the session before the night.",
              icon: "📱",
              short: "Call from the mobile",
              where: "Your pocket"
            },
            {
              id: "b",
              label: "Send an internal email from the infected laptop: “Urgent — do not open the Grant_Audit file”.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: 0,
                systems: -10
              },
              feedback: "The warning leaves from a machine that may be watched. Use the phone: the mailbox is part of the incident area.",
              icon: "✉",
              short: "Email from the laptop",
              where: "Compose, infected machine"
            },
            {
              id: "c",
              label: "Wait until the Director is back on Monday to avoid rumours.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -15,
                grant: -10,
                systems: -5
              },
              feedback: "Two days without a decision. The CNPD clock does not wait for Monday.",
              icon: "🗓",
              short: "Wait for Monday",
              where: "The calendar"
            },
            {
              id: "d",
              label: "Ask in the staff WhatsApp group who else opened the file.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: 0,
                systems: -5
              },
              feedback: "One useful question, in a channel that keeps no record and alarms forty people at once.",
              icon: "💬",
              short: "Ask in the staff group",
              where: "WhatsApp"
            }
          ],
          frame: {
            kind: "phone",
            title: "Office — 16:20",
            sub: "The beneficiary folder is locked",
            body: "Signal · 16:20 · battery 62% · 4 recent calls."
          }
        },
        {
          minute: "Minute 25",
          clock: "16:35",
          step: "LOG",
          ref: "LO4 · GDPR Art. 33(5): record of facts",
          scene: "16:35. The Director asks: “What exactly happened, and when?” The volunteer starts typing: “16:10 — Marie opened the zip, she is always careless. Her password is Solidarite2026. Files encrypted, probably 300 people, maybe the Russians.”",
          question: "Which entry goes into the incident log?",
          cue: "Ask: which words would you be comfortable reading out in front of the CNPD? Which would you regret?",
          options: [
            {
              id: "a",
              label: "16:10 — A volunteer opened Grant_Audit_Urgent.zip sent from a fake Ministry address. Files in the shared drive renamed to .locked. 16:13 — Wi-Fi and network cable disconnected on the laptop; IT provider called. Scope and number of records: being verified.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 5,
                grant: 0,
                systems: 0
              },
              feedback: "Times, facts, actions, and an honest “being verified”. This row will still make sense in six months.",
              icon: "📋",
              short: "Factual entry",
              where: "Times and facts",
              preview: "16:10 fake Ministry attachment, files renamed .locked; 16:13 network cut; scope being verified."
            },
            {
              id: "b",
              label: "The volunteer's draft: blame, a password and speculation about who did it.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: 0,
                systems: 0
              },
              feedback: "A password in the log is a new incident. Blame and speculation make the record unusable — and readable by anyone who asks for it.",
              icon: "📝",
              short: "The volunteer's draft",
              where: "Blame and password",
              preview: "Marie is careless, her password is…, probably 300 people, maybe the Russians."
            },
            {
              id: "c",
              label: "“An incident occurred this afternoon. The IT provider is working on it. More details later.”",
              points: 10,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 0
              },
              feedback: "True but empty: no time, no facts, no affected systems. A log you cannot use to decide or to notify.",
              icon: "📄",
              short: "One-line summary",
              where: "Vague",
              preview: "An incident occurred this afternoon; more details later."
            },
            {
              id: "d",
              label: "“Ransomware attack at 16:10. 250 beneficiaries affected. The volunteer's account was hacked.”",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 0
              },
              feedback: "Three assertions, none verified. In a log, “we do not know yet” is stronger than a confident guess.",
              icon: "⚠",
              short: "Confident entry",
              where: "Unverified",
              preview: "250 beneficiaries affected; the volunteer's account was hacked."
            }
          ],
          frame: {
            kind: "log",
            title: "Incident log — what happened, and when?",
            sub: "16:35 · the Director is waiting",
            body: "Incident log · 4 drafts · the Director wants one row by 16:40."
          }
        },
        {
          minute: "Minute 45",
          clock: "16:55",
          step: "ESCALATE",
          ref: "LO3 · GDPR Art. 33 · CIRCL",
          scene: "16:55. The last backup is from Wednesday. The locked folder held the personal records of 250 vulnerable beneficiaries: names, addresses, social-security numbers, case notes. The Director asks: “Who do we call — and what do we tell the families?”",
          question: "What is the right escalation in the next hour?",
          cue: "Ask: who outside the NGO must hear about this before Monday? In what order?",
          options: [
            {
              id: "a",
              label: "Call CIRCL (+352 247 88444) for technical ransomware support. Open the 72-hour CNPD breach assessment with the facts we have. Publish a factual holding statement: what we know, what we do not know, what we are doing, when we update.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 10,
                grant: 5,
                systems: 5
              },
              feedback: "Technical help, the legal clock started, one honest voice. Three calls that turn a panic into a case.",
              icon: "📞",
              short: "CIRCL + CNPD + statement",
              where: "Three calls, one voice"
            },
            {
              id: "b",
              label: "Call the CNPD only, and wait for the police to tell us what to do.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: -5,
                systems: 0
              },
              feedback: "The notification is on its way, but nobody is fighting the encryption. CIRCL exists for exactly this hour.",
              icon: "🏛",
              short: "CNPD only",
              where: "Wait for the police"
            },
            {
              id: "c",
              label: "Tell the families it was a technical problem and that no data was taken.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -20,
                grant: -10,
                systems: 0
              },
              feedback: "A reassuring sentence that will be quoted back to you. Families forgive an incident; they do not forgive a lie.",
              icon: "💬",
              short: "Reassure the families",
              where: "“Technical problem”"
            },
            {
              id: "d",
              label: "Send a press release to the local newspaper before informing the CNPD.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -10,
                grant: 0,
                systems: 0
              },
              feedback: "The story is out before the facts. The CNPD and the families learn it from the press.",
              icon: "📰",
              short: "Press release first",
              where: "Local newspaper"
            }
          ],
          frame: {
            kind: "board",
            title: "Who do we call before Monday?",
            sub: "16:55 · 250 beneficiaries · last backup on Wednesday",
            body: "Escalation board · CIRCL · CNPD · Bank · Police · Press."
          }
        }
      ],
      debrief: {
        title: "The hour is over",
        lede: "Here is what the room protected — and what it cost.",
        scoreLabel: "Trust & safety",
        pathTitle: "Your decisions",
        keyTitle: "What the hour required",
        keyNote: "Each line is the reflex that keeps the three meters up. A wrong choice is not a failure: it is the consequence the room needed to see.",
        replay: "Replay the hour"
      }
    },
    g2: {
      label: "Game #2",
      title: "The Compromised Treasurer Email",
      subtitle: "Hands-On Incident Log & Escalation Workshop",
      cardNote: "3 tasks on paper · 8 min work + 4 min review",
      lede: "09:20, Tuesday. You are at the admin desk. The treasurer's mailbox has just sent an urgent transfer request — and she says she never wrote it. Eight minutes on paper, four minutes of review.",
      briefTitle: "Scenario brief",
      brief: "At 09:15 on Tuesday, your NGO's admin volunteer notices that at 08:50 an email was sent from the Treasurer's NGO mailbox to the accounting volunteer, instructing an urgent €4,200 bank transfer to a new IBAN and attaching a spreadsheet of 180 monthly donors (names, emails, home addresses, IBANs). When called on her mobile at 09:18, the Treasurer confirms she never sent that email — and remembers logging into a strange Microsoft 365 page yesterday afternoon.",
      howTitle: "How the workshop works",
      how: [
        "This is a desk, not a form: click the objects to gather the facts.",
        "Write on your printed worksheet. The three tasks are on paper, not on screen.",
        "Reveal the model answers only after your team has written its own."
      ],
      introNote: "<strong>No login, nothing typed, nothing stored.</strong> The desk only gives you the facts; the log, the contacts and the statement are written by hand.",
      start: "Open the desk",
      deskHint: "Click the objects on the desk. Gather the facts before you write.",
      cues: {
        intro: "Give 8 minutes of work, then 4 minutes of review. Project the desk; the teams write on paper.",
        a: "Ask two tables to read their row aloud. Compare with the model: times, facts, no blame, no password.",
        b: "Ask why each contact, not just who. Insist on CIRCL's number and the CNPD 72-hour clock.",
        c: "Ask: which sentence would you not want to read in the newspaper? Then write it better."
      },
      objects: {
        mail: "Mailbox",
        signin: "IT alert",
        bank: "Bank",
        phone: "Phone",
        worksheet: "Worksheet",
        note: "Sticky note"
      },
      hud: {
        brief: "Scenario brief",
        taskA: "Task A · Log row",
        taskB: "Task B · Contacts",
        taskC: "Task C · Statement",
        debrief: "Debrief & answer key",
        done: "done"
      },
      mail: {
        appTitle: "Mail",
        appSub: "compta@asbl-solidarite.lu",
        search: "Search",
        rows: [
          {
            id: "fraud",
            initials: "TS",
            from: "Trésorerie — ASBL Solidarité",
            subject: "URGENT — new IBAN — €4,200 before 11:00",
            preview: "Please prepare the transfer today, the board validated the change…",
            time: "08:50",
            unread: true
          },
          {
            id: "news",
            initials: "NL",
            from: "NGO newsletter",
            subject: "Newsletter — November",
            preview: "Our monthly update…",
            time: "08:02"
          },
          {
            id: "jane",
            initials: "JD",
            from: "Jane Doe",
            subject: "Re: beneficiary list",
            preview: "Thanks, I will send the file…",
            time: "Yesterday"
          }
        ],
        detail: {
          fromName: "Trésorerie — ASBL Solidarité",
          fromAddr: "tresorerie@asbl-solidarite.lu",
          replyTo: "tresorerie.asbl@secure-mail.lu",
          to: "compta@asbl-solidarite.lu",
          subject: "URGENT — new IBAN — €4,200 before 11:00",
          time: "Tuesday 08:50",
          auth: "SPF: softfail · DKIM: none · Received from: 51.15.74.12",
          body: [
            "Hello,",
            "Please prepare an urgent transfer of €4,200 to the new account below, before 11:00 today. The board approved the change of bank yesterday.",
            "Do not phone the treasurer, she is in meetings all morning.",
            "IBAN: LU00 0000 0000 0000 0000 — BIC: XXXXXX",
            "I attach the donor list so you can check the reference."
          ],
          attachment: "donors_2026.xlsx",
          attachmentMeta: "180 rows",
          replyNote: "The Reply-To address is not the NGO domain. A reply would go to the attacker, not to the treasurer."
        },
        attachment: {
          title: "donors_2026.xlsx",
          meta: "180 rows · columns: name, email, home address, IBAN",
          headers: [
            "Name",
            "Email",
            "Home address",
            "IBAN"
          ],
          rows: [
            [
              "A. Weber",
              "a.weber@example.lu",
              "12 rue de la Gare, Esch",
              "LU12 … 4471"
            ],
            [
              "M. Hoffmann",
              "m.hoffmann@example.lu",
              "4 avenue Pasteur, Differdange",
              "LU29 … 8820"
            ],
            [
              "S. Pereira",
              "s.pereira@example.lu",
              "31 rue Principale, Dudelange",
              "LU76 … 1093"
            ]
          ],
          note: "This file has just left the NGO inside an email addressed by an attacker. It is the personal data at stake in the 72-hour CNPD assessment.",
          close: "Close"
        }
      },
      signin: {
        title: "Microsoft 365 — sign-in activity",
        sub: "treasurer@asbl-solidarite.lu",
        rows: [
          {
            when: "Yesterday 14:32",
            what: "Unfamiliar sign-in — Chrome on Windows, Lyon (FR), IP 51.15.74.12",
            status: "Succeeded",
            tone: "bad"
          },
          {
            when: "Yesterday 14:36",
            what: "New inbox rule: forward all mail to t.resorerie@secure-mail.lu",
            status: "Created",
            tone: "bad"
          },
          {
            when: "Yesterday 14:41",
            what: "Mailbox rule: move messages containing “invoice” or “IBAN” to Archive",
            status: "Created",
            tone: "bad"
          },
          {
            when: "Today 08:50",
            what: "Sent: compta@asbl-solidarite.lu — “URGENT — new IBAN”",
            status: "Sent",
            tone: "warn"
          },
          {
            when: "Last week",
            what: "Sign-in — Chrome on Windows, Luxembourg (LU)",
            status: "Succeeded",
            tone: "good"
          }
        ],
        note: "The treasurer was in Luxembourg yesterday afternoon. These three lines are the account takeover — and the reason Task B starts with the M365 admin."
      },
      bank: {
        appTitle: "Banking",
        appSub: "NGO main account",
        balanceLabel: "Balance",
        balance: "€18,640.00",
        pendingLabel: "Pending transfer",
        amount: "−€4,200.00",
        iban: "LU00 0000 0000 0000 0000",
        statusLabel: "Status",
        status: "Awaiting second signature — scheduled 11:00",
        warning: "You did not authorise this payment. Nothing has left the account yet: the first hour is still open.",
        fraudLabel: "Fraud desk",
        fraud: "Block or recall the transfer, then file the report with the Grand Ducal Police."
      },
      phone: {
        title: "Calls",
        sub: "Today",
        calls: [
          {
            who: "Treasurer",
            when: "09:18 · 3 min 12",
            text: "“I never sent that email. I remember a Microsoft 365 page that looked odd yesterday afternoon — I typed my password, then it asked for it again.”"
          },
          {
            who: "Bank — accounting volunteer",
            when: "09:22 · 1 min 06",
            text: "“The transfer is pending, it needs a second signature. I have not validated it.”"
          },
          {
            who: "IT provider",
            when: "not called yet",
            text: "The Microsoft 365 admin can reset the password and revoke the sessions."
          }
        ],
        hint: "Who must be called in the first hour — and why — is Task B on your worksheet."
      },
      sticky: {
        title: "Sticky note",
        timeline: [
          [
            "08:50",
            "Email from the treasurer's mailbox — €4,200, new IBAN, 180 donors attached."
          ],
          [
            "09:15",
            "Admin volunteer notices it."
          ],
          [
            "09:18",
            "Treasurer, by phone: never sent it; odd Microsoft 365 page yesterday."
          ],
          [
            "09:20",
            "You are here. The transfer is still pending."
          ],
          [
            "11:00",
            "The transfer executes if nobody stops it."
          ]
        ],
        remark: "Two hours. One written row. Four phone calls."
      },
      tasks: {
        a: {
          tab: "Task A · Log row",
          title: "Write the incident log row",
          intro: "On the back of your sheet, fill the six columns. Facts only: what you saw, what you did, and what you still do not know.",
          columns: [
            {
              label: "Time",
              hint: "Detected and reported"
            },
            {
              label: "Observed facts",
              hint: "What was seen, by whom"
            },
            {
              label: "Systems / data affected",
              hint: "Mailbox, bank, donor list"
            },
            {
              label: "First-hour actions",
              hint: "STOP / TELL / SECURE"
            },
            {
              label: "Who was informed",
              hint: "Internal and external"
            },
            {
              label: "Next step & owner",
              hint: "What, who, by when"
            }
          ],
          modelTitle: "Model row",
          model: [
            "08:50 (noticed 09:15)",
            "Email sent from the treasurer's mailbox to the accounting volunteer: urgent €4,200 transfer to a new IBAN; attachment donors_2026.xlsx (180 rows). Treasurer confirms by phone at 09:18 that she never sent it; she logged into an unusual Microsoft 365 page the day before.",
            "NGO mailbox (Microsoft 365); bank account with a €4,200 payment pending; donor list: 180 names, emails, home addresses, IBANs.",
            "STOP: the payment was not validated. TELL: Director and IT provider at 09:22. SECURE: password reset and sessions revoked from a clean device; inbox forwarding rule checked.",
            "Director, IT / M365 admin, bank fraud desk, Grand Ducal Police, CIRCL; CNPD assessment opened.",
            "Confirm the transfer is cancelled at the bank (accounting, today 12:00). Decide the CNPD notification within 72 h (Director + DPO, Thursday)."
          ],
          reveal: "Reveal the model row",
          hide: "Hide the model row"
        },
        b: {
          tab: "Task B · Contacts",
          title: "Select and justify the escalation contacts",
          intro: "Tick the contacts that must be reached in the first hour, and be ready to say why. Then check your selection.",
          check: "Check my selection",
          reset: "Reset",
          required: "Required in the first hour",
          later: "Later, once facts are verified",
          notNow: "Not in the first hour",
          picked: "{n} ticked",
          summaryAll: "<strong>All four required contacts are ticked.</strong> Now check the order: M365 admin and bank first, because they can still stop the damage.",
          summaryMissed: "<strong>{n} required contact(s) still missing.</strong> A ticked box is not a call: the first hour is about who is on the phone before 11:00.",
          summaryExtra: "<strong>{n} box(es) should wait.</strong> They are not wrong people — they are the wrong hour. One honest voice, after the facts.",
          whyLabel: "Why"
        },
        c: {
          tab: "Task C · Statement",
          title: "Complete the donor holding statement",
          intro: "Fill in the four blanks so the NGO speaks with one honest voice. Same facts for the donors, the board and the press.",
          blanks: [
            {
              label: "1 · What we know — date, time, facts",
              model: "On Tuesday 17 November at 08:50, an email was sent from our treasurer's mailbox asking for an urgent €4,200 transfer to a new bank account. Our treasurer did not write it."
            },
            {
              label: "2 · What we have done",
              model: "We have blocked the transfer with our bank, reset the mailbox password from a clean device, closed the intruder's sessions and reported the incident to the police and to CIRCL."
            },
            {
              label: "3 · What may be affected",
              model: "The mailbox also contained a spreadsheet with the names, email addresses, home addresses and IBANs of 180 monthly donors."
            },
            {
              label: "4 · What happens next, and when we update",
              model: "We are assessing with the CNPD whether a data-breach notification is required. We will write to every donor and publish an update by Thursday 19 November at 17:00."
            }
          ],
          reveal: "Reveal the model statement",
          hide: "Hide the model statement",
          note: "Four blanks, four facts. No “technical problem”, no “no data was taken” unless it is verified."
        }
      },
      contacts: [
        {
          id: "it",
          name: "IT / Microsoft 365 admin",
          role: "Internal or provider",
          need: "yes",
          why: "Reset the treasurer's password from a clean device, revoke the sessions, check the inbox forwarding rules, enforce MFA."
        },
        {
          id: "bank",
          name: "Bank fraud desk + Grand Ducal Police",
          role: "Block and report",
          need: "yes",
          why: "Block or recall the €4,200 before 11:00, then file the fraud report with the police."
        },
        {
          id: "circl",
          name: "CIRCL — +352 247 88444",
          role: "National incident response",
          need: "yes",
          why: "Technical advice on the business-email compromise and the account takeover. Free, confidential, for exactly this hour."
        },
        {
          id: "cnpd",
          name: "CNPD assessment",
          role: "Data protection",
          need: "yes",
          why: "180 donors' names, addresses and IBANs were exposed inside the compromised mailbox: assess the 72-hour GDPR Art. 33 notification."
        },
        {
          id: "ministry",
          name: "Ministry of Family Affairs",
          role: "Not involved",
          need: "no",
          why: "Nothing points to the Ministry. A sender name is borrowed in seconds."
        },
        {
          id: "donors",
          name: "The 180 donors",
          role: "Later",
          need: "later",
          why: "Yes — after the facts are verified and the CNPD assessment opened. One honest voice, not three versions."
        },
        {
          id: "press",
          name: "The local press",
          role: "Later",
          need: "no",
          why: "Not before the facts and the families. A press release is not an incident log."
        },
        {
          id: "adviser",
          name: "The bank's account adviser",
          role: "Wrong desk",
          need: "no",
          why: "The adviser sells products. The fraud desk stops payments."
        },
        {
          id: "lawyer",
          name: "The treasurer's personal lawyer",
          role: "Not now",
          need: "no",
          why: "The incident is the NGO's. Call the NGO's legal adviser or DPO, not the treasurer's lawyer."
        }
      ],
      debrief: {
        title: "Debrief & answer key",
        lede: "Three tasks, four contacts, one voice. Compare with your paper sheet — then decide what goes on the A5 cheat sheet.",
        tasksTitle: "The three tasks",
        contactsTitle: "The four calls of the first hour",
        statementTitle: "The statement, in one voice",
        orderTitle: "In this order",
        order: [
          "09:20 — IT / M365 admin: password reset and sessions revoked from a clean device.",
          "09:25 — Bank fraud desk: block the €4,200; police report next.",
          "09:35 — CIRCL: technical advice on the takeover and the forwarding rule.",
          "10:00 — CNPD assessment opened; the 72-hour clock is documented.",
          "Before 17:00 — one holding statement to the donors, same facts for everyone."
        ],
        takeawaysTitle: "What goes on the A5",
        takeaways: [
          "The first hour is a phone hour, not a typing hour.",
          "A password change from an infected device is not a password change.",
          "The log holds times and facts — never a password, never a name to blame.",
          "CIRCL +352 247 88444 for the technique; CNPD within 72 h for the data.",
          "One statement, four blanks: what we know, what we did, who is affected, when we update."
        ],
        done: "Task done",
        todo: "To write",
        restart: "Reset the desk",
        close: "Close"
      },
      wall: {
        title: "Today",
        lines: [
          "08:50 — treasurer's mail",
          "09:18 — treasurer called"
        ],
        alert: "11:00 — €4,200 transfer"
      },
      badges: {
        mail: "1",
        signin: "3",
        bank: "€4,200"
      },
      laptopBar: "poste-compta — 09:20",
      subs: {
        worksheet: "Write by hand",
        phone: "09:18 · treasurer"
      },
      poster: "“Write the facts, not the blame.”",
      laptopLabel: "Laptop"
    }
  },
  fr: {
    ui: {
      brandSubtitle: "La première heure",
      navHome: "Accueil",
      navGame1: "Game #1",
      navGame2: "Game #2",
      footer: "Cybersécurité pour les ONG — Session 3 · Sans compte · Aucune donnée stockée",
      homeEyebrow: "Cybersécurité pour les ONG · Session 3",
      homeTitle: "9:14 — La première heure",
      homeLede: "Un incident vient de commencer. Vous avez une heure pour le repérer, le contenir, appeler les bonnes personnes et l'écrire.",
      homeCore: "<strong>Message clé :</strong> En cas de doute, signalez. La rapidité et une trace écrite comptent plus que l'expertise technique.",
      homeNoAccount: "<strong>Sans compte, aucune donnée stockée.</strong> Tout se passe dans le navigateur. Scannez le QR code de l'écran projeté pour ouvrir le mode joueur.",
      demoLink: "Liens de démo"
    },
    common: {
      presenter: "Mode présentateur",
      player: "Mode joueur",
      presenterBadge: "Présentateur",
      playerBadge: "Joueur",
      cueLabel: "Repère présentateur",
      start: "Commencer",
      next: "Minute suivante",
      close: "Fermer",
      backHome: "Retour à l'accueil",
      replay: "Rejouer",
      score: "Score",
      points: "pts",
      good: "Bon réflexe",
      partial: "En partie juste",
      bad: "Choix coûteux",
      legalTitle: "Délais légaux",
      legalNotice: "RGPD/CNPD : 72 h si des données personnelles sont en risque. NIS2 : 24 h / 72 h / 1 mois uniquement si concerné, à l'ILR/CSSF via SERIMA. CIRCL : signaler dès que possible.",
      fiveTitle: "Cinq réflexes",
      five: [
        "Repérer : une pièce jointe inattendue, une fenêtre qui clignote, des fichiers qui se renomment.",
        "Arrêter : couper le réseau. Ne pas redémarrer, ne pas supprimer, ne pas payer.",
        "Alerter : direction et informatique par téléphone mobile, depuis un appareil sain.",
        "Consigner : heure, faits, systèmes touchés, actions. Pas de reproche, pas de mot de passe.",
        "Escalader : CIRCL pour la technique, CNPD sous 72 h si données personnelles."
      ],
      demoTitle: "Liens de démo",
      demoText: "Ouvrez un jeu directement. Ces URL servent à générer les QR codes des slides.",
      copy: "Copier",
      copied: "Copié",
      simulation: "Simulation"
    },
    g1: {
      label: "Game #1",
      title: "La pièce jointe malveillante",
      subtitle: "Triage de la première heure — vendredi, 16:10, ASBL Solidarité",
      cardNote: "5 décisions · 30 secondes chacune · 3 jauges en direct",
      introTitle: "Vendredi, 16:10 — ASBL Solidarité",
      introBody: "Un courriel du « Ministère de la Famille » apporte une pièce jointe, <span class=\"mono\">Grant_Audit_Urgent.zip</span>. Une bénévole l'ouvre. Une fenêtre de terminal clignote deux secondes puis se ferme. Sur le lecteur partagé, les noms de fichiers commencent à devenir <span class=\"mono\">.locked</span>.",
      introHowTitle: "Comment se déroule l'heure",
      introHow: [
        "5 points de décision, 30 secondes chacun. La salle choisit un objet à l'écran — ou vote avec les cartes A/B/C/D.",
        "Trois jauges réagissent au choix majoritaire : vie privée des bénéficiaires, argent des subventions, systèmes en ligne.",
        "Mode présentateur pour l'écran projeté ; mode joueur sur téléphone via le QR code."
      ],
      introNote: "<strong>Zéro préparation :</strong> pas de compte, pas d'installation, rien de stocké. Rechargez la page pour recommencer.",
      start: "Commencer la première heure",
      stageOf: "Décision {n} sur 5",
      clockTitle: "Décision de la salle",
      timeUp: "Temps écoulé — verrouillez votre choix",
      voteHint: "Verrouillez votre choix.",
      pickHint: "Cliquez sur l'objet qui correspond à la décision de la salle.",
      youPicked: "Votre choix :",
      meters: [
        {
          id: "privacy",
          label: "Vie privée des bénéficiaires"
        },
        {
          id: "grant",
          label: "Argent des subventions"
        },
        {
          id: "systems",
          label: "Systèmes en ligne"
        }
      ],
      stages: [
        {
          minute: "Minute 02",
          clock: "16:10",
          step: "REPÉRER",
          ref: "LO1 · repérer les signes",
          scene: "ASBL Solidarité, vendredi après-midi. Un courriel marqué « Ministère de la Famille — audit des subventions 2026 — URGENT » arrive avec une pièce jointe. Une bénévole l'ouvre. Une fenêtre de terminal clignote deux secondes et se ferme. Sur le lecteur partagé, les noms de fichiers deviennent .locked. La bénévole dit : « C'est sûrement une mise à jour Windows. »",
          question: "Que faites-vous dans les trente secondes ?",
          cue: "Demandez d'abord à la salle : quels sont les trois signes que ce n'est pas une mise à jour Windows ? Prenez le vote majoritaire.",
          options: [
            {
              id: "a",
              label: "Traiter cela comme un incident : dire à la bénévole de ne plus toucher l'ordinateur, prévenir la personne responsable, noter l'heure.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 0,
                grant: 0,
                systems: -5
              },
              feedback: "La salle repère à 16:10. Deux minutes de l'heure sont parties, pas quinze. À partir d'ici, l'horloge travaille pour vous.",
              icon: "📞",
              short: "Appeler la responsable",
              where: "Téléphone du bureau"
            },
            {
              id: "b",
              label: "Rien de neuf — demander à la bénévole de rouvrir le zip, le fichier est peut-être corrompu.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: -10,
                systems: -25
              },
              feedback: "Chaque clic supplémentaire donne plus de fichiers au rançongiciel. À 16:14, le dossier finances est verrouillé aussi.",
              icon: "📎",
              short: "Rouvrir le zip",
              where: "La pièce jointe"
            },
            {
              id: "c",
              label: "Fermer la fenêtre et continuer ; on verra lundi.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -15,
                grant: -15,
                systems: -20
              },
              feedback: "Rien n'est contenu, personne n'est prévenu. Pendant le week-end, les sauvegardes s'écrasent sur des fichiers chiffrés.",
              icon: "✕",
              short: "Fermer",
              where: "En haut à droite"
            },
            {
              id: "d",
              label: "Répondre au courriel pour vérifier qu'il vient bien du Ministère.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: -5,
                systems: -15
              },
              feedback: "La réponse confirme que l'expéditeur est faux — et prévient l'attaquant que la boîte est active. Le repérage arrive trop tard.",
              icon: "↩",
              short: "Répondre à l'expéditeur",
              where: "Barre d'outils"
            }
          ],
          frame: {
            kind: "mail",
            title: "Ministère de la Famille — audit des subventions 2026",
            sub: "16:10 · de ministere@famille.gouv.lu · pièce jointe Grant_Audit_Urgent.zip",
            body: "Boîte de réception · 1 non lu · la pièce jointe a été ouverte à 16:10 — les fichiers se renomment en arrière-plan."
          }
        },
        {
          minute: "Minute 05",
          clock: "16:13",
          step: "ARRÊTER",
          ref: "LO2 · NIST 800-61 : confinement",
          scene: "16:13. Trois dossiers du lecteur partagé affichent 0 octet. Une fenêtre apparaît sur l'ordinateur de la bénévole : « Vos documents sont chiffrés. Envoyez 800 € en Bitcoin sous 48 heures. » L'assistante de la direction s'apprête à redémarrer la machine.",
          question: "Comment empêchez-vous la propagation ?",
          cue: "Demandez : quel est le premier geste physique — et pourquoi pas un redémarrage ?",
          options: [
            {
              id: "a",
              label: "Couper d'abord le réseau : Wi-Fi éteint et câble réseau retiré sur l'ordinateur infecté ; le collègue d'à côté fait pareil. Ni redémarrage, ni extinction.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 5
              },
              feedback: "Le chiffrement s'arrête là où il est. La machine reste allumée : les traces restent lisibles pour le prestataire et CIRCL.",
              icon: "🔌",
              short: "Couper le réseau",
              where: "Câble et Wi-Fi"
            },
            {
              id: "b",
              label: "Redémarrer l'ordinateur — un redémarrage règle en général ce genre de problème.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: 0,
                grant: -5,
                systems: -20
              },
              feedback: "L'ordinateur revient et continue de chiffrer. Le redémarrage efface aussi les traces mémoire dont le prestataire avait besoin.",
              icon: "⏻",
              short: "Redémarrer l'ordinateur",
              where: "Bouton power"
            },
            {
              id: "c",
              label: "Supprimer les fichiers chiffrés et vider la corbeille, pour que le logiciel n'ait plus rien à verrouiller.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: 0,
                systems: -15
              },
              feedback: "Les fichiers disparaissent, et les preuves avec. Confiner, c'est isoler la machine, pas l'effacer.",
              icon: "🗑",
              short: "Supprimer les fichiers",
              where: "Corbeille"
            },
            {
              id: "d",
              label: "Payer les 800 € rapidement pour récupérer les fichiers avant le week-end.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: 0,
                grant: -30,
                systems: -10
              },
              feedback: "Payer prouve que l'ONG paie. Dans la plupart des cas les fichiers restent verrouillés — et l'attaquant revient.",
              icon: "₿",
              short: "Payer les 800 €",
              where: "Page de rançon"
            }
          ],
          frame: {
            kind: "ransom",
            title: "Vos documents sont chiffrés",
            sub: "16:13 · 48 heures · 800 € en Bitcoin",
            body: "Note de rançon · 48:00:00 restantes · 3 dossiers verrouillés · 0 octet."
          }
        },
        {
          minute: "Minute 12",
          clock: "16:20",
          step: "ALERTER & SÉCURISER",
          ref: "LO2 · NIS2 · appareil sain",
          scene: "16:20. Le dossier verrouillé contient les dossiers des bénéficiaires : 250 personnes, noms, adresses, notes de suivi. La bénévole veut prévenir toute l'équipe immédiatement — depuis l'ordinateur.",
          question: "Comment prévenez-vous les gens et sécurisez-vous les comptes ?",
          cue: "Demandez : sur quel appareil changez-vous un mot de passe — et lequel n'utilisez-vous jamais ?",
          options: [
            {
              id: "a",
              label: "Appeler la direction et le prestataire informatique depuis un téléphone mobile, loin de l'ordinateur infecté. Depuis un appareil sain, changer les mots de passe du lecteur partagé et de la boîte mail, et révoquer les sessions actives.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 5,
                grant: 0,
                systems: 5
              },
              feedback: "Deux appels, deux mots de passe, un appareil sain. L'attaquant perd la session avant la nuit.",
              icon: "📱",
              short: "Appeler depuis le mobile",
              where: "Dans votre poche"
            },
            {
              id: "b",
              label: "Envoyer un courriel interne depuis l'ordinateur infecté : « Urgent — n'ouvrez pas le fichier Grant_Audit ».",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: 0,
                systems: -10
              },
              feedback: "L'alerte part d'une machine peut-être surveillée. Utilisez le téléphone : la boîte mail fait partie de la zone d'incident.",
              icon: "✉",
              short: "Écrire depuis l'ordinateur",
              where: "Boîte mail infectée"
            },
            {
              id: "c",
              label: "Attendre le retour de la direction lundi pour éviter les rumeurs.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -15,
                grant: -10,
                systems: -5
              },
              feedback: "Deux jours sans décision. L'horloge CNPD n'attend pas lundi.",
              icon: "🗓",
              short: "Attendre lundi",
              where: "Le calendrier"
            },
            {
              id: "d",
              label: "Demander dans le groupe WhatsApp du personnel qui a ouvert le fichier.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -5,
                grant: 0,
                systems: -5
              },
              feedback: "Une question utile, dans un canal qui ne garde aucune trace et alerte quarante personnes d'un coup.",
              icon: "💬",
              short: "Demander dans le groupe",
              where: "WhatsApp du personnel"
            }
          ],
          frame: {
            kind: "phone",
            title: "Bureau — 16:20",
            sub: "Le dossier des bénéficiaires est verrouillé",
            body: "Réseau · 16:20 · batterie 62 % · 4 appels récents."
          }
        },
        {
          minute: "Minute 25",
          clock: "16:35",
          step: "CONSIGNER",
          ref: "LO4 · RGPD art. 33(5) : relevé des faits",
          scene: "16:35. La direction demande : « Que s'est-il passé exactement, et quand ? » La bénévole commence à taper : « 16:10 — Marie a ouvert le zip, elle est toujours négligente. Son mot de passe est Solidarite2026. Fichiers chiffrés, probablement 300 personnes, peut-être les Russes. »",
          question: "Quelle entrée va dans le journal d'incident ?",
          cue: "Demandez : quels mots seriez-vous à l'aise de lire devant la CNPD ? Lesquels regretteriez-vous ?",
          options: [
            {
              id: "a",
              label: "16:10 — Une bénévole a ouvert Grant_Audit_Urgent.zip envoyé depuis une fausse adresse du Ministère. Fichiers du lecteur partagé renommés en .locked. 16:13 — Wi-Fi et câble réseau déconnectés sur l'ordinateur ; prestataire appelé. Périmètre et nombre de dossiers : en cours de vérification.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 5,
                grant: 0,
                systems: 0
              },
              feedback: "Des heures, des faits, des actions et un honnête « en cours de vérification ». Cette ligne sera encore lisible dans six mois.",
              icon: "📋",
              short: "L'entrée factuelle",
              where: "Heures et faits",
              preview: "16:10 fausse pièce jointe du Ministère, fichiers en .locked ; 16:13 réseau coupé ; périmètre en vérification."
            },
            {
              id: "b",
              label: "Le brouillon de la bénévole : un reproche, un mot de passe et des suppositions.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -10,
                grant: 0,
                systems: 0
              },
              feedback: "Un mot de passe dans le journal, c'est un nouvel incident. Le reproche et les suppositions rendent le relevé inutilisable — et lisible par quiconque le demande.",
              icon: "📝",
              short: "Le brouillon de la bénévole",
              where: "Reproche et mot de passe",
              preview: "Marie est négligente, son mot de passe est…, probablement 300 personnes, peut-être les Russes."
            },
            {
              id: "c",
              label: "« Un incident a eu lieu cet après-midi. Le prestataire informatique travaille dessus. Plus de détails plus tard. »",
              points: 10,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 0
              },
              feedback: "Vrai mais vide : pas d'heure, pas de faits, pas de systèmes touchés. Un journal inutilisable pour décider ou notifier.",
              icon: "📄",
              short: "Résumé d'une ligne",
              where: "Vague",
              preview: "Un incident a eu lieu cet après-midi ; plus de détails plus tard."
            },
            {
              id: "d",
              label: "« Attaque par rançongiciel à 16:10. 250 bénéficiaires touchés. Le compte de la bénévole a été piraté. »",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: 0,
                systems: 0
              },
              feedback: "Trois affirmations, aucune vérifiée. Dans un journal, « nous ne savons pas encore » vaut mieux qu'une supposition assurée.",
              icon: "⚠",
              short: "L'entrée assurée",
              where: "Non vérifiée",
              preview: "250 bénéficiaires touchés ; le compte de la bénévole a été piraté."
            }
          ],
          frame: {
            kind: "log",
            title: "Journal d'incident — que s'est-il passé, et quand ?",
            sub: "16:35 · la direction attend",
            body: "Journal d’incident · 4 brouillons · la direction veut une ligne avant 16:40."
          }
        },
        {
          minute: "Minute 45",
          clock: "16:55",
          step: "ESCALADER",
          ref: "LO3 · RGPD art. 33 · CIRCL",
          scene: "16:55. La dernière sauvegarde date de mercredi. Le dossier verrouillé contenait les données personnelles de 250 bénéficiaires vulnérables : noms, adresses, numéros de sécurité sociale, notes de suivi. La direction demande : « Qui appelle-t-on — et que dit-on aux familles ? »",
          question: "Quelle est la bonne escalade dans l'heure ?",
          cue: "Demandez : qui, en dehors de l'ONG, doit être au courant avant lundi ? Dans quel ordre ?",
          options: [
            {
              id: "a",
              label: "Appeler CIRCL (+352 247 88444) pour l'appui technique rançongiciel. Ouvrir l'évaluation de notification CNPD sous 72 h avec les faits dont nous disposons. Publier un communiqué factuel : ce que nous savons, ce que nous ignorons, ce que nous faisons, quand nous ferons un point.",
              points: 20,
              verdict: "good",
              impact: {
                privacy: 10,
                grant: 5,
                systems: 5
              },
              feedback: "L'aide technique, l'horloge légale lancée, une seule voix honnête. Trois appels qui transforment une panique en dossier.",
              icon: "📞",
              short: "CIRCL + CNPD + communiqué",
              where: "Trois appels, une voix"
            },
            {
              id: "b",
              label: "Appeler seulement la CNPD et attendre que la police nous dise quoi faire.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: 0,
                grant: -5,
                systems: 0
              },
              feedback: "La notification est lancée, mais personne ne combat le chiffrement. CIRCL existe exactement pour cette heure-là.",
              icon: "🏛",
              short: "CNPD seulement",
              where: "Attendre la police"
            },
            {
              id: "c",
              label: "Dire aux familles que c'était un problème technique et qu'aucune donnée n'a été prise.",
              points: 0,
              verdict: "bad",
              impact: {
                privacy: -20,
                grant: -10,
                systems: 0
              },
              feedback: "Une phrase rassurante qu'on vous citera. Les familles pardonnent un incident ; elles ne pardonnent pas un mensonge.",
              icon: "💬",
              short: "Rassurer les familles",
              where: "« Problème technique »"
            },
            {
              id: "d",
              label: "Envoyer un communiqué au journal local avant d'informer la CNPD.",
              points: 5,
              verdict: "partial",
              impact: {
                privacy: -10,
                grant: 0,
                systems: 0
              },
              feedback: "L'histoire sort avant les faits. La CNPD et les familles l'apprennent par la presse.",
              icon: "📰",
              short: "Communiqué de presse d'abord",
              where: "Journal local"
            }
          ],
          frame: {
            kind: "board",
            title: "Qui appelle-t-on avant lundi ?",
            sub: "16:55 · 250 bénéficiaires · dernière sauvegarde mercredi",
            body: "Tableau d’escalade · CIRCL · CNPD · Banque · Police · Presse."
          }
        }
      ],
      debrief: {
        title: "L'heure est écoulée",
        lede: "Voici ce que la salle a protégé — et ce que cela a coûté.",
        scoreLabel: "Confiance & sécurité",
        pathTitle: "Vos décisions",
        keyTitle: "Ce que l'heure exigeait",
        keyNote: "Chaque ligne est le réflexe qui maintient les trois jauges. Un mauvais choix n'est pas un échec : c'est la conséquence que la salle devait voir.",
        replay: "Rejouer l'heure"
      }
    },
    g2: {
      label: "Game #2",
      title: "Le courriel de la trésorière compromise",
      subtitle: "Atelier pratique · journal d'incident & escalade",
      cardNote: "3 tâches sur papier · 8 min de travail + 4 min de revue",
      lede: "Mardi, 09:20. Vous êtes au bureau administratif. La boîte de la trésorière vient d'envoyer une demande de virement urgent — et elle affirme ne l'avoir jamais écrite. Huit minutes sur papier, quatre minutes de revue.",
      briefTitle: "Brief du scénario",
      brief: "Mardi à 09:15, la bénévole administrative de votre ONG remarque qu'à 08:50 un courriel a été envoyé de la boîte ONG de la trésorière à la bénévole comptable, demandant un virement urgent de 4 200 € vers un nouvel IBAN et joignant un tableur de 180 donateurs mensuels (noms, courriels, adresses, IBAN). Appelée sur son mobile à 09:18, la trésorière confirme qu'elle n'a jamais envoyé ce courriel — et se souvient d'une page Microsoft 365 étrange hier après-midi.",
      howTitle: "Comment se déroule l'atelier",
      how: [
        "C'est un bureau, pas un formulaire : cliquez sur les objets pour réunir les faits.",
        "Écrivez sur votre feuille imprimée. Les trois tâches sont sur papier, pas à l'écran.",
        "Ne révélez les réponses modèles qu'après avoir écrit les vôtres."
      ],
      introNote: "<strong>Pas de compte, rien à taper, rien de stocké.</strong> Le bureau donne seulement les faits ; le journal, les contacts et le communiqué s'écrivent à la main.",
      start: "Ouvrir le bureau",
      deskHint: "Cliquez sur les objets du bureau. Réunissez les faits avant d'écrire.",
      cues: {
        intro: "Donnez 8 minutes de travail, puis 4 minutes de revue. Projetez le bureau ; les équipes écrivent sur papier.",
        a: "Demandez à deux tables de lire leur ligne à voix haute. Comparez avec le modèle : des heures, des faits, pas de reproche, pas de mot de passe.",
        b: "Demandez pourquoi chaque contact, pas seulement qui. Insistez sur le numéro de CIRCL et l'horloge CNPD des 72 h.",
        c: "Demandez : quelle phrase ne voudriez-vous pas lire dans le journal ? Puis réécrivez-la mieux."
      },
      objects: {
        mail: "Boîte mail",
        signin: "Alerte IT",
        bank: "Banque",
        phone: "Téléphone",
        worksheet: "Feuille d'atelier",
        note: "Post-it"
      },
      hud: {
        brief: "Brief du scénario",
        taskA: "Tâche A · Ligne du journal",
        taskB: "Tâche B · Contacts",
        taskC: "Tâche C · Communiqué",
        debrief: "Debrief & corrigé",
        done: "fait"
      },
      mail: {
        appTitle: "Courriel",
        appSub: "compta@asbl-solidarite.lu",
        search: "Rechercher",
        rows: [
          {
            id: "fraud",
            initials: "TS",
            from: "Trésorerie — ASBL Solidarité",
            subject: "URGENT — nouvel IBAN — 4 200 € avant 11:00",
            preview: "Merci de préparer le virement aujourd'hui, le conseil a validé…",
            time: "08:50",
            unread: true
          },
          {
            id: "news",
            initials: "NL",
            from: "Newsletter ONG",
            subject: "Newsletter — novembre",
            preview: "Notre actualité mensuelle…",
            time: "08:02"
          },
          {
            id: "jane",
            initials: "JD",
            from: "Jane Doe",
            subject: "Re : liste des bénéficiaires",
            preview: "Merci, je t'envoie le fichier…",
            time: "Hier"
          }
        ],
        detail: {
          fromName: "Trésorerie — ASBL Solidarité",
          fromAddr: "tresorerie@asbl-solidarite.lu",
          replyTo: "tresorerie.asbl@secure-mail.lu",
          to: "compta@asbl-solidarite.lu",
          subject: "URGENT — nouvel IBAN — 4 200 € avant 11:00",
          time: "Mardi 08:50",
          auth: "SPF : softfail · DKIM : aucun · Reçu de : 51.15.74.12",
          body: [
            "Bonjour,",
            "Merci de préparer un virement urgent de 4 200 € sur le nouveau compte ci-dessous, avant 11:00 aujourd'hui. Le conseil a validé le changement de banque hier.",
            "Ne téléphonez pas à la trésorière, elle est en réunion toute la matinée.",
            "IBAN : LU00 0000 0000 0000 0000 — BIC : XXXXXX",
            "Je joins la liste des donateurs pour vérifier la référence."
          ],
          attachment: "donors_2026.xlsx",
          attachmentMeta: "180 lignes",
          replyNote: "L'adresse de réponse n'est pas le domaine de l'ONG. Une réponse partirait vers l'attaquant, pas vers la trésorière."
        },
        attachment: {
          title: "donors_2026.xlsx",
          meta: "180 lignes · colonnes : nom, courriel, adresse, IBAN",
          headers: [
            "Nom",
            "Courriel",
            "Adresse",
            "IBAN"
          ],
          rows: [
            [
              "A. Weber",
              "a.weber@example.lu",
              "12 rue de la Gare, Esch",
              "LU12 … 4471"
            ],
            [
              "M. Hoffmann",
              "m.hoffmann@example.lu",
              "4 avenue Pasteur, Differdange",
              "LU29 … 8820"
            ],
            [
              "S. Pereira",
              "s.pereira@example.lu",
              "31 rue Principale, Dudelange",
              "LU76 … 1093"
            ]
          ],
          note: "Ce fichier vient de quitter l'ONG dans un courriel adressé par un attaquant. Ce sont les données personnelles en jeu dans l'évaluation CNPD sous 72 h.",
          close: "Fermer"
        }
      },
      signin: {
        title: "Microsoft 365 — activité de connexion",
        sub: "tresorerie@asbl-solidarite.lu",
        rows: [
          {
            when: "Hier 14:32",
            what: "Connexion inhabituelle — Chrome sous Windows, Lyon (FR), IP 51.15.74.12",
            status: "Réussie",
            tone: "bad"
          },
          {
            when: "Hier 14:36",
            what: "Nouvelle règle de boîte : transférer tout le courrier vers t.resorerie@secure-mail.lu",
            status: "Créée",
            tone: "bad"
          },
          {
            when: "Hier 14:41",
            what: "Règle : déplacer les messages contenant « facture » ou « IBAN » vers Archive",
            status: "Créée",
            tone: "bad"
          },
          {
            when: "Aujourd'hui 08:50",
            what: "Envoi : compta@asbl-solidarite.lu — « URGENT — nouvel IBAN »",
            status: "Envoyé",
            tone: "warn"
          },
          {
            when: "La semaine dernière",
            what: "Connexion — Chrome sous Windows, Luxembourg (LU)",
            status: "Réussie",
            tone: "good"
          }
        ],
        note: "La trésorière était au Luxembourg hier après-midi. Ces trois lignes sont la prise de contrôle du compte — et la raison pour laquelle la tâche B commence par l'administrateur M365."
      },
      bank: {
        appTitle: "Banque",
        appSub: "Compte principal de l'ONG",
        balanceLabel: "Solde",
        balance: "18 640,00 €",
        pendingLabel: "Virement en attente",
        amount: "−4 200,00 €",
        iban: "LU00 0000 0000 0000 0000",
        statusLabel: "Statut",
        status: "En attente de seconde signature — prévu à 11:00",
        warning: "Vous n'avez pas autorisé ce paiement. Rien n'a encore quitté le compte : la première heure est encore ouverte.",
        fraudLabel: "Service fraude",
        fraud: "Bloquer ou rappeler le virement, puis déposer plainte auprès de la Police grand-ducale."
      },
      phone: {
        title: "Appels",
        sub: "Aujourd'hui",
        calls: [
          {
            who: "Trésorière",
            when: "09:18 · 3 min 12",
            text: "« Je n'ai jamais envoyé ce courriel. Je me souviens d'une page Microsoft 365 bizarre hier après-midi — j'ai tapé mon mot de passe, puis elle me l'a redemandé. »"
          },
          {
            who: "Banque — bénévole comptable",
            when: "09:22 · 1 min 06",
            text: "« Le virement est en attente, il faut une seconde signature. Je ne l'ai pas validé. »"
          },
          {
            who: "Prestataire informatique",
            when: "pas encore appelé",
            text: "L'administrateur Microsoft 365 peut réinitialiser le mot de passe et révoquer les sessions."
          }
        ],
        hint: "Qui appeler dans la première heure — et pourquoi — c'est la tâche B de votre feuille."
      },
      sticky: {
        title: "Post-it",
        timeline: [
          [
            "08:50",
            "Courriel depuis la boîte de la trésorière — 4 200 €, nouvel IBAN, 180 donateurs en pièce jointe."
          ],
          [
            "09:15",
            "La bénévole administrative le remarque."
          ],
          [
            "09:18",
            "Trésorière au téléphone : jamais envoyé ; page Microsoft 365 étrange hier."
          ],
          [
            "09:20",
            "Vous êtes ici. Le virement est toujours en attente."
          ],
          [
            "11:00",
            "Le virement s'exécute si personne ne l'arrête."
          ]
        ],
        remark: "Deux heures. Une ligne écrite. Quatre appels."
      },
      tasks: {
        a: {
          tab: "Tâche A · Ligne du journal",
          title: "Écrire la ligne du journal d'incident",
          intro: "Au dos de votre feuille, remplissez les six colonnes. Des faits seulement : ce que vous avez vu, ce que vous avez fait, et ce que vous ne savez pas encore.",
          columns: [
            {
              label: "Heure",
              hint: "Détection et signalement"
            },
            {
              label: "Faits observés",
              hint: "Ce qui a été vu, par qui"
            },
            {
              label: "Systèmes / données touchés",
              hint: "Boîte mail, banque, liste des donateurs"
            },
            {
              label: "Actions de la première heure",
              hint: "STOP / TELL / SECURE"
            },
            {
              label: "Qui a été informé",
              hint: "Interne et externe"
            },
            {
              label: "Prochaine étape & responsable",
              hint: "Quoi, qui, pour quand"
            }
          ],
          modelTitle: "Ligne modèle",
          model: [
            "08:50 (remarqué à 09:15)",
            "Courriel envoyé de la boîte de la trésorière à la bénévole comptable : virement urgent de 4 200 € vers un nouvel IBAN ; pièce jointe donors_2026.xlsx (180 lignes). La trésorière confirme au téléphone à 09:18 qu'elle ne l'a jamais envoyé ; elle s'est connectée à une page Microsoft 365 inhabituelle la veille.",
            "Boîte mail de l'ONG (Microsoft 365) ; compte bancaire avec un virement de 4 200 € en attente ; liste des donateurs : 180 noms, courriels, adresses, IBAN.",
            "STOP : le paiement n'a pas été validé. TELL : direction et prestataire informatique à 09:22. SECURE : mot de passe réinitialisé et sessions révoquées depuis un appareil sain ; règle de transfert vérifiée.",
            "Direction, administrateur IT / M365, service fraude de la banque, Police grand-ducale, CIRCL ; évaluation CNPD ouverte.",
            "Confirmer l'annulation du virement à la banque (comptabilité, aujourd'hui 12:00). Décider la notification CNPD sous 72 h (direction + DPO, jeudi)."
          ],
          reveal: "Révéler la ligne modèle",
          hide: "Masquer la ligne modèle"
        },
        b: {
          tab: "Tâche B · Contacts",
          title: "Sélectionner et justifier les contacts d'escalade",
          intro: "Cochez les contacts à joindre dans la première heure, et préparez-vous à dire pourquoi. Vérifiez ensuite votre sélection.",
          check: "Vérifier ma sélection",
          reset: "Réinitialiser",
          required: "Requis dans la première heure",
          later: "Plus tard, une fois les faits vérifiés",
          notNow: "Pas dans la première heure",
          picked: "{n} cochés",
          summaryAll: "<strong>Les quatre contacts requis sont cochés.</strong> Vérifiez maintenant l'ordre : administrateur M365 et banque d'abord, car eux seuls peuvent encore arrêter les dégâts.",
          summaryMissed: "<strong>{n} contact(s) requis manquent encore.</strong> Une case cochée n'est pas un appel : la première heure, c'est qui est au téléphone avant 11:00.",
          summaryExtra: "<strong>{n} case(s) doivent attendre.</strong> Ce ne sont pas de mauvaises personnes — c'est la mauvaise heure. Une seule voix honnête, après les faits.",
          whyLabel: "Pourquoi"
        },
        c: {
          tab: "Tâche C · Communiqué",
          title: "Compléter le communiqué aux donateurs",
          intro: "Remplissez les quatre blancs pour que l'ONG parle d'une seule voix honnête. Les mêmes faits pour les donateurs, le conseil et la presse.",
          blanks: [
            {
              label: "1 · Ce que nous savons — date, heure, faits",
              model: "Le mardi 17 novembre à 08:50, un courriel a été envoyé depuis la boîte de notre trésorière demandant un virement urgent de 4 200 € vers un nouveau compte bancaire. Notre trésorière ne l'a pas écrit."
            },
            {
              label: "2 · Ce que nous avons fait",
              model: "Nous avons bloqué le virement auprès de notre banque, réinitialisé le mot de passe de la boîte depuis un appareil sain, fermé les sessions de l'intrus et signalé l'incident à la police et à CIRCL."
            },
            {
              label: "3 · Ce qui peut être concerné",
              model: "La boîte contenait aussi un tableur avec les noms, courriels, adresses et IBAN de 180 donateurs mensuels."
            },
            {
              label: "4 · La suite, et quand nous ferons un point",
              model: "Nous évaluons avec la CNPD si une notification de violation de données est requise. Nous écrirons à chaque donateur et publierons un point d'information le jeudi 19 novembre à 17:00."
            }
          ],
          reveal: "Révéler le communiqué modèle",
          hide: "Masquer le communiqué modèle",
          note: "Quatre blancs, quatre faits. Pas de « problème technique », pas de « aucune donnée prise » sans vérification."
        }
      },
      contacts: [
        {
          id: "it",
          name: "Administrateur IT / Microsoft 365",
          role: "Interne ou prestataire",
          need: "yes",
          why: "Réinitialiser le mot de passe de la trésorière depuis un appareil sain, révoquer les sessions, vérifier les règles de transfert, imposer le MFA."
        },
        {
          id: "bank",
          name: "Service fraude de la banque + Police grand-ducale",
          role: "Bloquer et signaler",
          need: "yes",
          why: "Bloquer ou rappeler le virement de 4 200 € avant 11:00, puis déposer la plainte pour fraude."
        },
        {
          id: "circl",
          name: "CIRCL — +352 247 88444",
          role: "Réponse aux incidents",
          need: "yes",
          why: "Conseil technique sur la fraude au président et la prise de contrôle du compte. Gratuit, confidentiel, fait pour cette heure-là."
        },
        {
          id: "cnpd",
          name: "Évaluation CNPD",
          role: "Protection des données",
          need: "yes",
          why: "Les noms, adresses et IBAN de 180 donateurs ont été exposés dans la boîte compromise : évaluer la notification RGPD art. 33 sous 72 h."
        },
        {
          id: "ministry",
          name: "Ministère de la Famille",
          role: "Non concerné",
          need: "no",
          why: "Rien ne pointe vers le Ministère. Un nom d'expéditeur s'emprunte en quelques secondes."
        },
        {
          id: "donors",
          name: "Les 180 donateurs",
          role: "Plus tard",
          need: "later",
          why: "Oui — après vérification des faits et ouverture de l'évaluation CNPD. Une seule voix honnête, pas trois versions."
        },
        {
          id: "press",
          name: "Le journal local",
          role: "Plus tard",
          need: "no",
          why: "Pas avant les faits et les familles. Un communiqué de presse n'est pas un journal d'incident."
        },
        {
          id: "adviser",
          name: "Le conseiller de compte de la banque",
          role: "Mauvais service",
          need: "no",
          why: "Le conseiller vend des produits. Le service fraude arrête les paiements."
        },
        {
          id: "lawyer",
          name: "L'avocat personnel de la trésorière",
          role: "Pas maintenant",
          need: "no",
          why: "L'incident est celui de l'ONG. Appelez le conseil juridique ou le DPO de l'ONG, pas l'avocat de la trésorière."
        }
      ],
      debrief: {
        title: "Debrief & corrigé",
        lede: "Trois tâches, quatre contacts, une seule voix. Comparez avec votre feuille — puis décidez ce qui va sur l'aide-mémoire A5.",
        tasksTitle: "Les trois tâches",
        contactsTitle: "Les quatre appels de la première heure",
        statementTitle: "Le communiqué, d'une seule voix",
        orderTitle: "Dans cet ordre",
        order: [
          "09:20 — Administrateur IT / M365 : mot de passe réinitialisé et sessions révoquées depuis un appareil sain.",
          "09:25 — Service fraude de la banque : bloquer les 4 200 € ; plainte à la police ensuite.",
          "09:35 — CIRCL : conseil technique sur la prise de contrôle et la règle de transfert.",
          "10:00 — Évaluation CNPD ouverte ; l'horloge des 72 h est documentée.",
          "Avant 17:00 — un communiqué de position aux donateurs, les mêmes faits pour tous."
        ],
        takeawaysTitle: "Ce qui va sur l'A5",
        takeaways: [
          "La première heure est une heure de téléphone, pas de clavier.",
          "Un mot de passe changé depuis un appareil infecté n'est pas changé.",
          "Le journal contient des heures et des faits — jamais un mot de passe, jamais un nom à blâmer.",
          "CIRCL +352 247 88444 pour la technique ; CNPD sous 72 h pour les données.",
          "Un communiqué, quatre blancs : ce que nous savons, ce que nous avons fait, qui est touché, quand nous faisons un point."
        ],
        done: "Tâche faite",
        todo: "À écrire",
        restart: "Réinitialiser le bureau",
        close: "Fermer"
      },
      wall: {
        title: "Aujourd'hui",
        lines: [
          "08:50 — mail trésorerie",
          "09:18 — appel trésorière"
        ],
        alert: "11:00 — virement 4 200 €"
      },
      badges: {
        mail: "1",
        signin: "3",
        bank: "4 200 €"
      },
      laptopBar: "poste-compta — 09:20",
      subs: {
        worksheet: "À écrire à la main",
        phone: "09:18 · trésorière"
      },
      poster: "« Écrivez les faits, pas les reproches. »",
      laptopLabel: "Ordinateur"
    }
  }
};
