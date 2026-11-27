import type { IconName } from "@/components/Icon";

export type Module = {
  slug: string;
  name: string;
  icon: IconName;
  short: string;
  title: string; // SEO title
  metaDescription: string;
  intro: string;
  capabilities: { title: string; text: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
};

export const modules: Module[] = [
  {
    slug: "member-share-management",
    name: "Member & Share Management",
    icon: "users",
    short: "KYC-ready member onboarding, share capital, nominees and dividend in one register.",
    title: "Member & Share Management Software for Credit Societies",
    metaDescription:
      "Digitise your member register: KYC, Aadhaar/PAN capture, share capital allotment and transfer, nominees, dividend calculation and member ledgers for credit co-operative societies.",
    intro:
      "Every credit society starts with its members. Infotech Core System keeps a single, audit-ready member register — from admission and KYC to share allotment, transfer, refund and annual dividend.",
    capabilities: [
      { title: "Digital admission & KYC", text: "Capture photo, signature, Aadhaar, PAN and address proof with maker-checker approval before a member is activated." },
      { title: "Share capital ledger", text: "Allot, transfer and refund shares with automatic certificate numbering and a share register you can print for the AGM." },
      { title: "Dividend automation", text: "Calculate dividend on share balances as per your bye-laws, then post it to savings accounts in a single batch." },
      { title: "Nominee & guarantor records", text: "Link nominees, joint holders and guarantors to every account and loan so nothing is missed at claim time." },
      { title: "Member 360° view", text: "See all deposits, loans, overdues, guarantees and transactions of a member on one screen." },
      { title: "Bulk import", text: "Migrate existing members from Excel or your old software with validation and duplicate checks." },
    ],
    benefits: ["Faster member onboarding at the counter", "AGM-ready share and member registers", "Fewer KYC gaps during audit"],
    faqs: [
      { q: "Can we migrate our existing member data?", a: "Yes. Our onboarding team imports members, shares and balances from Excel or your existing software and reconciles opening balances with you before go-live." },
      { q: "Does it support different member types?", a: "Yes — regular (A-class), nominal (B-class) and associate members can be configured with different rights and share rules." },
    ],
  },
  {
    slug: "savings-current-accounts",
    name: "Savings & Current Accounts",
    icon: "wallet",
    short: "Savings, current and pigmy-linked accounts with automatic interest posting.",
    title: "Savings Account Software for Co-operative Credit Societies",
    metaDescription:
      "Manage savings and current accounts with daily-product interest calculation, passbook printing, cheque book issue, standing instructions and dormant account control.",
    intro:
      "Run counter operations like a bank. Open accounts in minutes, post deposits and withdrawals with signature verification, print passbooks and let interest calculate itself.",
    capabilities: [
      { title: "Configurable products", text: "Set minimum balance, interest rate slabs, charges and withdrawal limits per savings product." },
      { title: "Daily-product interest", text: "Interest is computed on daily balances and posted monthly, quarterly or half-yearly — no manual sheets." },
      { title: "Passbook & statement printing", text: "Print passbooks on dot-matrix or laser printers and share PDF statements with members." },
      { title: "Standing instructions", text: "Auto-transfer from savings to RD, loan EMI or share accounts on a schedule." },
      { title: "Dormant & frozen controls", text: "Automatically flag inactive accounts and enforce freeze or lien marks." },
      { title: "Signature verification", text: "View the member's photo and signature on every withdrawal for safer counter operations." },
    ],
    benefits: ["Shorter queues at the counter", "Zero manual interest calculation", "Clear audit trail for every transaction"],
    faqs: [
      { q: "Can interest rates differ for senior citizens or staff?", a: "Yes. You can set rate slabs by member category, balance or product." },
    ],
  },
  {
    slug: "fixed-deposit-software",
    name: "Fixed Deposits (FD)",
    icon: "lock",
    short: "FD schemes with cumulative or periodic payout, auto-renewal and maturity alerts.",
    title: "Fixed Deposit (FD) Software for Credit Co-operative Societies",
    metaDescription:
      "Create FD schemes with cumulative and periodic interest payout, auto-renewal, premature closure rules, TDS handling, FD receipts and maturity alerts for credit societies.",
    intro:
      "Launch new FD schemes in minutes and let the system handle interest accrual, payouts, renewals and maturity reminders — accurately and on time.",
    capabilities: [
      { title: "Flexible schemes", text: "Monthly, quarterly or cumulative interest, special tenures and senior-citizen rates." },
      { title: "Auto-renewal & maturity", text: "Renew on maturity automatically or transfer proceeds to savings, with SMS reminders to members." },
      { title: "Premature closure rules", text: "Apply penal interest rates automatically when a deposit is closed early." },
      { title: "Interest accrual & provisioning", text: "Month-end accrual entries are posted to the ledger so your balance sheet always reflects liabilities." },
      { title: "FD receipts", text: "Print serial-numbered FD receipts with QR verification." },
      { title: "Loan against FD", text: "Sanction overdraft or loan against deposit with automatic lien marking." },
    ],
    benefits: ["Launch festival or special schemes quickly", "No missed maturities", "Accurate liability provisioning"],
    faqs: [
      { q: "Does the software handle TDS on interest?", a: "Where applicable to your society, TDS rules and Form 15G/15H tracking can be enabled per member." },
    ],
  },
  {
    slug: "recurring-deposit-software",
    name: "Recurring Deposits (RD)",
    icon: "repeat",
    short: "RD accounts with instalment tracking, late fees and maturity calculations.",
    title: "Recurring Deposit (RD) Software for Credit Societies",
    metaDescription:
      "Recurring deposit management with instalment schedules, late-fee rules, auto-debit from savings, agent collection and maturity value calculation.",
    intro:
      "Track every RD instalment — whether collected at the counter, by an agent in the field, or auto-debited from savings — with exact maturity values.",
    capabilities: [
      { title: "Instalment schedules", text: "Monthly, weekly or custom frequencies with automatic due-date generation." },
      { title: "Late-fee automation", text: "Define penalty per delayed instalment and let the system apply it consistently." },
      { title: "Auto-debit", text: "Debit instalments from a linked savings account on the due date." },
      { title: "Agent-wise collection", text: "Assign RD accounts to agents and track their collections and commission." },
      { title: "Maturity calculator", text: "Show members their exact maturity amount at account opening." },
      { title: "Overdue reports", text: "Lists of missed instalments by agent, branch or scheme." },
    ],
    benefits: ["Higher RD retention", "Consistent penalty enforcement", "Clear agent accountability"],
    faqs: [
      { q: "Can RD instalments be collected through the mobile app?", a: "Yes. Field agents can collect RD instalments through the collection app with instant SMS receipts." },
    ],
  },
  {
    slug: "daily-deposit-collection-app",
    name: "Daily Deposit & Agent App",
    icon: "phone",
    short: "Android collection app for pigmy / daily deposit agents with instant receipts.",
    title: "Daily Deposit (Pigmy) Collection App for Credit Societies",
    metaDescription:
      "Android daily deposit and pigmy collection app for field agents: GPS-tagged collections, offline mode, instant SMS/receipt, agent commission and end-of-day settlement.",
    intro:
      "Give your field agents a fast, simple Android app. Every rupee collected is recorded with time, location and an instant receipt to the member — and reconciled with the branch at day end.",
    capabilities: [
      { title: "Offline-first collection", text: "Agents can collect in low-network areas; data syncs automatically when connectivity returns." },
      { title: "Instant receipts", text: "Members receive an SMS or printed receipt (Bluetooth printer) the moment money is collected." },
      { title: "GPS & time stamps", text: "Each collection is tagged so supervisors can verify routes and visits." },
      { title: "Collection limits", text: "Set per-agent cash limits and block collections when limits are exceeded." },
      { title: "Commission engine", text: "Agent commission is calculated automatically on collections, slab or flat." },
      { title: "Day-end settlement", text: "Agents hand over cash against a system-generated settlement sheet at the branch." },
    ],
    benefits: ["Reduce cash leakage in the field", "Members trust instant receipts", "Faster day-end reconciliation"],
    faqs: [
      { q: "Does the agent app work without internet?", a: "Yes. The app stores collections securely on the device and syncs when the network is available, with duplicate protection." },
      { q: "Can members also use a mobile app?", a: "Yes. A member app for balances, statements, loan dues and notifications is available on the Growth and Enterprise plans." },
    ],
  },
  {
    slug: "loan-management-software",
    name: "Loan Management",
    icon: "banknote",
    short: "Loan origination to closure: EMI schedules, guarantors, NPA and recovery.",
    title: "Loan Management Software for Credit Co-operative Societies",
    metaDescription:
      "End-to-end loan management for credit societies: personal, business, vehicle, housing and deposit-linked loans with EMI schedules, guarantors, NPA classification, overdue tracking and recovery.",
    intro:
      "From application to closure, manage every loan product your society offers — with configurable interest methods, guarantor checks, sanction workflows and automatic NPA classification.",
    capabilities: [
      { title: "Any loan product", text: "Personal, business, vehicle, housing, staff, cash-credit and loan against deposits." },
      { title: "Interest methods", text: "Reducing balance, flat rate, daily product and penal interest — configured per product." },
      { title: "Sanction workflow", text: "Multi-level approval with document checklists, guarantor eligibility and exposure limits." },
      { title: "EMI & repayment", text: "Auto-generated repayment schedules, part-payments, foreclosure and rescheduling." },
      { title: "NPA & provisioning", text: "Automatic asset classification (standard, sub-standard, doubtful, loss) with provisioning reports." },
      { title: "Recovery & notices", text: "Overdue lists, SMS reminders and printable demand notices for defaulters and guarantors." },
    ],
    benefits: ["Faster loan turnaround", "Early warning on overdues", "Audit-ready NPA reporting"],
    faqs: [
      { q: "Can we collect EMIs via NACH or UPI?", a: "Yes. Integrations for e-NACH mandates and UPI collections are available through our banking partners on the Growth and Enterprise plans." },
    ],
  },
  {
    slug: "gold-loan-software",
    name: "Gold Loan",
    icon: "gem",
    short: "Ornament-wise valuation, LTV control, packet tracking and auction workflow.",
    title: "Gold Loan Software for Credit Co-operative Societies",
    metaDescription:
      "Gold loan software with ornament-wise valuation, purity and weight capture, LTV limits, daily gold rate, packet and locker tracking, renewal and auction management.",
    intro:
      "Disburse gold loans in minutes with accurate valuation, strict loan-to-value controls and complete custody tracking of every packet.",
    capabilities: [
      { title: "Ornament-wise valuation", text: "Record item type, gross & net weight, purity and photos for each ornament." },
      { title: "Daily gold rate & LTV", text: "Update the gold rate daily; the system enforces your maximum loan-to-value." },
      { title: "Packet & locker tracking", text: "Seal number, locker location and custody movements are logged for every packet." },
      { title: "Renewal & part-release", text: "Renew loans, release partial ornaments and recalculate eligibility instantly." },
      { title: "Auction management", text: "Notices, auction lists and settlement of auction proceeds against dues." },
      { title: "Appraiser commission", text: "Track appraiser charges and commissions automatically." },
    ],
    benefits: ["Disburse in minutes, not hours", "LTV risk under control", "Full custody audit trail"],
    faqs: [
      { q: "Can we attach ornament photos?", a: "Yes. Photos can be captured from a webcam or phone and are stored with the loan record." },
    ],
  },
  {
    slug: "accounting-software",
    name: "Accounting & Finance",
    icon: "book",
    short: "Real-time double-entry ledger, day book, trial balance, P&L and balance sheet.",
    title: "Accounting Software for Credit Co-operative Societies",
    metaDescription:
      "Real-time double-entry accounting for credit societies: day book, cash book, general ledger, trial balance, profit & loss, balance sheet, inter-branch accounts and year-end closing.",
    intro:
      "Every transaction posts to the general ledger in real time. Close your books daily, monthly or annually with confidence and produce statements in the formats your auditor expects.",
    capabilities: [
      { title: "Real-time ledger", text: "Deposits, loans and expenses post automatically — no separate accounting entry." },
      { title: "Day book & cash book", text: "Branch-wise day books and denomination-wise cash tallies at day end." },
      { title: "Financial statements", text: "Trial balance, profit & loss, balance sheet and receipts & payments on demand." },
      { title: "Inter-branch accounting", text: "Automatic head-office and branch reconciliation entries." },
      { title: "Bank reconciliation", text: "Match society bank accounts with statements and track un-reconciled items." },
      { title: "Year-end closing", text: "Profit appropriation, reserve fund transfers and carry-forward in a guided process." },
    ],
    benefits: ["Books tally every day", "Faster statutory audit", "No duplicate data entry"],
    faqs: [
      { q: "Can we export data to Excel or Tally?", a: "Yes. All reports export to Excel and PDF, and ledger data can be exported for external accounting tools." },
    ],
  },
  {
    slug: "compliance-mis-reports",
    name: "MIS, Audit & Compliance",
    icon: "shield",
    short: "Registrar returns, audit reports, CD ratio, ALM and 200+ MIS reports.",
    title: "MIS & Compliance Reports for Credit Co-operative Societies",
    metaDescription:
      "200+ ready MIS and compliance reports for credit societies: registrar annual returns, audit schedules, CD ratio, liquidity, ALM, NPA, overdue and branch performance dashboards.",
    intro:
      "Stay ready for your registrar, auditors and board meetings. Generate statutory schedules and management reports in a click instead of compiling them in spreadsheets.",
    capabilities: [
      { title: "Statutory schedules", text: "Formats aligned to state RCS and Multi-State Co-operative Societies Act reporting needs." },
      { title: "Audit trail", text: "Every create, edit and approval is logged with user, time and IP." },
      { title: "Board & AGM reports", text: "Membership growth, deposit mix, loan portfolio and profitability snapshots." },
      { title: "Liquidity & CD ratio", text: "Track credit-deposit ratio, liquidity and investments against your policy." },
      { title: "Dashboards", text: "Live branch, product and agent performance dashboards for management." },
      { title: "Scheduled reports", text: "Email key reports to directors automatically every day or month." },
    ],
    benefits: ["Registrar returns without spreadsheets", "Smooth audits", "Data-driven board meetings"],
    faqs: [
      { q: "Are reports customisable for our state registrar?", a: "Yes. We configure report formats to match your state's RCS requirements during onboarding." },
    ],
  },
  {
    slug: "multi-branch-core-banking",
    name: "Multi-Branch Core Banking",
    icon: "building",
    short: "Centralised data across branches with any-branch banking and role controls.",
    title: "Multi-Branch Core Banking Software for Credit Societies",
    metaDescription:
      "Centralised cloud core banking for multi-branch and multi-state credit co-operative societies: any-branch banking, head-office control, role-based access and consolidated reporting.",
    intro:
      "Add branches without adding servers. All branches work on one central cloud database, so members can transact at any branch and head office sees everything in real time.",
    capabilities: [
      { title: "Any-branch banking", text: "Members can deposit or withdraw at any branch with instant balance updates." },
      { title: "Head-office control", text: "Set products, rates and limits centrally and push them to all branches." },
      { title: "Role-based access", text: "Granular permissions for cashiers, officers, managers and auditors." },
      { title: "Maker-checker", text: "Dual authorisation for sensitive transactions and master changes." },
      { title: "Consolidated reports", text: "Society-wide balance sheet and MIS with branch drill-down." },
      { title: "Multi-state ready", text: "Supports operations across states for multi-state co-operative societies." },
    ],
    benefits: ["Open new branches in a day", "One version of the truth", "Stronger internal controls"],
    faqs: [
      { q: "Is there a limit on the number of branches?", a: "No hard limit. Plans are priced by branch count, and Enterprise supports unlimited branches." },
    ],
  },
];

export type Solution = {
  slug: string;
  name: string;
  icon: IconName;
  short: string;
  title: string;
  metaDescription: string;
  intro: string;
  challenges: string[];
  howWeHelp: { title: string; text: string }[];
  keyModules: string[]; // module slugs
};

export const solutions: Solution[] = [
  {
    slug: "multi-state-credit-cooperative-society",
    name: "Multi-State Credit Co-operative Societies",
    icon: "globe",
    short: "Centralised operations and compliance across states and branches.",
    title: "Software for Multi-State Credit Co-operative Societies (MSCS)",
    metaDescription:
      "Cloud core banking software for multi-state credit co-operative societies: multi-branch operations, MSCS Act reporting, audit trail, agent apps and consolidated MIS.",
    intro:
      "Multi-state societies need bank-grade control across many branches and agents. Infotech Core System centralises operations so head office can grow without losing visibility.",
    challenges: [
      "Data spread across branches in different states",
      "Heavy reporting and audit requirements",
      "Large field agent networks to supervise",
      "Need for strong maker-checker controls",
    ],
    howWeHelp: [
      { title: "One central database", text: "Real-time consolidation across all branches and states." },
      { title: "Compliance-ready reporting", text: "Annual return, audit and board report formats prepared from live data." },
      { title: "Agent network control", text: "Collection app with limits, GPS tags and commission automation." },
    ],
    keyModules: ["multi-branch-core-banking", "compliance-mis-reports", "daily-deposit-collection-app", "loan-management-software"],
  },
  {
    slug: "urban-credit-society",
    name: "Urban & Rural Credit Societies",
    icon: "home",
    short: "Affordable, easy-to-use banking software for state-registered societies.",
    title: "Software for Urban & Rural Credit Co-operative Societies",
    metaDescription:
      "Easy, affordable cloud software for state-registered urban and rural credit co-operative societies: deposits, loans, gold loan, accounting and registrar reports.",
    intro:
      "Whether you run a single office or a handful of branches, get all the essentials of core banking without servers, IT staff or large upfront costs.",
    challenges: [
      "Manual registers and Excel sheets",
      "Limited IT staff and budget",
      "Time-consuming registrar and audit reports",
      "Members expecting SMS alerts and receipts",
    ],
    howWeHelp: [
      { title: "No servers to maintain", text: "Runs securely in the cloud with automatic backups." },
      { title: "Simple for staff", text: "Clean screens and keyboard-friendly counter operations." },
      { title: "Ready reports", text: "Statutory and audit reports generated from daily work." },
    ],
    keyModules: ["savings-current-accounts", "fixed-deposit-software", "gold-loan-software", "accounting-software"],
  },
  {
    slug: "employees-credit-society",
    name: "Employees' Credit Societies",
    icon: "briefcase",
    short: "Salary-deduction recoveries, thrift deposits and member loans for staff societies.",
    title: "Software for Employees' Co-operative Credit Societies",
    metaDescription:
      "Employees' credit society software with payroll deduction schedules, thrift / compulsory deposits, surety loans, dividend and member statements.",
    intro:
      "Staff credit societies run on monthly salary deductions. Generate recovery schedules for the employer, post receipts in bulk and keep members informed automatically.",
    challenges: [
      "Monthly payroll recovery lists",
      "Thrift and compulsory deposit tracking",
      "Surety-based loan eligibility",
      "Transparent member statements",
    ],
    howWeHelp: [
      { title: "Recovery schedules", text: "Generate department-wise deduction lists and post receipts in one upload." },
      { title: "Surety checks", text: "Validate guarantor exposure before sanctioning loans." },
      { title: "Member self-service", text: "Members view balances and loan dues on mobile." },
    ],
    keyModules: ["member-share-management", "recurring-deposit-software", "loan-management-software", "accounting-software"],
  },
  {
    slug: "thrift-mahila-credit-society",
    name: "Thrift & Women's Credit Groups",
    icon: "heart",
    short: "Small-ticket savings and loans with field collection and group tracking.",
    title: "Software for Thrift, Mahila & Small Credit Co-operatives",
    metaDescription:
      "Simple software for thrift societies, mahila credit co-operatives and small credit groups: small-ticket savings, group loans, daily collection and SMS alerts.",
    intro:
      "Small-ticket, high-frequency savings and loans need a simple system and a reliable field app. We make both affordable.",
    challenges: [
      "High volume of small transactions",
      "Field collection in low-network areas",
      "Group or joint-liability loans",
      "Limited computer literacy among staff",
    ],
    howWeHelp: [
      { title: "Offline agent app", text: "Collect anywhere and sync later." },
      { title: "Group lending", text: "Track loans by group with joint liability." },
      { title: "Hindi & regional UI", text: "Interface language options for staff and members." },
    ],
    keyModules: ["daily-deposit-collection-app", "savings-current-accounts", "loan-management-software", "compliance-mis-reports"],
  },
];

export const faqs = [
  {
    q: "What is credit co-operative society software?",
    a: "It is core banking software built for credit co-operative societies. It manages members and share capital, deposits (savings, FD, RD, daily deposits), loans, accounting and statutory reports in one system, replacing manual registers and spreadsheets.",
  },
  {
    q: "Is Infotech Core System cloud-based?",
    a: "Yes. It is a SaaS platform hosted on secure Indian data centres. You only need a browser and internet connection — no servers, installation or IT staff at your branches.",
  },
  {
    q: "Is our society's data secure?",
    a: "Data is encrypted in transit and at rest, backed up automatically every day, and protected with role-based access, two-factor login and a complete audit trail of every action.",
  },
  {
    q: "Does it work for multi-state co-operative societies?",
    a: "Yes. Multi-branch, any-branch banking and consolidated reporting are built in, making it suitable for state-registered and multi-state credit co-operative societies.",
  },
  {
    q: "How long does implementation take?",
    a: "Most single-branch societies go live within 7–15 days, including data migration and staff training. Multi-branch roll-outs are planned branch by branch.",
  },
  {
    q: "Can we migrate from our existing software?",
    a: "Yes. We migrate members, accounts, balances and loan schedules from Excel or most existing software, and reconcile opening balances with you before go-live.",
  },
  {
    q: "Is there a mobile app for agents and members?",
    a: "Yes. An Android collection app for daily deposit / pigmy agents is included, and a member app for balances, statements and loan dues is available on higher plans.",
  },
  {
    q: "Do you provide training and support?",
    a: "Every plan includes online training for staff, phone/WhatsApp support during business hours, and regular feature updates at no extra cost.",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "₹2,499",
    period: "/month",
    note: "billed annually · 1 branch",
    description: "For new and single-office credit societies going digital.",
    features: [
      "1 branch, up to 2,000 members",
      "Members, shares, savings, FD, RD",
      "Loans & gold loan",
      "Real-time accounting & 100+ reports",
      "SMS alerts (credits extra)",
      "Daily backups & email support",
    ],
    cta: "Start free demo",
    featured: false,
  },
  {
    name: "Growth",
    price: "₹5,999",
    period: "/month",
    note: "billed annually · up to 5 branches",
    description: "For growing societies with branches and field agents.",
    features: [
      "Up to 5 branches, unlimited members",
      "Everything in Starter",
      "Daily deposit agent app",
      "Member mobile app",
      "Maker-checker & audit trail",
      "e-NACH / UPI collection integrations",
      "Priority phone & WhatsApp support",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    note: "multi-state & large societies",
    description: "For multi-state societies needing scale and custom controls.",
    features: [
      "Unlimited branches & agents",
      "Everything in Growth",
      "Custom reports & workflows",
      "Dedicated account manager",
      "On-site training options",
      "SLA-backed uptime",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export const featureHighlights: { icon: IconName; title: string; text: string }[] = [
  { icon: "cloud", title: "100% cloud, zero servers", text: "Access from any branch on any browser. We handle hosting, upgrades and backups." },
  { icon: "shield", title: "Bank-grade security", text: "Encryption, two-factor login, IP restrictions, maker-checker and full audit trail." },
  { icon: "phone", title: "Agent & member apps", text: "Android collection app with offline mode, plus a member app for balances and dues." },
  { icon: "chart", title: "200+ MIS reports", text: "Statutory, audit, board and branch reports — exported to Excel or PDF in seconds." },
  { icon: "message", title: "SMS & WhatsApp alerts", text: "Automatic alerts for deposits, withdrawals, EMIs, maturities and overdues." },
  { icon: "zap", title: "UPI, NACH & payment integrations", text: "Collect EMIs and deposits digitally through banking-partner integrations." },
  { icon: "building", title: "Multi-branch core banking", text: "Any-branch banking, central product control and consolidated books." },
  { icon: "languages", title: "English, Hindi & regional", text: "Interface language options so every staff member is comfortable." },
];

export const steps = [
  { title: "Free demo", text: "A 30-minute walkthrough of the modules your society actually uses." },
  { title: "Configuration", text: "We set up your products, interest rates, charges and bye-law rules." },
  { title: "Data migration", text: "Members, accounts and balances imported and reconciled with you." },
  { title: "Training & go-live", text: "Staff trained online; we stay with you through the first day-end." },
];
