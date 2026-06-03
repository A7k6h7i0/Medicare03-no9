export const SITE = {
  name: "Medicare",
  tagline: "Doctor, Medical & Healthcare",
  phone: "+1 800 123 4567",
  email: "info@medicare-clinic.com",
  address: "17 Main Street, Los Angeles, CA",
  copyright: "Copyright by BoldThemes 2018. All rights reserved.",
};

/** Unsplash URLs verified to return HTTP 200 (broken URLs cause /_next/image 500) */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMAGES = {
  hero1: u("photo-1519494026892-80bbd2d6fd0d"),
  hero2: u("photo-1576091160399-112ba8d25d1d"),
  hero3: u("photo-1530497610245-94d3c16cda28"),
  about: u("photo-1576091160399-112ba8d25d1d", 1200),
  doctor1: u("photo-1559839734-2b71ea197ec2", 800),
  doctor2: u("photo-1612349317150-e413f6a5b16d", 800),
  doctor3: u("photo-1594824476967-48c8b964273f", 800),
  doctor4: u("photo-1472099645785-5658abf4ff4e", 800),
  georgeButton: u("photo-1560250097-0b93528c311a", 800),
  blog1: u("photo-1530497610245-94d3c16cda28", 800),
  blog2: u("photo-1519494026892-80bbd2d6fd0d", 800),
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  {
    label: "About Us",
    href: "#about",
    children: [
      { label: "Overview", href: "#about" },
      { label: "Galleries", href: "#gallery" },
      { label: "Appointments", href: "#appointments" },
    ],
  },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const HERO_SLIDES = [
  {
    supertitle: "WELCOME TO MEDICARE",
    title: "We take care of your healthy life",
    subtitle:
      "Praesent convallis tortor et enim laoreet. Donec malesuada nunc non venenatis.",
    image: IMAGES.hero1,
    cta: { label: "BOOK APPOINTMENT", href: "#appointments" },
  },
  {
    supertitle: "PROFESSIONAL CARE",
    title: "Expert doctors & modern equipment",
    subtitle:
      "Praesent convallis tortor et enim laoreet, consectetur. Morbi sed maximus libero.",
    image: IMAGES.hero2,
    cta: { label: "OUR SERVICES", href: "#services" },
  },
  {
    supertitle: "24/7 SUPPORT",
    title: "Your health is our priority",
    subtitle:
      "Nunc lacinia fermentum leo. Select the doctor you prefer and book a visit.",
    image: IMAGES.hero3,
    cta: { label: "FIND OUT MORE", href: "#about" },
  },
];

export const ICON_BOXES = [
  {
    title: "Medical Services",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam quis semper felis.",
    icon: "stethoscope",
    link: { label: "READ MORE", href: "#services" },
  },
  {
    title: "Price List",
    text: "Aliquam sit amet porttitor ex, sit amet pellentesque nibh. Praesent viverra dui augue.",
    icon: "clipboard",
    link: { label: "VIEW PRICELIST", href: "#services" },
  },
  {
    title: "Opening Hours",
    text: "Praesent cursus ligula elit, vitae ullamcorper felis sodales non. Suspendisse ut hendrerit.",
    icon: "clock",
    link: { label: "READ MORE", href: "#hours" },
  },
];

export const DOCTORS = [
  "Sussie Wolff",
  "Ashley Wilson",
  "Gabriela Beckett",
  "George Button",
  "Alliana McDermot",
  "James Fargo",
  "Iliya Malyev",
  "Hellen Bruckheimer",
];

export const SERVICES = [
  {
    title: "Cardiology",
    text: "Praesent convallis tortor et enim laoreet, vel consectetur purus latoque penatibus et dis parturient.",
    icon: "heart",
  },
  {
    title: "Diagnostics",
    text: "Nullam eleifend lectus a tortor interdum, non sodales ante vehicula. Proin consequat, at commodo.",
    icon: "activity",
  },
  {
    title: "Surgery",
    text: "Duis scelerisque faucibus nisi sed lacinia. Curabitur ipsum elit, cursus id dui quis, dictum laoreet neque.",
    icon: "scissors",
  },
  {
    title: "Rehabilitation",
    text: "Duis scelerisque faucibus nisi sed lacinia. Curabitur ipsum elit.",
    icon: "accessibility",
  },
];

export const WORKING_HOURS = [
  { day: "Monday", hours: "8:00 AM – 2:30 PM" },
  { day: "Tuesday", hours: "8:00 AM – 7:00 PM" },
  { day: "Wednesday", hours: "8:00 AM – 7:00 PM" },
  { day: "Thursday", hours: "8:00 AM – 7:00 PM" },
  { day: "Friday", hours: "8:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "Closed" },
  { day: "Sunday", hours: "Closed" },
];

export const FEATURES = [
  {
    title: "Qualified Doctors",
    text: "Proin consequat, at commodo. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: "user-check",
  },
  {
    title: "Emergency Care",
    text: "Vivamus sapien ligula, tempus ac ipsum ac, mattis luctus magna. Proin consequat, at commodo.",
    icon: "ambulance",
  },
  {
    title: "Modern Equipment",
    text: "Donec varius libero tortor. Proin consequat, at commodo eu luctus ipsum aliquet ut.",
    icon: "microscope",
  },
  {
    title: "Online Support",
    text: "Curabitur lobortis, eros eu efficitur lacinia. Proin consequat, at commodo velit magna cursus nisi.",
    icon: "headphones",
  },
];

export const COUNTERS = [
  { value: 1240, suffix: "+", label: "Happy Patients" },
  { value: 48, suffix: "", label: "Qualified Doctors" },
  { value: 12, suffix: "", label: "Years Experience" },
  { value: 24, suffix: "/7", label: "Emergency Support" },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Patient",
    text: "Donec eros massa, gravida ac lectus et, pharetra interdum lectus. Sed vel scelerisque quam, id fringilla ante. Vivamus sagittis velit quis dictum ultricies.",
  },
  {
    name: "James Cooper",
    role: "Patient",
    text: "Quisque posuere rhoncus erat, sit amet aliquet augue. Nunc eleifend ornare venenatis. Donec eros massa, gravida ac lectus et, pharetra interdum lectus.",
  },
  {
    name: "Emily Watson",
    role: "Patient",
    text: "Quisque posuere rhoncus erat, sit amet aliquet augue. Mauris quis arcu et sem suscipit sollicitudin at quis tellus. Ut maximus ex semper, ultricies lorem in.",
  },
];

export const TEAM = [
  { name: "Sussie Wolff", role: "Cardiologist", image: IMAGES.doctor1 },
  { name: "Ashley Wilson", role: "Surgeon", image: IMAGES.doctor2 },
  { name: "Gabriela Beckett", role: "Pediatrician", image: IMAGES.doctor3 },
  { name: "George Button", role: "Dentist", image: IMAGES.georgeButton },
];

export const BLOG_POSTS = [
  {
    title: "Benefits of regular health checkups",
    date: "October 18, 2015",
    image: IMAGES.blog1,
  },
  {
    title: "How to choose the right specialist",
    date: "September 22, 2015",
    image: IMAGES.blog2,
  },
];

export const FOOTER_SERVICES = [
  "Cardiology",
  "Diagnostics",
  "Surgery",
  "Rehabilitation",
  "Dental Care",
  "Laboratory",
];
