export type CaseStudyProject = {
	slug: string;
	title: string;
	kind: string;
	intro: string;
	role: string;
	challenge: string;
	approach: string;
	highlights: string[];
	technologies: string[];
	dataNote: string;
	liveHref: string;
	liveLabel: string;
	portfolioHref: string;
	screenshots?: { src: string; alt: string; label: string }[];
};

export const caseStudyProjects: CaseStudyProject[] = [
	{
		slug: "flowers-and-bloom",
		title: "Flowers and Bloom",
		kind: "Full-stack flower shop",
		intro: "A floral storefront for discovering hand-tied bouquets, placing an order, and managing the shop from a private studio dashboard.",
		role: "Full-stack website project",
		challenge: "Bring product discovery, customer accounts, checkout, and day-to-day shop management together in a warm storefront that stays easy to browse.",
		approach: "The customer flow combines category filters, search, sorting, saved flowers, a cart, and account tools. A separate staff area supports order fulfilment and stock updates.",
		highlights: [
			"Searchable shop with category filters, sorting, and paginated bouquets",
			"Customer accounts, wishlists, cart, and order history",
			"Private dashboard for order status and flower inventory",
			"Checkout presents delivery and manual payment options without collecting card details",
		],
		technologies: ["PHP 8.5.12", "HTML", "CSS", "Vanilla JavaScript", "PHP sessions and API"],
		dataNote: "SQL/database: The public deployment does not identify the data store or SQL engine, so no database vendor is claimed.",
		liveHref: "https://flowers-and-bloom-live.vercel.app/",
		liveLabel: "Live Website",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/flowers-and-bloom/01-landing.png", alt: "Flowers and Bloom landing page showing the floral studio home screen", label: "Landing page" },
			{ src: "/flowers-and-bloom/02-dashboard-access.png", alt: "Flowers and Bloom account sign-in gate for protected staff features", label: "Dashboard sign-in gate" },
			{ src: "/flowers-and-bloom/03-shop.png", alt: "Flowers and Bloom shop with flower filters and product cards", label: "Shop" },
		],
	},
	{
		slug: "j-clothes",
		title: "J Clothes",
		kind: "Full-stack clothing shop",
		intro: "A PHP-powered clothing shop with product browsing, a shopping bag, customer accounts, and a responsive storefront.",
		role: "Full-stack website project",
		challenge: "Build a clear path from browsing everyday clothing to managing an account and preparing an order.",
		approach: "The storefront groups product discovery, account entry, and shopping actions in one responsive experience, with a PHP-powered back end.",
		highlights: [
			"Clothing catalogue and product browsing",
			"Shopping bag and customer account flow",
			"Responsive layouts for shop and sign-in screens",
		],
		technologies: ["PHP 8.5.12", "HTML", "CSS", "JavaScript"],
		dataNote: "SQL/database: The public deployment does not identify the data store or SQL engine.",
		liveHref: "https://j-clothes-php-shop.vercel.app/",
		liveLabel: "Live Website",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/j-clothes/J%20Clothes%201%20-%20Home.png", alt: "J Clothes home page with the storefront hero", label: "Home page" },
			{ src: "/j-clothes/J%20Clothes%202%20-%20Shop.png", alt: "J Clothes product shop and clothing catalogue", label: "Shop" },
			{ src: "/j-clothes/J%20Clothes%203%20-%20Sign%20In.png", alt: "J Clothes customer sign in screen", label: "Sign in" },
		],
	},
	{
		slug: "cavite-mototech",
		title: "CAVITE MotoTech",
		kind: "Thesis platform · 2026",
		intro: "A motorcycle parts and service platform that helps Cavite riders find parts, compare repair services, and connect with local workshops.",
		role: "Thesis project",
		challenge: "Make local motorcycle parts, workshop information, and repair services easier for riders to explore in one place.",
		approach: "The platform brings together a parts catalogue, workshop directory, service listings, bookings, and account tools for riders and shops.",
		highlights: [
			"Parts and service discovery for Cavite riders",
			"Directory of verified workshops with service information",
			"Booking and account screens for managing rider activity",
		],
		technologies: ["PHP 8.3.37", "Vue.js", "JavaScript", "HTML", "CSS"],
		dataNote: "The live build exposes PHP and Vue assets; its SQL/database engine is not disclosed in the public files.",
		liveHref: "https://cavitemototech.ogm1.com/#/",
		liveLabel: "Live Website",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/MOTO%20CVT.png", alt: "CAVITE MotoTech landing page for riders and workshops", label: "Landing page" },
			{ src: "/MOTO%20CVT%20(1).png", alt: "CAVITE MotoTech motorcycle parts catalogue", label: "Parts catalogue" },
			{ src: "/MOTO%20CVT%20(2).png", alt: "CAVITE MotoTech workshop and service listings", label: "Services" },
		],
	},
	{
		slug: "petal-and-stem",
		title: "Petal & Stem",
		kind: "UI design draft · 01",
		intro: "A flower shop interface concept with an editorial home page, a curated collection, and a warm visual style.",
		role: "Interface design and Figma prototype",
		challenge: "Give a flower shop a calm, welcoming storefront that makes browsing a considered collection feel simple.",
		approach: "The draft explores an editorial landing page, product browsing, account screens, and a checkout path using a soft floral palette.",
		highlights: ["Editorial storefront layout", "Curated flower collection", "Account and checkout screen concepts"],
		technologies: ["Figma", "Interface design", "Prototype flow"],
		dataNote: "This is a design prototype; it does not include application code or a database.",
		liveHref: "https://www.figma.com/make/HolPTmatYgxMceCxkBvQMi/Bloom-and-Co-Flower-Shop?t=IicLF2tbegGEWGA7-1",
		liveLabel: "Open Figma Prototype",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/Flower%20shop%20(2).png", alt: "Petal and Stem editorial flower-shop landing page", label: "Landing page" },
			{ src: "/Flower%20shop%20(3).png", alt: "Petal and Stem curated flower collection", label: "Collection" },
			{ src: "/Flower%20shop%20(6).png", alt: "Petal and Stem checkout concept", label: "Checkout concept" },
		],
	},
	{
		slug: "jhocoffee",
		title: "Jhocoffee",
		kind: "UI design draft · 02",
		intro: "A café storefront concept with featured drinks, a menu preview, and a calm, welcoming layout.",
		role: "Interface design and Figma prototype",
		challenge: "Present a café menu and its signature drinks in a storefront that feels relaxed and easy to explore.",
		approach: "The draft pairs a welcoming home page with drink highlights, menu cards, and sign-in concepts for a consistent café brand.",
		highlights: ["Café landing page concept", "Featured drinks and menu preview", "Customer sign-in screen concept"],
		technologies: ["Figma", "Interface design", "Prototype flow"],
		dataNote: "This is a design prototype; it does not include application code or a database.",
		liveHref: "https://www.figma.com/design/pDnDO36JdqRY8Fb2P3yCdM/Untitled?t=IicLF2tbegGEWGA7-1",
		liveLabel: "Open Figma Prototype",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/JhoCoffee%20(6).png", alt: "Jhocoffee cafe storefront concept", label: "Landing page" },
			{ src: "/JhoCoffee%20(3).png", alt: "Jhocoffee menu and drink selection concept", label: "Menu" },
			{ src: "/JhoCoffee%20(5).png", alt: "Jhocoffee sign in interface concept", label: "Sign in concept" },
		],
	},
	{
		slug: "verne-tastes",
		title: "Verne' Tastes",
		kind: "UI design draft · 03",
		intro: "A bakery concept with a curated cake collection, a warm brand identity, and a simple shopping flow.",
		role: "Interface design and Figma prototype",
		challenge: "Create a bakery storefront that makes its cake collection and ordering path feel warm and straightforward.",
		approach: "The draft explores a bakery home page, a curated product menu, account screens, and a simple order journey.",
		highlights: ["Bakery landing page concept", "Curated cake menu and product cards", "Account and order-flow concepts"],
		technologies: ["Figma", "Interface design", "Prototype flow"],
		dataNote: "This is a design prototype; it does not include application code or a database.",
		liveHref: "https://www.figma.com/design/NloAW4LVuFRC5HWgb0xNik/Untitled?node-id=0-1&t=Jh0QiKCQ4IHSoEsE-1",
		liveLabel: "Open Figma Prototype",
		portfolioHref: "/#projects",
		screenshots: [
			{ src: "/Verne%27%20Tastes%20(1).png", alt: "Verne Tastes bakery landing page concept", label: "Landing page" },
			{ src: "/Verne%27%20Tastes%20(2).png", alt: "Verne Tastes curated cake collection concept", label: "Cake collection" },
			{ src: "/Verne%27%20Tastes%20(6).png", alt: "Verne Tastes additional ordering screen concept", label: "Ordering concept" },
		],
	},
];

export function getCaseStudyProject(slug: string) {
	return caseStudyProjects.find((project) => project.slug === slug);
}
