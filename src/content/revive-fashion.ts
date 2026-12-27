import type { PolicySection } from "@/components/legal/PolicySections";
import { site } from "@/content/site";

export const reviveFashion = {
  name: "Revive Fashion",
  collectorName: "Revive Collector",
  policyUpdated: "27 December 2026",
  termsUpdated: "26 December 2026",
  privacyPath: "/revive-fashion/privacy",
  termsPath: "/revive-fashion/terms",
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
      "Location, while they are online and using the app, to show nearby pickups and, on the way to a customer, to show that customer where they are and how far away.",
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
      "Customers see the name, phone number and vehicle of the collector assigned to them. While that collector is on the way, they also see the collector's position on a map and how far away they are.",
      "Our staff see what they need to run the service.",
      "Service providers handle data for us: Vercel (hosting), Neon (database), notify.lk (sign-in codes by SMS), OpenFreeMap (map images) and Google (address lookup and notifications). Some of them store data outside Sri Lanka.",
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

export const termsSections: PolicySection[] = [
  {
    heading: "Your account",
    points: [
      "You must be 18 or over to use the app.",
      "Give us your real name and a mobile number that belongs to you, and keep them up to date.",
      "Never share your sign-in code. You are responsible for what is done through your account.",
    ],
  },
  {
    heading: "Booking a pickup",
    points: [
      "You tell us roughly how much you have, choose three dates and pin your address. The app shows the smallest amount we can collect.",
      "A booking is a request. It is confirmed once a collector is assigned, and the app shows you the date.",
      "We may not have a collector in your area or on your dates. If we have to cancel, we will tell you.",
      "You can cancel free of charge in the app until the collector is on the way.",
      "Someone aged 18 or over must be at the address to hand over the clothes. Arrival times are estimates.",
    ],
  },
  {
    heading: "What you can give",
    points: [
      "We take clothes and household textiles, even torn or stained.",
      "Only give items that are yours, or that the owner has agreed to give away.",
      "Check pockets and bags first. We may not be able to return anything left inside.",
      "The collector can refuse items that are wet, are not textiles or are unsafe to handle.",
    ],
  },
  {
    heading: "Weighing and payment",
    points: [
      "The collector weighs your clothes at your door, in front of you.",
      "Your payment is that weight multiplied by the rate per kilo shown in the app when you booked. The weight you gave when booking is only an estimate.",
      "The collector pays you in cash at your door, after weighing.",
      "Check the weight and the cash before the collector leaves. If something looks wrong, tell the collector or write to us.",
      "Earnings in the app are a record of your pickups. They are not a balance you can withdraw.",
    ],
  },
  {
    heading: "After collection",
    body: "Once you have been paid, the clothes belong to us and we can't return them. We sort them, then refresh, repair or redesign them to be resold or donated.",
  },
  {
    heading: "Shop",
    body: "The shop is not open for orders yet. Before it opens, we will add the rules for prices, delivery, returns and refunds to this page.",
  },
  {
    heading: "Fair use",
    body: "Treat collectors and staff with respect. Don't make false bookings, use someone else's account, or try to damage or get around the app's security. We may suspend an account that does any of this.",
  },
  {
    heading: "Our responsibility",
    points: [
      "We work to keep the app running, but it may sometimes be unavailable or contain mistakes.",
      "Impact figures, such as CO₂ saved, are estimates.",
      "As far as the law allows, we are not responsible for losses that neither of us could reasonably have expected.",
      "Nothing in these terms takes away rights you have under the law of Sri Lanka.",
    ],
  },
  {
    heading: "Leaving",
    body: "You can stop using the app and delete your account at any time. We still owe you for any clothes we have collected and not yet paid for.",
  },
  {
    heading: "Changes and contact",
    body: `We post changes to these terms on this page. The law of Sri Lanka applies, and its courts settle any dispute we can't resolve together. ${site.legalName}, ${site.location}, runs the app. Send questions to ${site.email}.`,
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
    body: `Finish or cancel any open pickups first. If you are still waiting for a payment, write to ${site.email} before you delete your account, as we can't reach you afterwards.`,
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
