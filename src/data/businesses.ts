export interface BusinessType {
  id: string;
  name: string;
  idea: string;
}

export const businessesServed: BusinessType[] = [
  { id: "shops", name: "Shops", idea: "Online catalog or full store" },
  { id: "restaurants", name: "Restaurants", idea: "Digital menu & ordering" },
  { id: "cafes", name: "Cafés", idea: "Menu, story & location" },
  { id: "schools", name: "Schools", idea: "Admissions & notices" },
  { id: "coaching-classes", name: "Coaching Classes", idea: "Batches, courses & portal" },
  { id: "clinics", name: "Clinics", idea: "Doctors & appointment slots" },
  { id: "gyms", name: "Gyms", idea: "Plans, trainers & trials" },
  { id: "salons", name: "Salons", idea: "Services & slot booking" },
  { id: "hotels", name: "Hotels", idea: "Rooms, gallery & enquiries" },
  { id: "real-estate", name: "Real Estate", idea: "Filterable property listings" },
  { id: "travel-agencies", name: "Travel Agencies", idea: "Packages & trip requests" },
  { id: "manufacturers", name: "Manufacturers", idea: "Product specs & B2B leads" },
  { id: "startups", name: "Startups", idea: "Launch page or web app MVP" },
  { id: "freelancers", name: "Freelancers", idea: "Portfolio & enquiry flow" },
  { id: "ngos", name: "NGOs", idea: "Mission, events & donations" },
  { id: "other", name: "Any other on request", idea: "Tell us what your business does" },
];
