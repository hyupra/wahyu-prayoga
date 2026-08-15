import type { Metadata } from "next";
import DbHealthCenterCaseStudy from "@/components/case-studies/DbHealthCenter";

export const metadata: Metadata = {
    title: "DB Health Center — Wahyu Prayoga",
    description:
        "Case study: an internal SQL Server Always On AG health-check and monitoring dashboard, deployed as a Docker Swarm service for LPS's Database & Application team.",
};

export default function Page() {
    return <DbHealthCenterCaseStudy />;
}
