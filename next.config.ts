import type { NextConfig } from "next";
import { SHOW_EQUINE } from "./lib/flags";

/** Old Wix URLs mapped to their pages on this site. */
const WIX_REDIRECTS: [string, string][] = [
  ["/emdr", "/services/emdr"],
  ["/cbt", "/services/cbt"],
  ["/eap", SHOW_EQUINE ? "/services/equine-assisted-psychotherapy" : "/services"],
  ["/horses", "/services"],
  ["/herdmeditation", "/services"],
  ["/yoga", "/services"],
  ["/groups", "/services"],
  ["/insurance", "/fees-insurance"],
  ["/get-started", "/fees-insurance"],
  ["/team-3", "/team"],
  ["/about-5", "/team"],
  ["/samantha", "/team"],
  ["/memorium", "/in-memoriam"],
  ["/horses/in-memoriam", "/in-memoriam"],
  ["/contact-us", "/locations"],
  ["/testimonials", "/"],
  ["/stories", "/"],
  ["/projects-7", "/"],
  ["/consultation", "/professionals/emdr-consultation"],
  ["/interns", "/professionals/internships"],
  ["/ceu", "/professionals/continuing-education"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old Wix URLs.
  async redirects() {
    return WIX_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
