import zhHantConversionMap from "@/quality/zh-hant-standard/conversion-map.json";

export type Language = "en" | "zhHant" | "zh";

type TranslationContent = string | readonly TranslationContent[] | { readonly [key: string]: TranslationContent };

const s2tPhrases: ReadonlyArray<readonly [string, string]> = zhHantConversionMap.phrases.map(({ source, target }) => [
  source,
  target
]);

const s2tCharacters = zhHantConversionMap.characters as Record<string, string>;

function toTraditionalText(text: string) {
  let converted = text;

  for (const [source, target] of s2tPhrases) {
    converted = converted.replaceAll(source, target);
  }

  return [...converted].map((character) => s2tCharacters[character] ?? character).join("");
}

function toTraditionalContent<T extends TranslationContent>(content: T): T {
  if (typeof content === "string") {
    return toTraditionalText(content) as T;
  }

  if (Array.isArray(content)) {
    return content.map((item) => toTraditionalContent(item)) as unknown as T;
  }

  return Object.fromEntries(Object.entries(content).map(([key, value]) => [key, toTraditionalContent(value)])) as unknown as T;
}

const en = {
    common: {
      company: "PedaNova Ed-Tech",
      headerBrand: "PedaNova",
      headerTagline: "Future-Facing Educational Innovation",
      brandMarkAlt: "PedaNova open book and star icon",
      home: "Home",
      gais: "GAIS",
      about: "Team",
      news: "News",
      applications: "AI Applications",
      contact: "Contact",
      exploreMais: "Explore MAIS",
      exploreGais: "Explore GAIS",
      visitMais: "Visit MAIS",
      contactInvestment: "Contact for Investment",
      discussPartnership: "Discuss Partnership",
      learnMore: "Learn more",
      livePrototype: "Live prototype",
      planned: "Planned",
      newTab: "opens in a new tab"
    },
    home: {
      eyebrow: "AN AMERICAN AI-NATIVE COMPANY",
      title: "PedaNova Ed-Tech",
      subtitle: "Accelerate the world’s transition to personalized learning and teaching, powered by General Adaptive Interactive Systems (GAIS).",
      description: "We build AI-powered learning technologies that personalize learning, support educators, and make learning progress visible, actionable, and evidence-based.",
      sidePanelEyebrow: "Platform family",
      sidePanelTitle: "A clear path from core adaptive engine to live proof-of-concept and global expansion.",
      heroStats: [
        { value: "GAIS", label: "Umbrella adaptive interactive learning AaaS platform" },
        { value: "MAIS", label: "First live mathematics proof-of-concept" },
        { value: "Global", label: "Designed for multi-subject localization" }
      ],
      brandEyebrow: "Brand meaning",
      brandTitle: "Peda + Nova: future-facing educational innovation",
      brandSubtitle: "PedaNova connects educational science with the energy of a new star: rigorous pedagogy, new life, and breakthrough learning technology.",
      brandCards: [
        { title: "Peda", text: "From pedagogy and pedagogical design: teaching, education, learning science, and instructional practice." },
        { title: "Nova", text: "From Latin for new, evoking a new star, future innovation, emergence, and breakthrough energy." },
        { title: "PedaNova", text: "A company vision for future-facing educational innovation that improves learning, teaching, and evidence-based growth." }
      ],
      gaisEyebrow: "Core Technology",
      gaisTitle: "GAIS: one adaptive engine, many learning futures",
      gaisText: "GAIS — General Adaptive Interactive System — is PedaNova’s scalable AaaS (Agents as a Service) platform for AI-powered adaptive learning across subjects and training contexts. MAIS, our Mathematics Adaptive Interactive System, is the first GAIS product and demonstrates the core engine: adaptive pathways, concept visualization, instant-feedback practice, learning analytics, and gamification.",
      promotionVideoEyebrow: "Promotion Video",
      featuresEyebrow: "MAIS capabilities",
      featuresTitle: "The first GAIS proof-of-concept: mathematics learning made visible",
      features: [
        { title: "Adaptive Pathways", text: "Grade, mastery, activity, and mistake patterns guide suitable next steps." },
        { title: "Concept-Revealing Visualizations", text: "Functions, geometry, algebra, and number concepts become dynamic objects students can manipulate." },
        { title: "Instant-Feedback Practice", text: "Personalized questions help learners find errors and correct them quickly." },
        { title: "Mistake Review", text: "Errors become trackable, improvable learning signals rather than one-off deductions." },
        { title: "Theory-Grounded AI Learning Analytics", text: "Learner activity is converted into interpretable diagnoses, progress signals, and next actions." },
        { title: "Teacher Console", text: "Teachers manage classes, assignments, checkpoints, reports, heatmaps, and intervention signals." },
        { title: "Gamification", text: "Purposeful rewards, points, and streaks support effort, self-regulation, and wellbeing." },
        { title: "Multi-subject Expansion", text: "GAIS can extend from MAIS into science, Chinese, English, university learning, and professional training." }
      ],
      audienceEyebrow: "Who benefits",
      audienceTitle: "The entire education ecosystem, serving students, teachers, and parents.",
      audienceText: "Our direct beneficiaries span the entire education ecosystem, including students and learners across schools, universities, and workplace training; teachers who benefit from actionable analytics, classroom support, and reduced repetitive diagnostic workload; and parents who gain clearer insights into learners’ progress and needs.",
      ctaTitle: "Let's accelerate the world's transition to personalized learning and teaching.",
      ctaText: "We welcome angel investors, schools, tutoring centers, education partners, and international collaborators."
    },
    news: {
      eyebrow: "Company news",
      title: "Accelerate the world's transition to personalized learning and teaching.",
      subtitle: "Follow PedaNova's product development, research partnerships, school pilots, and global outreach.",
      heroCallout: "From the TRUST-MAIS adaptive engine to school pilots and cross-border collaboration, PedaNova is moving research-informed design into real learning environments.",
      metrics: [
        { value: "TRUST-MAIS", label: "adaptive engine under development" },
        { value: "Global", label: "school and district partnerships expanding" }
      ],
      spotlightEyebrow: "Current focus",
      spotlightTitle: "TRUST-MAIS adaptive engine",
      spotlightText: "Dr. Peter HU is developing TRUST-MAIS, a cutting-edge adaptive engine for MAIS that strengthens personalized pathways, feedback, diagnostics, and teacher-facing learning analytics.",
      updatesEyebrow: "Company actions",
      updatesTitle: "Current initiatives across product, research, and implementation",
      updates: [
        {
          category: "Product R&D",
          date: "May and June, 2026",
          title: "TRUST-MAIS adaptive engine development",
          location: "PedaNova core technology",
          summary: "Dr. Peter HU is advancing TRUST-MAIS as the intelligence layer behind MAIS, connecting adaptive recommendation, feedback, mistake review, and learning analytics."
        },
        {
          category: "Research collaboration",
          date: "May 2026",
          title: "Research collaboration with Guangzhou University",
          location: "Guangzhou, China",
          summary: "PedaNova is working with Guangzhou University on research that connects adaptive learning technology with evidence-based educational design."
        },
        {
          category: "MAIS pilot",
          date: "June 2026",
          title: "Shanghai Vanke Bilingual School MAIS pilot",
          location: "Shanghai, China",
          summary: "PedaNova is collaborating with Shanghai Vanke Bilingual School on a MAIS pilot to test adaptive mathematics learning in authentic school use."
        },
        {
          category: "MAIS pilot",
          date: "May 2026",
          title: "Wenzhou Shifan No.1 Middle School MAIS pilot",
          location: "Wenzhou, China",
          summary: "PedaNova is developing a MAIS pilot collaboration with Wenzhou Shifan No.1 Middle School, extending classroom feedback across different school contexts."
        },
        {
          category: "Global partnership",
          date: "May and June, 2026",
          title: "U.S. school district cooperation discussions",
          location: "United States",
          summary: "PedaNova is in cooperation discussions with Boulder Learning Company and several U.S. school districts to explore implementation pathways for adaptive learning and teaching support.",
          summaryLinks: [
            {
              label: "Boulder Learning Company",
              href: "https://www.boulderlearning.com/"
            }
          ]
        }
      ],
      archiveEyebrow: "News archive",
      archiveTitle: "All updates in a compact archive",
      archiveSubtitle: "A scan-friendly record of company progress, pilots, research collaborations, and partnership notes.",
      archiveAllLabel: "All",
      archiveEmptyText: "Additional updates are being prepared.",
      ctaTitle: "Partner with PedaNova on adaptive learning.",
      ctaText: "We welcome schools, universities, research partners, education groups, investors, and district leaders who want to pilot, study, or scale evidence-based adaptive learning."
    },
    about: {
      eyebrow: "About PedaNova",
      title: "Research-informed technology, built for real learning environments",
      description: "PedaNova Ed-Tech researches and develops adaptive interactive learning systems. We are not a pure technology company detached from classrooms; we design learning platforms from educational research, teaching practice, learner needs, and implementation realities.",
      founderEyebrow: "Founder & CEO",
      founderName: "Dr. Peter HU Dongpin",
      founderRole: "CEO • Founder",
      founderBio: "Dr. Peter HU is an Educational Researcher and Application Developer. He is the CEO of PedaNova Ed-Tech. Dr. Peter Hu publishes research papers in top 10 journals in Education & Educational Research, as ranked by Web of Science. He works at the intersection of educational technology, computer science, artificial intelligence, and application development. His long-term work focuses on using technology to accelerate the world’s transition to personalized learning and teaching. PedaNova embodies this vision by combining cutting-edge AI technologies with theory-grounded learning analytics to support the entire education ecosystem, serving students, teachers, and parents.",
      founderEducation: "Dr. Peter earned his PhD in Educational Technology from the University of Hong Kong and his BSc in Computer Science (Machine Learning and Artificial Intelligence) from the University of London.",
      leadershipTitle: "PedaNova Leadership",
      founderMoreLink: "Learn more about the founder’s research and development work",
      personalWebsite: "Personal Website",
      scholar: "Google Scholar",
      linkedin: "LinkedIn",
      teamEyebrow: "Team",
      teamTitle: "Research-informed pedagogy, mathematics education, special education, psychology, and application development",
      team: [
        {
          name: "Dr. Phoebe, KANG Xia (Chief Scientific Officer, CSO)",
          role: "Mathematics Education",
          photo: "/assets/dr-kang-xia-profile.jpg",
          bio: "Dr. Phoebe, KANG Xia brings mathematics education expertise, teaching experience, and practical knowledge of how students misunderstand functions, algebra, geometry, and problem solving. Her perspective shapes visualization, practice design, and mistake review. Dr. KANG received her PhD in Mathematics Education from the University of Hong Kong. She is a leading expert in technology-enhanced mathematics learning."
        },
        {
          name: "Mr. Scott Baird (Co-Founder & CCO)",
          role: "US Curriculum · US Networks ·  Special Education",
          photo: "/assets/scott-baird.png",
          bio: "Mr. Scott Baird is a licensed senior special educator and a U.S. curriculum expert. He holds licensure in Special Education, Reading, and Dyslexia, and a Master’s degree in Education specializing in dyslexia. With strong networks across several U.S. school districts and expertise in adaptive, student-centered learning, he helps PedaNova build partnerships with school principals and design inclusive, evidence-based systems that personalize learning and support students with diverse learning needs."
        },
        {
          name: "Mr. John Ramo (Independent Board Director)",
          role: "Entrepreneurship · US Networks · Funding",
          photo: "/assets/john-ramo-profile.png",
          bio: "Mr. John Ramo is a successful education technology entrepreneur with four company exits, including an IPO on the NASDAQ. He is the CEO of Boulder Learning, whose HELP Math program is a multi-award-winning online mathematics intervention designed for English learners, students with special educational needs, and other learners who need additional support to achieve mathematics mastery. A randomized controlled study of HELP Math met the U.S. Department of Education’s What Works Clearinghouse evidence standards without reservations and found statistically significant gains in mathematics achievement. Drawing on HELP Math’s reach across 28 U.S. states and his relationships with leading education technology investors, Mr. Ramo can help PedaNova build partnerships with district educational technology leaders and school principals."
        },
        {
          name: "Dr. CAO Yuan",
          role: "Pedagogy · Research & Entrepreneurship",
          photo: "/assets/dr-cao-yuan-profile.jpg",
          bio: "Dr. CAO Yuan contributes pedagogical expertise, entrepreneurial spirit, and cross-border research and startup experience in Hong Kong and France, helping PedaNova connect evidence-based learning design with product and market execution. Dr. CAO received her PhD in Chinese Education from the Education University of Hong Kong. She is the designer and co-developer of CAIS, a Chinese Adaptive Interactive System."
        },
        {
          name: "Mr. Ludwig YU Jianxing",
          role: "Psychology · Senior Application Development",
          photo: "/assets/yu-jianxing-profile.jpg",
          bio: "Mr. Ludwig YU Jianxing contributes psychology and senior application development experience, including prior work on ENA 3D for learning analytics and a translation application for veterinary education. His experience strengthens learner-experience design and scalable technical development.",
          linkLabel: "ENA 3D Research Project",
          link: "https://www.ena3d.org",
          secondaryLinkLabel: "HealthOne (Veterinary Education) R&D Project",
          secondaryLink: "https://home.health-one.ai/"
        },
        {
          name: "Dr. WU Yajun",
          role: "Teacher Digital Literacy · Applied Linguistics",
          photo: "/assets/dr-wu-yajun-profile.jpg",
          bio: "Dr. WU Yajun brings expertise in teacher digital literacy, applied linguistics, and language education research, helping PedaNova better understand how teachers adopt, evaluate, and integrate AI-powered learning technologies in real classroom contexts. His work strengthens PedaNova’s capacity to design educator-facing tools that are pedagogically meaningful, research-informed, and practical for classroom implementation."
        }
      ],
      advisorsEyebrow: "Honorary Advisors",
      advisorsTitle: "Honorary Advisors in Learning Sciences, AI Tutoring, and Shadow Education",
      advisors: [
        {
          name: "Professor CHEN Gaowei",
          role: "Learning Sciences · AI in Education",
          photo: "/assets/professor-chen-gaowei.png",
          bio: "Professor CHEN Gaowei is Tin Ka Ping Foundation Outstanding Young Professor and a tenured associate professor at the Faculty of Education, The University of Hong Kong. He is a distinguished learning scientist and has been editors to several top journals in the field. Professor Chen can advise PedaNova on applying learning sciences, AI in education, classroom discourse analysis, video-based learning, and learning analytics to develop evidence-based technologies that personalize learning, support educators, and make student progress more visible and actionable."
        },
        {
          name: "Mr. CAI Zhiqiang",
          role: "Intelligent Tutoring Systems · Text Analysis",
          photo: "/assets/professor-cai-zhiqiang.png",
          bio: "Mr. CAI Zhiqiang is a senior data scientist in the field of educational technology. He currently works as a data scientist at WCER, University of Wisconsin–Madison. Before moving to Madison in 2020, he was a researcher at the Institute for Intelligent Systems, University of Memphis. His research interests include mathematical modeling, algorithm design, and software development for conversational intelligent tutoring systems and text analysis. He can advise PedaNova on innovative education technologies, strengthening AI-supported tutoring, learner analytics, and personalized feedback."
        },
        {
          name: "Dr. LI Jun",
          role: "Shadow Education · Market Strategy",
          photo: "/assets/dr-li-jun.png",
          bio: "Dr. LI Jun is a leading scholar-practitioner in shadow education and private tutoring entrepreneurship in China. With a PhD from The University of Hong Kong, senior leadership experience in education organizations, and deep networks across tutoring businesses, schools, NGOs, and elite families, he can support PedaNova as an honorary advisor for shadow-education market development, partnership building, and consumer acquisition. His research on how private tutoring entrepreneurs use social networks to grow their institutions makes him especially valuable for helping PedaNova build trusted networks and reach high-intent education consumers."
        }
      ],
      philosophyEyebrow: "Team philosophy",
      philosophyTitle: "A measurable adaptive cycle",
      philosophyText: "MAIS reflects our team’s expertise through a measurable adaptive cycle—visualize, practise, receive feedback, review mistakes, and track progress—with user feedback guiding rapid improvements to content, analytics, visualizations, and teacher-console workflows."
    },
    applications: {
      eyebrow: "AI Applications",
      title: "GAIS: General Adaptive Interactive System",
      subtitle: "A scalable AI-powered adaptive learning engine for schools, universities, and professional training.",
      familyEyebrow: "Product family",
      familyTitle: "From one mathematics proof-of-concept to a multi-subject ecosystem",
      products: [
        {
          name: "MAIS",
          full: "Mathematics Adaptive Interactive System",
          status: "Live prototype",
          href: "https://www.mais.ac",
          features: ["visual exploration", "adaptive practice", "instant feedback", "mistake review", "learning analytics", "teacher console", "gamification"]
        },
        {
          name: "SAIS",
          full: "Science Adaptive Interactive System",
          status: "Planned",
          features: ["simulations", "inquiry-based learning", "experiment reasoning", "formative feedback"]
        },
        {
          name: "CAIS",
          full: "Chinese Adaptive Interactive System",
          status: "Live prototype",
          href: "https://www.cais.hk",
          features: ["reading", "writing", "vocabulary", "language practice", "feedback"]
        },
        {
          name: "EAIS",
          full: "English Adaptive Interactive System",
          status: "Planned",
          features: ["reading", "writing", "grammar", "speaking support", "adaptive practice"]
        }
      ],
      engineEyebrow: "GAIS engine",
      engineTitle: "Six layers of adaptive interactive learning",
      layers: [
        { title: "Curriculum knowledge model", text: "Maps grades, topics, concepts, prerequisites, question types, and misconceptions." },
        { title: "Adaptive recommendation engine", text: "Uses learner status, mastery, accuracy, response time, and errors to guide next steps." },
        { title: "Concept visualization layer", text: "Turns abstract ideas into manipulable, observable learning experiences." },
        { title: "AI-supported feedback layer", text: "Provides student-friendly hints, explanations, and practice support." },
        { title: "Theory-grounded learning analytics layer", text: "Converts learner activity into progress signals, diagnoses, and intervention insights." },
        { title: "Gamification and self-regulation layer", text: "Rewards purposeful effort and supports sustained learning habits without excessive drilling." }
      ],
      businessEyebrow: "Business model",
      businessTitle: "An AaaS (Agents as a Service) platform with multiple paths to sustainable growth",
      revenueStreams: [
        "Freemium B2C subscriptions for families",
        "B2B school and tutoring-center licenses",
        "B2B2C education provider partnerships",
        "Curriculum adaptation, teacher training, and learning analytics services"
      ],
      marketPlanEyebrow: "Future 3-year market plan",
      marketPlanTitle: "Future markets MAIS plans to support",
      marketPlanText: "MAIS is preparing a wider international learning network for families, schools, and education partners.",
      marketPlanBadgeNumber: "3",
      marketPlanBadgeLabel: "Years",
      marketPlanMarketsLabel: "Planned markets",
      marketPlanMarkets: [
        { flag: "🇬🇧", name: "United Kingdom" },
        { flag: "🇫🇷", name: "France" },
        { flag: "🇩🇪", name: "Germany" },
        { flag: "🇸🇦", name: "Saudi Arabia" },
        { flag: "🇦🇪", name: "UAE" },
        { flag: "🇶🇦", name: "Qatar" },
        { flag: "🇻🇳", name: "Vietnam" },
        { flag: "🇰🇷", name: "Korea" },
        { flag: "🇯🇵", name: "Japan" },
        { flag: "🇲🇴", name: "Macau region" },
        { flag: "🇲🇾", name: "Malaysia" },
        { flag: "🇲🇽", name: "Mexico" }
      ],
      marketPlanNotes: [
        {
          number: "01",
          title: "Hybrid public-benefit and AaaS model",
          text: "In some regions, MAIS will operate as an NGO. In other regions, MAIS will operate through an AaaS model. MAIS offers free sponsored access to families in need. This reflects our original intention as education researchers and developers: education is not only a social responsibility, but also an expression of love."
        },
        {
          number: "02",
          title: "Referrals, angel investment, and donations",
          text: "Please recommend MAIS to people who need it. Conversations about angel investment and philanthropic donations are also welcome."
        }
      ],
      ctaTitle: "Explore the first GAIS product: MAIS",
      ctaText: "MAIS demonstrates the GAIS engine through adaptive mathematics learning, teacher analytics, instant-feedback practice, and progress tracking."
    },
    contact: {
      eyebrow: "Contact & partnership",
      title: "Let's accelerate the world's transition to personalized learning and teaching.",
      subtitle: "We welcome angel investors, schools, tutoring centers, education partners, and international collaborators.",
      website: "Founder's Website",
      phone: "Phone",
      address: "Address",
      addressText: "2113 S Curtis Ave, Alhambra, CA 91803, United States",
      mapTitle: "PedaNova Ed-Tech address",
      formTitle: "Start a conversation",
      name: "Name",
      email: "Email",
      organization: "Organization",
      message: "Message",
      interest: "Interest type",
      submit: "Send message",
      sending: "Sending...",
      success: "Thank you. PedaNova will contact you soon.",
      error: "The message could not be sent. Please try again or contact us directly.",
      missingEndpoint: "This form is not connected yet. Please configure the contact form endpoint.",
      interests: ["Investor", "School", "Tutoring Center", "Research Partner", "Other"]
    }
} as const;

