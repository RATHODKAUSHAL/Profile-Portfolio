export type BlogContentBlock =
  | {
      type: "heading"
      text: string
    }
  | {
      type: "paragraph"
      text: string
    }
  | {
      type: "list"
      items: string[]
    }
  | {
      type: "code"
      language: string
      code: string
    }
  | {
      type: "tip" | "note" | "example"
      title: string
      text: string
    }
  | {
      type: "quote"
      text: string
      author: string
    }

export type BlogPost = {
  slug: string
  title: string
  // Search title (50-60 chars incl. " | Kaushal Rathod") when the display title is too long.
  seoTitle?: string
  description: string
  date: string
  // Last content update (YYYY-MM-DD); used for dateModified and the sitemap.
  updated?: string
  dateLabel: string
  readTime: string
  category: string
  tags: string[]
  keywords: string[]
  author: {
    name: string
    title: string
  }
  takeaways?: string[]
  faqs?: Array<{
    question: string
    answer: string
  }>
  sources?: Array<{
    label: string
    url: string
  }>
  content: BlogContentBlock[]
}

export const baseKeywords = [
  "developer blog",
  "full-stack engineering",
  "Next.js",
  "React",
  "TypeScript",
  "web performance",
  "developer productivity",
  "system design",
]

// Read time is derived from the content (see withReadTime) so it can't drift.
type BlogPostSource = Omit<BlogPost, "readTime">

const WORDS_PER_MINUTE = 220

const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length

export function getWordCount(post: Pick<BlogPost, "content" | "takeaways" | "faqs">) {
  const blocks = post.content.reduce((total, block) => {
    if (block.type === "list") return total + countWords(block.items.join(" "))
    if (block.type === "code") return total + countWords(block.code)
    if (block.type === "tip" || block.type === "note" || block.type === "example") {
      return total + countWords(`${block.title} ${block.text}`)
    }
    return total + countWords(block.text)
  }, 0)
  const takeaways = countWords((post.takeaways ?? []).join(" "))
  const faqs = countWords((post.faqs ?? []).map((faq) => `${faq.question} ${faq.answer}`).join(" "))
  return blocks + takeaways + faqs
}

const withReadTime = (post: BlogPostSource): BlogPost => ({
  ...post,
  readTime: `${Math.max(1, Math.round(getWordCount(post) / WORDS_PER_MINUTE))} min read`,
})

