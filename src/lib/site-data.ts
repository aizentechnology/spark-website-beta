import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Globe2,
  GraduationCap,
  Handshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export interface NavDropdownItem {
  href: string;
  label: string;
  description: string;
}

export interface NavItem {
  href: string;
  label: string;
  dropdown?: NavDropdownItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
}

export interface StatItem {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
}

export interface ApproachItem {
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    dropdown: [
      {
        href: "/about#story",
        label: "Our Story",
        description: "Why Spark was built to bridge learning, performance, and employability.",
      },
      {
        href: "/about#approach",
        label: "Learning Philosophy",
        description: "Scientific rigor, outcome design, and deeply human facilitation.",
      },
      {
        href: "/about#impact",
        label: "Impact Lens",
        description: "How we translate programs into measurable learner and business results.",
      },
    ],
  },
  {
    href: "/services",
    label: "Services",
    dropdown: [
      {
        href: "/services#corporate-training",
        label: "Corporate Training Solutions",
        description: "Capability-building journeys aligned to business transformation.",
      },
      {
        href: "/services#education-skilling",
        label: "Skilling for Educational Institutions",
        description: "Campus-to-career pathways for colleges, universities, and schools.",
      },
      {
        href: "/services#vocational-training",
        label: "Vocational Training & Coaching",
        description: "Hands-on training frameworks designed for job readiness and confidence.",
      },
      {
        href: "/services#global-employability",
        label: "Skilling for Global Employability",
        description: "Workplace fluency, communication, and future-ready global capabilities.",
      },
    ],
  },
  { href: "/brain-gym", label: "Brain Gym" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const serviceItems: ServiceItem[] = [
  {
    id: "corporate-training",
    title: "Corporate Training Solutions",
    shortTitle: "Corporate Training",
    description:
      "Leadership, communication, sales, and culture programs connected to real business outcomes.",
    icon: BriefcaseBusiness,
  },
  {
    id: "education-skilling",
    title: "Skilling for Educational Institutions",
    shortTitle: "Education Skilling",
    description:
      "Career-readiness pathways that help institutions elevate student confidence, capability, and placement success.",
    icon: GraduationCap,
  },
  {
    id: "vocational-training",
    title: "Vocational Training & Coaching",
    shortTitle: "Vocational Training",
    description:
      "Structured, practical learning designed to accelerate job readiness across high-demand vocational domains.",
    icon: Wrench,
  },
  {
    id: "global-employability",
    title: "Skilling for Global Employability",
    shortTitle: "Global Employability",
    description:
      "Future-facing programs that strengthen communication, adaptability, and international workplace fluency.",
    icon: Globe2,
  },
];

export const highlightStats: StatItem[] = [
  { value: 500, suffix: "+", label: "Corporate Clients" },
  { value: 50000, suffix: "+", label: "Learners Trained" },
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 95, suffix: "%", label: "Satisfaction Rate" },
];

export const approachItems: ApproachItem[] = [
  {
    step: "01",
    title: "Assess",
    description:
      "We diagnose learner context, capability gaps, and the outcomes that matter most.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Every journey is architected around audience realities, delivery mix, and measurement goals.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Facilitators bring structured energy, domain depth, and high-engagement learning experiences.",
  },
  {
    step: "04",
    title: "Measure",
    description:
      "We close the loop with feedback, performance signals, and actionable recommendations.",
  },
];

export const testimonialItems: TestimonialItem[] = [
  {
    quote:
      "Spark helped us move from one-off workshops to a capability system. The delivery felt premium, but the impact felt practical.",
    name: "Aparna Menon",
    role: "Head of Learning & Development",
    company: "A leading enterprise technology company",
  },
  {
    quote:
      "Their facilitators understood students and recruiters with equal clarity. Placement confidence went up because the program felt grounded in reality.",
    name: "Dr. Raghav Subramanian",
    role: "Dean of Employability",
    company: "South India engineering institution",
  },
  {
    quote:
      "Brain Gym stood out because it connected cognition, movement, and retention in a way our educators could immediately apply.",
    name: "Meera Krishnan",
    role: "Academic Program Director",
    company: "Future-focused K-12 network",
  },
];

export const trustLogos = [
  "Catalyst Group",
  "Northstar Tech",
  "Axis Retail",
  "Nexa Mobility",
  "Aster Education",
  "Orchid Global",
  "Summit Health",
  "Vertex Systems",
];

export const capabilityPillars = [
  {
    title: "Corporate Transformation",
    description: "Leadership, sales, service, communication, and manager effectiveness.",
    icon: Handshake,
  },
  {
    title: "Institutional Skilling",
    description: "Placement readiness, faculty enablement, and student career acceleration.",
    icon: Lightbulb,
  },
  {
    title: "Brain-Based Learning",
    description: "Cognitive performance, retention, and high-engagement learning design.",
    icon: BrainCircuit,
  },
  {
    title: "Measured Outcomes",
    description: "Dashboards, feedback loops, and improvement insights stakeholders can act on.",
    icon: ChartNoAxesCombined,
  },
];

export const trustSignals = [
  {
    title: "Institutional credibility",
    description: "Built for enterprise leaders, institutions, and ambitious learners.",
    icon: ShieldCheck,
  },
  {
    title: "Applied learning design",
    description: "Programs shaped around real-world performance instead of slide-driven theory.",
    icon: Rocket,
  },
];
