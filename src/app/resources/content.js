const person = {
	firstName: "Danii",
	lastName: "Oliver",
	get name() {
		return `${this.firstName} ${this.lastName}`;
	},
	role: "Cognitive Scientist, Engineer & Author",
	avatar: "/images/Danii-Oliver-AI-Consultant.png",
	location: "America/Chicago", // IANA time zone identifier
	languages: ["English"], // Spoken languages only
};

const newsletter = {
	display: false,
	title: <>Subscribe to {person.firstName}'s Newsletter</>,
	description: <></>,
};

const social = [
	// Links are automatically displayed.
	// Import new icons in /once-ui/icons.ts
	{
		name: "GitHub",
		icon: "github",
		link: "https://github.com/CogSciOliver",
	},
	{
		name: "LinkedIn",
		icon: "linkedin",
		link: "https://www.linkedin.com/in/daniioliver",
	},
	{
		name: "Company",
		icon: "flame",
		link: "https://choosechiva.com",
	},
	{
		name: "Email",
		icon: "email",
		link: "mailto:productdesign@daniioliver.com",
	},
];

const home = {
	label: "Home",
	title: `${person.name} | ${person.role}`,
	description: "Danii Oliver is a cognitive scientist, engineer and author exploring human cognition, natural learning, agency and systems through research, authorship, engineering and methodology development.",
	headline: <>{person.role}</>,
	subline: (
		<>
			My work explores human cognition, natural learning, agency and the systems through which we experience and navigate life. Drawing from philosophy, anthropology, linguistics, neuroscience and software engineering, I examine how humans learn, adapt, create and exercise autonomy.
			<br />
			Through research, authorship, engineering and the development of methodologies, I translate these explorations into practical systems, technologies and experiences that support human development.

		</>
	),
};

