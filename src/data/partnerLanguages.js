export const PARTNER_BUDDY_LANGUAGES = [
  { id: 'en', native: 'English', name: 'English' },
  { id: 'hi', native: 'हिन्दी', name: 'Hindi' },
  { id: 'bn', native: 'বাংলা', name: 'Bengali' },
  { id: 'te', native: 'తెలుగు', name: 'Telugu' },
  { id: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada' },
  { id: 'ta', native: 'தமிழ்', name: 'Tamil' },
  { id: 'mr', native: 'मराठी', name: 'Marathi' },
  { id: 'gu', native: 'ગુજરાતી', name: 'Gujarati' },
];

export const VALID_PB_LANGS = PARTNER_BUDDY_LANGUAGES.map((l) => l.id);
export const POLICY_SUPPORTED_LANGS = ['en', 'hi', 'kn', 'ta', 'te', 'bn', 'ml'];
