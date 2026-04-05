
export interface Testimonial {
  id: number;
  text: string;
  author: string;
  category: string;
}

export interface PortfolioItem {
  id: number;
  type: string;
  label: string;
  src: string;
}

export interface Ad {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  date: string;
  details: string[];
  location: string;
  mapsLink: string;
}

export const testimonials: Testimonial[] = [
  { id: 1, text: "Best bridal mehndi artist in Ankleshwar! Very neat and clean work.", author: "Priya S.", category: "Mehndi" },
  { id: 2, text: "The mehndi stain was so dark and beautiful. Everyone was asking about the artist!", author: "Anjali R.", category: "Mehndi" },
  { id: 3, text: "Janvi is very creative. Her bridal figure designs are just perfect.", author: "Megha P.", category: "Mehndi" },
  { id: 4, text: "Super fast work but very detailed. Highly recommended for weddings.", author: "Snehal B.", category: "Mehndi" },
  { id: 5, text: "Very professional and friendly. The designs are unique and trendy.", author: "Pooja K.", category: "Mehndi" },
  { id: 6, text: "Amazing experience! The mehndi looked exactly like the photo I showed.", author: "Ritu M.", category: "Mehndi" },
  { id: 7, text: "Beautiful work and very humble person. Best mehndi service in town.", author: "Kavita D.", category: "Mehndi" },
  { id: 8, text: "The finishing of her work is outstanding. Truly a 5-star artist.", author: "Aarti J.", category: "Mehndi" },
  { id: 9, text: "My nail extensions look so natural and pretty. I love them!", author: "Nidhi V.", category: "Nails" },
  { id: 10, text: "Best place in Ankleshwar for professional nail art. Very smooth finish.", author: "Hiral G.", category: "Nails" },
  { id: 11, text: "Janvi is very patient. She did exactly the design I wanted for my nails.", author: "Mansi S.", category: "Nails" },
  { id: 12, text: "My gel polish stayed perfect for more than 3 weeks. Great quality!", author: "Divya K.", category: "Nails" },
  { id: 13, text: "Very hygienic and comfortable studio. My favorite place for nails.", author: "Kajal P.", category: "Nails" },
  { id: 14, text: "The trending nail art designs here are just amazing. Highly recommend!", author: "Nikita R.", category: "Nails" },
  { id: 15, text: "Beautiful colors and perfect shaping. My hands look so elegant now.", author: "Shreya M.", category: "Nails" },
  { id: 16, text: "Professional nail service at very reasonable prices. Must visit!", author: "Tanvi B.", category: "Nails" },
  { id: 17, text: "Best studio to learn mehndi and nails. Janvi Mam is a great teacher.", author: "Riya C.", category: "Studio" },
  { id: 18, text: "I learned the basic to bridal journey so easily. Very helpful classes.", author: "Sneha G.", category: "Studio" },
  { id: 19, text: "The 2-day cone making workshop was excellent! I can now start my own business.", author: "Pooja T.", category: "Studio" },
  { id: 20, text: "Janvi Mam explains every small detail very clearly. Very easy to learn.", author: "Aarti N.", category: "Studio" },
  { id: 21, text: "Highly professional teaching style. I am now a certified artist because of her!", author: "Divya S.", category: "Studio" },
  { id: 22, text: "Best classes for beginners. She shares all her secret tips and tricks.", author: "Mansi J.", category: "Studio" },
  { id: 23, text: "Very friendly environment to learn. Worth every rupee of the fees.", author: "Kajal L.", category: "Studio" },
  { id: 24, text: "I completed my mehndi batch and I am so confident in my work now. Thank you!", author: "Nikita H.", category: "Studio" },
  { id: 25, text: "If you want to earn and learn, this is the best studio in Ankleshwar.", author: "Shreya P.", category: "Studio" },
];

export const portfolioItems: PortfolioItem[] = [
  { id: 1, type: 'Mehndi', label: 'Bridal Mehndi', src: '/1.webp' },
  { id: 2, type: 'Mehndi', label: 'Traditional Patterns', src: '/10.webp' },
  { id: 3, type: 'Mehndi', label: 'Intricate Design', src: '/3.webp' },
  { id: 4, type: 'Nails', label: 'Acrylic Extensions', src: '/nails.jpeg' },
  { id: 5, type: 'Nails', label: 'Custom Nail Art', src: '/nails3.jpeg' },
  { id: 6, type: 'Nails', label: 'Elegant Finish', src: '/nail1.jpeg' },
  { id: 7, type: 'Studio', label: 'Studio Session', src: '/6.webp' },
  { id: 8, type: 'Studio', label: 'Mehndi Classes', src: '/7.webp' },
  { id: 9, type: 'Nails', label: 'Nail Artistry', src: '/10.webp' },
];

export const ads: Ad[] = [
  {
    id: 'mehndi',
    title: 'Professional Mehndi Class',
    subtitle: 'Transform Passion into Profession',
    image: '/class.jpg',
    date: '11th May',
    details: [
      "30 Days Professional Training",
      "Daily 4 Hours Practice",
      "Henna Kit Included 🎁",
      "Certificate Provided 📜"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  },
  {
    id: 'nails',
    title: 'Nail Art Masterclass',
    subtitle: 'Master the Art of Extensions',
    image: '/nails_class.jpg',
    date: '11th May',
    details: [
      "Acrylic & Gel Extensions",
      "3D Nail Art Mastery",
      "Professional Kit Provided",
      "Certificate Provided 📜"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  },
  {
    id: 'workshop',
    title: 'Specialized Workshops',
    subtitle: 'Short Term Masterclasses',
    image: '/cone_class.jpg',
    date: 'Ongoing',
    details: [
      "Henna Mixology",
      "Cone Making Secrets",
      "Advanced Shading",
      "Fees: ₹299 onwards"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  }
];