const about = {
	label: "About",
	title: `About ${person.name}`,
	description: `About ${person.name}, cognitive scientist, engineer and author. Explore their research, writing, engineering, enterprises and international speaking engagements.`,
	tableOfContent: {
		display: true,
		subItems: false,
	},
	avatar: {
		display: true,
	},
	calendar: {
		display: false,
		link: "https://cal.com",
	},
	intro: {
		display: true,
		title: "Introduction",
		description: (
			<>
				I build ventures at the intersection of entrepreneurship and
				strategic innovation for product, engineering, and market
				creation. From enterprise client activations to financial SaaS
				platforms, manufacturing to AI, my work has always bridged
				worlds that rarely speak the same language. I thrive in
				complexity, building systems where markets are emerging, silos
				need breaking, and resilience is non-negotiable.
				<br />
				<br />
				I’ve bootstrapped ventures, proving their
				strength in real markets while scaling consumer brands to
				national recognition, launching platforms recognized by
				Bloomberg and Nasdaq, and incubating platforms that reshaped
				entire communities.
				<br />
				<br />
				My current work explores human cognition, natural learning, agency
				and the systems through which we experience and navigate life.
				I share this work through research, authorship, engineering,
				methodology development and speaking engagements with an
				international audience.
			</>
		),
	},
	work: {
		display: true, // set to false to hide this section
		title: "Work and Ventures",
		experiences: [
			{
				company: "ChiVa | Mental Performance Platform",
				translationKey: "chiva",
				timeframe: "2023 - Present",
				role: "Entrepreneur, Founder",
				achievements: [
					<>
						ChiVa is a web-based application supporting structured bilateral
						stimulation sessions, emotional processing and mental performance.
					</>,
					<>
						Built earlier versions of the SaaS infrastructure using React,
						Next.js, Node, Git, Vercel and serverless AWS.
					</>,
					<>
						Explored multi-agent and planning patterns in earlier AI-guided
						implementations. The current application uses deterministic
						session progression instead of an LLM agent.
					</>,
					<>
						Developed user consent, onboarding, emotionally paced progression,
						bilateral support, reassessment and session closure.
					</>,
					<>
						Created tools to track SUDS, VOC and belief metrics across sessions.
					</>,
					<>
						The current implementation uses TanStack Start, React, TypeScript,
						Clerk and Neon Postgres.
					</>,
					<>
						Historical platform cohort results: an 80% increase in engagement
						against the industry baseline and a 90% reduction in service
						delivery costs, as recorded in the earlier portfolio.
					</>,
				],
				images: [
					// optional: leave the array empty if you don't want to display images
					{
						src: "/images/gallery/project-chiva-03.jpg",
						alt: "Earlier ChiVa platform marketing",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-chiva-01.jpg",
						alt: "Earlier ChiVa session interface",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-chiva-02.jpg",
						alt: "ChiVa mental performance session",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-ai-02.jpg",
						alt: "AI Cloud Engineer",
						width: 16,
						height: 9,
					},
				],
			},
			{
				company: "Market Reader",
				translationKey: "marketReader",
				timeframe: "2022 - 2023",
				role: "Chief Product Officer",
				achievements: [
					<>
						Led cross-functional team to deliver a $3.1M AI-powered
						FinTech SaaS MVP, integrating LLM-driven market
						explanation tools. Launched to market with national
						recognition from Nasdaq and Bloomberg.
					</>,
					<>
						Applied fine-tuned prompts, domain-specific embeddings,
						and early-stage RAG techniques to align with
						investor-grade insight delivery.
					</>,
					<>
						Integrated agent workflows for stock movement analysis,
						NLP summarization of financial data, and predictive
						visualization dashboards.
					</>,

					<>
						Developed a modular SaaS system that unified brand and
						UX across platforms, improving design consistency.
					</>,
					<>
						Spearheaded go-to-market delivery leading end-to-end
						product execution using Agile engineering protocols.
					</>,
				],
				images: [
					{
						src: "/images/gallery/project-mr-05.jpg",
						alt: "Market Reader Project",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-mr-07.jpg",
						alt: "Market Reader Project",
						width: 16,
						height: 9,
					},
				],
			},
			{
				company: "House of Juice",
				translationKey: "houseOfJuice",
				timeframe: "2014 - 2019",
				role: "Entrepreneur | Founder",
				achievements: [
					<>
						Proved that product systems thinking applies beyond
						screens—using live experiences to prototype concepts
						like onboarding, retention, service customization, and
						user feedback loops
					</>,
					<>
						Launched beverage manufacturing, retail bar and
						enterprise wellness activation services during a period
						of industry-wide stagnation, where digital product
						innovation had plateaued due to templatization and
						commoditized web experiences
					</>,
					<>
						Engineered end-to-end customer engagement systems:
						including logistics, staff orchestration, product
						programming, and branded service flows. Mirroring
						software development methodologies in a live event
						environments
					</>,
					<>
						Delivered real-world “interaction design” through
						pop-ups and brand activations, designing service
						architecture to match corporate brand strategy,
						experience design, and operational scale
					</>,
					<>
						Built and deployed modular event systems that prefigured
						the orchestration logic now used in AI agents and
						service automation
					</>,
					<>
						💡 While the tech industry flatlined into templates, I
						built a brand that prototyped real-world interaction
						design. Every activation was a live-service system,from
						logistics to UX, years ahead of the AI orchestration
						logic now reshaping technology and human access.
					</>,
				],
				images: [
					{
						src: "/videos/Juice Bar Gathering.mp4",
						alt: "House of Juice Popup",
						width: 16,
						height: 9,
					},
					{
						src: "/videos/hoj-zip-recruiter.gif",
						alt: "House of Juice ZipRecruiter activation",
						width: 16,
						height: 9,
					},
				],
			},
			{
				company: "Quantum Innovation Advisors",
				translationKey: "quantumInnovation",
				timeframe: "2010 - 2024",
				role: "Founder & Managing Member",
				achievements: [
					<>
						Advised creative agencies, publishers, and global brands
						during a pivotal shift from print to digital, driving
						modernization through interactive UX, cross-platform
						delivery, and early mobile responsiveness
					</>,
					<>
						Spearheaded digital transformation initiatives across
						industries; transitioning clients from static brand
						assets to scalable, content-rich platforms aligned with
						emerging tech behaviors
					</>,
					<>
						Delivered experience design systems and multi-device
						activations before industry-wide standardization through
						templatization flattened differentiation
					</>,
					<>
						Built bespoke digital products that bridged branding,
						storytelling, and front-end engineering at a time when
						cloud infrastructure and automation were still emerging
					</>,
					<>
						This era laid the foundation for my future work in AI
						and cloud-native SaaS. Establishing a repeatable
						playbook for modernizing legacy systems, activating new
						user channels, and translating complexity into intuitive
						digital systems
					</>,
					<>
						Built a bridge between creative vision and technical
						execution; positioning clients to scale during waves of
						change across tech enhanced finance, gaming, marketing,
						wellness, food and beverage, construction, publishing
						and entertainment sectors
					</>,
				],
				images: [
					{
						src: "/images/gallery/project-iso-03.jpg",
						alt: "Disney Inside Out Times Square promotions",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-usd-01.jpg",
						alt: "Unschool Discoveries virtual reality project",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-nyt-01.jpg",
						alt: "New York Times digital transformation project",
						width: 16,
						height: 9,
					},
					{
						src: "/images/gallery/project-pch-01.jpg",
						alt: "Publishers Clearing House project",
						width: 16,
						height: 9,
					},
				],
			},
		],
	},
	studies: {
		display: true, // set to false to hide this section
		title: "Studies",
		institutions: [
			{
				name: "HarvardX",
				translationKey: "harvardx",
				description: (
					<>
						Studying for: Professional Certificate in Leading in a
						Remote Environment Professional Certificate in Large
						Language Model Operations (LLMOps) Professional
						Certificate in Cloud Solutions Architecture Professional
						Certificate in Computer Science for Artificial
						Intelligence
					</>
				),
			},
			{
				name: "AWS",
				translationKey: "aws",
				description: (
					<>
						Studying for AI / ML, Cloud Engineering & Solutions
						Architect.
					</>
				),
			},
			{
				name: "Section School",
				translationKey: "sectionSchool",
				description: <>Studied AI, strategy & leadership.</>,
			},
			{
				name: "NYU",
				translationKey: "nyu",
				description: <>Studied ITP, OOP, 3D, Operational Management.</>,
			},
			{
				name: "City University of New York",
				translationKey: "cuny",
				description: (
					<>
						Studied HCI software engineering, business & digital
						communication with a minor in marketing.
					</>
				),
			},
		],
	},
	technical: {
		display: true,
		title: "Technical and Operational Capabilities",
		skills: [
			{
				translationKey: "engineering",
				title: "Full Stack Engineering, Cloud, React, Next, Node & Python",
				description: (
					<>
						Engineering web applications and software systems using React,
						Next.js, TanStack, TypeScript, Node.js, Python and PostgreSQL.
					</>
				),
				images: [],
			},
			{
				translationKey: "crossFunctionalExecution",
				title: "Cross-Functional Execution",
				description: (
					<>
						The bridge between technology, design, product and business,
						applying systems thinking to technical and operational problems.
					</>
				),
				images: [],
			},
		],
	},
};

