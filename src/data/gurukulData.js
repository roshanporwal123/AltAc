// Naya course: sahi category mein ek line add karein
// title|level|weeks|popularity|skills|description|icons
const RAW = {
"Web Development": `
Full Stack MERN Development|I|24|99|MongoDB,Express,React,Node|Build complete JavaScript web apps.|mongodb express react nodejs
Full Stack Python Development|I|24|90|Python,Django,REST|Ship database-driven apps.|python django/plain
Java Full Stack Development|I|24|86|Java,Spring Boot,React|Build enterprise web apps.|java spring react
Frontend Development|B|16|92|HTML,CSS,JavaScript,React|Create responsive interfaces.|html5 css3 javascript react
Backend Development|I|14|85|Node,Databases,Auth|Design servers and secure APIs.|nodejs express mongodb
React.js Development|I|10|95|Components,Hooks,Router|Build component-based interfaces.|react
Next.js Development|A|8|84|SSR,SEO,Deployment|Create production-ready React apps.|nextjs typescript
Node.js Development|I|10|83|Node,Express,REST|Build server-side JavaScript apps.|nodejs express
Angular Development|I|10|60|TypeScript,RxJS,Services|Develop enterprise web apps.|angular typescript
Vue.js Development|I|8|55|Composition API,Pinia,Router|Build lightweight reactive apps.|vuejs
HTML, CSS & JavaScript|B|8|94|HTML5,CSS3,DOM,ES6|Learn the foundations of the web.|html5 css3 javascript
WordPress Development|B|8|70|Themes,Plugins,Elementor|Launch and customise websites.|wordpress/plain php`,
"AI & Machine Learning": `
Artificial Intelligence|B|12|93|Search,Logic,Models|Explore ideas behind smart systems.|Brain
Machine Learning|I|16|91|Regression,Classification,sklearn|Train models from data.|python scikitlearn
Deep Learning|A|16|79|Neural Nets,CNN,PyTorch|Build neural networks.|pytorch tensorflow
Generative AI|I|10|98|LLMs,RAG,Agents|Create apps with language models.|si:huggingface python
Prompt Engineering|B|4|89|Prompting,Evaluation|Get reliable results from AI.|MessageSquare
AI Automation|I|6|86|n8n,APIs,Agents|Automate repetitive tasks.|si:n8n
Natural Language Processing|A|12|66|Transformers,NER|Teach machines to work with text.|Languages
Computer Vision|A|12|63|OpenCV,Detection,CNN|Extract meaning from images.|opencv python`,
"Data Science": `
Data Science|I|24|91|Python,ML,Statistics|Turn data into predictions.|python jupyter numpy
Data Analytics|B|16|93|Excel,SQL,Dashboards|Find insights for decisions.|BarChart3
Advanced Excel|B|6|83|Pivot Tables,Lookups,Macros|Automate spreadsheets.|FileSpreadsheet
SQL & Database Management|B|8|86|Queries,Joins,Design|Store and query data.|mysql postgresql
Power BI|I|8|80|DAX,Modelling,Reports|Build business dashboards.|PieChart
Tableau|I|6|67|Charts,Maps,Stories|Tell stories with visuals.|Database
Python for Data Science|B|10|84|NumPy,Pandas,Matplotlib|Explore datasets in Python.|pandas numpy matplotlib
Statistics & Data Visualization|B|8|61|Probability,Testing,Charts|Read and present numbers.|Sigma`,
"App Development": `
Mobile App Development|B|16|86|UI,APIs,Publishing|Build apps from idea to release.|android apple flutter
Android Development|I|16|80|Android Studio,UI,Room|Build native Android apps.|android kotlin
Flutter Development|I|14|82|Dart,Widgets,Firebase|One codebase for many platforms.|flutter dart
React Native|I|12|81|Expo,Navigation,APIs|Make mobile apps using React.|react
iOS Development|I|16|62|Swift,SwiftUI,Xcode|Create iPhone and iPad apps.|apple swift
Kotlin Development|I|10|64|Kotlin,Coroutines|Write concise Android code.|kotlin
Mobile App UI Development|B|6|57|Layouts,Gestures|Design usable mobile screens.|Smartphone`,
"UI/UX Design": `
UI/UX Design|B|16|89|Research,Wireframes,Testing|Design products people enjoy.|PenTool
Figma|B|5|84|Components,Auto Layout|Prototype collaboratively.|figma
Graphic Design|B|12|75|Colour,Typography,Branding|Communicate ideas visually.|Palette
Adobe Photoshop|B|6|72|Layers,Masking|Edit striking images.|photoshop
Adobe Illustrator|B|6|56|Vectors,Logos|Create scalable artwork.|illustrator/plain
Web Design|B|8|70|Layout,Responsive,UX|Plan clear websites.|Monitor
Motion Graphics|I|10|53|After Effects,Keyframes|Bring designs to life.|aftereffects
3D Design|I|12|58|Blender,Modelling,Rendering|Render 3D scenes.|blender`,
"Digital Marketing": `
Digital Marketing|B|16|90|SEO,Ads,Social|Run online campaigns.|Megaphone
SEO & Content Marketing|B|8|76|Keywords,Writing,Analytics|Grow organic traffic with content.|TrendingUp
SEO|B|6|77|Keywords,On-page,Audits|Improve search visibility.|Search
Social Media Marketing|B|6|78|Strategy,Reels,Analytics|Grow engaged audiences.|si:instagram si:youtube
Google Ads|I|5|69|Search,Display,Bidding|Run paid campaigns.|si:googleads
Content Marketing|B|6|57|Writing,Calendar,Storytelling|Attract customers with content.|FileText`,
"Programming & Software Development": `
Python Programming|B|10|97|Syntax,OOP,Libraries|Start coding with Python.|python
Java Programming|B|12|87|Core Java,OOP,Collections|Master object-oriented programming.|java
C Programming|B|8|72|Pointers,Memory,Functions|Understand how programs work.|c
C++ Programming|I|10|76|OOP,STL,Templates|Write efficient programs.|cplusplus
C# Development|I|12|58|C#,.NET,LINQ|Build applications on .NET.|csharp
PHP Development|B|10|54|PHP,MySQL,Laravel|Create server-side websites.|php mysql
Data Structures & Algorithms|I|16|96|Arrays,Trees,Graphs,DP|Sharpen problem-solving.|Binary
Software Engineering|I|12|65|SDLC,Design Patterns|Build reliable software.|Boxes
Git & GitHub|B|3|88|Commits,Branches,Pull Requests|Collaborate on code.|git github
API Development|I|6|78|REST,JWT,Postman|Design and test APIs.|postman nodejs
Software Testing & Automation|I|12|74|Manual Testing,Selenium,Jest|Test software with confidence.|selenium jest/plain`,
"Cloud Computing & DevOps": `
AWS Cloud Computing|I|12|88|EC2,S3,IAM,Lambda|Deploy and scale on AWS.|amazonwebservices/original-wordmark
Microsoft Azure|I|12|68|VMs,Storage,Entra ID|Manage services on Azure.|azure
Google Cloud|I|10|59|Compute,Storage,BigQuery|Build on Google Cloud.|googlecloud
Docker|I|4|85|Images,Containers,Compose|Package apps to run anywhere.|docker
Kubernetes|A|8|74|Pods,Services,Helm|Orchestrate containers.|kubernetes
CI/CD|I|5|69|Pipelines,Testing,Releases|Automate delivery.|githubactions jenkins
Linux Administration|B|8|71|Shell,Users,Services|Run Linux servers.|linux bash
DevOps Engineering|A|20|82|Docker,CI/CD,Terraform|Connect development and operations.|docker kubernetes terraform`,
"Cybersecurity": `
Ethical Hacking|I|12|87|Recon,Scanning,Reporting|Find weaknesses legally.|si:kalilinux
Cyber Security Fundamentals|B|8|83|Threats,Encryption,Access|Protect systems and data.|ShieldCheck
Network Security|I|10|65|Firewalls,VPN,Monitoring|Defend networks.|si:wireshark
Penetration Testing|A|12|73|Burp Suite,OWASP,Reports|Test authorised targets.|si:burpsuite si:kalilinux
Linux & Networking|B|10|60|TCP/IP,DNS,Shell|Build infrastructure basics.|linux ubuntu
Cloud Security|A|8|62|IAM,Compliance,Logging|Secure cloud workloads.|Lock`,
"Business & Entrepreneurship": `
Business Analytics|I|12|74|KPIs,Forecasting,Dashboards|Solve problems with data.|LineChart
Entrepreneurship|B|8|64|Validation,MVP,Pitching|Turn an idea into a venture.|Rocket
E-commerce|B|8|68|Stores,Payments,Logistics|Grow an online store.|si:shopify si:woocommerce`,
"Career Skills": `
Communication Skills|B|6|81|Speaking,Writing,Listening|Express ideas with confidence.|MessageCircle
Interview Preparation|B|4|82|Mock Interviews,HR|Practise for real interviews.|Mic
Resume Building|B|2|76|ATS,Projects,LinkedIn|Present your strengths.|Contact
Freelancing|B|4|79|Profiles,Proposals,Pricing|Find and manage clients.|Briefcase
Project Management|I|8|67|Agile,Scrum,Planning|Deliver projects on time.|ClipboardList
Soft Skills|B|4|52|Teamwork,Time,Leadership|Build workplace habits.|Users
Technical Interview Preparation|I|8|88|DSA,System Design,Mocks|Practise coding rounds.|Terminal`,
};

const LEVEL = { B: "Beginner", I: "Intermediate", A: "Advanced" };

export const ALL = Object.entries(RAW)
  .flatMap(([category, block]) =>
    block.trim().split("\n").map((line) => {
      const [title, level, weeks, popularity, skills, desc, icons] = line.split("|");
      return {
        title, category, desc, icons,
        level: LEVEL[level], weeks: +weeks, popularity: +popularity,
        skills: skills.split(","), mode: "Live Online + Projects",
      };
    })
  )
  .sort((a, b) => b.popularity - a.popularity);

export const FILTERS = ["All Courses", ...Object.keys(RAW)];