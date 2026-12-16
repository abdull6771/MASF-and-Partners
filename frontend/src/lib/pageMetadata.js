const company = "MASF & Partners Limited";

const pages = {
  "/": {
    title: `${company} — Environmental & Engineering Consultancy, Abuja`,
    description: "Environmental assessments, power, ICT and safety engineering from Abuja. Explore a hotel transformer installation inspected by NEMSA in October 2026.",
  },
  "/about": {
    title: `About — ${company}`,
    description: "Learn about the Abuja consultancy incorporated in 2013 and review its company registration, procurement credentials and clearance dates.",
  },
  "/services": {
    title: `Services — ${company}`,
    description: "Explore environmental consultancy, electrical and mechanical engineering, ICT and telecommunications, and safety and security services.",
  },
  "/projects": {
    title: `Projects — ${company}`,
    description: "Explore the firm's inspected hotel power installation in Abuja, broadband deployments, communications work and earlier team experience.",
  },
  "/capabilities": {
    title: `Capabilities & Equipment — ${company}`,
    description: "Explore MASF's company-owned instruments for air and water quality, noise, site surveys and electromagnetic fields.",
  },
  "/contact": {
    title: `Contact — ${company}`,
    description: "Send a project brief or tender document, find the Abuja office in Wuse II, or contact MASF's team by phone, email or WhatsApp.",
  },
};

const admin = { title: `Enquiries admin — ${company}`, description: "Staff access to website enquiries." };
const notFound = { title: `Page not found — ${company}`, description: "The requested page could not be found." };
export const publicRoutes = Object.keys(pages);

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// The build and the router use the same markup. Only known public paths get
// canonical/share URLs; enquiry selections and other query strings stay private.
export function renderPageHead(pathname, origin = "") {
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const isPublic = Object.hasOwn(pages, path);
  const page = isPublic ? pages[path] : path === "/admin" ? admin : notFound;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const tags = [
    `<title data-page-meta>${title}</title>`,
    `<meta data-page-meta name="description" content="${description}" />`,
  ];
  if (isPublic) {
    const url = escapeHtml(origin + path);
    const image = escapeHtml(origin + "/og-image.png");
    tags.push(
      `<link data-page-meta rel="canonical" href="${url}" />`,
      `<meta data-page-meta property="og:title" content="${title}" />`,
      `<meta data-page-meta property="og:description" content="${description}" />`,
      `<meta data-page-meta property="og:url" content="${url}" />`,
      `<meta data-page-meta property="og:image" content="${image}" />`,
      `<meta data-page-meta name="twitter:image" content="${image}" />`
    );
  } else {
    tags.push('<meta data-page-meta name="robots" content="noindex, nofollow" />');
  }
  return tags.join("\n    ");
}
