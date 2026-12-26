import type { PolicySection } from "@/components/legal/PolicySections";
import { site } from "@/content/site";

export const reviveFashion = {
  name: "Revive Fashion",
  collectorName: "Revive Collector",
  policyUpdated: "26 December 2026",
  privacyPath: "/revive-fashion/privacy",
  deleteAccountPath: "/revive-fashion/delete-account",
};

export const privacySections: PolicySection[] = [
  {
    heading: "What customers give us",
    points: [
      "Account details: your name, mobile number or email address, language and a profile photo if you add one.",
      "Addresses: the addresses you save, their map pins and any notes for the collector.",
      "Location: your phone's location, only if you allow it and only while you use the app, to help you pin an address.",
      "Family profiles, if you add them: name, relationship, gender, age group or date of birth, and body measurements. We use these only to suggest sizes.",
      "Pickups, payments and orders: dates, items, weights, notes, what we paid you and what you ordered.",
      "Support requests: your message and a screenshot if you attach one.",
      "Notifications: if you allow them, a token that identifies your phone, its platform and the app version.",
    ],
  },
  {
    heading: "What collectors give us",
    points: [
      "Name, mobile number, collector ID, vehicle details and records of jobs, deliveries and earnings.",
      "Location, while they are online and using the app, to show nearby pickups and tell customers how far away they are.",
      "Photos they take during a collection.",
    ],
  },
  {
    heading: "Why we use it",
    body: "To sign you in, arrange and track pickups, work out payments, deliver orders, answer support requests, keep the service secure and meet our legal duties. The apps show no ads, and we never sell your information.",
  },
  {
    heading: "Who can see it",
    points: [
      "Collectors see a pickup's address, map pin, notes and the customer's first name before they accept it. The collector who accepts it also sees the customer's full name and phone number.",
      "Customers see the name, phone number, vehicle and distance of the collector assigned to them.",
      "Our staff see what they need to run the service.",
      "Service providers handle data for us: Vercel (hosting), Neon (database), notify.lk (sign-in codes by SMS) and Google (maps, address lookup and notifications). Some of them store data outside Sri Lanka.",
      "Authorities see information only when the law requires it.",
    ],
  },
  {
    heading: "How long we keep it",
    body: "We keep your information while your account is open. After you delete it, we keep records of pickups, payments, orders and support requests for as long as the law requires. These can include the pickup or delivery address and the name and phone number given for an order.",
  },
  {
    heading: "Security",
    body: "Information is encrypted while it travels between the apps and our servers, and staff access depends on their role.",
  },
  {
    heading: "Your choices",
    body: `You can edit your details in the app, turn off location in your phone's settings and delete your account. To ask for a copy of your information, a correction or its deletion, write to ${site.email} and we will respond within 30 days.`,
  },
  {
    heading: "Children",
    body: "The apps are for people aged 18 and over. A parent or guardian can add a child's sizes to a family profile and remove them at any time.",
  },
  {
    heading: "Changes and contact",
    body: `We post changes to this policy on this page. ${site.legalName}, ${site.location}, runs both apps. Send questions to ${site.email}.`,
  },
];

export const deleteAccountSections: PolicySection[] = [
  {
    heading: "In the app",
    points: [
      "Open Revive Fashion, go to Profile and tap Delete account.",
      "Choose a reason and tap Continue. We send a code to your mobile number or email address.",
      "Enter the code, tap Delete my account and confirm. Your account closes straight away.",
    ],
  },
  {
    heading: "Without the app",
    body: `Write to ${site.email} with the subject "Delete my Revive Fashion account" and the mobile number or email address on your account. We check that the account is yours and delete it within 30 days.`,
  },
  {
    heading: "Before you start",
    body: `Finish or cancel any open pickups first. If your wallet still holds money, write to ${site.email} so we can settle it and close the account.`,
  },
  {
    heading: "What we delete",
    body: "Your name, mobile number and email address on the account, your saved addresses, family profiles and any saved bank details. Your profile photo is removed from the account.",
  },
  {
    heading: "What we keep",
    body: "Records of pickups, payments, orders and support requests, for as long as the law requires. These can include the pickup or delivery address and the name and phone number given for an order.",
  },
];