const casestudies = {
	label: "Case Studies",
	title: "Key takeaways from projects built to meet client needs",
	description: `Read what ${person.name} has been up to recently`,
	// Create new case study posts by adding a new .mdx file to app/casestudies/posts
	// All posts will be listed on the /casestudies route
};

const ventures = {
	label: "Ventures",
    title: "Ventures & Body of Work",
    description: `Explore ${person.name}'s organizations, enterprises, technologies, methodologies, publications, historical archives and contributions to community development.`,

	// Create new venture posts by adding a new .mdx file to app/ventures/endeavors
	// All posts will be listed on the /ventures route
};

const work = {
	label: "Work",
	title: "Product Projects",
	description: `Business product projects by ${person.name}`,
	// Create new project pages by adding a new .mdx file to app/work/projects
	// All projects will be listed on the /home and /work routes
};

const gallery = {
	label: "Projects",
	title: "Project Portfolio",
	description: `A project photo collection by ${person.name}`,
	// Images from https://pexels.com
	images: [
		{
			src: "/images/gallery/project-chiva-01.jpg",
			alt: "ChiVa mental performance support",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-01.jpg",
			alt: "San Diego Zoo Event Booking",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-mr-05.jpg",
			alt: "Market Reader FinTech",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-usd-01.jpg",
			alt: "VR for Unschool Discoveries Book Series",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-nyt-01.jpg",
			alt: "New York Times Digital Transformation",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-iso-01.jpg",
			alt: "Disney Inside Out Movie Promotions",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-mr-01.jpg",
			alt: "Market Reader FinTech",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-iso-02.jpg",
			alt: "Disney Inside Out Interactive Platform",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-iso-03.jpg",
			alt: "Disney Inside Out Time Square Promotions",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-iso-04.jpg",
			alt: "Disney Inside Out Application Platform",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-mr-03.jpg",
			alt: "Market Reader FinTech",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-02.jpg",
			alt: "image",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-03.jpg",
			alt: "image",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-04.jpg",
			alt: "image",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-05.jpg",
			alt: "image",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-mr-02.jpg",
			alt: "Market Reader FinTech",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-sdz-06.jpg",
			alt: "image",
			orientation: "vertical",
		},
		{
			src: "/images/gallery/project-wire-01.jpg",
			alt: "image",
			orientation: "horizontal",
		},
		{
			src: "/images/gallery/project-mr-10.jpg",
			alt: "Market Reader FinTech Saas",
			orientation: "horizontal",
		},
	],
};

export {
	person,
	social,
	newsletter,
	home,
	about,
	casestudies,
	work,
	gallery,
	ventures,
};