const zh = {
    common: {
      company: "培达新知教育科技",
      headerBrand: "培达新知",
      headerTagline: "面向未来的教育创新",
      brandMarkAlt: "培达新知书本与星标图标",
      home: "首页",
      gais: "GAIS",
      about: "团队",
      news: "动态",
      applications: "AI 应用",
      contact: "联系",
      exploreMais: "探索 MAIS",
      exploreGais: "探索 GAIS",
      visitMais: "访问 MAIS",
      contactInvestment: "投资洽谈",
      discussPartnership: "洽谈合作",
      learnMore: "了解更多",
      livePrototype: "已上线原型",
      planned: "规划中",
      newTab: "在新标签页打开"
    },
    home: {
      eyebrow: "美国 AI 原生公司",
      title: "培达新知教育科技",
      subtitle: "加速世界迈向个性化学习与教学，由通用自适应互动系统（GAIS）驱动。",
      description: "我们研发 AI 赋能的学习技术，帮助学习个性化、支持教师，并让学习进展变得可见、可行动、可循证。",
      sidePanelEyebrow: "平台体系",
      sidePanelTitle: "从核心自适应引擎，到上线验证产品，再到全球化扩展的清晰路径。",
      heroStats: [
        { value: "GAIS", label: "通用自适应互动学习 AaaS 平台" },
        { value: "MAIS", label: "首个数学学习上线原型" },
        { value: "全球化", label: "面向多学科本地化扩展" }
      ],
      brandEyebrow: "品牌含义",
      brandTitle: "Peda + Nova：面向未来的教育创新",
      brandSubtitle: "培达新知将教育科学与新星般的创新能量连接起来：以严谨教学法推动未来学习技术突破。",
      brandCards: [
        { title: "Peda", text: "源于 pedagogy / pedagogical，代表教学法、教育科学、学习设计与教学实践。" },
        { title: "Nova", text: "源于拉丁语“新”，让人联想到新星、未来、新生、突破与创新。" },
        { title: "培达新知", text: "代表面向未来的教育创新，致力于改善学习、教学与循证成长。" }
      ],
      gaisEyebrow: "核心平台",
      gaisTitle: "GAIS：一个自适应引擎，多种学习未来",
      gaisText: "GAIS（General Adaptive Interactive System）是培达新知面向多学科和多培训场景的 AI 驱动自适应学习 AaaS（Agents as a Service）平台。MAIS（Mathematics Adaptive Interactive System）是首个 GAIS 产品，展示了核心引擎：自适应路径、概念可视化、即时反馈练习、学习分析与游戏化。",
      promotionVideoEyebrow: "宣传视频",
      featuresEyebrow: "MAIS 能力",
      featuresTitle: "首个 GAIS 概念验证产品：让数学学习可见",
      features: [
        { title: "自适应学习路径", text: "根据年级、掌握度、学习活动与错误模式推荐合适的下一步。" },
        { title: "揭示概念的可视化", text: "让函数、几何、代数和数感概念变成可操作的动态对象。" },
        { title: "即时反馈练习", text: "通过个性化题目帮助学习者快速发现并纠正错误。" },
        { title: "错题回顾", text: "把错误转化为可追踪、可改进的学习信号，而非一次性的扣分。" },
        { title: "理论驱动的 AI 学习分析", text: "将学习活动转化为可解释的诊断、进度信号与下一步建议。" },
        { title: "教师端控制台", text: "教师可管理班级、作业、实时检测、报告、掌握度热图与干预信号。" },
        { title: "游戏化机制", text: "用有目的的奖励、积分和连续学习鼓励努力、自我调节与学习幸福感。" },
        { title: "多学科扩展", text: "GAIS 可从 MAIS 扩展到科学、中文、英语、大学学习与职业培训。" }
      ],
      audienceEyebrow: "服务对象",
      audienceTitle: "完整教育生态，服务学生、教师与家长",
      audienceText: "我们的直接受益者覆盖完整教育生态，包括学校、大学和职场培训中的学生与学习者；通过可行动学习分析、课堂支持和减少重复性诊断工作而受益的教师；以及能更清晰了解学习者进展与需求的家长。",
      ctaTitle: "与我们共同建设自适应学习的未来。",
      ctaText: "我们欢迎天使投资人、学校、校外培训机构、教育伙伴和国际合作伙伴洽谈合作。"
    },
    news: {
      eyebrow: "公司动态",
      title: "加速世界迈向个性化学习与教学。",
      subtitle: "了解培达新知在产品研发、科研合作、学校试点与全球合作方面的最新行动。",
      heroCallout: "从 TRUST-MAIS 自适应引擎研发，到学校试点与跨区域合作，培达新知正把研究型设计推进到真实学习场景。",
      metrics: [
        { value: "TRUST-MAIS", label: "正在开发的自适应引擎" },
        { value: "全球", label: "学校与学区合作持续拓展" }
      ],
      spotlightEyebrow: "当前重点",
      spotlightTitle: "TRUST-MAIS 自适应引擎",
      spotlightText: "胡冬品博士正在开发 TRUST-MAIS，这是一套面向 MAIS 的前沿自适应引擎，将强化个性化路径、反馈、诊断和教师端学习分析。",
      updatesEyebrow: "公司行动",
      updatesTitle: "产品、科研与落地实施中的当前进展",
      updates: [
        {
          category: "产品研发",
          date: "2026年5月和6月",
          title: "TRUST-MAIS 自适应引擎开发",
          location: "培达新知核心技术",
          summary: "胡冬品博士正在推进 TRUST-MAIS 作为 MAIS 背后的智能层，连接自适应推荐、反馈、错题回顾和学习分析。"
        },
        {
          category: "科研合作",
          date: "2026年5月",
          title: "与广州大学开展科研合作",
          location: "中国广州",
          summary: "培达新知正与广州大学开展科研合作，将自适应学习技术与循证教育设计连接起来。"
        },
        {
          category: "MAIS 试点",
          date: "2026年6月",
          title: "上海万科双语学校 MAIS 试点合作",
          location: "中国上海",
          summary: "培达新知正与上海万科双语学校开展 MAIS 试点合作，在真实学校场景中测试自适应数学学习。"
        },
        {
          category: "MAIS 试点",
          date: "2026年5月",
          title: "温州石帆第一中学 MAIS 试点合作",
          location: "中国温州",
          summary: "培达新知正与温州石帆第一中学推进 MAIS 试点合作，在不同学校情境中扩展课堂反馈。"
        },
        {
          category: "全球合作",
          date: "2026年5月和6月",
          title: "美国若干学区合作洽谈",
          location: "美国",
          summary: "培达新知正在与 Boulder Learning Company 以及美国若干学区进行合作洽谈，探索自适应学习与教学支持的实施路径。",
          summaryLinks: [
            {
              label: "Boulder Learning Company",
              href: "https://www.boulderlearning.com/"
            }
          ]
        }
      ],
      archiveEyebrow: "动态归档",
      archiveTitle: "全部动态的紧凑归档",
      archiveSubtitle: "以更便于浏览的方式记录公司进展、学校试点、科研合作与伙伴关系动态。",
      archiveAllLabel: "全部",
      archiveEmptyText: "更多动态正在准备中。",
      ctaTitle: "与培达新知共建自适应学习。",
      ctaText: "我们欢迎学校、大学、科研伙伴、教育集团、投资人和学区负责人共同试点、研究或规模化循证自适应学习。"
    },
    about: {
      eyebrow: "关于培达新知",
      title: "源于教育研究，面向真实学习场景的技术",
      description: "培达新知教育科技研发自适应互动学习系统。我们不是脱离课堂的纯技术团队，而是从教育研究、教学实践、学习者需求和真实落地场景出发设计学习平台。",
      founderEyebrow: "创始人兼 CEO",
      founderName: "胡冬品博士",
      founderRole: "CEO、创始人",
      founderBio: "胡冬品博士负责产品设计与开发。胡冬品博士在 Web of Science 教育与教育研究领域排名前 10 的期刊发表研究论文。他长期工作在教育技术、计算机科学、机器学习、人工智能和应用开发的交叉领域。他长期关注如何利用技术加速世界迈向个性化学习与教学。培达新知正是这一愿景的体现：将前沿 AI 技术与理论驱动的学习分析结合起来，支持整个教育生态系统，服务学生、教师和家长。",
      founderEducation: "胡冬品博士于香港大学获得教育技术学博士学位，并于伦敦大学获得计算机科学（机器学习与人工智能）理学学士学位。",
      leadershipTitle: "培达新知领导团队",
      founderMoreLink: "进一步了解创始人的研究与开发工作",
      personalWebsite: "个人网站",
      scholar: "Google Scholar",
      linkedin: "LinkedIn",
      teamEyebrow: "团队",
      teamTitle: "研究型教学法、数学教育、特殊教育、心理学与应用开发",
      team: [
        {
          name: "康霞博士（首席科学官，CSO）",
          role: "数学教育",
          photo: "/assets/dr-kang-xia-profile.jpg",
          bio: "康霞具有数学教育、教学实践以及学生在函数、代数、几何和问题解决中常见误解的实践知识。她的经验塑造了可视化、练习设计和错题回顾机制。康霞博士于香港大学获得数学教育博士学位。她是技术增强型数学学习领域的领先专家。"
        },
        {
          name: "Scott Baird 先生（联合创始人兼 CCO）",
          role: "美国课程 · 特殊教育 · 阅读与读写障碍支持",
          photo: "/assets/scott-baird.png",
          bio: "Scott Baird 先生是一位持证资深特殊教育教师，也是一位美国课程专家。他持有特殊教育、阅读和读写障碍教学资格，并拥有教育学硕士学位，专业方向为读写障碍支持。凭借自适应、以学生为中心的学习专业经验，以及 Scottish Rite for Children 的 Take Flight 专项培训，他帮助培达新知设计更具包容性且以证据为基础的系统，以实现个性化学习，并支持有读写障碍、阅读困难和多样化学习需求的学生。"
        },
        {
          name: "John Ramo 先生（独立董事）",
          role: "创业 · 美国合作网络 · 融资",
          photo: "/assets/john-ramo-profile.png",
          bio: "John Ramo 先生是一位成功的教育科技企业家，曾推动四家公司成功退出，其中包括一次在纳斯达克（NASDAQ）上市的首次公开募股（IPO）。他现任 Boulder Learning 首席执行官；该公司的 HELP Math 是一项屡获殊荣的在线数学干预项目，旨在支持英语学习者、有特殊教育需要的学生，以及其他需要额外帮助以掌握数学知识的学习者。一项关于 HELP Math 的随机对照研究被评定为符合美国教育部 What Works Clearinghouse 的证据标准（无保留意见）；研究发现，该项目带来了具有统计显著性的数学成绩提升。凭借 HELP Math 在美国 28 个州的覆盖范围，以及他与领先教育科技投资者建立的联系，Ramo 先生可以帮助培达新知与学区教育科技负责人和学校校长建立合作伙伴关系。"
        },
        {
          name: "曹苑博士",
          role: "教学法 · 研究与创业",
          photo: "/assets/dr-cao-yuan-profile.jpg",
          bio: "曹苑具备教学法专业能力、企业家精神以及香港和法国的跨地区研究与创业经验，帮助培达新知将循证学习设计与产品和市场落地连接起来。曹苑博士于香港教育大学获得中文教育博士学位。她是中文自适应互动系统 CAIS 的设计者和共同开发者。"
        },
        {
          name: "余健星先生",
          role: "心理学 · 高级应用开发",
          photo: "/assets/yu-jianxing-profile.jpg",
          bio: "余健星具备心理学背景和高级应用开发经验，曾参与 ENA 3D 学习分析工具以及兽医教育翻译应用开发。他的经验强化了学习者体验设计和可扩展技术开发。",
          linkLabel: "ENA 3D Research Project",
          link: "https://www.ena3d.org",
          secondaryLinkLabel: "HealthOne (Veterinary Education) R&D Project",
          secondaryLink: "https://home.health-one.ai/"
        },
        {
          name: "吴亚军博士",
          role: "教师数字素养 · 应用语言学",
          photo: "/assets/dr-wu-yajun-profile.jpg",
          bio: "吴亚军博士在教师数字素养、应用语言学和语言教育研究方面具有专业积累，帮助培达新知更好理解教师如何在真实课堂情境中采用、评价并整合 AI 驱动的学习技术。他的工作强化了培达新知设计面向教师的工具的能力，使这些工具在教学上有意义、以研究为基础，并便于课堂落地。"
        }
      ],
      advisorsEyebrow: "荣誉顾问",
      advisorsTitle: "学习科学、人工智能辅导、与影子教育领域的荣誉顾问",
      advisors: [
        {
          name: "陈高伟教授",
          role: "学习科学 · 人工智能教育应用",
          photo: "/assets/professor-chen-gaowei.png",
          bio: "陈高伟教授为田家炳基金会杰出青年教授，并任香港大学教育学院终身副教授。他是杰出的学习科学家，并曾担任多本领域顶级期刊的编辑。陈教授可就学习科学、教育中的人工智能、课堂话语分析、视频学习和学习分析的应用，为培达新知提供建议，帮助开发循证技术，以实现个性化学习、支持教育者，并让学生进展更加可见且可行动。"
        },
        {
          name: "蔡志强先生",
          role: "智能辅导系统 · 文本分析",
          photo: "/assets/professor-cai-zhiqiang.png",
          bio: "蔡志强先生是教育技术领域的资深数据科学家。他目前在威斯康星大学麦迪逊分校教育研究中心（WCER）担任数据科学家。2020 年赴麦迪逊之前，他曾在孟菲斯大学智能系统研究所担任研究员。其研究兴趣包括数学建模、算法设计，以及面向会话式智能辅导系统和文本分析的软件开发。他可为培达新知在创新教育技术、强化人工智能支持的辅导、学习者分析与个性化反馈方面提供建议。"
        },
        {
          name: "李俊博士",
          role: "影子教育 · 市场策略",
          photo: "/assets/dr-li-jun.png",
          bio: "李俊博士是中国影子教育与民办补习创业领域兼具学术与实践经验的领先专家。他拥有香港大学博士学位，曾在教育机构担任高级管理职务，并与补习企业、学校、非政府组织及精英家庭建立了深厚网络；他可在影子教育市场拓展、伙伴关系建设和客户获取方面，作为荣誉顾问支持培达新知。他关于民办补习创业者如何利用社会网络发展机构的研究，使他尤其适合帮助培达新知建立可信网络并触达高意向教育消费者。"
        }
      ],
      philosophyEyebrow: "团队理念",
      philosophyTitle: "可测量的自适应学习循环",
      philosophyText: "MAIS 体现了团队的综合能力：让学习者经历可视化、练习、反馈、错题回顾和进度追踪的自适应循环，并通过用户反馈持续改进内容、分析、可视化和教师端工作流。"
    },
    applications: {
      eyebrow: "AI 应用",
      title: "GAIS：通用自适应互动系统",
      subtitle: "面向学校、大学和职业培训的可扩展 AI 驱动自适应学习引擎。",
      familyEyebrow: "产品家族",
      familyTitle: "从一个数学概念验证产品到多学科生态系统",
      products: [
        {
          name: "MAIS",
          full: "Mathematics Adaptive Interactive System\n数学自适应互动系统",
          status: "已上线原型",
          href: "https://www.mais.ac",
          features: ["可视化探索", "自适应练习", "即时反馈", "错题回顾", "学习分析", "教师端", "游戏化"]
        },
        {
          name: "SAIS",
          full: "Science Adaptive Interactive System\n科学自适应互动系统",
          status: "规划中",
          features: ["模拟实验", "探究式学习", "实验推理", "形成性反馈"]
        },
        {
          name: "CAIS",
          full: "Chinese Adaptive Interactive System\n中文自适应互动系统",
          status: "已上线原型",
          href: "https://www.cais.hk",
          features: ["阅读", "写作", "词汇", "语言练习", "反馈"]
        },
        {
          name: "EAIS",
          full: "English Adaptive Interactive System\n英语自适应互动系统",
          status: "规划中",
          features: ["阅读", "写作", "语法", "口语支持", "自适应练习"]
        }
      ],
      engineEyebrow: "GAIS 引擎",
      engineTitle: "自适应互动学习的六层架构",
      layers: [
        { title: "课程知识模型", text: "映射年级、主题、概念、先备关系、题型和常见误解。" },
        { title: "自适应推荐引擎", text: "基于学习状态、掌握度、正确率、反应时间和错误推荐下一步。" },
        { title: "概念可视化层", text: "将抽象概念转化为可操作、可观察的学习体验。" },
        { title: "AI 支持反馈层", text: "提供适合学生理解的提示、解释和练习支持。" },
        { title: "理论驱动学习分析层", text: "将学习活动转化为进度信号、诊断和干预洞察。" },
        { title: "游戏化与自我调节层", text: "奖励有目的的努力，支持持续学习习惯，同时避免过度刷题。" }
      ],
      businessEyebrow: "商业模式",
      businessTitle: "多路径可持续增长的 AaaS（Agents as a Service）平台",
      revenueStreams: [
        "面向家庭的免费增值 B2C 订阅",
        "面向学校和校外培训机构的 B2B 授权",
        "面向教育服务商的 B2B2C 合作",
        "课程适配、教师培训与学习分析服务"
      ],
      marketPlanEyebrow: "未来三年市场计划",
      marketPlanTitle: "MAIS 计划支持的未来市场",
      marketPlanText: "MAIS 正在为家庭、学校和教育伙伴准备更广泛的国际学习网络。",
      marketPlanBadgeNumber: "3",
      marketPlanBadgeLabel: "年",
      marketPlanMarketsLabel: "计划市场",
      marketPlanMarkets: [
        { flag: "🇬🇧", name: "英国" },
        { flag: "🇫🇷", name: "法国" },
        { flag: "🇩🇪", name: "德国" },
        { flag: "🇸🇦", name: "沙特阿拉伯" },
        { flag: "🇦🇪", name: "阿联酋" },
        { flag: "🇶🇦", name: "卡塔尔" },
        { flag: "🇻🇳", name: "越南" },
        { flag: "🇰🇷", name: "韩国" },
        { flag: "🇯🇵", name: "日本" },
        { flag: "🇲🇴", name: "澳门地区" },
        { flag: "🇲🇾", name: "马来西亚" },
        { flag: "🇲🇽", name: "墨西哥" }
      ],
      marketPlanNotes: [
        {
          number: "01",
          title: "公益与 AaaS 混合模式",
          text: "在部分地区，MAIS 将以 NGO 形式运营。在其他地区，MAIS 将通过 AaaS 模式运营。MAIS 为有需要的家庭提供免费资助。这正是我们作为教育研究者和开发者的初衷：教育不仅是一种社会责任，更是爱的体现。"
        },
        {
          number: "02",
          title: "推荐、天使投资与捐赠",
          text: "欢迎把 MAIS 推荐给有需要的人。也欢迎洽谈天使投资和公益捐赠。"
        }
      ],
      ctaTitle: "探索首个 GAIS 产品：MAIS",
      ctaText: "MAIS 通过自适应数学学习、教师端分析、即时反馈练习和进度追踪展示 GAIS 引擎。"
    },
    contact: {
      eyebrow: "联系与合作",
      title: "让我们共同加速世界迈向个性化学习与教学。",
      subtitle: "我们欢迎天使投资人、学校、校外培训机构、教育伙伴和国际合作伙伴洽谈合作。",
      website: "创始人网站",
      phone: "电话",
      address: "地址",
      addressText: "美国加利福尼亚州阿罕布拉市南柯蒂斯大道 2113 号，邮编 91803",
      mapTitle: "培达新知教育科技地址",
      formTitle: "开始洽谈",
      name: "姓名",
      email: "邮箱",
      organization: "机构",
      message: "留言",
      interest: "合作类型",
      submit: "发送信息",
      sending: "发送中……",
      success: "谢谢。培达新知将尽快与您联系。",
      error: "信息未能发送。请重试或直接联系我们。",
      missingEndpoint: "此表单尚未连接。请先配置联系表单端点。",
      interests: ["投资人", "学校", "校外培训机构", "研究伙伴", "其他"]
    }
} as const;

export const translations = {
  en,
  zhHant: toTraditionalContent(zh),
  zh
} as const;

export function getContent(language: Language) {
  return translations[language];
}
