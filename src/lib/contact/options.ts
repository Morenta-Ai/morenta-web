import { services } from "@/content/services";

export const serviceOptions = [...services.map((service) => service.title), "Not sure yet"];

export const timelineOptions = ["As soon as possible", "Within three months", "Later this year", "Just exploring"];
