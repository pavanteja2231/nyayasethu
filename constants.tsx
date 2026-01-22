
import { Lawyer, Case } from './types';

export const MOCK_LAWYERS: Lawyer[] = [
  {
    id: '1',
    name: 'Adv. Rajesh Sharma',
    practiceAreas: ['Criminal Law', 'Civil Litigation'],
    experience: 15,
    casesHandled: 450,
    feeRange: [1500, 5000],
    languages: ['English', 'Hindi'],
    courts: ['Delhi High Court', 'Supreme Court'],
    rating: 4.8,
    isVerified: true,
    location: { lat: 28.6139, lng: 77.2090, city: 'New Delhi' },
    availability: 'Available'
  },
  {
    id: '2',
    name: 'Adv. Anjali Reddy',
    practiceAreas: ['Family Law', 'Property Disputes'],
    experience: 8,
    casesHandled: 120,
    feeRange: [1000, 3000],
    languages: ['English', 'Telugu', 'Hindi'],
    courts: ['Telangana High Court'],
    rating: 4.6,
    isVerified: true,
    location: { lat: 17.3850, lng: 78.4867, city: 'Hyderabad' },
    availability: 'Available'
  },
  {
    id: '3',
    name: 'Adv. Vikram Singh',
    practiceAreas: ['Corporate Law', 'Intellectual Property'],
    experience: 20,
    casesHandled: 280,
    feeRange: [5000, 15000],
    languages: ['English', 'Punjabi'],
    courts: ['Bombay High Court'],
    rating: 4.9,
    isVerified: true,
    location: { lat: 19.0760, lng: 72.8777, city: 'Mumbai' },
    availability: 'Busy'
  },
  {
    id: '4',
    name: 'Adv. Meera Kapur',
    practiceAreas: ['Consumer Protection', 'Labour Law'],
    experience: 5,
    casesHandled: 65,
    feeRange: [500, 2000],
    languages: ['English', 'Hindi'],
    courts: ['Saket District Court'],
    rating: 4.5,
    isVerified: true,
    location: { lat: 28.5244, lng: 77.2100, city: 'New Delhi' },
    availability: 'Available'
  }
];

export const MOCK_CASES: Case[] = [
  {
    id: 'c1',
    title: 'Property Dispute - Noida Sector 62',
    status: 'Ongoing',
    lawyerName: 'Adv. Rajesh Sharma',
    nextHearing: '2024-05-20',
    description: 'Ancestral property division case filed in Noida District Court.'
  },
  {
    id: 'c2',
    title: 'Divorce Settlement',
    status: 'Pending',
    lawyerName: 'Adv. Anjali Reddy',
    nextHearing: '2024-06-12',
    description: 'Mutual consent divorce proceeding initiated.'
  }
];

export const UI_STRINGS = {
  EN: {
    heroTitle: "Justice simplified. Problems resolved.",
    heroSub: "NyayaSetu bridges the gap between common citizens and expert legal advocates.",
    botGreet: "Hello! I am your NyayaSetu assistant. Describe your legal concern in simple words.",
    disclaimer: "Disclaimer: This platform provides legal information for educational purposes only and does not constitute professional legal advice. Consultation with a verified lawyer is required for specific legal action.",
    consultNow: "Consult Now",
    nearbyTitle: "Lawyers Near You",
    searchPlaceholder: "Search by specialization or location...",
    clientDashboard: "Client Dashboard",
    lawyerDashboard: "Lawyer Dashboard"
  },
  HI: {
    heroTitle: "न्याय सरल। समस्या समाधान।",
    heroSub: "न्यायसेतु आम नागरिकों और विशेषज्ञ कानूनी अधिवक्ताओं के बीच की दूरी को मिटाता है।",
    botGreet: "नमस्ते! मैं आपका न्यायसेतु सहायक हूं। अपनी कानूनी समस्या को सरल शब्दों में बताएं।",
    disclaimer: "अस्वीकरण: यह मंच केवल शैक्षिक उद्देश्यों के लिए कानूनी जानकारी प्रदान करता है और पेशेवर कानूनी सलाह नहीं देता है।",
    consultNow: "अभी परामर्श करें",
    nearbyTitle: "आपके पास के वकील",
    searchPlaceholder: "विशेषज्ञता या स्थान से खोजें...",
    clientDashboard: "क्लाइंट डैशबोर्ड",
    lawyerDashboard: "वकील डैशबोर्ड"
  },
  TE: {
    heroTitle: "న్యాయం సరళీకృతం. సమస్యలు పరిష్కరించబడ్డాయి.",
    heroSub: "న్యాయసేతు సామాన్య పౌరులకు మరియు నిపుణులైన న్యాయవాదులకు మధ్య వారధిగా నిలుస్తుంది.",
    botGreet: "నమస్కారం! నేను మీ న్యాయసేతు అసిస్టెంట్‌ని. మీ సమస్యను సరళంగా వివరించండి.",
    disclaimer: "నిరాకరణ: ఈ ప్లాట్‌ఫారమ్ విద్యా ప్రయోజనాల కోసం మాత్రమే చట్టపరమైన సమాచారాన్ని అందిస్తుంది మరియు వృత్తిపరమైన చట్టపరమైన సలహా కాదు.",
    consultNow: "ఇప్పుడే సంప్రదించండి",
    nearbyTitle: "మీ దగ్గరలోని న్యాయవాదులు",
    searchPlaceholder: "నైపుణ్యం లేదా ప్రదేశం ద్వారా వెతకండి...",
    clientDashboard: "క్లయింట్ డాష్‌బోర్డ్",
    lawyerDashboard: "న్యాయవాది డాష్‌బోర్డ్"
  }
};
