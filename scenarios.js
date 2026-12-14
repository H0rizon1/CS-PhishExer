/*
  All game content lives here. No code changes are needed to edit or add an email.

  EMAIL SCENARIOS (shown in the inbox in the order listed)
    context      What the player already knows. Include the company's real web address,
                 otherwise the email cannot be judged fairly.
    evidence     name, address, subject, time, daysAgo (0 = today), body (HTML).
                 {name} is replaced with the player's name.
                 Links:       <button class="lnk" data-goes="https://...">Text</button>  (add "cta" for a big button)
                 Attachments: <button class="file" data-file="full-file-name.pdf">Text</button>
                 Links never open anything. They only reveal their address.
    notes        The arrows on the explanation screen. "at" names what the arrow points to:
                 "from", "subject", "context", or any data-m="..." inside the body.
                 good: true is drawn green, good: false is drawn red.
    explanation  Why the answer is what it is.
    tip          What to do when this happens in real life.

  The SMS, social media and website scenarios below are waiting for their own phases.
  Use made-up companies only. Real names and logos can get the site flagged as phishing.
*/
const SCENARIOS = [
  {
    "id": "email-04",
    "category": "Email",
    "difficulty": "easy",
    "isPhishing": false,
    "title": "Order confirmation",
    "context": "You ordered a wireless mouse on TindaHub at 9:30 AM today. TindaHub's website is tindahub.ph.",
    "evidence": {
      "name": "TindaHub Orders",
      "address": "orders@tindahub.ph",
      "subject": "Order TH-482913 confirmed",
      "time": "9:32 AM",
      "daysAgo": 0,
      "body": `<p>Hi {name},</p>
<p>Thanks for your order. <span data-m="item">Your wireless mouse (₱649.00)</span> will ship within 2 days.</p>
<p><button class="lnk cta" data-m="link" data-goes="https://www.tindahub.ph/orders/TH-482913">View order</button></p>
<p><span data-m="app">You can also track it in the TindaHub app under My Orders.</span></p>
<p>TindaHub Customer Care</p>`
    },
    "notes": [
      { "at": "from", "good": true, "text": "The address ends in tindahub.ph, the store's real domain." },
      { "at": "item", "good": true, "text": "This matches the order you placed two minutes earlier." },
      { "at": "link", "good": true, "text": "The link stays on tindahub.ph, the same domain as the sender." },
      { "at": "app", "good": true, "text": "It offers the app as another way to check, so you never need the link." }
    ],
    "explanation": "You expected this email, the domain is correct, and it asks for no password, card number or code.",
    "tip": "Expecting a message is a good start, but still check the domain. Scammers send fake order emails too."
  },
  {
    "id": "email-01",
    "category": "Email",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "Account suspension warning",
    "context": "You have a KabayanPay e-wallet. KabayanPay's website is kabayanpay.com.",
    "evidence": {
      "name": "KabayanPay Support",
      "address": "support@kabayanpay-verify.com",
      "subject": "URGENT: Your account will be suspended in 24 hours",
      "time": "9:05 AM",
      "daysAgo": 0,
      "body": `<p><span data-m="greet">Dear Customer,</span></p>
<p>We detected unusual activity on your account. Verify your identity <span data-m="threat">within 24 hours or your wallet will be permanently suspended.</span></p>
<p><button class="lnk cta" data-m="link" data-goes="http://kabayanpay-verify.com/login">Verify now</button></p>
<p>KabayanPay Support Team</p>`
    },
    "notes": [
      { "at": "from", "good": false, "text": "The domain is kabayanpay-verify.com. The real one is kabayanpay.com. Adding a word makes it a different website." },
      { "at": "greet", "good": false, "text": "Your e-wallet knows your name. A generic greeting suggests a mass mailing." },
      { "at": "threat", "good": false, "text": "A threat with a short deadline pushes you to act before you think." },
      { "at": "link", "good": false, "text": "The button opens the same fake domain, where a copied login page would collect your password." }
    ],
    "explanation": "The sender and the link both use a lookalike domain, and the message relies on fear and a deadline.",
    "tip": "Don't use the button. Open the KabayanPay app yourself. If there is a real problem, you will see it there."
  },
  {
    "id": "email-06",
    "category": "Email",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "Unexpected invoice attachment",
    "context": "You have never bought anything from a company called Northgate Supplies.",
    "evidence": {
      "name": "Northgate Supplies Billing",
      "address": "billing@northgate-supplies.com",
      "subject": "Overdue invoice 88413",
      "time": "8:40 AM",
      "daysAgo": 0,
      "body": `<p>Good day,</p>
<p>Our records show that <span data-m="debt">invoice 88413 for ₱18,750.00 is now overdue.</span> Please open the attached copy and settle it today to avoid a late charge.</p>
<p><span data-m="signin">You may be asked to sign in with your email password to view the document.</span></p>
<p>Accounts Department<br>Northgate Supplies</p>
<p><button class="file" data-m="file" data-file="Invoice_88413.pdf.html">Invoice_88413.pdf…</button></p>`
    },
    "notes": [
      { "at": "debt", "good": false, "text": "You never bought anything from this company. The large amount is there to alarm you into opening the file." },
      { "at": "signin", "good": false, "text": "An invoice never needs your email password. This is how the attacker steals it." },
      { "at": "file", "good": false, "text": "The full name ends in .pdf.html. It is a web page dressed up as a PDF, and it can show a fake login form." }
    ],
    "explanation": "The sender's domain looks ordinary here, so the clues are elsewhere: a bill you don't owe, a disguised file and a request for your password.",
    "tip": "Don't open attachments you didn't expect. If a bill might be real, contact the company using details you find yourself."
  },
  {
    "id": "email-08",
    "category": "Email",
    "difficulty": "medium",
    "isPhishing": false,
    "title": "Bank transfer receipt",
    "context": "You sent ₱1,500 to Marco Santos from your LakbayBank app at 8:20 AM today. LakbayBank's website is lakbaybank.com.ph.",
    "evidence": {
      "name": "LakbayBank",
      "address": "notifications@lakbaybank.com.ph",
      "subject": "Funds transfer confirmation",
      "time": "8:21 AM",
      "daysAgo": 0,
      "body": `<p>Dear {name},</p>
<p>You have successfully submitted a funds transfer.</p>
<table data-m="details"><tr><td>Amount</td><td>₱1,500.00</td></tr><tr><td>Sent to</td><td>Marco S.</td></tr><tr><td>From account</td><td>ending in 4471</td></tr><tr><td>Reference</td><td>LB-20931174</td></tr></table>
<p><span data-m="help">If you did not make this transfer, call the number on the back of your card.</span></p>
<p>LakbayBank will never ask for your password or one-time code by email.</p>`
    },
    "notes": [
      { "at": "from", "good": true, "text": "The address ends in lakbaybank.com.ph, the bank's real domain." },
      { "at": "details", "good": true, "text": "The amount, recipient and time match the transfer you just made." },
      { "at": "help", "good": true, "text": "No link to click. It sends you to a phone number you already have on your card." }
    ],
    "explanation": "It confirms something you did moments earlier, comes from the bank's own domain and asks you for nothing.",
    "tip": "If a receipt shows a transfer you did not make, call the number on your card right away. Don't reply to the email."
  },
  {
    "id": "email-03",
    "category": "Email",
    "difficulty": "hard",
    "isPhishing": true,
    "title": "Professor shares a form",
    "context": "Dr. Maria Reyes is your professor. Her emails always come from @pacificstate.edu.ph. Your school shares forms through spotdocs.com.",
    "evidence": {
      "name": "Dr. Maria Reyes",
      "address": "maria.reyes.faculty@mabilismail.com",
      "subject": "Grade adjustment form, please fill out today",
      "time": "7:58 AM",
      "daysAgo": 0,
      "body": `<p>Hello {name},</p>
<p>Please complete this shared form so I can finalize your section's grade adjustments <span data-m="deadline">before the deadline tonight.</span></p>
<p><button class="lnk" data-m="link" data-goes="https://spotdocs.shared-files.net/forms/adjust">Grade adjustment form (SpotDocs)</button></p>
<p><span data-m="signin">Sign in with your school account to open it.</span></p>
<p>Dr. Maria Reyes</p>`
    },
    "notes": [
      { "at": "from", "good": false, "text": "The name is right, but anyone can type any name. The address is a personal mailbox, not @pacificstate.edu.ph." },
      { "at": "deadline", "good": false, "text": "Grades plus a deadline tonight leaves you little time to check with her." },
      { "at": "link", "good": false, "text": "Read the end of the domain: this is shared-files.net. The word spotdocs in front is only decoration." },
      { "at": "signin", "good": false, "text": "Signing in here would hand your school password to the attacker." }
    ],
    "explanation": "This is spear phishing: an email aimed at you that borrows the name of someone you trust.",
    "tip": "Ask your professor in class or write to the address you already have. Don't reply to the suspicious email."
  },
  {
    "id": "email-05",
    "category": "Email",
    "difficulty": "hard",
    "isPhishing": false,
    "title": "Password reset you requested",
    "context": "You clicked \"Forgot password\" on the TindaHub login page at 7:29 AM today. TindaHub's website is tindahub.ph.",
    "evidence": {
      "name": "TindaHub Accounts",
      "address": "no-reply@accounts.tindahub.ph",
      "subject": "Reset your TindaHub password",
      "time": "7:30 AM",
      "daysAgo": 0,
      "body": `<p>Hi {name},</p>
<p><span data-m="request">We received a request to reset your password.</span> This link expires in 30 minutes.</p>
<p><button class="lnk cta" data-m="link" data-goes="https://accounts.tindahub.ph/reset?token=9fa2c1e7">Reset password</button></p>
<p><span data-m="ignore">If you didn't request this, you can safely ignore this email.</span></p>
<p>TindaHub Accounts</p>`
    },
    "notes": [
      { "at": "from", "good": true, "text": "accounts.tindahub.ph is a section of tindahub.ph. What matters is the end of the domain." },
      { "at": "request", "good": true, "text": "You asked for this one minute before it arrived." },
      { "at": "link", "good": true, "text": "The link goes to the same real domain as the sender." },
      { "at": "ignore", "good": true, "text": "No threat. Doing nothing is a safe option." }
    ],
    "explanation": "Password resets are a common disguise for phishing, but you started this one and the domain is genuine.",
    "tip": "Only use a reset link you asked for yourself. If one arrives out of nowhere, ignore it."
  },
  {
    "id": "email-09",
    "category": "Email",
    "difficulty": "medium",
    "isPhishing": false,
    "title": "Terms of service update",
    "context": "You use Guhit, an online drawing app. Guhit's website is guhit.app.",
    "evidence": {
      "name": "Guhit",
      "address": "hello@guhit.app",
      "subject": "We're updating our Terms of Service",
      "time": "4:12 PM",
      "daysAgo": 1,
      "body": `<p>Hi {name},</p>
<p>We're making our Terms of Service easier to read. The new version also explains how shared drawings are stored.</p>
<p><button class="lnk" data-m="link" data-goes="https://www.guhit.app/legal/terms">Read the updated terms</button></p>
<p><span data-m="noaction">You don't need to do anything. The changes take effect next month.</span></p>
<p>The Guhit team</p>`
    },
    "notes": [
      { "at": "from", "good": true, "text": "The address ends in guhit.app, the real domain of an app you use." },
      { "at": "link", "good": true, "text": "The link opens a public page on the same domain. No sign-in is needed to read it." },
      { "at": "noaction", "good": true, "text": "It asks for nothing and sets no urgent deadline." }
    ],
    "explanation": "You weren't expecting it, but unexpected doesn't mean malicious. The domain is right and there is nothing to lose or hand over.",
    "tip": "When a notice surprises you, ask what it wants from you. Here the answer is nothing."
  },
  {
    "id": "email-02",
    "category": "Email",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "New device login alert",
    "context": "You have a LakbayBank online account. LakbayBank's website is lakbaybank.com.ph.",
    "evidence": {
      "name": "LakbayBank Alerts",
      "address": "alerts@lakbaybank-secure.com",
      "subject": "New device login: confirm it was you",
      "time": "1:47 PM",
      "daysAgo": 1,
      "body": `<p>Hi {name},</p>
<p>We noticed a login to your account from a new device in Cebu.</p>
<p>If this wasn't you, <span data-m="confirm">confirm your account details now to protect your funds.</span></p>
<p><button class="lnk cta" data-m="link" data-goes="https://lakbaybank-secure.com/confirm">Confirm details</button></p>
<p>LakbayBank Security</p>`
    },
    "notes": [
      { "at": "from", "good": false, "text": "The domain is lakbaybank-secure.com, not lakbaybank.com.ph. The word secure proves nothing." },
      { "at": "confirm", "good": false, "text": "A real alert tells you what happened. It doesn't ask you to hand over your details." },
      { "at": "link", "good": false, "text": "https only means the connection is private. It doesn't mean the website is honest." }
    ],
    "explanation": "It uses your name and a secure-looking link, which makes it convincing, but the domain does not belong to the bank.",
    "tip": "Check for alerts in the bank's own app, or call the number on the back of your card."
  },
  {
    "id": "email-10",
    "category": "Email",
    "difficulty": "hard",
    "isPhishing": false,
    "title": "Security alert after your own login",
    "context": "You signed in to Connectly on a library computer in Manila at 10:15 AM yesterday. Connectly's website is connectly.com.",
    "evidence": {
      "name": "Connectly Security",
      "address": "security@connectly.com",
      "subject": "New sign-in to your Connectly account",
      "time": "10:16 AM",
      "daysAgo": 1,
      "body": `<p>Hi {name},</p>
<p>Your account was just signed in to from a new device.</p>
<table data-m="details"><tr><td>Device</td><td>Windows computer</td></tr><tr><td>Location</td><td>Manila, Philippines</td></tr><tr><td>Time</td><td>10:15 AM</td></tr></table>
<p><span data-m="noaction">If this was you, there is nothing else to do.</span></p>
<p>If not, <button class="lnk" data-m="link" data-goes="https://www.connectly.com/settings/security">review your account activity</button>.</p>`
    },
    "notes": [
      { "at": "from", "good": true, "text": "The address ends in connectly.com, the real domain." },
      { "at": "details", "good": true, "text": "The device, place and time match your library sign-in." },
      { "at": "noaction", "good": true, "text": "It informs you without pressuring you to act." },
      { "at": "link", "good": true, "text": "The link goes to the settings page on the real domain." }
    ],
    "explanation": "It looks a lot like the scam alerts, but every detail matches what you did and the domain is genuine.",
    "tip": "If an alert describes a sign-in you don't recognize, open the app yourself and change your password there."
  },
  {
    "id": "email-07",
    "category": "Email",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "Refund you never asked for",
    "context": "Your electricity comes from Liwanag Electric. Its website is liwanagelectric.ph. You have not asked for a refund.",
    "evidence": {
      "name": "Liwanag Electric Refunds",
      "address": "refunds@liwanag-rebate.top",
      "subject": "You have an unclaimed refund of ₱3,284.50",
      "time": "6:20 PM",
      "daysAgo": 2,
      "body": `<p>Dear Valued Customer,</p>
<p><span data-m="refund">You were overcharged on your last bill and are entitled to a refund of ₱3,284.50.</span></p>
<p>To receive it, <span data-m="card">enter your card number, expiry date and CVV.</span> Unclaimed refunds are cancelled at midnight.</p>
<p><button class="lnk cta" data-m="link" data-goes="http://liwanag-rebate.top/claim">Claim refund</button></p>`
    },
    "notes": [
      { "at": "from", "good": false, "text": "The domain is liwanag-rebate.top. The real company uses liwanagelectric.ph." },
      { "at": "refund", "good": false, "text": "Surprise money is bait. You never asked for this refund." },
      { "at": "card", "good": false, "text": "Nobody needs your CVV to send you money. That code is for taking payments." },
      { "at": "link", "good": false, "text": "The button leads to the same unrelated .top domain." }
    ],
    "explanation": "It swaps fear for good news, but the goal is the same: get you to type your card details into a fake page.",
    "tip": "Check refunds on your bill or by calling the company. Never enter card details to receive money."
  },
  {
    "id": "social-01",
    "category": "Social media",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "Giveaway winner",
    "context": "You get a message on Connectly from a page you do not follow.",
    "evidence": {
      "platform": "Connectly",
      "account": "Free iPhone Giveaway PH (unverified, created 2 days ago, 31 followers)",
      "message": "CONGRATULATIONS! You were randomly selected to win a brand new iPhone! Pay only ₱99 shipping and enter your card details to claim within 1 hour.",
      "links": [
        {
          "text": "Claim your prize",
          "url": "http://free-iphone-ph.win/claim"
        }
      ]
    },
    "clues": [
      "You never entered a giveaway",
      "Brand new, unverified account with almost no followers",
      "Asks for card details for a free prize",
      "Strange domain (.win) and 1-hour deadline"
    ],
    "explanation": "A prize you did not enter that asks for payment details is a classic scam. The new account and odd domain confirm it."
  },
  {
    "id": "social-02",
    "category": "Social media",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "Friend sends a video",
    "context": "You have not talked to Migs in months. He suddenly messages you.",
    "evidence": {
      "platform": "Connectly",
      "account": "Migs Santos (a friend on your list, verified by your mutual friends)",
      "message": "omg is this you in this video??? 😳😳 you need to see this",
      "links": [
        {
          "text": "connectly-video.watch/v/8821",
          "url": "https://connectly-video.watch/v/8821"
        }
      ]
    },
    "clues": [
      "Message is vague, shocking, and out of character for the friend",
      "Link goes to connectly-video.watch, not connectly.com",
      "Likely a hacked account sending the same message to many contacts"
    ],
    "explanation": "A trusted account can be compromised. The vague bait message and the off-platform link are warning signs. Ask Migs through another channel before clicking."
  },
  {
    "id": "social-03",
    "category": "Social media",
    "difficulty": "hard",
    "isPhishing": true,
    "title": "Remote job offer",
    "context": "You recently updated your WorkLink profile to say you are open to work.",
    "evidence": {
      "platform": "WorkLink",
      "account": "Hiring Manager, Northwind Digital (profile created 1 week ago, 12 connections, no company page link)",
      "message": "We reviewed your profile and would like to offer you a remote data entry job at ₱60,000/month, no experience needed. Please message us on Telegram to begin onboarding. A refundable ₱1,500 training kit fee is required.",
      "links": []
    },
    "clues": [
      "Job offered with no interview and an unusually high salary for no experience",
      "New profile with few connections and no verifiable company page",
      "Moves the conversation to another app",
      "Asks you to pay a fee before you start"
    ],
    "explanation": "Legitimate employers do not charge you to be hired. The pressure to leave the platform and the upfront fee are strong warning signs of a job scam."
  },
  {
    "id": "social-04",
    "category": "Social media",
    "difficulty": "easy",
    "isPhishing": false,
    "title": "University enrollment announcement",
    "context": "You follow the official Pacific State University page.",
    "evidence": {
      "platform": "Connectly",
      "account": "Pacific State University (verified badge, created 2013, 15.2k followers, website listed in profile: psu.edu.ph)",
      "message": "Enrollment for 2nd semester opens Jan 5. See the full schedule and requirements on our website.",
      "links": [
        {
          "text": "psu.edu.ph/enrollment",
          "url": "https://psu.edu.ph/enrollment"
        }
      ]
    },
    "clues": [
      "Verified, long-standing account with a large following",
      "Link matches the website listed in the page's profile",
      "No request for personal information"
    ],
    "explanation": "The account history, verification, and matching link all support that this is real. It only points you to information."
  },
  {
    "id": "social-05",
    "category": "Social media",
    "difficulty": "hard",
    "isPhishing": false,
    "title": "Classmate shares an article",
    "context": "You and your classmate Ana have been chatting about your cybersecurity project all week.",
    "evidence": {
      "platform": "Connectly",
      "account": "Ana Cruz (long chat history with you, same profile photo as always)",
      "message": "this might help with our paper, they explain how smishing works",
      "links": [
        {
          "text": "Balita Today: How smishing scams trick Filipinos",
          "url": "https://balitatoday.ph/tech/how-smishing-scams-work"
        }
      ]
    },
    "clues": [
      "Fits the ongoing conversation and Ana's usual style",
      "Link preview shows an article title that matches her description",
      "Domain is a plain, recognizable news site",
      "No request for login or personal details"
    ],
    "explanation": "A link from a friend can be safe when the message is consistent with the conversation and the link goes where it says. Context plus the visible domain are what make this legitimate."
  },
  {
    "id": "sms-01",
    "category": "SMS or messaging",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "Locked bank account text",
    "context": "You have a LakbayBank account.",
    "evidence": {
      "sender": "0917 123 4567",
      "message": "LAKBAY BANK: Your acct is LOCKED. Verify now to unlock http://bit.ly/lb-unlock",
      "links": [
        {
          "text": "http://bit.ly/lb-unlock",
          "url": "http://bit.ly/lb-unlock"
        }
      ]
    },
    "clues": [
      "Sent from an ordinary mobile number, not the bank's official sender ID",
      "Shortened link hides the real destination",
      "Urgent lockout message",
      "Poor formatting and no personalization"
    ],
    "explanation": "Banks do not send unlock links from personal numbers, and shortened links hide where you will land. Contact the bank using the number on your card or the official app."
  },
  {
    "id": "sms-02",
    "category": "SMS or messaging",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "Parcel on hold",
    "context": "You are not expecting any package.",
    "evidence": {
      "sender": "BIYAHEXP",
      "message": "Biyahe Express: Your parcel is on hold due to an unpaid ₱25 customs fee. Pay within 24h to avoid return: https://biyahe-express-ph.top/pay",
      "links": [
        {
          "text": "https://biyahe-express-ph.top/pay",
          "url": "https://biyahe-express-ph.top/pay"
        }
      ]
    },
    "clues": [
      "You are not expecting a parcel",
      "Official site is biyahe-express.com.ph, not biyahe-express-ph.top",
      "Small fee and a deadline to make you act quickly",
      "Asks for payment through a link"
    ],
    "explanation": "Small \"fees\" are used to capture card details. Check the courier's official app or tracking page using a tracking number you actually have."
  },
  {
    "id": "sms-03",
    "category": "SMS or messaging",
    "difficulty": "hard",
    "isPhishing": true,
    "title": "OTP \"cancellation\" text",
    "context": "This message appears in the same thread as your real KabayanPay texts (the sender name can be spoofed).",
    "evidence": {
      "sender": "KabayanPay",
      "message": "KabayanPay: Someone is trying to send ₱8,500 from your wallet. If this wasn't you, reply with the 6-digit code we just sent you to cancel the transaction.",
      "links": []
    },
    "clues": [
      "You are asked to reply with your OTP",
      "OTP codes are never needed to cancel a transaction",
      "Appearing in the real thread does not prove it is real",
      "Creates panic about a large amount of money"
    ],
    "explanation": "Scammers trigger a real OTP and trick you into sending it to them. A one-time code should never be shared with anyone, even someone claiming to be the company."
  },
  {
    "id": "sms-04",
    "category": "SMS or messaging",
    "difficulty": "easy",
    "isPhishing": false,
    "title": "Login code you requested",
    "context": "You just tried to log in to the KabayanPay app.",
    "evidence": {
      "sender": "KabayanPay",
      "message": "Your KabayanPay login code is 482913. Do not share this code with anyone, including KabayanPay staff. Valid for 5 minutes.",
      "links": []
    },
    "clues": [
      "You requested it moments ago",
      "No link and no request to reply or call",
      "Explicitly warns you not to share the code"
    ],
    "explanation": "This is a normal OTP message triggered by your own login. Nothing is asked of you except typing the code into the app."
  },
  {
    "id": "sms-05",
    "category": "SMS or messaging",
    "difficulty": "medium",
    "isPhishing": false,
    "title": "Promo expiry reminder",
    "context": "You are a Sulyap Mobile subscriber and bought Data 99 six days ago.",
    "evidence": {
      "sender": "SULYAP",
      "message": "Your Data 99 promo expires tomorrow. Renew in the Sulyap app or dial *123# to see offers.",
      "links": []
    },
    "clues": [
      "Matches a promo you actually bought",
      "No link, points you to the official app or a standard dial code",
      "Consistent sender ID from your telco",
      "No request for personal information"
    ],
    "explanation": "A reminder that matches your real subscription and sends you to the official app or dial code is routine and safe."
  },
  {
    "id": "web-01",
    "category": "Websites or account notifications",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "One-millionth visitor pop-up",
    "context": "A pop-up appears while you are reading a free movie streaming site.",
    "evidence": {
      "url": "http://claim-your-prize-now.xyz",
      "pageText": "🎉 You are today's 1,000,000th visitor! Enter your name, address, and card number to receive your ₱50,000 prize. Offer ends in 04:59.",
      "links": []
    },
    "clues": [
      "Unexpected prize pop-up",
      "Countdown timer creates pressure",
      "Requests card number for a prize",
      "Suspicious domain and no https"
    ],
    "explanation": "Prize pop-ups that ask for payment information are scams. Close the tab without interacting."
  },
  {
    "id": "web-02",
    "category": "Websites or account notifications",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "Banking login page",
    "context": "You clicked a link from a search result to log in to your bank.",
    "evidence": {
      "url": "https://lakbaybank.com.ph.secure-login.net/signin",
      "pageText": "LakbayBank Online: Enter your username, password, and the OTP sent to your phone.",
      "links": []
    },
    "clues": [
      "The real domain is the part just before the first slash: secure-login.net",
      "lakbaybank.com.ph is only a subdomain used to mislead you",
      "Page design can be copied exactly",
      "Asks for OTP together with the password"
    ],
    "explanation": "Read the domain from right to left up to the first slash. The page looks real and has a padlock, but it belongs to secure-login.net. Type the bank address yourself or use the official app."
  },
  {
    "id": "web-03",
    "category": "Websites or account notifications",
    "difficulty": "hard",
    "isPhishing": true,
    "title": "Student portal session expired",
    "context": "You searched for \"PSU student portal\" and clicked the top result, which was marked Sponsored.",
    "evidence": {
      "url": "https://portal-psu.edu-ph.com/login",
      "pageText": "Your session has expired. Re-enter your student ID, password, and mobile number to avoid losing your enrollment slot.",
      "links": []
    },
    "clues": [
      "Reached through a sponsored ad, not your bookmark",
      "Domain is edu-ph.com, not the school's psu.edu.ph",
      "Threatens loss of your enrollment slot",
      "Asks for more information than a normal login"
    ],
    "explanation": "The domain imitates an education domain but is not the school's. Ads can be bought by attackers, so use your bookmark or type the official address."
  },
  {
    "id": "web-04",
    "category": "Websites or account notifications",
    "difficulty": "medium",
    "isPhishing": false,
    "title": "New login notification",
    "context": "You are already signed in to TindaHub in your browser and see a banner on your account page.",
    "evidence": {
      "url": "https://www.tindahub.ph/account/security",
      "pageText": "We noticed a new login from Chrome on Windows in Manila. If this was you, no action is needed. If not, change your password.",
      "links": [
        {
          "text": "Change password",
          "url": "https://www.tindahub.ph/account/password"
        }
      ]
    },
    "clues": [
      "You are viewing it inside your own logged-in account",
      "URL is the real tindahub.ph domain",
      "Details match what you did (your browser and city)",
      "Link stays on the same domain and nothing is asked for immediately"
    ],
    "explanation": "Notifications shown inside your authenticated account on the correct domain are reliable, and this one is consistent with your own activity."
  },
  {
    "id": "web-05",
    "category": "Websites or account notifications",
    "difficulty": "hard",
    "isPhishing": false,
    "title": "Redirect to a login subdomain",
    "context": "You typed portal.psu.edu.ph yourself and were redirected to a different address to log in.",
    "evidence": {
      "url": "https://sso.psu.edu.ph/login?service=portal.psu.edu.ph",
      "pageText": "Pacific State University Single Sign-On. Sign in with your school ID. You will be returned to the Student Portal.",
      "links": []
    },
    "clues": [
      "You started from the correct address yourself",
      "Registered domain is psu.edu.ph, with sso as a subdomain",
      "The service parameter points back to the official portal",
      "Valid certificate and a normal SSO flow"
    ],
    "explanation": "A different-looking address is not automatically suspicious. Here the domain before the first slash is psu.edu.ph, and you reached it from the official site, so this is a standard single sign-on redirect."
  }
];