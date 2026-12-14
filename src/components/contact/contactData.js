// Contact facts and service choices from https://zylo-lab.com/contact/.
export const CONTACT = {
  enquiries: "hello@zylo-lab.com",
  support: "info@zylo-lab.com",
  phone: "+880 1799-920150",
  phoneHref: "tel:+8801799920150",
  address: "House: 379, Road: 6, Baridhara DOHS, Dhaka, Bangladesh",
  directions: "https://maps.app.goo.gl/9xraJUxufwa2QjCa6",
  map: "https://maps.google.com/maps?q=Zylo%20Lab%2CHouse%3A%20379%2C%20Road%3A%206%2C%20DOHS%20Baridhara%2C%20Dhaka%2C%20Bangladesh&t=m&z=17&output=embed&iwloc=near",
};

export const SERVICES = ["Data analytics", "Business Intelligence", "Big Data Solutions", "Microsoft Cloud", "Odoo ERP", "Integration Services", "Data Strategy", "AI Strategy", "Data Visualization", "Oracle ERP", "Data Platform Monetization", "Careers", "Client Referral", "Partnership", "Product Demo", "General Inquiry"];

export function emailDraft(values) {
  const subject = `${values.interest}: ${values.company || values.name}`;
  const body = [`Name: ${values.name}`, `Email: ${values.email}`, values.phone && `Phone: ${values.phone}`, values.company && `Company: ${values.company}`, `Interest: ${values.interest}`, "", values.message].filter((line) => line !== false && line !== undefined).join("\n");
  return `mailto:${CONTACT.enquiries}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
