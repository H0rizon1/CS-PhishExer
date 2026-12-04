// Edit, add, or replace scenarios here. Optional: add "image": "images/yourfile.png" to a scenario to show a screenshot instead of the built-in mockup.
const SCENARIOS = [
  {
    "id": "email-01",
    "category": "Email",
    "difficulty": "easy",
    "isPhishing": true,
    "title": "Account suspension warning",
    "context": "You have a KabayanPay e-wallet account.",
    "evidence": {
      "from": "KabayanPay Support <support@kabayanpay-verify.com>",
      "subject": "URGENT: Your account will be suspended in 24 hours",
      "body": "Dear Customer, we detected unusual activity on your account. Verify your identity within 24 hours or your wallet will be permanently suspended.",
      "links": [
        {
          "text": "Verify Now",
          "url": "http://kabayanpay-verify.com/login"
        }
      ]
    },
    "clues": [
      "Sender domain is kabayanpay-verify.com, not the official kabayanpay.com",
      "Generic greeting (\"Dear Customer\")",
      "Threat and 24-hour deadline create pressure",
      "Link uses http, not https"
    ],
    "explanation": "The sender domain is a lookalike, the greeting is generic, and the message uses urgency and threats. Open the official app or type the website address yourself instead of clicking."
  },
  {
    "id": "email-02",
    "category": "Email",
    "difficulty": "medium",
    "isPhishing": true,
    "title": "New device login alert",
    "context": "You have a LakbayBank online account.",
    "evidence": {
      "from": "LakbayBank Alerts <alerts@lakbaybank-secure.com>",
      "subject": "New device login: confirm it was you",
      "body": "Hi Jean, we noticed a login to your account from a new device in Cebu. If this wasn't you, confirm your details now to protect your funds.",
      "links": [
        {
          "text": "Confirm login",
          "url": "https://lakbaybank-secure.com/confirm"
        }
      ]
    },
    "clues": [
      "Official bank domain is lakbaybank.com.ph, not lakbaybank-secure.com",
      "Link uses https, but a padlock only means the connection is encrypted, not that the site is genuine",
      "Asks you to \"confirm your details\" through a link"
    ],
    "explanation": "The message is personalized and uses https, which makes it look convincing, but the domain is not the bank's. Log in through the bank's official app or website and check for alerts there."
  },
  {
    "id": "email-03",
    "category": "Email",
    "difficulty": "hard",
    "isPhishing": true,
    "title": "Professor shares a form",
    "context": "All of your real emails from your professor come from addresses ending in @psu.edu.ph.",
    "evidence": {
      "from": "Dr. Maria Reyes <maria.reyes.faculty@gmail.com>",
      "subject": "Grade adjustment form: please fill out today",
      "body": "Hello Jean, please complete this shared form so I can finalize your section's adjustments before the deadline tonight. Sign in with your school account to open it.",
      "links": [
        {
          "text": "Open shared form",
          "url": "https://docs-google.shared-files.net/forms/adjust"
        }
      ]
    },
    "clues": [
      "Display name matches your professor but the address is a personal Gmail account",
      "Her real emails come from @psu.edu.ph",
      "Link domain is shared-files.net, not google.com",
      "Asks you to sign in with your school account",
      "Deadline is tonight"
    ],
    "explanation": "This is a targeted (spear) phishing email that borrows a real person's name. Display names are easy to fake, so check the actual address and the link's real domain. Confirm with the professor through the official channel."
  },
  {
    "id": "email-04",
    "category": "Email",
    "difficulty": "easy",
    "isPhishing": false,
    "title": "Order confirmation",
    "context": "You placed an order on TindaHub about ten minutes ago.",
    "evidence": {
      "from": "TindaHub Orders <orders@tindahub.ph>",
      "subject": "Order #TH-482913 confirmed",
      "body": "Hi Jean, thanks for your order. Your wireless mouse (₱649) will ship within 2 days. You can track it anytime in the TindaHub app under My Orders.",
      "links": [
        {
          "text": "View order",
          "url": "https://www.tindahub.ph/orders/TH-482913"
        }
      ]
    },
    "clues": [
      "Sender and link both use the official tindahub.ph domain",
      "Matches an order you just made",
      "Does not ask for a password, card number, or OTP",
      "Tells you to use the app as an alternative"
    ],
    "explanation": "Everything checks out: the domain is correct, you expected this email, and it asks for no sensitive information."
  },
  {
    "id": "email-05",
    "category": "Email",
    "difficulty": "hard",
    "isPhishing": false,
    "title": "Password reset you requested",
    "context": "You clicked \"Forgot password\" on the TindaHub login page one minute ago.",
    "evidence": {
      "from": "TindaHub Accounts <no-reply@accounts.tindahub.ph>",
      "subject": "Reset your TindaHub password",
      "body": "We received a request to reset your password. This link expires in 30 minutes. If you didn't request this, you can safely ignore this email.",
      "links": [
        {
          "text": "Reset password",
          "url": "https://accounts.tindahub.ph/reset?token=9fa2c1e7"
        }
      ]
    },
    "clues": [
      "You triggered this request yourself, and it arrived right after",
      "accounts.tindahub.ph is a subdomain of the real tindahub.ph domain",
      "Link goes to the same domain as the sender",
      "Says to ignore it if you didn't ask"
    ],
    "explanation": "A password reset email is a common phishing lure, but this one is legitimate: you just requested it and the domain is genuine. The key is checking the domain and whether you initiated it."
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