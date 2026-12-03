import { contact, doctor, site } from "../data/site";
import { store } from "../data/store";
import { inr } from "./price";

export function whatsappUrl(message, number = contact.whatsappNumber) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
}

export function productEnquiryUrl(productName, pack) {
  return whatsappUrl(
    `Hello ${site.brand},\nI would like to know more about ${productName}${pack ? ` (${pack})` : ""}.`
  );
}

// Goes to the doctor's own number once it is set in data/site.js, otherwise to the main business number.
export function doctorConsultUrl(productName) {
  return whatsappUrl(
    `Hello ${site.brand},\nI would like a ${doctor.free ? "free " : ""}consultation with your ${doctor.title}${
      productName ? ` about ${productName}` : ""
    }.`,
    doctor.whatsappNumber || contact.whatsappNumber
  );
}

// Cart checkout: one prefilled WhatsApp message with every line, GST and the total.
export function orderUrl(items, totals) {
  const lines = items.map((l, i) => `${i + 1}. ${l.name}${l.sub ? ` (${l.sub})` : ""} — ${l.qty} × ${inr(l.price)} = ${inr(l.qty * l.price)}`);
  const gstLine = totals.included
    ? `GST (${store.gstRate}%, included): ${inr(totals.gst)}`
    : `GST (${store.gstRate}%): ${inr(totals.gst)}`;
  return whatsappUrl(
    [
      `Hello ${site.brand}, I would like to place an order:`,
      "",
      ...lines,
      "",
      `Subtotal: ${inr(totals.subtotal)}`,
      gstLine,
      `Total: ${inr(totals.total)}`,
      "",
      "Name:",
      "Delivery address:",
      "Pin code:",
    ].join("\n")
  );
}

export function formEnquiryUrl({ name, type, city, phone, message }) {
  const lines = [
    `Enquiry — ${site.brand}`,
    `Name: ${name}`,
    `Profile: ${type}`,
    `City: ${city}`,
    `Phone: ${phone}`,
    message && `Message: ${message}`,
  ].filter(Boolean);
  return whatsappUrl(lines.join("\n"));
}
