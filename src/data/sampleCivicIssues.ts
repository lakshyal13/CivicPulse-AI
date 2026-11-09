export interface SampleCivicIssuePreset {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  locationName: string;
  lat: number;
  lng: number;
  descriptionEn: string;
  descriptionMr: string;
  descriptionHi: string;
  imageUrl: string;
  afterImageUrl: string;
  defaultSeverity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}

export const SAMPLE_CIVIC_PRESETS: SampleCivicIssuePreset[] = [
  {
    id: 'PRESET-POTHOLE-KARVE',
    name: 'Deep Pothole on Karve Road (High Traffic Artery)',
    category: 'ROAD_DAMAGE',
    subCategory: 'POTHOLE',
    locationName: 'Karve Road, near Dahanukar Colony Chowk, Kothrud',
    lat: 18.5018,
    lng: 73.8182,
    descriptionEn: 'Massive crater pothole approx 2.5 feet wide right in the middle lane of Karve Road. Two-wheelers are skidding and causing severe traffic backup.',
    descriptionMr: 'कर्वे रस्त्यावर डहाणूकर कॉलनी चौकाजवळ मधोमध भलामोठा खड्डा पडला आहे. दुचाकी घसरून अपघात होत आहेत, त्वरित डांबरीकरण करा.',
    descriptionHi: 'कर्वे रोड पर डहाणूकर कॉलोनी के पास सड़क के बीचों-बीच बहुत बड़ा और खतरनाक गड्ढा है। गाड़ियों का बैलेंस बिगड़ रहा है।',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&auto=format&fit=crop&q=80',
    defaultSeverity: 'CRITICAL'
  },
  {
    id: 'PRESET-GARBAGE-FC',
    name: 'Overflowing Garbage Bin on FC Road Deccan',
    category: 'GARBAGE_ACCUMULATION',
    subCategory: 'OVERFLOWING_BIN',
    locationName: 'FC Road, Opposite Goodluck Cafe, Deccan Gymkhana',
    lat: 18.5204,
    lng: 73.8421,
    descriptionEn: 'Municipal waste container has been overflowing for 3 days. Stray animals are spreading waste across the footpath creating severe stench and hygiene risk.',
    descriptionMr: 'एफ सी रोडवर गुडलक कॅफेच्या समोर कचरा कुंडी तुडुंब भरून वाहत आहे. दुर्गंधी पसरली असून पादचाऱ्यांना चालणे अशक्य झाले आहे.',
    descriptionHi: 'एफसी रोड पर कचरे का डिब्बा तीन दिनों से भरा हुआ है और सड़क पर बदबू फैल रही है। तुरंत सफाई करवाई जाए।',
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=800&auto=format&fit=crop&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80',
    defaultSeverity: 'HIGH'
  },
  {
    id: 'PRESET-DRAIN-SWARGATE',
    name: 'Open Stormwater Manhole at Jedhe Chowk Swargate',
    category: 'DRAINAGE_WATERLOGGING',
    subCategory: 'MANHOLE_OPEN',
    locationName: 'Jedhe Chowk Underpass, Satara Road, Swargate',
    lat: 18.4988,
    lng: 73.8567,
    descriptionEn: 'Chamber cover is broken and concrete slab dislodged. Stormwater drainage is overflowing onto bus stop area creating imminent pedestrian danger.',
    descriptionMr: 'जेधे चौकात अंडरपासजवळ ड्रेनेजचे झाकण तुटले असून उघडे पडले आहे. सांडपाणी रस्त्यावर येत असून रात्री गंभीर अपघाताचा धोका आहे.',
    descriptionHi: 'जेधे चौक पर गटर का ढक्कन टूटा हुआ है और खुला है। तुरंत नया ढक्कन लगाकर सुरक्षित किया जाए।',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f3?w=800&auto=format&fit=crop&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=800&auto=format&fit=crop&q=80',
    defaultSeverity: 'CRITICAL'
  },
  {
    id: 'PRESET-LIGHT-VIMAN',
    name: 'Dead Streetlights along Symbiosis Road Viman Nagar',
    category: 'STREETLIGHT_FAILURE',
    subCategory: 'STREETLIGHT_OFF',
    locationName: 'Symbiosis College Road, Sector 3, Viman Nagar',
    lat: 18.5679,
    lng: 73.9143,
    descriptionEn: 'Four consecutive LED street light poles are non-functional for past 5 nights. Entire stretch is pitch dark causing security fear for female students and commuters.',
    descriptionMr: 'विमान नगर सिम्बायोसिस रस्त्यावरील सलग चार पथदिवे बंद आहेत. रात्रीच्या वेळी अंधार असल्यामुळे महिला व विद्यार्थ्यांना धोका वाटत आहे.',
    descriptionHi: 'विमान नगर कॉलेज रोड पर 4 स्ट्रीट लाइट पिछले कई दिनों से बंद हैं। रास्ता बहुत अंधेरा रहता है।',
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&auto=format&fit=crop&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
    defaultSeverity: 'MEDIUM'
  }
];
