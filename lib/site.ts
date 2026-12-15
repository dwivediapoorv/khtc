export const NAME = "Krishna Hospital and Trauma Centre";
export const PHONE = "0120 271 1259";
export const TEL = "tel:+911202711259";
export const ADDRESS = "J-85, Patel Nagar 1, near Old Bus Stand, Ghaziabad, Uttar Pradesh 201001";
export const MAP = "https://www.google.com/maps/search/?api=1&query=Krishna+Hospital+and+Trauma+Centre+J-85+Patel+Nagar+Ghaziabad";
export const FACEBOOK = "https://www.facebook.com/people/Krishna-Hospital-Trauma-Centre/100063868757681/";

export const NAV = [
  ["/", "Home"], ["/about", "About"], ["/specialities", "Specialities"], ["/doctors", "Doctors"],
  ["/facilities", "Facilities"], ["/gallery", "Gallery"], ["/appointments", "Appointments"], ["/emergency", "Emergency"], ["/contact", "Contact"],
] as const;

// Pages still waiting for content from the hospital.
export const MAINTENANCE: Record<string, string> = {
  "health-packages": "Health packages",
  insurance: "Insurance and TPA",
  "patient-information": "Patient information",
  careers: "Careers",
  privacy: "Privacy policy",
};

export const SPECIALITIES = [
  { id: "orthopaedics", name: "Orthopaedics", text: "Care for bones and joints, including hip, knee and other joint replacement." },
  { id: "cardiology", name: "Cardiology", text: "Consultation for heart conditions." },
  { id: "general-medicine", name: "General medicine", text: "Consultation for everyday illness and long-term conditions." },
  { id: "ent", name: "ENT", text: "Consultation for ear, nose and throat problems." },
];

export const DOCTORS = [
  ["Dr. K K Mittal", "Orthopaedics. MBBS, MS (Orthopaedics)"],
  ["Dr. Nitin Kaushik", "Orthopaedics. MBBS, MS (Orthopaedics)"],
  ["Dr. Manish Mittal", "Cardiology. MBBS, DNB (Internal Medicine), DNB (Cardiology)"],
  ["Dr. Himanshu Aggarwal", "Rheumatology. MBBS, MD (Medicine), DNB (Rheumatology)"],
] as const;

// Add a photo by putting the file in public/doctors/ and listing it here,
// e.g. "Dr. K K Mittal": "/doctors/kk-mittal.jpg". Without one, initials show.
export const DOCTOR_PHOTOS: Record<string, string> = {
  "Dr. K K Mittal": "/doctors/kk-mittal.jpg",
  "Dr. Nitin Kaushik": "/doctors/nitin-kaushik.jpg",
};
