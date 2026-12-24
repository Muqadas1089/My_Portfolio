const env = import.meta.env;

function readProfileUrl(value, host, pathPrefix = "") {
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    const url = new URL(value.trim());
    const allowedHosts = [host, `www.${host}`];
    const path = url.pathname.replace(/^\/+|\/+$/g, "");

    if (
      url.protocol !== "https:" ||
      !allowedHosts.includes(url.hostname.toLowerCase()) ||
      !path ||
      (pathPrefix && !url.pathname.toLowerCase().startsWith(pathPrefix))
    ) {
      return "";
    }

    return url.href;
  } catch {
    return "";
  }
}

function readEmail(value) {
  if (typeof value !== "string") return "";
  const email = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

function readPhone(value) {
  if (typeof value !== "string") return "";
  const phone = value.trim();
  const digits = phone.replace(/\D/g, "");
  return /^[+().\d\s-]+$/.test(phone) && digits.length >= 7 ? phone : "";
}

function readContactEndpoint(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const endpoint = value.trim();
  if (endpoint.startsWith("/") && !endpoint.startsWith("//")) return endpoint;

  try {
    const url = new URL(endpoint);
    const isLocalHttp =
      url.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(url.hostname);
    return url.protocol === "https:" || isLocalHttp ? url.href : "";
  } catch {
    return "";
  }
}

export const githubProfileUrl = readProfileUrl(
  env.VITE_GITHUB_URL || "https://github.com/Muqadas1089",
  "github.com",
);
export const linkedinProfileUrl = readProfileUrl(
  env.VITE_LINKEDIN_URL ||
    "https://www.linkedin.com/in/muqadas-umar-12404342a/",
  "linkedin.com",
  "/in/",
);
export const contactEmail = readEmail(
  env.VITE_CONTACT_EMAIL || "usereng1089@gmail.com",
);
export const contactPhone = readPhone(
  env.VITE_CONTACT_PHONE || "03017775512",
);
export const contactFormEndpoint = readContactEndpoint(
  env.VITE_CONTACT_FORM_ENDPOINT || "/api/contact",
);