const blogPostSources: BlogPostSource[] = [
  {
    slug: "outsourcing-software-development-to-india-guide",
    title: "Outsourcing Software Development to India: A Developer's Honest Guide for 2026",
    seoTitle: "Outsourcing Software Development to India | Kaushal Rathod",
    description:
      "Outsourcing software development to India? A developer in Ahmedabad explains how to choose a partner, avoid common mistakes and keep ownership of your code.",
    date: "2026-12-23",
    dateLabel: "Dec 23, 2026",
    category: "Outsourcing",
    tags: ["Outsourcing", "India", "Hiring Developers", "Project Management"],
    keywords: [
      "outsourcing software development to India",
      "outsource software development to India",
      "hire software developers in India",
      "offshore software development India",
      "software development partner India",
      "Indian software developer for startups",
      "remote developer India time zone",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    takeaways: [
      "Outsourcing to India works best when you buy outcomes and clear communication, not just a low hourly rate.",
      "Start with a small paid pilot before you commit to a full project.",
      "Own your code, repositories, domains and cloud accounts from day one.",
      "Plan for the time difference: India (IST, UTC+5:30) overlaps well with European working hours and with early mornings in the US.",
      "A written scope, weekly demos and a shared task board prevent most outsourcing failures.",
    ],
    faqs: [
      {
        question: "Is outsourcing software development to India still a good idea in 2026?",
        answer:
          "Yes, if you choose the partner carefully. India has a very large pool of experienced web and mobile developers. The projects that go well are the ones with a clear scope, regular demos and direct access to the people writing the code.",
      },
      {
        question: "How do I protect my code and ideas when I outsource to India?",
        answer:
          "Sign an agreement that assigns all intellectual property to you, add an NDA if needed, and keep the Git repository, cloud accounts, domains and app store accounts under your own company. Give the developers access instead of letting them own these accounts.",
      },
      {
        question: "What is the time difference when working with developers in India?",
        answer:
          "India uses IST (UTC+5:30) all year. That gives several shared working hours with the UK and Europe, and a morning overlap with the US East Coast if the team starts or finishes a little earlier or later.",
      },
      {
        question: "Should I hire a freelancer or an agency in India?",
        answer:
          "A freelancer is often the best fit for a focused product or an MVP where you want to talk directly to the developer. An agency makes sense when you need several roles at once, such as design, backend, mobile and QA, under one contract.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text:
          "I'm a software developer in Ahmedabad, India, and I build web platforms and mobile apps for companies at home and abroad. People who ask me about outsourcing usually have the same worry: will it save money, or will it turn into months of missed deadlines? This guide is my honest answer, written from the developer's side of the table.",
      },
      {
        type: "heading",
        text: "Why companies outsource software development to India",
      },
      {
        type: "list",
        items: [
          "**A large talent pool.** India has a huge number of developers working with modern stacks such as Next.js, React, Node.js, Laravel, React Native and Flutter.",
          "**Lower total cost.** Rates are usually lower than in Western Europe or the US, but the real saving comes from a team that ships the right thing the first time.",
          "**Useful time zones.** Work can continue while your own team is offline, and there is still enough overlap for daily calls.",
          "**English as a working language.** Most Indian tech teams write specs, code reviews and documentation in English.",
        ],
      },
      {
        type: "heading",
        text: "Why outsourcing projects fail (and it is rarely the code)",
      },
      {
        type: "paragraph",
        text:
          "When an outsourced project goes wrong, the cause is usually not a lack of skill. It is a vague brief, no one checking progress for weeks, or a partner who says yes to everything. These are the patterns I see most often:",
      },
      {
        type: "list",
        items: [
          "A one-page idea turned into a fixed price without a written list of features.",
          "Weeks without a working demo, so problems are discovered too late.",
          "The client talks to a salesperson, never to the developer building the product.",
          "The agency owns the repository, the server and the app store account, so leaving is painful.",
          "No tests and no staging environment, so every release breaks something else.",
        ],
      },
      {
        type: "heading",
        text: "How to choose a software development partner in India",
      },
      {
        type: "list",
        items: [
          "**Look at real, live work.** Ask for products you can open and use, not just screenshots. Case studies should explain what was built and what the developer actually did.",
          "**Talk to the person who will write the code.** A 30-minute call tells you more about communication than any proposal.",
          "**Ask how they would build it.** A good developer asks questions about your users and pushes back on features that add cost without value.",
          "**Check how they work.** Version control, code review, automated tests, a staging server and a release process are signs of a professional team.",
          "**Start with a paid pilot.** One or two weeks on a small, real feature shows quality, speed and communication before you sign a big contract.",
        ],
      },
      {
        type: "tip",
        title: "Keep ownership from day one",
        text:
          "Create the GitHub or GitLab organisation, the cloud account, the domain and the app store accounts under your company, then invite the developers. If the relationship ends, you keep everything.",
      },
      {
        type: "heading",
        text: "Engagement models: fixed price, time and material, or a dedicated developer",
      },
      {
        type: "list",
        items: [
          "**Fixed price** suits a small, well-defined scope. It needs a detailed feature list, otherwise every change becomes a negotiation.",
          "**Time and material** suits products that will change as you learn from users. You pay for the hours worked and can change priorities every week.",
          "**A dedicated developer or team** suits long-term products. The same people stay on your product and build deep knowledge of it.",
        ],
      },
      {
        type: "heading",
        text: "Making the time difference work for you",
      },
      {
        type: "paragraph",
        text:
          "India is on IST (UTC+5:30) all year round. In practice that means a comfortable overlap with the UK and Europe during their morning and early afternoon, and a short overlap with the US East Coast early in the morning. Agree on two or three fixed hours for calls, and do everything else in writing: a shared task board, short written updates and recorded demos.",
      },
      {
        type: "example",
        title: "A simple weekly rhythm that works",
        text:
          "Monday: agree the goals for the week. Daily: a short written update with what was done, what is next and any blockers. Friday: a live demo on the staging server and a quick review of priorities.",
      },
      {
        type: "heading",
        text: "What this looks like in real projects",
      },
      {
        type: "paragraph",
        text:
          "[Trukky Enterprise](/projects/trukky-enterprise) is a transport management system I work on, with a Next.js frontend, a Laravel API, automated tests and scripted releases. Process like this is what keeps a product stable as it grows. The [Oryen Solutions website](/projects/oryen-solutions) is a different kind of project: a marketing site I built from scratch with technical SEO and GEO, so the company is found on Google and in AI answers.",
      },
      {
        type: "heading",
        text: "A checklist before you sign",
      },
      {
        type: "list",
        items: [
          "A written scope with features, user roles and what is out of scope.",
          "An agreement that gives you full ownership of code and designs.",
          "Your own repository, cloud, domain and store accounts.",
          "A demo schedule and a named point of contact.",
          "A staging environment and a definition of done for each feature.",
          "A plan for support and bug fixes after launch.",
        ],
      },
      {
        type: "paragraph",
        text:
          "If you are planning to outsource a web or mobile project to India, I'm happy to look at your idea and tell you honestly how I would approach it. You can [see my projects](/projects) or [send me a short brief](/contact).",
      },
    ],
  },
  {
    slug: "react-native-app-development-cost-europe-2026",
    title: "How Much Does React Native App Development Cost in Europe in 2026?",
    seoTitle: "React Native App Cost in Europe (2026) | Kaushal Rathod",
    description:
      "What does a React Native app cost in Europe in 2026? What drives cross-platform app cost, how to estimate it, and how far to trust online cost estimates.",
    date: "2026-12-23",
    dateLabel: "Dec 23, 2026",
    category: "App Development Cost",
    tags: ["React Native", "Cross-Platform", "App Cost", "Estimation"],
    keywords: [
      "how much does React Native app development cost in Europe in 2026",
      "React Native app development cost",
      "cross-platform app development cost",
      "mobile app cost Europe 2026",
      "online cost estimates",
      "app cost calculator",
      "React Native vs native app cost",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    takeaways: [
      "The cost of a React Native app is mostly hours multiplied by an hourly rate, so the scope matters more than the framework.",
      "One codebase for iOS and Android usually costs less than two native apps, but native modules, complex animations and offline sync add time.",
      "The backend, admin panel, design, testing and app store release are often bigger than the app screens themselves.",
      "Online cost estimates are useful for a first range, but only a written scope gives a price you can plan around.",
      "Budget for maintenance every year: OS updates, library upgrades and store policy changes never stop.",
    ],
    faqs: [
      {
        question: "Is a React Native app cheaper than building separate iOS and Android apps?",
        answer:
          "Usually, yes. Most of the code, the screens and the business logic are shared between iOS and Android, so you build and test one app instead of two. Features that need custom native code, such as advanced camera or AR features, reduce the saving because that part is written twice.",
      },
      {
        question: "What makes a React Native app expensive?",
        answer:
          "The biggest cost drivers are the number of screens and user roles, the backend and admin panel, integrations such as payments, maps and chat, offline support, custom native modules, the design level, testing and the work needed to publish and maintain the app.",
      },
      {
        question: "Are online app cost calculators accurate?",
        answer:
          "They are good for a quick first range, because they add up typical effort for common features. They cannot see your edge cases, integrations or quality expectations, so treat the number as a starting point for a conversation, not a quote.",
      },
      {
        question: "How can I reduce the cost of a cross-platform app?",
        answer:
          "Launch with a small MVP, use proven services for authentication, payments and notifications instead of building them, share one backend between web and mobile, and keep the first design simple. Add features once real users ask for them.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text:
          "It is the first question almost every founder asks: how much will my app cost? The honest answer is \"it depends\", but that is not useful on its own. In this guide I explain what actually drives the cost of a React Native app for a company in Europe in 2026, show a simple way to estimate it yourself, and explain how far you can trust online cost estimates.",
      },
      {
        type: "note",
        title: "About the numbers in this article",
        text:
          "Rates and hours below are examples to show the method. They are not market data. Rates vary a lot between countries, freelancers and agencies, so always replace them with the quotes you actually receive.",
      },
      {
        type: "heading",
        text: "Why cross-platform app development often costs less",
      },
      {
        type: "paragraph",
        text:
          "React Native lets one team build an iOS and an Android app from one TypeScript codebase. Screens, navigation, business logic and API calls are written once. Compared with two separate native apps, that usually means less development, one set of tests and one release process. That is why cross-platform app development cost is often lower for typical business apps such as booking, delivery, marketplace or internal tools.",
      },
      {
        type: "paragraph",
        text:
          "The saving shrinks when an app needs deep device features. In my [Parcel Measurement](/projects/parcel-measurement) app, the measuring maths and screens are shared React Native code, but cargo detection and the AR scanner needed separate Swift and Kotlin modules. That native part is built and tested twice, once per platform.",
      },
      {
        type: "heading",
        text: "What drives the cost of a React Native app",
      },
      {
        type: "list",
        items: [
          "**Screens and user roles.** A customer app with 10 screens is very different from an app with customer, driver and admin roles.",
          "**Backend and admin panel.** The API, database and admin dashboard are often as big as the app itself.",
          "**Integrations.** Payments, maps, chat, push notifications, analytics and third-party APIs each add design, build and testing time.",
          "**Offline support and sync.** Apps that must work without a connection need careful data handling.",
          "**Native modules.** Camera, AR, Bluetooth or background location features may need Swift and Kotlin code.",
          "**Design.** A clean standard design costs far less than custom illustrations and complex animations.",
          "**Quality and release.** Testing on real devices, fixing edge cases, store listings and review all take time.",
          "**Maintenance.** New iOS and Android versions, library upgrades and store policy changes need regular work after launch.",
        ],
      },
      {
        type: "heading",
        text: "A simple way to estimate your app yourself",
      },
      {
        type: "paragraph",
        text:
          "Every honest estimate follows the same idea: list the features, estimate hours for each, add time for testing and project management, then multiply by the hourly rate. Here is the method as a small formula:",
      },
      {
        type: "code",
        language: "text",
        code:
          "feature hours      = sum of the hours for every feature\nproject hours      = feature hours x 1.3   (testing, fixes, meetings, release)\nestimated cost     = project hours x hourly rate\nbudget to plan for = estimated cost x 1.15 to 1.25 (unknowns)\n",
      },
      {
        type: "example",
        title: "Worked example (illustrative numbers only)",
        text:
          "Imagine an MVP with sign-in, a profile, a list and detail screen, bookings, push notifications and a simple admin panel. Say the features add up to about 400 hours. With 30% for testing and release, that is about 520 project hours. At an example rate of €50 per hour, that is €26,000; at an example rate of €90 per hour, it is €46,800. Add a buffer of 15 to 25% for unknowns. The same scope can produce very different totals depending on who builds it.",
      },
      {
        type: "heading",
        text: "How much does React Native app development cost in Europe in 2026?",
      },
      {
        type: "paragraph",
        text:
          "For a company in Europe, the final price depends mainly on two things: how big the first version is, and whether you work with a local agency, a local freelancer or a remote developer in another country, such as India. The formula above lets you compare offers fairly. Ask each partner for their hours per feature, not just a total, and you will quickly see who has understood your app.",
      },
      {
        type: "tip",
        title: "Compare quotes by hours, not just by totals",
        text:
          "Two quotes with the same total can hide very different assumptions. Ask for a breakdown of features and hours, what is included in testing, and what happens after launch.",
      },
      {
        type: "heading",
        text: "Can you trust online cost estimates?",
      },
      {
        type: "paragraph",
        text:
          "Online cost estimates and app cost calculators are popular because they give a number in a minute. Most of them work the same way: you pick a platform, tick features such as login, payments or chat, and the tool adds up typical hours for each feature and multiplies them by an average rate. I built one of these myself, a project cost calculator for the [Oryen Solutions website](/projects/oryen-solutions), so I know both their strengths and their limits.",
      },
      {
        type: "list",
        items: [
          "**Good for:** a first range, comparing a small MVP with a bigger version, and seeing which features cost the most.",
          "**Not good for:** your specific integrations, edge cases, quality level, legacy systems or regulatory requirements.",
          "**How to use them:** take the range as a starting point, then turn it into a written scope and ask developers to estimate that scope.",
        ],
      },
      {
        type: "heading",
        text: "Five ways to keep your app budget under control",
      },
      {
        type: "list",
        items: [
          "Launch an MVP with only the features needed to test your idea with real users.",
          "Use proven services for authentication, payments and notifications instead of building them from scratch.",
          "Share one backend between your website, admin panel and mobile app.",
          "Ship to a small group first using TestFlight and Google Play internal testing.",
          "Plan a yearly maintenance budget from the start.",
        ],
      },
      {
        type: "paragraph",
        text:
          "If you want a realistic estimate for your own React Native app, [send me your idea](/contact) with the main features. I will reply with the questions that matter and an honest view of the scope. You can also look at my [mobile app projects](/projects) first.",
      },
    ],
    sources: [
      { label: "React Native documentation", url: "https://reactnative.dev/docs/getting-started" },
      { label: "Expo documentation", url: "https://docs.expo.dev/" },
    ],
  },
  {
    slug: "reliable-ai-automation-for-small-business",
    title: "Reliable AI Automation for Small Business: What Works and What to Avoid",
    seoTitle: "Reliable AI Automation for Small Business | Kaushal Rathod",
    description:
      "Reliable AI automation for small business: which tasks to automate first, how to keep people in control, and how to stop AI from making expensive mistakes.",
    date: "2026-12-23",
    dateLabel: "Dec 23, 2026",
    category: "AI Automation",
    tags: ["AI Automation", "Small Business", "Workflow Automation", "On-Device ML"],
    keywords: [
      "reliable AI automation for small business",
      "AI automation for small business",
      "business process automation with AI",
      "AI workflow automation",
      "human in the loop AI",
      "AI automation mistakes",
      "on-device machine learning",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    takeaways: [
      "Automate boring, repetitive tasks with clear inputs before you try anything ambitious.",
      "Use normal code and rules wherever they work, and AI only for the messy parts.",
      "A reliable system knows when it is unsure and hands the task to a person.",
      "Log every automated decision so you can check, correct and improve it.",
      "Measure time saved and error rates; stop automations that do not pay off.",
    ],
    faqs: [
      {
        question: "What is the best first AI automation for a small business?",
        answer:
          "Start with a high-volume, low-risk task where mistakes are easy to spot, such as sorting incoming emails, pulling details out of invoices or drafting replies that a person approves before they are sent.",
      },
      {
        question: "How do I make AI automation reliable?",
        answer:
          "Combine rules and AI, validate every AI output against simple checks, set a confidence threshold below which a person reviews the task, keep a log of every decision, and monitor errors and costs every week.",
      },
      {
        question: "Is AI automation safe for customer data?",
        answer:
          "It can be, if you choose where the data goes. Send only the fields the AI needs, use providers with clear data policies, and for sensitive data consider processing on the device or on your own servers. My Parcel Measurement app, for example, analyses camera photos entirely on the phone.",
      },
      {
        question: "Should AI automations make decisions on their own?",
        answer:
          "Only for low-risk, reversible actions. For payments, refunds, legal or medical topics, and anything sent to customers, let the AI prepare the work and let a person approve it.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text:
          "AI automation can save a small business hours every week, but only if it can be trusted. An automation that is right 90% of the time and silently wrong the rest can cost more than it saves. In this guide I share how I think about reliable AI automation for small business: what to automate first, how to design for mistakes, and when to keep a person in the loop.",
      },
      {
        type: "heading",
        text: "Start with boring, repetitive work",
      },
      {
        type: "paragraph",
        text:
          "The best first automations are not impressive. They are tasks your team does many times a day, with clear inputs and an easy way to check the result. Good candidates include:",
      },
      {
        type: "list",
        items: [
          "Sorting and tagging incoming emails, form submissions or support tickets.",
          "Pulling names, amounts and dates out of invoices, receipts or purchase orders.",
          "Drafting replies to common customer questions for a person to approve.",
          "Summarising long documents, calls or chat threads into a few key points.",
          "Moving data between tools, such as from a form into a CRM or spreadsheet.",
        ],
      },
      {
        type: "heading",
        text: "Rules first, AI second",
      },
      {
        type: "paragraph",
        text:
          "Many automation problems do not need AI at all. If a rule can do the job, such as \"if the subject contains an order number, send it to the orders queue\", use the rule. It is faster, cheaper and always gives the same answer. Use AI only for the parts that rules cannot handle well: free-form text, messy documents, images and language.",
      },
      {
        type: "heading",
        text: "Design for mistakes: let the system say \"I'm not sure\"",
      },
      {
        type: "paragraph",
        text:
          "The most important feature of a reliable automation is knowing when not to act. In my [Parcel Measurement](/projects/parcel-measurement) app, which measures cargo with the phone camera, the app refuses to give a result when the cargo is cut off, no floor is found, or the photos cannot pin a dimension down. It explains why and asks for a better angle. A wrong measurement would be worse than no measurement.",
      },
      {
        type: "paragraph",
        text:
          "Business automations should work the same way. Every AI step should produce a result and a reason to trust it, and anything below your threshold should go to a person.",
      },
      {
        type: "list",
        items: [
          "**Validate outputs.** Check that an extracted amount is a number, a date is a real date and an email address looks valid.",
          "**Set thresholds.** Low-confidence results go to a review queue instead of being applied automatically.",
          "**Keep a human in the loop** for anything sent to customers or anything involving money.",
          "**Have a fallback.** If the AI service is slow or down, the task should wait in a queue, not disappear.",
        ],
      },
      {
        type: "example",
        title: "Example: invoice processing with a review step",
        text:
          "An invoice arrives by email. A rule recognises the supplier. AI extracts the invoice number, date and total. The system checks that the total matches the line items and that the invoice is not a duplicate. If every check passes, the invoice goes into the accounting tool as a draft; if any check fails, it lands in a review list with the reason highlighted.",
      },
      {
        type: "heading",
        text: "Protect your data and your customers' data",
      },
      {
        type: "list",
        items: [
          "Send the AI only the fields it needs, not whole customer records.",
          "Choose providers whose data retention and training policies you have actually read.",
          "For sensitive data, consider on-device or self-hosted processing. Parcel Measurement runs its image analysis on the phone, and photos are deleted as soon as they are read.",
          "Tell customers when they are talking to an automated system.",
        ],
      },
      {
        type: "heading",
        text: "Log everything and measure the results",
      },
      {
        type: "paragraph",
        text:
          "Store the input, the AI output, the checks that ran and the final action for every automated task. This log lets you find mistakes, improve prompts and rules, and prove the automation is working. Each week, look at three numbers: tasks handled automatically, tasks sent to review, and errors found later. If an automation does not save real time, switch it off.",
      },
      {
        type: "heading",
        text: "A quick reliability checklist",
      },
      {
        type: "list",
        items: [
          "The task is repetitive, high-volume and easy to check.",
          "Rules handle everything they can; AI handles only the messy part.",
          "Every AI output is validated before it is used.",
          "Low-confidence results go to a person.",
          "Customer-facing and money-related actions need approval.",
          "There is a fallback when the AI service fails.",
          "Every decision is logged, and results are reviewed weekly.",
        ],
      },
      {
        type: "paragraph",
        text:
          "If you have a repetitive process in your business and wonder whether it can be automated reliably, [tell me about it](/contact). I'll give you an honest view of what is worth automating and what is better left to people. You can also read more about [the services I offer](/services).",
      },
    ],
  },
  {
    slug: "today-i-learned-expo-react-native-push-notifications",
    title: "Today I Learned: Push Notifications in Expo React Native",
    seoTitle: "Expo Push Notifications in React Native | Kaushal Rathod",
    description:
      "A practical walkthrough of Expo push notifications: permissions, Android channels, Expo push tokens, EAS credentials, listeners, testing, and lessons learned.",
    date: "2026-07-22",
    dateLabel: "July 22, 2026",
    category: "Mobile Development",
    tags: ["Expo", "React Native", "Push Notifications", "Android"],
    keywords: [
      ...baseKeywords,
      "Expo push notifications",
      "React Native push notifications",
      "expo-notifications tutorial",
      "Expo Android notification channel",
      "ExpoPushToken",
      "EAS push notification credentials",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    takeaways: [
      "Remote push notifications require a development build; Expo Go on Android does not support them from SDK 53 onward.",
      "Create an Android notification channel before requesting permission so the Android 13 prompt can appear correctly.",
      "Generate the Expo push token with the EAS project ID, store it per device, and handle token rotation and delivery receipts.",
      "Test foreground receipt, background delivery, notification taps, and cold starts as separate application states.",
    ],
    faqs: [
      {
        question: "Can Expo push notifications be tested in Expo Go?",
        answer:
          "Local notifications can still work in Expo Go, but remote push notifications require a development build. On Android, remote push support was removed from Expo Go starting with SDK 53.",
      },
      {
        question: "Why does Android need a notification channel before permission is requested?",
        answer:
          "On Android 13, the system permission prompt does not appear until the app has created at least one notification channel. Create the channel before calling the permission API.",
      },
      {
        question: "What is the difference between an Expo push token and a native device token?",
        answer:
          "An Expo push token is used with the Expo Push Service. A native device token is used when your backend communicates directly with FCM for Android or APNs for iOS.",
      },
    ],
    sources: [
      {
        label: "Expo push notifications setup",
        url: "https://docs.expo.dev/push-notifications/push-notifications-setup/",
      },
      {
        label: "Expo Notifications API reference",
        url: "https://docs.expo.dev/versions/latest/sdk/notifications/",
      },
      {
        label: "Send notifications with the Expo Push Service",
        url: "https://docs.expo.dev/push-notifications/sending-notifications/",
      },
    ],
    content: [
      {
        type: "paragraph",
        text:
          "Today I learned that push notifications in Expo are not just one API call. A dependable implementation is a small delivery system: ask for permission at the right time, configure each platform, obtain and store a token, send through a trusted server, and respond correctly when a user taps a notification.",
      },
      {
        type: "heading",
        text: "The mental model: local and remote notifications",
      },
      {
        type: "paragraph",
        text:
          "Local notifications are scheduled by the application on the device. Remote push notifications begin on a server, travel through the Expo Push Service or directly through FCM and APNs, and are delivered by the operating system. The expo-notifications library can handle both, but remote push testing needs a development build.",
      },
      {
        type: "note",
        title: "Important development-build requirement",
        text:
          "Remote push notifications are unavailable in Expo Go on Android from SDK 53 onward. Use an EAS development build or a locally compiled native build for realistic testing.",
      },
      {
        type: "heading",
        text: "1. Install and configure expo-notifications",
      },
      {
        type: "code",
        language: "bash",
        code: "npx expo install expo-notifications expo-constants",
      },
      {
        type: "paragraph",
        text:
          "The config plugin applies notification settings during the native build. Because these are build-time settings, rebuild the application after changing the plugin, Android icon, color, channel, or native credentials.",
      },
      {
        type: "code",
        language: "json",
        code:
          "{\n  \"expo\": {\n    \"plugins\": [\n      [\n        \"expo-notifications\",\n        {\n          \"icon\": \"./assets/notification-icon.png\",\n          \"color\": \"#ffeb3b\",\n          \"defaultChannel\": \"default\"\n        }\n      ]\n    ]\n  }\n}",
      },
      {
        type: "tip",
        title: "Android icon lesson",
        text:
          "Use an all-white notification icon with a transparent background. Android applies the configured color as a tint, so a regular multicolor app icon will not render as expected.",
      },
      {
        type: "heading",
        text: "2. Request permission and create the Android channel",
      },
      {
        type: "paragraph",
        text:
          "On Android, create the notification channel before asking for permission. This ordering matters on Android 13 because the system prompt does not appear until a channel exists.",
      },
      {
        type: "code",
        language: "tsx",
        code:
          "import { Platform } from \"react-native\";\nimport * as Notifications from \"expo-notifications\";\nimport Constants from \"expo-constants\";\n\nNotifications.setNotificationHandler({\n  handleNotification: async () => ({\n    shouldPlaySound: true,\n    shouldSetBadge: false,\n    shouldShowBanner: true,\n    shouldShowList: true,\n  }),\n});\n\nexport async function registerForPushNotifications() {\n  if (Platform.OS === \"android\") {\n    await Notifications.setNotificationChannelAsync(\"default\", {\n      name: \"Default\",\n      importance: Notifications.AndroidImportance.MAX,\n    });\n  }\n\n  const current = await Notifications.getPermissionsAsync();\n  const status = current.status === \"granted\"\n    ? current.status\n    : (await Notifications.requestPermissionsAsync()).status;\n\n  if (status !== \"granted\") return null;\n\n  const projectId =\n    Constants.expoConfig?.extra?.eas?.projectId ??\n    Constants.easConfig?.projectId;\n\n  if (!projectId) throw new Error(\"EAS project ID is missing\");\n\n  return (\n    await Notifications.getExpoPushTokenAsync({ projectId })\n  ).data;\n}",
      },
      {
        type: "heading",
        text: "3. Store tokens as device records, not user fields",
      },
      {
        type: "paragraph",
        text:
          "One user can sign in on several devices, and push tokens can change. I learned to store a record for each installation with the user ID, push token, platform, app version, enabled state, and last-seen time. The app should also listen for token changes and update the server instead of assuming a token lasts forever.",
      },
      {
        type: "heading",
        text: "4. Send from a server and inspect receipts",
      },
      {
        type: "code",
        language: "ts",
        code:
          "await fetch(\"https://exp.host/--/api/v2/push/send\", {\n  method: \"POST\",\n  headers: {\n    Accept: \"application/json\",\n    \"Content-Type\": \"application/json\",\n  },\n  body: JSON.stringify({\n    to: expoPushToken,\n    title: \"Order update\",\n    body: \"Your order is now in transit.\",\n    data: { screen: \"OrderDetails\", orderId: \"order_123\" },\n  }),\n});",
      },
      {
        type: "paragraph",
        text:
          "The send response is only a ticket showing that Expo accepted the message. Production systems should later check push receipts, remove tokens reported as unregistered, retry temporary failures with backoff, and avoid sending sensitive information in the visible notification body.",
      },
      {
        type: "heading",
        text: "5. Handle receipt and user interaction separately",
      },
      {
        type: "code",
        language: "tsx",
        code:
          "useEffect(() => {\n  const received = Notifications.addNotificationReceivedListener(\n    notification => {\n      console.log(\"Received\", notification.request.content.data);\n    },\n  );\n\n  const responded = Notifications.addNotificationResponseReceivedListener(\n    response => {\n      const data = response.notification.request.content.data;\n      // Validate data, then navigate to the intended screen.\n    },\n  );\n\n  return () => {\n    received.remove();\n    responded.remove();\n  };\n}, []);",
      },
      {
        type: "paragraph",
        text:
          "Receiving a notification while the app is open and tapping one from the notification tray are different events. I now test foreground, background, and terminated states independently, including malformed or stale navigation data.",
      },
      {
        type: "heading",
        text: "What I learned from the implementation",
      },
      {
        type: "list",
        items: [
          "Ask for permission after explaining the value, not immediately on first launch.",
          "Treat push tokens as rotating device credentials and never as permanent user identifiers.",
          "Keep notification data small, validate it before navigation, and fetch fresh private data after the app opens.",
          "Use delivery receipts to clean invalid tokens and distinguish accepted messages from delivered notifications.",
          "Test real builds and release behavior because native credentials and debug behavior can differ.",
        ],
      },
      {
        type: "note",
        title: "Final takeaway",
        text:
          "The API surface is small, but reliable push notifications depend on permission UX, native configuration, token lifecycle, server-side delivery, and app-state testing working together.",
      },
    ],
  },
  {
    slug: "full-stack-project-architecture-checklist-2026",
    title: "Full-Stack Project Architecture Checklist (2026 Edition)",
    seoTitle: "Full-Stack Architecture Checklist (2026) | Kaushal Rathod",
    description:
      "A practical 2026 checklist for full-stack architecture: module boundaries, typed data contracts, performance budgets and observability for Next.js apps.",
    date: "2026-02-20",
    dateLabel: "Feb 20, 2026",
    category: "Architecture",
    tags: ["Full Stack", "Architecture", "Next.js"],
    keywords: [
      ...baseKeywords,
      "full stack architecture checklist",
      "next.js architecture",
      "scalable web app architecture",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    content: [
      {
        type: "paragraph",
        text:
          "When building a production application, architecture decisions should reduce future complexity, not increase it. This checklist is designed for teams that need to move fast while keeping code quality and reliability high.",
      },
      {
        type: "heading",
        text: "1. Define clear module boundaries",
      },
      {
        type: "paragraph",
        text:
          "Split your app by domain responsibility: auth, projects, billing, notifications, and analytics. Avoid mixing unrelated features in the same route or service layer.",
      },
      {
        type: "list",
        items: [
          "Create feature-specific folders for UI, logic, and API access.",
          "Use shared utility modules only for truly cross-cutting logic.",
          "Document ownership for each module.",
        ],
      },
      {
        type: "heading",
        text: "2. Keep data contracts explicit",
      },
      {
        type: "paragraph",
        text:
          "Use typed request and response contracts across frontend and backend boundaries. This prevents silent integration bugs and accelerates onboarding.",
      },
      {
        type: "code",
        language: "ts",
        code:
          "type ProjectSummary = {\n  id: string\n  name: string\n  status: \"active\" | \"archived\"\n  ownerId: string\n}\n",
      },
      {
        type: "heading",
        text: "3. Introduce performance budgets early",
      },
      {
        type: "tip",
        title: "Core Web Vitals baseline",
        text:
          "Set route-level budgets for LCP, INP, and CLS in your release checklist, and block merges when regressions exceed thresholds.",
      },
      {
        type: "heading",
        text: "4. Build observability from day one",
      },
      {
        type: "paragraph",
        text:
          "Log user-impacting errors with route and request context. Add health checks and track error rates per feature to prioritize fixes quickly.",
      },
      {
        type: "note",
        title: "Final recommendation",
        text:
          "Treat architecture as a recurring review process every sprint, not a one-time setup task.",
      },
    ],
  },
  {
    slug: "nextjs-seo-geo-content-framework-for-portfolios",
    title: "Next.js SEO + GEO Content Framework for Developer Portfolios",
    seoTitle: "Next.js SEO & GEO for Developer Portfolios | Kaushal Rathod",
    description:
      "A repeatable Next.js content framework for developer portfolios: one intent per page, answer-first sections, and metadata paired with JSON-LD schema.",
    date: "2026-01-30",
    dateLabel: "Jan 30, 2026",
    category: "SEO",
    tags: ["SEO", "GEO", "Content Strategy"],
    keywords: [
      ...baseKeywords,
      "developer portfolio seo",
      "geo content framework",
      "ai search optimization",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    content: [
      {
        type: "paragraph",
        text:
          "Modern discovery is no longer only about ranking on Google. AI assistants also parse, summarize, and cite structured pages. Your portfolio should be readable for both crawlers and LLM systems.",
      },
      {
        type: "heading",
        text: "1. Use one intent per page",
      },
      {
        type: "paragraph",
        text:
          "Each page should answer one core question clearly. Example: Projects page answers what you built, with which technologies, and what outcomes were achieved.",
      },
      {
        type: "heading",
        text: "2. Write extraction-friendly sections",
      },
      {
        type: "list",
        items: [
          "About: who you are and what you specialize in.",
          "Skills: categorized stack with exact tool names.",
          "Projects: problem, implementation, and result.",
          "FAQ: direct question-answer pairs.",
        ],
      },
      {
        type: "example",
        title: "Good factual sentence",
        text:
          "I am a full stack developer specializing in Next.js, React, Node.js, and TypeScript for performance-focused web applications.",
      },
      {
        type: "heading",
        text: "3. Pair metadata with schema",
      },
      {
        type: "paragraph",
        text:
          "Route-level metadata, canonical URLs, Open Graph, and JSON-LD should describe the same reality. Inconsistencies reduce trust signals for both search and AI systems.",
      },
      {
        type: "code",
        language: "tsx",
        code:
          "export const metadata = {\n  title: \"Projects\",\n  description: \"Production projects with technologies and outcomes.\",\n  alternates: { canonical: \"/projects\" },\n}\n",
      },
      {
        type: "quote",
        text:
          "Clear structure and factual writing increase the chance of correct AI citation.",
        author: "Portfolio optimization principle",
      },
    ],
  },
  {
    slug: "nextjs-performance-playbook-india",
    title: "Next.js Performance Playbook for Indian Developer Teams",
    seoTitle: "Next.js Performance Playbook for Fast Apps | Kaushal Rathod",
    description:
      "A Next.js performance playbook: set performance budgets, cache at the edge with revalidation, and ship optimized images to improve Core Web Vitals.",
    date: "2025-12-18",
    dateLabel: "Dec 18, 2025",
    category: "Next.js",
    tags: ["Next.js", "Performance", "Core Web Vitals"],
    keywords: [
      ...baseKeywords,
      "Next.js performance",
      "SSR caching",
      "Core Web Vitals",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    content: [
      {
        type: "paragraph",
        text:
          "This playbook is for teams that need consistent Next.js performance without over-engineering. It blends Core Web Vitals discipline with pragmatic choices that hold up as a codebase and team grow.",
      },
      {
        type: "heading",
        text: "1. Start with a performance budget",
      },
      {
        type: "paragraph",
        text:
          "Define acceptable limits for the three Core Web Vitals (LCP, INP and CLS) early. Make them visible in every pull request so the team catches regressions before they reach production.",
      },
      {
        type: "tip",
        title: "Tip: Performance budget checklist",
        text:
          "Agree on LCP under 2.5s on mobile, INP under 200ms, CLS under 0.1, and JavaScript bundles under 180 KB for key routes.",
      },
      {
        type: "heading",
        text: "2. Use smart caching at the edge",
      },
      {
        type: "paragraph",
        text:
          "Prefer static generation with revalidation (ISR) for content that changes daily or weekly. Pages are served from the cache instantly and refreshed in the background, so they stay fast without going stale.",
      },
      {
        type: "code",
        language: "tsx",
        code:
          "export const revalidate = 3600\n\nexport default async function Page() {\n  const data = await fetch(\"https://api.example.com/metrics\", {\n    next: { revalidate: 3600 },\n  })\n  return <Dashboard data={await data.json()} />\n}\n",
      },
      {
        type: "note",
        title: "Note on bundle size",
        text:
          "Audit third-party analytics and tracking scripts. On many projects the fastest win is removing SDKs nobody uses anymore.",
      },
      {
        type: "heading",
        text: "3. Ship images with intention",
      },
      {
        type: "paragraph",
        text:
          "Standardize aspect ratios and use responsive `sizes`. It reduces layout shift and keeps visual consistency on mobile.",
      },
      {
        type: "example",
        title: "Example: consistent image sizes",
        text:
          "Use 16:9 or 4:3 ratios across blog cards and hero sections, then set `sizes` to match your grid so the browser downloads the right file.",
      },
    ],
  },
  {
    slug: "system-design-notes-for-geo-distributed-teams",
    title: "System Design Notes for Geo-Distributed Product Teams",
    seoTitle: "API System Design for Distributed Teams | Kaushal Rathod",
    description:
      "System design notes for distributed product teams: define service ownership early and use contract-first APIs so teams in many time zones avoid surprises.",
    date: "2025-11-29",
    dateLabel: "Nov 29, 2025",
    category: "Architecture",
    tags: ["Architecture", "APIs", "Distributed Teams"],
    keywords: [
      ...baseKeywords,
      "system design",
      "service boundaries",
      "API resilience",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    content: [
      {
        type: "paragraph",
        text:
          "When a product team is spread across offices and time zones, system design clarity becomes a growth multiplier. These notes focus on ownership, API contracts and pragmatic reliability targets.",
      },
      {
        type: "heading",
        text: "Define service ownership early",
      },
      {
        type: "paragraph",
        text:
          "Every service should have a single accountable team with a clear on-call rotation. That avoids blurred responsibility when an incident happens outside one team's working hours.",
      },
      {
        type: "note",
        title: "Ownership map",
        text:
          "Publish a simple ownership table in your repo so new developers know who to ask about each service.",
      },
      {
        type: "heading",
        text: "Contract-first APIs prevent surprises",
      },
      {
        type: "paragraph",
        text:
          "A shared API contract prevents breaking changes and removes guesswork during cross-timezone handoffs.",
      },
      {
        type: "code",
        language: "yaml",
        code:
          "paths:\n  /v1/projects:\n    get:\n      summary: List projects\n      responses:\n        \"200\":\n          description: OK\n",
      },
      {
        type: "example",
        title: "Example: reliability guardrail",
        text:
          "Create a lightweight SLO sheet with uptime, response time, and error budget targets for each service.",
      },
      {
        type: "quote",
        text:
          "Clarity in service boundaries is the fastest way to scale engineering output.",
        author: "Architecture notes",
      },
    ],
  },
  {
    slug: "frontend-writing-for-developer-communities",
    title: "Frontend Writing That Resonates with Developer Communities",
    seoTitle: "Technical Writing for Developer Blogs | Kaushal Rathod",
    description:
      "How to write frontend and technical blog posts developers actually read: lead with outcomes, use concrete code examples, and end with a clear next step.",
    date: "2025-10-11",
    dateLabel: "Oct 11, 2025",
    category: "Content",
    tags: ["Content", "Developer Experience", "Community"],
    keywords: [
      ...baseKeywords,
      "developer content strategy",
      "technical writing",
      "developer advocacy",
    ],
    author: {
      name: "Kaushal Rathod",
      title: "Software Developer",
    },
    content: [
      {
        type: "paragraph",
        text:
          "Developers respond best to clear outcomes, quick wins and grounded examples. This post breaks down how to write technical content with that expectation in mind.",
      },
      {
        type: "heading",
        text: "Lead with outcomes",
      },
      {
        type: "paragraph",
        text:
          "Start each section with the result readers will get. It tells them immediately whether the section is worth their time.",
      },
      {
        type: "tip",
        title: "Tip: Use checkpoints",
        text:
          "Add quick checkpoints between sections to reinforce learning, especially for mobile readers.",
      },
      {
        type: "heading",
        text: "Examples beat long theory",
      },
      {
        type: "paragraph",
        text:
          "Use short, scannable code snippets with an action-oriented explanation to support practical learning.",
      },
      {
        type: "code",
        language: "tsx",
        code:
          "export function CTA() {\n  return (\n    <section className=\"cta\">\n      <h3>Ready to ship?</h3>\n      <p>Start with one small, measurable improvement today.</p>\n    </section>\n  )\n}\n",
      },
      {
        type: "example",
        title: "Example: developer CTA",
        text:
          "Invite readers to download a checklist, view a code sample, or join a local meetup.",
      },
    ],
  },
]

export const blogPosts: BlogPost[] = blogPostSources.map(withReadTime)

export const getBlogPosts = () => blogPosts

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug)
