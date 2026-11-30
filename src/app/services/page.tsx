import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Software Development, ERPNext, Cloud & Digital Marketing Services",
  description:
    "Custom software, web and mobile apps, ERPNext, cloud, AI and digital marketing from an India-based team working with businesses in India and abroad.",
  keywords: [
    "software development services Jabalpur",
    "ERPNext implementation Jabalpur",
    "ERP services Madhya Pradesh",
    "digital marketing services Jabalpur",
    "mobile app development Jabalpur",
    "cloud consulting Jabalpur",
    "AI ML services Jabalpur",
    "managed IT services Jabalpur",
    "web development services Jabalpur",
    "IT services MP",
  ],
  alternates: { canonical: "https://www.siddhyatechnology.in/services" },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
