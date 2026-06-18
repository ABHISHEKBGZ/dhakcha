// Dhakcha Village Experience Layer Application Logic

// ================= PWA SERVICE WORKER REGISTRATION =================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then((reg) => console.log('[PWA] Service Worker registered successfully:', reg.scope))
      .catch((err) => console.error('[PWA] Service Worker registration failed:', err));
  });
}

// ================= OFFLINE STATUS MONITOR =================
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

function updateOnlineStatus() {
  const banner = document.getElementById('offline-banner');
  const indicator = document.getElementById('offline-indicator');
  const text = document.getElementById('offline-text');
  const isOnline = navigator.onLine;

  if (isOnline) {
    banner.classList.add('online');
    indicator.textContent = '🌐';
    text.setAttribute('data-i18n', 'online-status');
    text.textContent = currentLanguage === 'hi' ? 'नेटवर्क से जुड़े हैं (ऑनलाइन)' : 'Connected to Network (Online)';
  } else {
    banner.classList.remove('online');
    indicator.textContent = '⚠️';
    text.setAttribute('data-i18n', 'offline-status');
    text.textContent = currentLanguage === 'hi' ? 'ऑफलाइन मोड सक्रिय (लोकल सर्वर)' : 'Offline Mode Active (Local)';
  }
}

// ================= LOCALIZATION DICTIONARIES =================
const translations = {
  hi: {
    'nav-title': 'ढाकचा ग्राम पंचायत',
    'nav-subtitle': 'पलामू, झारखण्ड',
    'voice-guide-btn': 'आवाज गाइड',
    'smart-mode-btn': 'स्मार्ट विलेज (डैशबोर्ड)',
    'citizen-mode-btn': 'नागरिक सेवा केंद्र',
    'online-status': 'नेटवर्क से जुड़े हैं (ऑनलाइन)',
    'offline-status': 'ऑफलाइन मोड सक्रिय (लोकल सर्वर)',
    'hero-subtitle-top': 'हमारा गांव, हमारी प्रगति',
    'hero-title-main': 'ढाकचा गांव के डिजिटल पोर्टल में आपका स्वागत है',
    'hero-description': 'ढाकचा गांव का डिजिटल प्रवेश द्वार है। यहाँ नागरिक एक ही स्थान से सरकारी सेवाओं, ग्राम पंचायत की गतिविधियों, योजनाओं, प्रमाणपत्रों की जानकारी और शिकायत निवारण का लाभ उठा सकते हैं।',
    'quick-stats-title': 'गांव एक नज़र में (Simple Dashboard)',
    'stat-pop-lbl': 'कुल जनसंख्या',
    'stat-fam-lbl': 'परिवारों की संख्या',
    'stat-school-lbl': 'राजकीय विद्यालय',
    'stat-angan-lbl': 'आंगनवाड़ी केंद्र',
    'stat-water-lbl': 'पेयजल सुविधा',
    'stat-water-val': 'पर्याप्त',
    'stat-elec-lbl': 'बिजली आपूर्ति',
    'stat-elec-val': '24 घंटे',
    'stat-net-lbl': 'इंटरनेट सेवा',
    'stat-net-val': '4G सक्रिय',
    'quick-services-title': 'त्वरित सेवा केंद्र (Quick Services)',
    'q-schemes': 'सरकारी योजनाएं',
    'q-forms': 'फॉर्म डाउनलोड करें',
    'q-complaint': 'शिकायत दर्ज करें',
    'q-benefits': 'लाभार्थी स्थिति चेक करें',
    'q-sabha': 'ग्राम सभा सूचनाएं',
    'q-midday': 'मध्याह्न भोजन (स्कूल)',
    'q-ration': 'राशन पात्रता कैलकुलेटर',
    'q-contact': 'महत्वपूर्ण संपर्क',
    'inst-section-title': 'गांव के प्रमुख संस्थान (Village Institutions)',
    'inst-panchayat-title': 'ग्राम पंचायत कार्यालय',
    'inst-panchayat-desc': 'जन्म, मृत्यु, आय और निवास प्रमाण पत्रों के आवेदन एवं ग्राम सभा की बैठकों का संचालन केंद्र।',
    'inst-panchayat-b1': 'प्रमाण पत्र सहायता',
    'inst-panchayat-b2': 'ग्राम सभा विवरण',
    'inst-panchayat-b3': 'विकास योजनाएं और सूचनाएं',
    'inst-details-btn': 'जानकारी देखें',
    'inst-csc-title': 'प्रज्ञा केंद्र (CSC Center)',
    'inst-csc-desc': 'आधार, पैन कार्ड, बिजली बिल भुगतान, बैंकिंग सेवाएं और सरकारी योजनाओं के ऑनलाइन फॉर्म भरने की सुविधा।',
    'inst-csc-b1': 'आधार एवं पैन कार्ड सेवा',
    'inst-csc-b2': 'बिल भुगतान व डिजिटल बैंकिंग',
    'inst-csc-b3': 'अपॉइंटमेंट बुकिंग व ट्रैकिंग',
    'inst-csc-action-btn': 'डिजिटल सेवा हब खोलें',
    'inst-school-title': 'राजकीय प्राथमिक विद्यालय',
    'inst-school-desc': 'कक्षा 1 से 8 तक के छात्रों के लिए उत्कृष्ट शिक्षा, मध्याह्न भोजन कार्यक्रम और छात्रवृत्ति सहायता।',
    'inst-school-b1': 'छात्र व शिक्षक निर्देशिका',
    'inst-school-b2': 'आज का मध्याह्न भोजन (MDM)',
    'inst-school-b3': 'छात्रवृत्ति एवं गतिविधियां',
    'inst-angan-title': 'आंगनवाड़ी केंद्र',
    'inst-angan-desc': 'शिशुओं के लिए पूरक पोषाहार, गर्भवती महिलाओं के स्वास्थ्य कार्यक्रम, और प्रारंभिक बाल शिक्षा गतिविधियां।',
    'inst-angan-b1': 'बाल व मातृ स्वास्थ्य कार्यक्रम',
    'inst-angan-b2': 'टीकाकरण अभियान अलर्ट',
    'inst-angan-b3': 'पोषाहार वितरण सूची',
    'inst-ration-title': 'सार्वजनिक वितरण प्रणाली (राशन दुकान)',
    'inst-ration-desc': 'ग्रामीणों के लिए रियायती दरों पर खाद्यान्न (चावल, गेहूं) का वितरण और पात्रता कैलकुलेटर।',
    'inst-ration-b1': 'राशन स्टॉक की उपलब्धता',
    'inst-ration-b2': 'वितरण समय सारणी',
    'inst-ration-b3': 'शिकायत दर्ज करने की व्यवस्था',
    'inst-cultural-title': 'सांस्कृतिक स्थल और धरोहर',
    'inst-cultural-desc': 'ढाकचा गांव के प्रमुख मंदिर, सामुदायिक उत्सव, लोक परंपराएं और आपसी भाईचारे के सांस्कृतिक कार्यक्रम।',
    'inst-cultural-b1': 'गांव के प्रमुख मंदिर',
    'inst-cultural-b2': 'त्योहार और सांस्कृतिक उत्सव',
    'inst-cultural-b3': 'सामुदायिक मिलन केंद्र',
    'about-dhakcha-title': 'ढाकचा गांव के बारे में (About Dhakcha)',
    'about-desc1': 'ढाकचा ग्राम पंचायत झारखंड राज्य के पलामू जिले के हरिहरगंज ब्लॉक में स्थित एक ऐतिहासिक और सुंदर ग्रामीण इलाका है। यह गांव प्राकृतिक सुंदरता, उपजाऊ कृषि भूमि और आपसी सौहार्द के लिए जाना जाता है।',
    'about-desc2': '<b>इतिहास और संस्कृति:</b> ढाकचा की जड़ें कृषि और पारंपरिक कलाओं से जुड़ी हैं। यहाँ के नागरिक सोहराई और करमा जैसे त्योहार पूरे उल्लास के साथ एक सामूहिक परिवार की तरह मनाते हैं, जिसमें किसी भी प्रकार का भेदभाव नहीं होता।',
    'about-desc3': '<b>कृषि और अर्थव्यवस्था:</b> मुख्य रूप से धान, मक्का, और विभिन्न प्रकार की दलहन की खेती यहाँ की आजीविका का मुख्य आधार है। आधुनिक कृषि तकनीकों को अपनाकर किसान अपनी आय बढ़ाने के लिए प्रयासरत हैं।',
    'transparency-title': 'पारदर्शिता और बजट (Transparency)',
    'tab-budget': 'बजट आवंटन',
    'tab-works': 'विकास कार्य',
    'th-sector': 'क्षेत्र (Sector)',
    'th-budget': 'राशि (Grant)',
    'sector-water': 'पेयजल और स्वच्छता',
    'sector-solar': 'सोलर स्ट्रीट लाइट',
    'sector-roads': 'गांव की सड़कें (PCC)',
    'sector-school': 'स्कूल मरम्मत कार्य',
    'th-work': 'कार्य का नाम',
    'th-status': 'स्थिति',
    'status-done': 'पूर्ण',
    'status-ongoing': 'जारी',
    'work-1': '10 नए चापाकल स्थापना',
    'work-2': 'पंचायत भवन सौर ऊर्जा',
    'work-3': 'नहर सफाई अभियान',
    'chat-title': 'गांव सहायता सहायक (AI Help)',
    'chat-welcome': 'नमस्ते! मैं ढाकचा ग्राम पंचायत का डिजिटल सहायक हूँ। मैं आपकी सरकारी योजनाओं, प्रमाण पत्रों और प्रज्ञा केंद्र (CSC) की सेवाओं से जुड़े सवालों के जवाब हिन्दी और English में दे सकता हूँ।',
    'chat-placeholder': 'यहाँ अपना सवाल लिखें...',
    'm-schemes-title': 'मुख्य सरकारी योजनाएं और पात्रता',
    'm-kisan-desc': 'किसानों को सालाना ₹6000 की वित्तीय सहायता (₹2000 की 3 किस्तें)।',
    'm-forms-title': 'सरकारी आवेदन फॉर्म',
    'm-forms-desc': 'आप यहाँ से फॉर्म पीडीएफ डाउनलोड करके प्रज्ञा केंद्र (CSC) या पंचायत भवन में जमा कर सकते हैं:',
    'm-complaint-title': 'शिकायत निवारण आवेदन (Grievance Box)',
    'f-name': 'आवेदक का नाम *',
    'f-phone': 'मोबाइल नंबर *',
    'f-type': 'शिकायत का प्रकार *',
    'o-water': 'पेयजल समस्या (Water issue)',
    'o-road': 'सड़क व नाली (Road & Drainage)',
    'o-ration': 'राशन वितरण (PDS/Ration issue)',
    'o-solar': 'स्ट्रीट लाइट (Solar lamp fault)',
    'o-other': 'अन्य समस्या (Other)',
    'f-desc': 'समस्या का विवरण *',
    'f-submit': 'शिकायत दर्ज करें (Submit)',
    'm-benefits-title': 'योजना लाभ स्थिति ट्रैकर',
    'm-benefits-desc': 'अपना 12 अंकों का आधार नंबर दर्ज करके अपनी लाभार्थी स्थिति और पिछली पेंशन/पीएम किसान किस्त चेक करें:',
    'btn-track': 'स्थिति चेक करें (Check Status)',
    'm-sabha-title': 'आगामी ग्राम सभा बैठकें',
    'm-mdm-title': 'मध्याह्न भोजन (Mid-Day Meal) साप्ताहिक सारणी',
    'th-day': 'दिन',
    'th-menu': 'भोजन का मेनू',
    'd-mon': 'सोमवार',
    'm-mon': 'चावल, हरी सब्जी दाल, उबला अंडा / केला',
    'd-tue': 'मंगलवार',
    'm-tue': 'सोयाबीन बड़ी चावल, चना दाल',
    'd-wed': 'बुधवार',
    'm-wed': 'दाल, हरी सब्जी चावल, अंडा / फल',
    'd-thu': 'गुरुवार',
    'm-thu': 'खिचड़ी, चोखा, पापड़',
    'd-fri': 'शुक्रवार',
    'm-fri': 'पुलाव दाल, हरी मिश्रित सब्जी',
    'd-sat': 'शनिवार',
    'm-sat': 'खिचड़ी, अचार, मौसमी फल',
    'm-ration-title': 'राशन पात्रता कैलकुलेटर',
    'm-ration-desc': 'परिवार के कुल सदस्यों की संख्या दर्ज करें और देखें कि आपको सरकारी दर पर कितना राशन मिलना चाहिए:',
    'f-card-type': 'राशन कार्ड का प्रकार',
    'card-ph': 'PH (पात्र गृहस्थी - ₹3/kg चावल, ₹2/kg गेहूं)',
    'card-aay': 'AAY (अंत्योदय अन्न योजना - 35 किलोग्राम फ्लैट)',
    'f-members': 'परिवार में कुल सदस्यों की संख्या',
    'btn-calc': 'पात्रता की गणना करें',
    'm-contacts-title': 'महत्वपूर्ण ग्राम संपर्क सूत्र',
    'footer-text': '© 2026 ढाकचा ग्राम पंचायत - पलामू, झारखंड। सर्वाधिकार सुरक्षित।',
    'footer-pwa-active': 'ऑफ़लाइन PWA मोड सक्रिय | ग्रामीण नेटवर्क के लिए अनुकूलित',
    'footer-about': 'ढाकचा पंचायत डिजिटल गेटवे का उद्देश्य ग्रामीण क्षेत्रों में सरकारी सेवाओं, योजनाओं की पारदर्शिता तथा नागरिक सशक्तीकरण को डिजिटल माध्यम से सुलभ बनाना है।',
    'footer-links-title': 'त्वरित लिंक्स (Navigation)',
    'footer-home': 'मुख्य पृष्ठ (Home)',
    'footer-schemes': 'सरकारी योजनाएं (Schemes)',
    'footer-forms': 'प्रपत्र डाउनलोड (Forms)',
    'footer-grievance': 'शिकायत दर्ज करें (Complaints)',
    'footer-contacts': 'महत्वपूर्ण संपर्क (Contacts)',
    'footer-support-title': 'पंचायत सहायता केंद्र (Support)',
    'footer-support-address': '<b>पता:</b> ग्राम पंचायत भवन, ढाकचा, वार्ड 5, हरिहरगंज, पलामू, झारखंड - 822131',
    'footer-support-phone': '<b>कॉल करें:</b> <a href="tel:9988776654" style="color:inherit; text-decoration:none;">+91 99887 76654</a>',
    'footer-support-email': '<b>ईमेल:</b> <a href="mailto:support@dhakcha-gp.gov.in" style="color:inherit; text-decoration:none;">support@dhakcha-gp.gov.in</a>',
    'footer-stats-title': 'प्लेटफॉर्म स्थिति (Stats)',
    'footer-stats-status': 'प्रणाली स्थिति: <span style="color:var(--success); font-weight:700;">सक्रिय (Online)</span>',
    'footer-stats-offline': '📶 <b>ऑफ़लाइन सहायता:</b> सक्रिय (PWA Ready)',
    'footer-optimized': 'ग्रामीण कनेक्टिविटी और लो-बैंडविड्थ नेटवर्क के लिए अनुकूलित।',
    'nav-login-btn': 'लॉगिन / पंजीकरण',
    'm-account-title': 'नागरिक खाता केंद्र (Account Center)',
    'account-tab-login': 'लॉगिन (Login)',
    'account-tab-register': 'पंजीकरण (Register)',
    'f-login-phone': 'पंजीकृत मोबाइल या आधार *',
    'f-login-pin': '4-अंकों का सुरक्षा PIN *',
    'btn-login-submit': 'खाते में प्रवेश करें',
    'f-reg-name': 'नागरिक का पूरा नाम *',
    'f-reg-phone': 'मोबाइल नंबर (10 अंक) *',
    'f-reg-aadhaar': 'आधार नंबर (12 अंक) *',
    'f-reg-ward': 'ढाकचा वार्ड संख्या (वार्ड 1-10) *',
    'f-reg-pin': '4-अंकों का नया सुरक्षा PIN (संख्यात्मक) *',
    'btn-register-submit': 'पंजीकरण पूरा करें (Register)',
    'my-complaints-title': 'आपकी दर्ज शिकायतें (Your Complaints)',
    'no-complaints': 'कोई शिकायत दर्ज नहीं है।',
    'btn-logout': 'लॉगआउट करें (Logout)',
    'nav-home': 'होम',
    'nav-services': 'सेवाएं',
    'nav-panchayat': 'संस्थान',
    'nav-smart': 'स्मार्ट',
    'nav-account': 'खाता'
  },
  en: {
    'nav-title': 'Dhakcha Gram Panchayat',
    'nav-subtitle': 'Palamu, Jharkhand',
    'voice-guide-btn': 'Voice Guide',
    'smart-mode-btn': 'Smart Village (Telemetry)',
    'citizen-mode-btn': 'Citizen Portal',
    'online-status': 'Connected to Network (Online)',
    'offline-status': 'Offline Mode Active (Local Server)',
    'hero-subtitle-top': 'Our Village, Our Progress',
    'hero-title-main': 'Welcome to Dhakcha Village Digital Gateway',
    'hero-description': 'Dhakcha village is the digital gateway. Here citizens can access government services, village information, schemes, announcements, complaints, certificates, Panchayat activities, and development projects from one place.',
    'quick-stats-title': 'Village At A Glance (Simple Dashboard)',
    'stat-pop-lbl': 'Total Population',
    'stat-fam-lbl': 'Number of Families',
    'stat-school-lbl': 'Government School',
    'stat-angan-lbl': 'Anganwadi Center',
    'stat-water-lbl': 'Drinking Water',
    'stat-water-val': 'Adequate',
    'stat-elec-lbl': 'Electricity Grid',
    'stat-elec-val': '24 Hours',
    'stat-net-lbl': 'Internet Status',
    'stat-net-val': '4G Active',
    'quick-services-title': 'Quick Services Hub',
    'q-schemes': 'Govt Schemes',
    'q-forms': 'Download Forms',
    'q-complaint': 'File Complaint',
    'q-benefits': 'Check Benefit Status',
    'q-sabha': 'Gram Sabha Notices',
    'q-midday': 'Mid-Day Meal Info',
    'q-ration': 'Ration Calculator',
    'q-contact': 'Important Contacts',
    'inst-section-title': 'Key Village Institutions',
    'inst-panchayat-title': 'Gram Panchayat Office',
    'inst-panchayat-desc': 'Administrative hub handling birth, death, income, and residency certificates, and conducting local Gram Sabha councils.',
    'inst-panchayat-b1': 'Certificate Assistance',
    'inst-panchayat-b2': 'Gram Sabha Schedules',
    'inst-panchayat-b3': 'Development Projects Logs',
    'inst-details-btn': 'View Details',
    'inst-csc-title': 'CSC Digital Center',
    'inst-csc-desc': 'One-stop shop for Aadhaar, PAN card, utility bill payments, digital banking, and government applications registration.',
    'inst-csc-b1': 'Aadhaar & PAN Services',
    'inst-csc-b2': 'Utility Bills & Digital Banking',
    'inst-csc-b3': 'Booking & Tracking portal',
    'inst-csc-action-btn': 'Open Digital Services Hub',
    'inst-school-title': 'Government Primary School',
    'inst-school-desc': 'Providing quality education for classes 1 to 8, active daily Mid-Day Meals, and student scholarships.',
    'inst-school-b1': 'Students & Teachers List',
    'inst-school-b2': 'Today\'s Mid-Day Meal (MDM)',
    'inst-school-b3': 'Scholarships registration details',
    'inst-angan-title': 'Anganwadi Center',
    'inst-angan-desc': 'Nutrition support for infants, maternal health schemes, regular vaccination alerts, and early child education.',
    'inst-angan-b1': 'Maternal & Child Health Programs',
    'inst-angan-b2': 'Vaccination Drive Schedules',
    'inst-angan-b3': 'Nutrition Distribution logs',
    'inst-ration-title': 'Public Distribution System (Ration)',
    'inst-ration-desc': 'Ration distribution details for food grains (Rice, Wheat) at subsidised rates, including complaints logs.',
    'inst-ration-b1': 'Grain Stock Availability',
    'inst-ration-b2': 'Distribution Time Calendar',
    'inst-ration-b3': 'Grievance submission channels',
    'inst-cultural-title': 'Cultural Places & Heritage',
    'inst-cultural-desc': 'Local temples, cultural heritage, communal celebrations, and inclusive social festivals in Dhakcha.',
    'inst-cultural-b1': 'Key Village Temples',
    'inst-cultural-b2': 'Festivals & Cultural Events',
    'inst-cultural-b3': 'Community Gathering Sites',
    'about-dhakcha-title': 'About Dhakcha Village',
    'about-desc1': 'Dhakcha Gram Panchayat is a historical and beautiful village situated in the Hariharganj administrative block of Palamu district in Jharkhand, India. It is well known for its natural beauty, fertile crops, and community harmony.',
    'about-desc2': '<b>History & Culture:</b> Dhakcha is deeply rooted in agricultural traditions and local arts. Citizens celebrate festivals like Sohrai and Karma collectively as a single family, keeping the presentation inclusive and free of segregation.',
    'about-desc3': '<b>Agriculture & Economy:</b> Paddy (rice), maize, and pulses form the back-bone of the agricultural economy. Farmers are actively adopting modern organic farming tools to enhance crop yield.',
    'transparency-title': 'Panchayat Trust & Transparency',
    'tab-budget': 'Budget Allocation',
    'tab-works': 'Development Works',
    'th-sector': 'Sector / Department',
    'th-budget': 'Funds Allotted',
    'sector-water': 'Clean Drinking Water',
    'sector-solar': 'Solar Street Lighting',
    'sector-roads': 'Village RCC Roads',
    'sector-school': 'School Repairs & Infrastructure',
    'th-work': 'Project Name',
    'th-status': 'Work Status',
    'status-done': 'Completed',
    'status-ongoing': 'In Progress',
    'work-1': '10 New Handpump Installations',
    'work-2': 'Panchayat Solarization',
    'work-3': 'Canal Desilting & Cleaning',
    'chat-title': 'Village Help Assistant (AI Chatbot)',
    'chat-welcome': 'Hello! I am the Dhakcha Village Digital Help Assistant. I can guide you through government schemes, certificates, PDS ration distribution, and CSC services in Hindi and English.',
    'chat-placeholder': 'Type your question here...',
    'm-schemes-title': 'Government Schemes & Eligibility',
    'm-kisan-desc': 'PM Kisan Samman Nidhi provides annual financial aid of ₹6000 (divided into 3 installments of ₹2000) directly to farmers.',
    'm-forms-title': 'Government Service Forms',
    'm-forms-desc': 'You can download the PDF forms from here, fill them up, and submit them at the CSC or Panchayat office:',
    'm-complaint-title': 'Grievance Redressal Form',
    'f-name': 'Applicant Name *',
    'f-phone': 'Mobile Number *',
    'f-type': 'Complaint Category *',
    'o-water': 'Drinking Water',
    'o-road': 'Roads & Drainage',
    'o-ration': 'PDS/Ration Issues',
    'o-solar': 'Solar Lights Failures',
    'o-other': 'Other Enquiries',
    'f-desc': 'Problem Description *',
    'f-submit': 'Submit Complaint',
    'm-benefits-title': 'Benefit Status Tracker',
    'm-benefits-desc': 'Enter your 12-digit Aadhaar number to look up active scheme disbursement and pension logs:',
    'btn-track': 'Track Benefit Status',
    'm-sabha-title': 'Upcoming Gram Sabha Councils',
    'm-mdm-title': 'Mid-Day Meal Weekly Schedule',
    'th-day': 'Week Day',
    'th-menu': 'Food Menu Details',
    'd-mon': 'Monday',
    'm-mon': 'Rice, Green Veg Dal, Boiled Egg / Banana',
    'd-tue': 'Tuesday',
    'm-tue': 'Soyabean Veg Rice, Bengal Gram Dal',
    'd-wed': 'Wednesday',
    'm-wed': 'Dal, Green Leafy Veg Rice, Egg / Seasonal Fruit',
    'd-thu': 'Thursday',
    'm-thu': 'Khichdi, Potato Chokha, Papad',
    'd-fri': 'Friday',
    'm-fri': 'Pulao Dal, Mixed Veg Curry',
    'd-sat': 'Saturday',
    'm-sat': 'Khichdi, Pickles, Seasonal Fruit',
    'm-ration-title': 'Subsidized Ration Calculator',
    'm-ration-desc': 'Enter total family members to calculate monthly food grain quota under food security guidelines:',
    'f-card-type': 'Ration Card Class',
    'card-ph': 'PH (Priority Household - Rice ₹3/kg, Wheat ₹2/kg)',
    'card-aay': 'AAY (Antyodaya Anna Yojana - 35 kg Flat)',
    'f-members': 'Total Family Members count',
    'btn-calc': 'Calculate Quota',
    'm-contacts-title': 'Important Village Contacts Directory',
    'footer-text': '© 2026 Dhakcha Gram Panchayat - Palamu, Jharkhand. All Rights Reserved.',
    'footer-pwa-active': 'Offline PWA Mode Active | Optimized for low bandwidth networks',
    'footer-about': 'The Dhakcha Panchayat Digital Gateway aims to provide digitized access to government services and schemes, ensuring transparency and citizen empowerment in rural areas.',
    'footer-links-title': 'Quick Links (Navigation)',
    'footer-home': 'Home',
    'footer-schemes': 'Government Schemes',
    'footer-forms': 'Forms Download',
    'footer-grievance': 'File Complaint',
    'footer-contacts': 'Important Contacts',
    'footer-support-title': 'Panchayat Helpdesk (Support)',
    'footer-support-address': '<b>Address:</b> Gram Panchayat Office, Dhakcha, Ward 5, Hariherganj, Palamu, Jharkhand - 822131',
    'footer-support-phone': '<b>Call Us:</b> <a href="tel:9988776654" style="color:inherit; text-decoration:none;">+91 99887 76654</a>',
    'footer-support-email': '<b>Email:</b> <a href="mailto:support@dhakcha-gp.gov.in" style="color:inherit; text-decoration:none;">support@dhakcha-gp.gov.in</a>',
    'footer-stats-title': 'Platform Stats',
    'footer-stats-status': 'System Status: <span style="color:var(--success); font-weight:700;">Active (Online)</span>',
    'footer-stats-offline': '📶 <b>Offline Mode:</b> Active (PWA Ready)',
    'footer-optimized': 'Optimized for rural connectivity and low-bandwidth networks.',
    'nav-login-btn': 'Login / Register',
    'm-account-title': 'Citizen Account Center',
    'account-tab-login': 'Login',
    'account-tab-register': 'Register',
    'f-login-phone': 'Registered Mobile or Aadhaar *',
    'f-login-pin': '4-Digit Security PIN *',
    'btn-login-submit': 'Log In',
    'f-reg-name': 'Villager Full Name *',
    'f-reg-phone': 'Mobile Number (10 digits) *',
    'f-reg-aadhaar': 'Aadhaar Number (12 digits) *',
    'f-reg-ward': 'Dhakcha Ward Number (1-10) *',
    'f-reg-pin': '4-Digit Security PIN (numeric) *',
    'btn-register-submit': 'Complete Registration',
    'my-complaints-title': 'Your Filed Complaints',
    'no-complaints': 'No complaints filed yet.',
    'btn-logout': 'Logout',
    'nav-home': 'Home',
    'nav-services': 'Services',
    'nav-panchayat': 'Institutions',
    'nav-smart': 'Smart Mode',
    'nav-account': 'Account'
  }
};

let currentLanguage = localStorage.getItem('dhakcha_lang') || 'hi';

function toggleLanguage() {
  currentLanguage = currentLanguage === 'hi' ? 'en' : 'hi';
  localStorage.setItem('dhakcha_lang', currentLanguage);
  applyLanguage();
  logTelemetry('LANG_CHANGE', currentLanguage, `Switched to ${currentLanguage}`, `User changed portal language to ${currentLanguage === 'hi' ? 'Hindi' : 'English'}`);
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  const langLabel = document.getElementById('lang-label');
  if (langLabel) {
    langLabel.textContent = currentLanguage === 'hi' ? 'English' : 'हिन्दी';
  }

  // Find all elements with data-i18n attribute and update text
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      el.innerHTML = translations[currentLanguage][key];
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      el.placeholder = translations[currentLanguage][key];
    }
  });

  // Update online/offline banner directly
  updateOnlineStatus();
}

// Initial application of language
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage();
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }
  
  // Re-check sessions if language changes to translate profile meta labels
  const originalToggle = toggleLanguage;
  toggleLanguage = function() {
    originalToggle();
    checkActiveSession();
  }
});


// ================= TEXT-TO-SPEECH NARRATOR (ACCESSIBILITY) =================
let isTtsEnabled = false;
let synthesis = window.speechSynthesis;
let currentUtterance = null;

function speakText(text) {
  if (!synthesis) return;
  synthesis.cancel(); // Stop current speech

  currentUtterance = new SpeechSynthesisUtterance(text);
  
  // Set language properties
  if (currentLanguage === 'hi') {
    currentUtterance.lang = 'hi-IN';
    // Attempt to locate a Hindi voice
    const voices = synthesis.getVoices();
    const hiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('IN'));
    if (hiVoice) currentUtterance.voice = hiVoice;
  } else {
    currentUtterance.lang = 'en-US';
  }

  currentUtterance.rate = 0.9; // Slightly slower for senior citizen understanding
  synthesis.speak(currentUtterance);
}

function stopSpeaking() {
  if (synthesis) synthesis.cancel();
}

// Toggle TTS Globally
const ttsGlobalBtn = document.getElementById('tts-global-btn');
if (ttsGlobalBtn) {
  ttsGlobalBtn.addEventListener('click', () => {
    isTtsEnabled = !isTtsEnabled;
    const btn = document.getElementById('tts-global-btn');
    const icon = document.getElementById('tts-icon');
    
    logTelemetry('TTS_TOGGLE', isTtsEnabled ? 'ON' : 'OFF', `Voice narrator status`, `User toggled global audio guide ${isTtsEnabled ? 'ON' : 'OFF'}`);

    if (isTtsEnabled) {
      if (btn) btn.classList.add('active');
      if (icon) icon.textContent = '⏸️';
      speakText(currentLanguage === 'hi' ? "आवाज गाइड चालू हो गई है। आप पाठ सुनने के लिए सुनें बटन पर क्लिक कर सकते हैं।" : "Voice guide activated. You can click Listen buttons to read text.");
    } else {
      if (btn) btn.classList.remove('active');
      if (icon) icon.textContent = '🔊';
      stopSpeaking();
    }
  });
}

// Inline narration event delegation
document.addEventListener('click', (e) => {
  const ttsBtn = e.target.closest('[data-tts-target]');
  if (ttsBtn) {
    const targetIds = ttsBtn.getAttribute('data-tts-target').split(' ');
    let fullText = '';
    targetIds.forEach(id => {
      const el = document.getElementById(id) || document.querySelector(`[data-i18n="${id}"]`);
      if (el) {
        fullText += el.textContent + '. ';
      }
    });
    
    if (fullText.trim()) {
      speakText(fullText);
      logTelemetry('TTS_NARRATION', targetIds.join(', '), `Read aloud text`, `User clicked speaker icon to listen to section text`);
    }
  }
});


// ================= SPEECH-TO-TEXT DICTATION (VOICE SEARCH) =================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    isRecording = true;
    const mic = document.getElementById('chatbot-mic');
    mic.classList.add('recording');
    mic.textContent = '🛑';
    if (isTtsEnabled) speakText(currentLanguage === 'hi' ? "बोलिए, मैं सुन रहा हूँ" : "Please speak, I am listening");
  };

  recognition.onend = () => {
    isRecording = false;
    const mic = document.getElementById('chatbot-mic');
    mic.classList.remove('recording');
    mic.textContent = '🎙️';
  };

  recognition.onresult = (event) => {
    const speechToText = event.results[0][0].transcript;
    document.getElementById('chatbot-input').value = speechToText;
    logTelemetry('CHAT_SPEECH_INPUT', speechToText, `Voice transcribed text`, `User entered query via speech dictation: "${speechToText}"`);
    // Automatically trigger chatbot response
    handleChatSubmit();
  };

  recognition.onerror = (e) => {
    console.error('Speech recognition error:', e);
    isRecording = false;
    const mic = document.getElementById('chatbot-mic');
    mic.classList.remove('recording');
    mic.textContent = '🎙️';
  };
} else {
  // Hide mic button if browser doesn't support Web Speech API
  const mic = document.getElementById('chatbot-mic');
  if (mic) mic.style.display = 'none';
}

const chatbotMic = document.getElementById('chatbot-mic');
if (chatbotMic) {
  chatbotMic.addEventListener('click', () => {
    if (!recognition) return;
    
    if (isRecording) {
      recognition.stop();
    } else {
      recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
      recognition.start();
    }
  });
}


// ================= OFFLINE CHATBOT DICTIONARY & ASSISTANT =================
const botResponses = {
  hi: {
    kisan: "🌾 <b>पीएम किसान योजना:</b> इसके लिए आवश्यक दस्तावेज़ आधार कार्ड, बैंक पासबुक और जमीन के खतौनी रसीद हैं। आवेदन प्रज्ञा केंद्र (CSC) में जाकर किया जा सकता है। सालाना ₹6000 की मदद सीधे बैंक खाते में मिलती है।",
    csc: "💻 <b>प्रज्ञा केंद्र (CSC):</b> ढाकचा गांव का प्रज्ञा केंद्र गांव के मुख्य मार्ग पर मंदिर के पास स्थित है। इसके संचालक राहुल सिंह हैं (9988776653)। यहाँ आधार अपडेट, बैंकिंग, और योजनाओं के आवेदन किये जाते हैं।",
    sabha: "🗓️ <b>ग्राम सभा बैठक:</b> अगली ग्राम सभा बैठक 30 जून 2026 को पूर्वाह्न 11:00 बजे पंचायत भवन में होगी। एजेंडा मानसून फसलों की तैयारी और पेयजल आपूर्ति की समीक्षा है। कृपया सभी ग्रामीण भाग लें!",
    income: "📄 <b>आय प्रमाण पत्र:</b> इसके लिए आपको एक आवेदन पत्र भरना होगा (फॉर्म डाउनलोड अनुभाग से)। साथ में आधार कार्ड, मुखिया द्वारा सत्यापित स्व-घोषणा पत्र, और जमीन का रसीद प्रज्ञा केंद्र में जमा करना होगा। शुल्क ₹30 है।",
    ayushman: "🏥 <b>आयुष्मान भारत कार्ड:</b> यह योजना ₹5 लाख तक का निशुल्क इलाज देती है। आवश्यक दस्तावेज राशन कार्ड और आधार कार्ड हैं। आप इसे प्रज्ञा केंद्र (CSC) से निशुल्क बनवा सकते हैं।",
    anganwadi: "👶 <b>आंगनवाड़ी केंद्र:</b> आंगनवाड़ी केंद्र प्राथमिक विद्यालय के बगल में है। यहाँ बुधवार और शनिवार को बच्चों को पूरक पोषाहार दिया जाता है। हर महीने के पहले मंगलवार को टीकाकरण शिविर आयोजित होता है।",
    ration: "⚖️ <b>राशन कार्ड योजना:</b> राशन दुकान भुवनेश्‍वर महतो द्वारा संचालित है जो महीने की 10 से 25 तारीख तक खुलती है। आप होमपेज पर बने 'राशन पात्रता कैलकुलेटर' से अपने अनाज की जांच कर सकते हैं।",
    school: "🏫 <b>राजकीय प्राथमिक विद्यालय:</b> स्कूल का समय सुबह 8:00 बजे से दोपहर 1:30 बजे तक है। इसमें कक्षा 1 से 8 तक की शिक्षा दी जाती है। मध्याह्न भोजन का मीनू देखने के लिए होमपेज पर 'मध्याह्न भोजन' दबाएं।",
    hello: "नमस्ते! मैं आपका सहायक हूँ। आप मुझसे योजनाओं (PM Kisan, Ayushman), प्रज्ञा केंद्र (CSC), राशन, स्कूल, ग्राम सभा या प्रमाण पत्रों के बारे में पूछ सकते हैं।",
    default: "माफ़ कीजिये, मुझे आपके प्रश्न का उत्तर नहीं मिला। आप योजनाओं, प्रज्ञा केंद्र (CSC), प्रमाण पत्र, स्कूल, राशन या ग्राम सभा के बारे में पूछ सकते हैं। आप पंचायत सचिव संतोष कुमार से भी संपर्क कर सकते हैं: 9988776654।"
  },
  en: {
    kisan: "🌾 <b>PM Kisan Scheme:</b> Requires Aadhaar Card, Bank Passbook, and Land Khatauni details. You can apply at the CSC Center. It yields ₹6000/year directly to your bank account.",
    csc: "💻 <b>CSC Center (Pragya Kendra):</b> Located near the main road close to the temple. Managed by Rahul Singh (9988776653). Handles Aadhaar card updates, electricity payments, and banking withdrawals.",
    sabha: "🗓️ <b>Gram Sabha Notice:</b> The next meeting is on June 30, 2026, at 11:00 AM in the Panchayat Bhawan. The agenda includes monsoon cropping preparation and desilting canal channels.",
    income: "📄 <b>Income Certificate:</b> Download the form from our 'Download Forms' portal, attach your Aadhaar, self-declaration verified by Mukhiya, and submit at CSC. Cost is ₹30.",
    ayushman: "🏥 <b>Ayushman Bharat:</b> Provides free healthcare coverage up to ₹5 Lakh/year. Bring your Aadhaar Card and Ration Card to the CSC Center to print your Ayushman card free of charge.",
    anganwadi: "👶 <b>Anganwadi Center:</b> Located next to the Primary School. Dry nutrition packets are distributed on Wednesdays and Saturdays. Health checkup/vaccination happens on the 1st Tuesday of every month.",
    ration: "⚖️ <b>Ration Shop (PDS):</b> Managed by Bhubaneshwar Mahto, active from 10th to 25th of each month. Use our 'Ration Calculator' on the homepage to find your exact entitled monthly quota.",
    school: "🏫 <b>Govt School:</b> Running from 8:00 AM to 1:30 PM for classes 1-8. Headmistress is Mrs. Shanti Devi. View our interactive Mid-Day Meal timetable on the quick services links.",
    hello: "Hello! I am your assistant. Ask me about PM Kisan, Ayushman Card, CSC services, ration quota, Gram Sabha schedule, or certificate applications.",
    default: "I am sorry, I couldn't find an answer to that. Please ask about PM Kisan, Ayushman Bharat, CSC services, Ration Shop, school, or certificates. Or contact Panchayat Secretary Santosh Kumar: 9988776654."
  }
};

// Open Chatbot container
const chatBtn = document.getElementById('chatbot-btn');
const chatContainer = document.getElementById('chatbot-container');
const chatClose = document.getElementById('chatbot-close');

if (chatBtn && chatContainer) {
  chatBtn.addEventListener('click', () => chatContainer.classList.toggle('active'));
}
if (chatClose && chatContainer) {
  chatClose.addEventListener('click', () => chatContainer.classList.remove('active'));
}

const chatSend = document.getElementById('chatbot-send');
if (chatSend) {
  chatSend.addEventListener('click', handleChatSubmit);
}
const chatInput = document.getElementById('chatbot-input');
if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChatSubmit();
  });
}

function askChat(question) {
  const inputEl = document.getElementById('chatbot-input');
  if (inputEl) inputEl.value = question;
  logTelemetry('CHAT_CHIP_CLICK', question, `Clicked chip trigger`, `User clicked chatbot quick help chip: "${question}"`);
  handleChatSubmit();
}

function handleChatSubmit() {
  const inputEl = document.getElementById('chatbot-input');
  const query = inputEl.value.trim();
  if (!query) return;

  // Render User Message
  appendChatMessage(query, 'user');
  inputEl.value = '';

  logTelemetry('CHAT_QUERY', query, `Reply matches: ${getBotResponse(query).slice(0, 30)}...`, `User asked chatbot assistant: "${query}"`);

  // Calculate Response
  setTimeout(() => {
    const botReply = getBotResponse(query);
    appendChatMessage(botReply, 'bot');
    
    // Auto read response if TTS is globally active
    if (isTtsEnabled) {
      // Strip HTML tags for speech
      const cleanText = botReply.replace(/<\/?[^>]+(>|$)/g, "");
      speakText(cleanText);
    }
  }, 500);
}

function appendChatMessage(text, sender) {
  const msgArea = document.getElementById('chatbot-messages');
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.innerHTML = text;
  msgArea.appendChild(bubble);
  msgArea.scrollTop = msgArea.scrollHeight;
}

function getBotResponse(query) {
  const q = query.toLowerCase();
  const db = botResponses[currentLanguage];

  if (q.includes('kisan') || q.includes('किसान') || q.includes('खेती')) return db.kisan;
  if (q.includes('csc') || q.includes('प्रज्ञा') || q.includes('ऑनलाइन')) return db.csc;
  if (q.includes('sabha') || q.includes('सभा') || q.includes('बैठक')) return db.sabha;
  if (q.includes('income') || q.includes('आय') || q.includes('प्रमाण')) return db.income;
  if (q.includes('ayushman') || q.includes('आयुष्मान') || q.includes('इलाज') || q.includes('हेल्थ')) return db.ayushman;
  if (q.includes('anganwadi') || q.includes('आंगन') || q.includes('बच्चे') || q.includes('टीका')) return db.anganwadi;
  if (q.includes('ration') || q.includes('राशन') || q.includes('कैलकुलेटर') || q.includes('गल्ला')) return db.ration;
  if (q.includes('school') || q.includes('स्कूल') || q.includes('भोजन') || q.includes('mdm')) return db.school;
  if (q.includes('hello') || q.includes('hi') || q.includes('नमस्ते') || q.includes('प्रणाम')) return db.hello;

  return db.default;
}


// ================= INTERACTIVE CALCULATORS & STATUS CHECKERS =================

// 1. Ration Calculator
function calculateRation() {
  const cardType = document.getElementById('ration-card-type').value;
  const members = parseInt(document.getElementById('ration-members').value) || 1;
  const resultDiv = document.getElementById('ration-calc-result');

  logTelemetry(
    'RATION_CALCULATION',
    cardType,
    `Members: ${members}`,
    `User calculated monthly ration for ${members} members under ${cardType === 'ph' ? 'Priority Household (PH)' : 'Antyodaya Anna Yojana (AAY)'} card`
  );

  let html = '';
  if (cardType === 'ph') {
    const wheat = members * 2;
    const rice = members * 3;
    const cost = (wheat * 2) + (rice * 3);
    
    if (currentLanguage === 'hi') {
      html = `🌾 <b>आपकी मासिक राशन पात्रता (PH कार्ड):</b><br>` +
             `• गेहूं: ${wheat} किलोग्राम (दर: ₹2/kg)<br>` +
             `• चावल: ${rice} किलोग्राम (दर: ₹3/kg)<br>` +
             `• कुल राशन: ${wheat + rice} किलोग्राम<br>` +
             `💰 <b>कुल देय राशि: ₹${cost}</b>`;
    } else {
      html = `🌾 <b>Your Monthly Ration Quota (PH Card):</b><br>` +
             `• Wheat: ${wheat} kg (Rate: ₹2/kg)<br>` +
             `• Rice: ${rice} kg (Rate: ₹3/kg)<br>` +
             `• Total Grains: ${wheat + rice} kg<br>` +
             `💰 <b>Total Payable Amount: ₹${cost}</b>`;
    }
  } else {
    // AAY card
    if (currentLanguage === 'hi') {
      html = `🌾 <b>आपकी मासिक राशन पात्रता (AAY कार्ड):</b><br>` +
             `• कुल खाद्यान्न: 35 किलोग्राम प्रति परिवार फ्लैट<br>` +
             `• विवरण: 20kg चावल (₹3/kg), 15kg गेहूं (₹2/kg)<br>` +
             `💰 <b>कुल देय राशि: ₹90</b>`;
    } else {
      html = `🌾 <b>Your Monthly Ration Quota (AAY Card):</b><br>` +
             `• Total Grains: 35 kg Flat per family<br>` +
             `• Breakup: 20kg Rice (₹3/kg) + 15kg Wheat (₹2/kg)<br>` +
             `💰 <b>Total Payable Amount: ₹90</b>`;
    }
  }

  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';

  if (isTtsEnabled) {
    const cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    speakText(cleanText);
  }
}

// 2. Aadhaar Benefit Tracker
function checkAadhaarBenefits() {
  const aadhaar = document.getElementById('aadhaar-input').value.trim();
  const resultDiv = document.getElementById('benefits-result');

  if (aadhaar.length !== 12 || isNaN(aadhaar)) {
    if (currentLanguage === 'hi') {
      alert("कृपया 12 अंकों का वैध आधार नंबर दर्ज करें।");
    } else {
      alert("Please enter a valid 12-digit Aadhaar Number.");
    }
    return;
  }

  logTelemetry(
    'AADHAAR_BENEFIT_CHECK',
    `Aadhaar: ${aadhaar.slice(0, 4)}XXXX${aadhaar.slice(8)}`,
    `Aadhaar: ${aadhaar}`,
    `User tracked scheme benefit status using Aadhaar (${aadhaar.slice(0, 4)}XXXX${aadhaar.slice(8)})`
  );

  let html = '';
  if (currentLanguage === 'hi') {
    html = `🔍 <b>आधार लाभार्थी स्थिति (${aadhaar.slice(0,4)}XXXX${aadhaar.slice(8,12)}):</b><br>` +
           `• <b>पीएम किसान सम्मान निधि:</b> सक्रिय (Active) | अंतिम किस्त ₹2000 (15 मई 2026 को भेजी गई)<br>` +
           `• <b>आयुष्मान भारत स्वास्थ्य बीमा:</b> पंजीकृत (कार्ड सक्रिय है)<br>` +
           `• <b>राशन कार्ड संबंद्धता:</b> लिंक है (भुवनेश्वर महतो दुकान)<br>` +
           `• <b>वृद्धावस्था पेंशन स्थिति:</b> लागू नहीं (उम्र सीमा के अंतर्गत)`;
  } else {
    html = `🔍 <b>Aadhaar Benefit Status (${aadhaar.slice(0,4)}XXXX${aadhaar.slice(8,12)}):</b><br>` +
           `• <b>PM Kisan Samman Nidhi:</b> Active | Last Installment ₹2000 (Credited May 15, 2026)<br>` +
           `• <b>Ayushman Bharat Health:</b> Registered (Card is active)<br>` +
           `• <b>Ration Card Mapping:</b> Linked (Store: Bhubaneshwar Mahto)<br>` +
           `• <b>Old-Age Pension:</b> Not Applicable (Under-age)`;
  }

  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';

  if (isTtsEnabled) {
    const cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    speakText(cleanText);
  }
}


// ================= FORM SUBMISSION LOGS (LOCAL STORAGE) =================

// 1. Grievance Form
function handleComplaintSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('comp-name').value;
  const phone = document.getElementById('comp-phone').value;
  const type = document.getElementById('comp-type').value;
  const desc = document.getElementById('comp-desc').value;
  const successDiv = document.getElementById('complaint-success');

  const ticketNo = 'DKH-2026-' + Math.floor(1000 + Math.random() * 9000);

  // Store in LocalStorage
  const complaints = JSON.parse(localStorage.getItem('dhakcha_complaints') || '[]');
  complaints.push({ ticketNo, name, phone, type, desc, date: new Date().toLocaleDateString(), status: 'Pending / लंबित' });
  localStorage.setItem('dhakcha_complaints', JSON.stringify(complaints));

  logTelemetry(
    'COMPLAINT_SUBMIT',
    ticketNo,
    `Category: ${type} | Name: ${name} | Phone: ${phone} | Desc: ${desc}`,
    `User filed a complaint regarding '${type}' with Ticket Number: ${ticketNo}`
  );

  let html = '';
  if (currentLanguage === 'hi') {
    html = `✅ <b>आपकी शिकायत सफलतापूर्वक दर्ज हो गई है!</b><br>` +
           `• टिकट नंबर: <b>${ticketNo}</b><br>` +
           `• स्थिति: लंबित (3 दिनों के भीतर पंचायत सचिव द्वारा समीक्षा की जाएगी)<br>` +
           `• कृपया इस टिकट नंबर को नोट कर लें।`;
  } else {
    html = `✅ <b>Complaint Submitted Successfully!</b><br>` +
           `• Ticket Number: <b>${ticketNo}</b><br>` +
           `• Status: Pending (Panchayat Secretary will review within 3 working days)<br>` +
           `• Please write down this tracking ticket number.`;
  }

  successDiv.innerHTML = html;
  successDiv.style.display = 'block';
  document.getElementById('complaint-form').reset();

  if (isTtsEnabled) {
    const cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    speakText(cleanText);
  }
}

// 2. CSC Appointment booking
function handleCscBooking(e) {
  e.preventDefault();
  const contact = document.getElementById('book-aadhaar').value;
  const service = document.getElementById('book-service').value;
  const successDiv = document.getElementById('booking-success');

  const bookingId = 'CSC-BOOK-' + Math.floor(100 + Math.random() * 900);
  const timeSlots = ["10:30 AM", "11:30 AM", "02:00 PM", "03:00 PM"];
  const selectedSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];

  const bookings = JSON.parse(localStorage.getItem('dhakcha_csc_bookings') || '[]');
  bookings.push({ bookingId, contact, service, slot: selectedSlot, date: 'कल (Tomorrow)' });
  localStorage.setItem('dhakcha_csc_bookings', JSON.stringify(bookings));

  logTelemetry(
    'CSC_APPOINTMENT_BOOKING',
    bookingId,
    `Service: ${service} | Contact: ${contact} | Slot: ${selectedSlot}`,
    `User booked CSC appointment for '${service}' service at ${selectedSlot}. Token ID: ${bookingId}`
  );

  let html = '';
  if (currentLanguage === 'hi') {
    html = `✅ <b>अपॉइंटमेंट आरक्षित हो गया है!</b><br>` +
           `• टोकन नंबर: <b>${bookingId}</b><br>` +
           `• समय: कल <b>${selectedSlot}</b><br>` +
           `• प्रज्ञा केंद्र संचालक राहुल सिंह को यह टोकन दिखाएं।`;
  } else {
    html = `✅ <b>Appointment Booked Successfully!</b><br>` +
           `• Token ID: <b>${bookingId}</b><br>` +
           `• Scheduled Slot: Tomorrow at <b>${selectedSlot}</b><br>` +
           `• Show this token to CSC Operator Rahul Singh.`;
  }

  successDiv.innerHTML = html;
  successDiv.style.display = 'block';
  document.getElementById('csc-booking-form').reset();

  if (isTtsEnabled) {
    const cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    speakText(cleanText);
  }
}

// 3. Mock Download simulator
function simulateDownload(filename) {
  logTelemetry(
    'FORM_DOWNLOAD',
    filename,
    `File: ${filename}`,
    `User downloaded form template: ${filename}`
  );
  if (currentLanguage === 'hi') {
    alert(`📥 फ़ाइल "${filename}" डाउनलोड हो रही है... (ऑफ़लाइन फ़ाइल शेल्फ से)`);
  } else {
    alert(`📥 Downloading file "${filename}"... (from offline cache storage)`);
  }
}


// ================= MODAL TOGGLES =================
function openModal(id) {
  // Clear any past results when opening
  const form = document.querySelector(`#${id} form`);
  if (form) form.reset();
  const results = document.querySelectorAll(`#${id} .calc-result`);
  results.forEach(r => r.style.display = 'none');

  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    
    // Telemetry log for modal open
    logTelemetry('MODAL_OPEN', id, `Opened modal window: ${id}`, `User opened ${id.replace('-modal', '').replace('-', ' ')} panel`);

    // Narrate modal title if TTS is active
    if (isTtsEnabled) {
      const title = modal.querySelector('.modal-title');
      if (title) speakText(title.textContent);
    }
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    stopSpeaking();

    // Telemetry log for modal close
    logTelemetry('MODAL_CLOSE', id, `Closed modal window: ${id}`, `User closed ${id.replace('-modal', '').replace('-', ' ')} panel`);
  }
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    const id = e.target.id;
    e.target.classList.remove('active');
    stopSpeaking();
    logTelemetry('MODAL_CLOSE', id, `Closed modal by clicking overlay background`, `User closed ${id.replace('-modal', '').replace('-', ' ')} panel`);
  }
});


// ================= TRANSPARENCY TABS =================
function switchTab(e, tabId) {
  const panel = e.target.closest('.card-panel');
  
  // Deactivate all tab buttons in this panel
  panel.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  // Activate selected button
  e.target.classList.add('active');

  // Hide all tab contents in this panel
  panel.querySelectorAll('.tab-content').forEach(content => content.style.display = 'none');
  // Show selected content
  panel.querySelector(`#${tabId}`).style.display = 'block';
}


// ================= SMART VILLAGE LAYER (GIS & IoT TELEMETRY) =================
let telemetryInterval = null;

const smartModeToggle = document.getElementById('smart-mode-toggle');
if (smartModeToggle) {
  smartModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('smart-mode');
    const isSmart = document.body.classList.contains('smart-mode');
    
    // Update toggle button text/state
    const btn = document.getElementById('smart-mode-toggle');
    
    logTelemetry(
      'SMART_MODE_TOGGLE',
      isSmart ? 'SMART_VILLAGE' : 'CITIZEN_PORTAL',
      `Mode changed: ${isSmart ? 'Smart' : 'Citizen'}`,
      `User toggled site mode to ${isSmart ? 'Smart Village Dashboard' : 'Citizen Portal Mode'}`
    );

    if (isSmart) {
      if (btn) {
        btn.innerHTML = '🌾 <span>नागरिक पोर्टल (Citizen Portal)</span>';
        btn.style.background = 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)';
      }
      startTelemetrySim();
      if (isTtsEnabled) speakText("स्मार्ट विलेज लाइव टेलीमेट्री और डिजिटल ट्विन मोड सक्रिय हो गया है।");
    } else {
      if (btn) {
        btn.innerHTML = '🚀 <span id="mode-text" data-i18n="smart-mode-btn">स्मार्ट विलेज (डैशबोर्ड)</span>';
        btn.style.background = '';
      }
      applyLanguage(); // RESTORE strings
      stopTelemetrySim();
      stopSpeaking();
    }
  });
}

// Interactive SVG Building Hover Actions
document.querySelectorAll('.map-building').forEach(building => {
  building.addEventListener('mouseenter', (e) => {
    const tooltip = document.getElementById('map-tooltip');
    const name = e.target.getAttribute('data-name');
    const status = e.target.getAttribute('data-status');
    const metric = e.target.getAttribute('data-metric');
    
    tooltip.innerHTML = `🛡️ <b>${name}</b><br>` +
                        `Status: <span style="color:#00F5D4; font-weight:700;">${status}</span><br>` +
                        `<span style="font-size:12px; color:#94A3B8;">${metric}</span>`;
                        
    logTelemetry(
      'MAP_BUILDING_HOVER',
      name,
      `Status: ${status} | Metric: ${metric}`,
      `User hovered over ${name} on the Digital Twin interactive map`
    );
  });
  
  // Mobile touch compatibility
  building.addEventListener('click', (e) => {
    const tooltip = document.getElementById('map-tooltip');
    const name = e.target.getAttribute('data-name');
    const status = e.target.getAttribute('data-status');
    const metric = e.target.getAttribute('data-metric');
    
    tooltip.innerHTML = `🛡️ <b>${name}</b><br>` +
                        `Status: <span style="color:#00F5D4; font-weight:700;">${status}</span><br>` +
                        `<span style="font-size:12px; color:#94A3B8;">${metric}</span>`;
    
    logTelemetry(
      'MAP_BUILDING_CLICK',
      name,
      `Status: ${status} | Metric: ${metric}`,
      `User clicked on ${name} on the Digital Twin interactive map`
    );

    if (isTtsEnabled) {
      speakText(`${name}. Status is ${status}. ${metric}`);
    }
  });
});

// Simulating IoT sensor updates
function startTelemetrySim() {
  if (telemetryInterval) clearInterval(telemetryInterval);
  
  telemetryInterval = setInterval(() => {
    // 1. Solar energy fluctuation (solar output shifts up/down slightly)
    const solarValEl = document.getElementById('telemetry-solar-percent');
    const solarBar = document.getElementById('bar-solar');
    let currentSolar = parseFloat(solarValEl.textContent);
    let deltaSolar = (Math.random() - 0.5) * 4; // Shift up/down by 2%
    let newSolar = Math.min(100, Math.max(45, Math.round(currentSolar + deltaSolar)));
    solarValEl.textContent = newSolar + '%';
    solarBar.style.width = newSolar + '%';

    // 2. Water level consumption (slowly drops, representing water usage)
    const waterValEl = document.getElementById('telemetry-water-percent');
    const waterBar = document.getElementById('bar-water');
    let currentWater = parseFloat(waterValEl.textContent);
    let deltaWater = (Math.random() - 0.6) * 2; // Bias slightly downwards
    let newWater = Math.min(100, Math.max(10, Math.round(currentWater + deltaWater)));
    // Auto replenishment simulation if it gets too low
    if (newWater < 25) newWater = 95; 
    waterValEl.textContent = newWater + '%';
    waterBar.style.width = newWater + '%';

    // 3. Update building metrics attributes dynamically
    const gpBuilding = document.getElementById('building-panchayat');
    const solarGenKw = ((newSolar / 100) * 15).toFixed(1);
    gpBuilding.setAttribute('data-metric', `Solar: ${solarGenKw} kW (Generating) | Meeting Status: Open`);

    const waterBuilding = document.getElementById('building-water');
    const waterLitres = Math.round((newWater / 100) * 50000);
    waterBuilding.setAttribute('data-metric', `Water Level: ${newWater}% (${waterLitres.toLocaleString()}L) | Quality: PH 7.2 (Safe)`);
    
  }, 3000);
}

function stopTelemetrySim() {
  if (telemetryInterval) {
    clearInterval(telemetryInterval);
    telemetryInterval = null;
  }
}

// ================= MOBILE NAVIGATION & ANCHOR SCROLLS =================
function navigateToSection(id) {
  // If in Smart Mode, deactivate it to view standard sections
  if (document.body.classList.contains('smart-mode')) {
    document.body.classList.remove('smart-mode');
    const btn = document.getElementById('smart-mode-toggle');
    if (btn) {
      btn.innerHTML = '🚀 <span id="mode-text" data-i18n="smart-mode-btn">स्मार्ट विलेज (डैशबोर्ड)</span>';
      btn.style.background = '';
    }
    applyLanguage();
    stopTelemetrySim();
  }

  logTelemetry(
    'NAVIGATION_CLICK',
    id,
    `Navigated to: ${id}`,
    `User clicked navigation button to go to section: ${id}`
  );

  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  updateBottomNavActive(id);
}

function toggleSmartModeFromNav() {
  document.body.classList.toggle('smart-mode');
  const isSmart = document.body.classList.contains('smart-mode');
  const btn = document.getElementById('smart-mode-toggle');
  
  document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
  
  logTelemetry(
    'SMART_MODE_TOGGLE',
    isSmart ? 'SMART_VILLAGE' : 'CITIZEN_PORTAL',
    `Mode changed via nav: ${isSmart ? 'Smart' : 'Citizen'}`,
    `User toggled site mode from bottom navigation to ${isSmart ? 'Smart Village Dashboard' : 'Citizen Portal Mode'}`
  );

  if (isSmart) {
    const smartNav = document.getElementById('mobile-nav-smart');
    if (smartNav) smartNav.classList.add('active');
    if (btn) {
      btn.innerHTML = '🌾 <span>नागरिक पोर्टल (Citizen Portal)</span>';
      btn.style.background = 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)';
    }
    startTelemetrySim();
    if (isTtsEnabled) speakText("स्मार्ट विलेज लाइव टेलीमेट्री और डिजिटल ट्विन मोड सक्रिय हो गया है।");
  } else {
    if (btn) {
      btn.innerHTML = '🚀 <span id="mode-text" data-i18n="smart-mode-btn">स्मार्ट विलेज (डैशबोर्ड)</span>';
      btn.style.background = '';
    }
    applyLanguage();
    stopTelemetrySim();
    const homeNav = document.getElementById('mobile-nav-home');
    if (homeNav) homeNav.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateBottomNavActive(sectionId) {
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.remove('active'));
  
  const navHome = document.getElementById('mobile-nav-home');
  const navServices = document.getElementById('mobile-nav-services');
  const navInst = document.getElementById('mobile-nav-inst');
  
  if (sectionId === 'hero-section' && navHome) {
    navHome.classList.add('active');
  } else if (sectionId === 'quick-services-section' && navServices) {
    navServices.classList.add('active');
  } else if (sectionId === 'institutions-section' && navInst) {
    navInst.classList.add('active');
  }
}

// Scroll listener to update active bottom nav based on scroll position
window.addEventListener('scroll', () => {
  if (document.body.classList.contains('smart-mode') || window.innerWidth > 768) return;
  
  const heroSec = document.getElementById('hero-section');
  const serviceSec = document.getElementById('quick-services-section');
  const instSec = document.getElementById('institutions-section');
  if (!heroSec || !serviceSec || !instSec) return;

  const heroPos = heroSec.getBoundingClientRect();
  const servicePos = serviceSec.getBoundingClientRect();
  const instPos = instSec.getBoundingClientRect();

  if (instPos.top < window.innerHeight / 2) {
    updateBottomNavActive('institutions-section');
  } else if (servicePos.top < window.innerHeight / 2) {
    updateBottomNavActive('quick-services-section');
  } else {
    updateBottomNavActive('hero-section');
  }
});


// ================= VILLAGER ACCOUNT CENTER LOGIC =================
function switchAccountTab(tab) {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const loginBtn = document.getElementById('tab-login-btn');
  const registerBtn = document.getElementById('tab-register-btn');
  
  document.getElementById('auth-error-msg').style.display = 'none';

  if (tab === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    loginBtn.classList.remove('active');
    registerBtn.classList.add('active');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();
  const aadhaar = document.getElementById('reg-aadhaar').value.trim();
  const ward = document.getElementById('reg-ward').value;
  const pin = document.getElementById('reg-pin').value;
  const errorEl = document.getElementById('auth-error-msg');

  // Enforce Indian Phone Starts with 6,7,8,9
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ मोबाइल नंबर 6, 7, 8, या 9 से शुरू होना चाहिए और 10 अंकों का होना चाहिए।" : 
      "❌ Mobile number must start with 6, 7, 8, or 9 and be exactly 10 digits.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Whitelist verification from parsed CSV list
  const approvedMatch = approvedVillagers.find(v => v.Phone === phone);
  if (!approvedMatch) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ यह मोबाइल नंबर ग्राम पंचायत की मतदाता सूची / डाटाबेस में दर्ज नहीं है। केवल ढाकचा के नागरिक ही पंजीकरण कर सकते हैं।" : 
      "❌ This mobile number is not registered in the Gram Panchayat voter registry. Only actual residents of Dhakcha can register.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Validate Aadhaar (12 digits)
  if (aadhaar.length !== 12 || isNaN(aadhaar)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ आधार नंबर ठीक 12 अंकों का होना चाहिए।" : 
      "❌ Aadhaar number must be exactly 12 digits.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Validate PIN (4 digits)
  if (pin.length !== 4 || isNaN(pin)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ सुरक्षा पिन 4 अंकों की संख्या होनी चाहिए।" : 
      "❌ Security PIN must be a 4-digit number.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  const villagers = JSON.parse(localStorage.getItem('dhakcha_villagers') || '[]');
  
  // Check duplicates
  const userExists = villagers.some(v => v.phone === phone || v.aadhaar === aadhaar);
  if (userExists) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ यह मोबाइल नंबर या आधार पहले से ही पंजीकृत है।" : 
      "❌ This mobile number or Aadhaar is already registered.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Save new Villager Account
  const newVillager = { name, phone, aadhaar, ward, pin };
  villagers.push(newVillager);
  localStorage.setItem('dhakcha_villagers', JSON.stringify(villagers));
  
  // Set Active Session
  localStorage.setItem('dhakcha_active_user', JSON.stringify(newVillager));
  
  logTelemetry(
    'USER_REGISTER',
    phone,
    `Name: ${name} | Ward: ${ward} | Aadhaar: ${aadhaar}`,
    `User ${name} registered a new villager profile for Ward ${ward}`
  );

  errorEl.style.display = 'none';
  document.getElementById('register-form').reset();
  
  // Synchronize Interface
  checkActiveSession();
  closeModal('account-modal');
  
  const welcomeMsg = currentLanguage === 'hi' ? 
    `🎉 पंजीकरण सफल! स्वागत है, ${name} (वार्ड ${ward})।` : 
    `🎉 Registration Successful! Welcome, ${name} (Ward ${ward}).`;
  alert(welcomeMsg);
}

function handleLogin(e) {
  e.preventDefault();
  const loginCredential = document.getElementById('login-phone').value.trim();
  const pin = document.getElementById('login-pin').value;
  const errorEl = document.getElementById('auth-error-msg');

  const villagers = JSON.parse(localStorage.getItem('dhakcha_villagers') || '[]');
  
  // Find matching user by Phone OR Aadhaar
  const villager = villagers.find(v => (v.phone === loginCredential || v.aadhaar === loginCredential) && v.pin === pin);
  
  if (!villager) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ क्रेडेंशियल या सुरक्षा पिन गलत है। कृपया पुनः प्रयास करें।" : 
      "❌ Invalid credentials or Security PIN. Please try again.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Set Active Session
  localStorage.setItem('dhakcha_active_user', JSON.stringify(villager));
  
  logTelemetry(
    'USER_LOGIN',
    villager.phone,
    `Name: ${villager.name} | Ward: ${villager.ward}`,
    `User ${villager.name} logged into the portal`
  );

  errorEl.style.display = 'none';
  document.getElementById('login-form').reset();
  
  // Synchronize Interface
  checkActiveSession();
  closeModal('account-modal');

  const greeting = currentLanguage === 'hi' ? 
    `👋 स्वागत है, ${villager.name}!` : 
    `👋 Welcome back, ${villager.name}!`;
  alert(greeting);
}

function handleLogout() {
  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  const userName = activeUser ? activeUser.name : 'Unknown';
  const userPhone = activeUser ? activeUser.phone : 'N/A';

  localStorage.removeItem('dhakcha_active_user');
  checkActiveSession();
  closeModal('account-modal');
  
  logTelemetry(
    'USER_LOGOUT',
    userPhone,
    `Name: ${userName}`,
    `User ${userName} logged out of the portal`
  );

  const bye = currentLanguage === 'hi' ? 
    "👋 आप खाते से बाहर आ चुके हैं।" : 
    "👋 You have successfully logged out.";
  alert(bye);
}

function checkActiveSession() {
  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  
  const unauthView = document.getElementById('account-unauth-view');
  const authView = document.getElementById('account-auth-view');
  const headerBtnText = document.getElementById('account-btn-text');
  const mobileLabel = document.getElementById('mobile-account-label');

  if (activeUser) {
    // User is logged in
    unauthView.style.display = 'none';
    authView.style.display = 'block';
    
    // Update labels
    headerBtnText.textContent = activeUser.name;
    if (mobileLabel) {
      mobileLabel.textContent = currentLanguage === 'hi' ? 'प्रोफाइल' : 'Profile';
    }

    renderUserProfile(activeUser);
  } else {
    // User is logged out
    unauthView.style.display = 'block';
    authView.style.display = 'none';
    
    // Switch to Login Tab by default
    switchAccountTab('login');
    
    // Reset labels
    headerBtnText.textContent = currentLanguage === 'hi' ? 'लॉगिन / पंजीकरण' : 'Login / Register';
    if (mobileLabel) {
      mobileLabel.textContent = currentLanguage === 'hi' ? 'खाता' : 'Account';
    }
  }

  // Trigger contacts unlock checks on active detail pages
  const activeDetailModal = document.querySelector('[id$="-detail-modal"]');
  if (activeDetailModal) {
    const category = activeDetailModal.id.replace('-detail-modal', '');
    checkGrievanceContactsUnlock(category);
  }
}

function renderUserProfile(user) {
  document.getElementById('user-profile-name').textContent = user.name;
  
  const metaText = currentLanguage === 'hi' ? 
    `वार्ड संख्या: ${user.ward} | ढाकचा ग्राम पंचायत, पलामू` : 
    `Ward Number: ${user.ward} | Dhakcha Panchayat, Palamu`;
  document.getElementById('user-profile-meta').textContent = metaText;
  
  // Mask Aadhaar for safety: XXXX XXXX 1234
  const maskedAadhaar = `XXXX XXXX ${user.aadhaar.slice(8, 12)}`;
  document.getElementById('user-profile-aadhaar').textContent = maskedAadhaar;
  document.getElementById('user-profile-phone').textContent = user.phone;

  // Retrieve complaints filed by this specific villager
  const complaintsList = document.getElementById('user-complaints-list');
  complaintsList.innerHTML = '';

  const complaints = JSON.parse(localStorage.getItem('dhakcha_complaints') || '[]');
  const userComplaints = complaints.filter(c => c.phone === user.phone);

  if (userComplaints.length > 0) {
    userComplaints.forEach(c => {
      const item = document.createElement('div');
      item.style.background = 'rgba(var(--primary-rgb), 0.04)';
      item.style.padding = '12px 14px';
      item.style.borderRadius = '8px';
      item.style.border = '1px solid var(--card-border)';
      item.style.marginBottom = '8px';
      item.style.display = 'flex';
      item.style.flexDirection = 'column';
      item.style.gap = '8px';
      
      const stage = c.stage || 1;
      
      // Define 6 stages
      const stages = [
        { labelHi: 'जमा', labelEn: 'Submitted' },
        { labelHi: 'समीक्षा', labelEn: 'In Review' },
        { labelHi: 'स्वीकृत', labelEn: 'Approved' },
        { labelHi: 'नियुक्त', labelEn: 'Assigned' },
        { labelHi: 'अग्रेषित', labelEn: 'Escalated' },
        { labelHi: 'बंद/निवारित', labelEn: 'Closed' }
      ];

      // Draw steps
      let stepsHtml = `<div style="display:flex; justify-content:space-between; margin-top:8px; font-size:10px; color:var(--text-muted); border-top:1px dashed var(--card-border); padding-top:8px;">`;
      stages.forEach((st, idx) => {
        const stepNum = idx + 1;
        let color = '#ccc';
        let weight = 'normal';
        let dot = '○';
        
        if (stepNum < stage) {
          color = 'var(--success)';
          dot = '●';
        } else if (stepNum === stage) {
          color = 'var(--primary)';
          weight = 'bold';
          dot = '●';
        }
        
        const label = currentLanguage === 'hi' ? st.labelHi : st.labelEn;
        stepsHtml += `<span style="color:${color}; font-weight:${weight}; text-align:center;">${dot}<br>${label}</span>`;
      });
      stepsHtml += `</div>`;

      // Officer contacts
      const unlockedContacts = getTieredContact(c.category, stage);
      let contactsHtml = '';
      
      if (unlockedContacts && unlockedContacts.length > 0) {
        contactsHtml = `<div style="margin-top:10px; display:flex; flex-direction:column; gap:8px;">`;
        unlockedContacts.forEach(contact => {
          contactsHtml += `
            <div style="padding:8px 12px; background:rgba(40,167,69,0.06); border-left:3px solid var(--success); border-radius:4px; font-size:13px; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <span style="font-size:10px; text-transform:uppercase; color:var(--text-muted); font-weight:700;">${contact.title} Contact Unlocked</span>
                <b style="display:block; color:var(--primary); margin-top:2px;">${contact.name}</b>
              </div>
              <a href="tel:${contact.phone}" class="btn-control" style="text-decoration:none; padding:4px 8px; font-size:12px; height:auto; justify-content:center; align-items:center; display:inline-flex;">📞 Call</a>
            </div>
          `;
        });
        contactsHtml += `</div>`;
      } else {
        contactsHtml = `
          <div style="margin-top:10px; padding:8px 12px; background:rgba(0,0,0,0.02); border-left:3px solid #ccc; border-radius:4px; font-size:12px; color:var(--text-muted);">
            🔒 <i>अधिकारी संपर्क समीक्षा/स्वीकृति के बाद अनलॉक होंगे। (Contacts will unlock after review/approval)</i>
          </div>
        `;
      }

      // Simulated Admin Controls to advance stage for demonstration
      let adminControlsHtml = `
        <div style="margin-top:12px; padding:8px; border-top:1px dashed var(--card-border); display:flex; align-items:center; gap:8px; font-size:12px; justify-content:flex-end; background: rgba(0,0,0,0.01);">
          <span style="color:var(--text-muted);">⚙️ Demo Stage Control:</span>
          <select class="form-control" style="width:auto; padding:2px; font-size:11px; height:auto; margin:0;" onchange="updateComplaintStage('${c.ticketNo}', this.value)">
            <option value="1" ${stage === 1 ? 'selected' : ''}>1. Submitted</option>
            <option value="2" ${stage === 2 ? 'selected' : ''}>2. Review</option>
            <option value="3" ${stage === 3 ? 'selected' : ''}>3. Approved (Local)</option>
            <option value="4" ${stage === 4 ? 'selected' : ''}>4. Assigned</option>
            <option value="5" ${stage === 5 ? 'selected' : ''}>5. Escalated (Block)</option>
            <option value="6" ${stage === 6 ? 'selected' : ''}>6. Closed (District)</option>
          </select>
        </div>
      `;
      
      const destText = c.destination === 'direct-to-admin' ? 
        (currentLanguage === 'hi' ? 'मुख्य व्यवस्थापक' : 'Direct to Admin') : 
        (currentLanguage === 'hi' ? 'संबंधित अधिकारी' : 'Respective Officer');

      item.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:5px;">
          <div>
            <b>${c.ticketNo}</b> - <span style="font-size:13px; color:var(--text-muted);">${c.type}</span>
            <span style="display:block; font-size:11px; color:var(--text-muted);">${c.date} | गंतव्य: ${destText}</span>
          </div>
          <span class="status-badge ${stage >= 3 ? 'completed' : 'ongoing'}">${c.status}</span>
        </div>
        ${stepsHtml}
        ${contactsHtml}
        ${adminControlsHtml}
      `;
      complaintsList.appendChild(item);
    });
  } else {
    const span = document.createElement('span');
    span.style.color = 'var(--text-muted)';
    span.textContent = currentLanguage === 'hi' ? 'कोई शिकायत दर्ज नहीं है।' : 'No complaints filed yet.';
    complaintsList.appendChild(span);
  }

  // Update dynamic administrative analytics
  const totalGrievances = userComplaints.length;
  const resolvedGrievances = userComplaints.filter(c => (c.stage || 1) >= 6).length;
  const resolutionRate = totalGrievances > 0 ? Math.round((resolvedGrievances / totalGrievances) * 100) : 100;
  
  const totalGrievancesEl = document.getElementById('analytics-total-complaints');
  const resolutionRateEl = document.getElementById('analytics-resolution-rate');
  const progressFillEl = document.getElementById('analytics-progress-fill');
  
  if (totalGrievancesEl) totalGrievancesEl.textContent = totalGrievances;
  if (resolutionRateEl) resolutionRateEl.textContent = `${resolutionRate}%`;
  if (progressFillEl) {
    progressFillEl.style.width = `${resolutionRate}%`;
    progressFillEl.style.backgroundColor = resolutionRate === 100 ? 'var(--success)' : 'var(--secondary)';
  }
}

// Initial Session checks on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  checkActiveSession();
  loadApprovedVillagers();
  initCollapsibleHeader();
  fetchGuestInfo().then(() => {
    logTelemetry('PAGE_LOAD', window.location.pathname, 'Agent: ' + navigator.userAgent, 'User loaded Dhakcha Gram Panchayat portal');
    initAttentionTracking();
  });
});

// CSV Whitelist loader and parser variables
let approvedVillagers = [];

function loadApprovedVillagers() {
  fetch('./approved_villagers.csv')
    .then(response => response.text())
    .then(text => {
      approvedVillagers = parseCSV(text);
      console.log('[CSV Database] Loaded approved villagers:', approvedVillagers.length);
    })
    .catch(err => {
      console.error('[CSV Database] Failed to load approved villagers list:', err);
    });
}

function parseCSV(text) {
  const lines = text.split('\n');
  const result = [];
  if (lines.length === 0) return result;
  
  const headers = lines[0].split(',');

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const obj = {};
    const currentline = lines[i].split(',');

    for (let j = 0; j < headers.length; j++) {
      if (currentline[j]) {
        obj[headers[j].trim()] = currentline[j].trim();
      }
    }
    result.push(obj);
  }
  return result;
}

// ================= TELEMETRY LOGGER HELPERS & GEOLOCATION =================

let guestIp = 'Resolving...';
let guestLocation = 'Resolving...';

async function fetchGuestInfo() {
  const cached = sessionStorage.getItem('dhakcha_guest_info');
  if (cached) {
    try {
      const data = JSON.parse(cached);
      guestIp = data.ip || 'Resolving...';
      guestLocation = data.location || 'Resolving...';
      return;
    } catch(e) {}
  }
  
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (res.ok) {
      const data = await res.json();
      guestIp = data.ip || 'Unknown';
      guestLocation = `${data.city || ''}, ${data.region || ''}, ${data.country_name || ''}`.trim().replace(/^, |, $/, '') || 'Unknown';
      sessionStorage.setItem('dhakcha_guest_info', JSON.stringify({ ip: guestIp, location: guestLocation }));
      return;
    }
  } catch (err) {
    console.log('[Telemetry IP Resolving] ipapi.co failed, trying ipify fallback...', err);
  }

  try {
    const res = await fetch('https://api.ipify.org?format=json');
    if (res.ok) {
      const data = await res.json();
      guestIp = data.ip || 'Unknown';
      guestLocation = 'Dhakcha (IP Lookup)';
      sessionStorage.setItem('dhakcha_guest_info', JSON.stringify({ ip: guestIp, location: guestLocation }));
      return;
    }
  } catch (err) {
    console.warn('[Telemetry IP Resolving] Fallbacks failed (offline):', err);
  }

  if (guestIp === 'Resolving...') {
    guestIp = 'Local/Offline';
    guestLocation = 'Dhakcha (Offline)';
  }
}

function logTelemetry(eventType, target, details, summary) {
  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  let userSession = 'Guest';
  
  if (activeUser) {
    userSession = `${activeUser.name} (${activeUser.phone})`;
  } else {
    userSession = `Guest (IP: ${guestIp}, Loc: ${guestLocation})`;
  }
  
  const payload = {
    user: userSession,
    eventType: eventType || 'UNKNOWN',
    target: target || 'N/A',
    details: details || '',
    summary: summary || ''
  };

  console.log('[Telemetry Local Log]', payload);

  const logUrl = window.location.origin.includes('8080') ? 'http://localhost:8082/log' : '/log';

  fetch(logUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) console.warn('[Telemetry Server] Failed to save log row');
  })
  .catch(err => {
    console.error('[Telemetry Server] Error connecting to log endpoint:', err);
  });
}

// ================= SECTION ATTENTION FOCUS MONITOR =================

let activeSectionId = null;
let sectionEntryTime = 0;

function initAttentionTracking() {
  const sections = [
    document.getElementById('hero-section'),
    document.getElementById('quick-services-section'),
    document.getElementById('institutions-section'),
    document.getElementById('transparency-section'),
    document.getElementById('smart-village-section')
  ].filter(el => el !== null);

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3 // Section is active when 30% visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        logActiveSectionAttention();
        activeSectionId = entry.target.id;
        sectionEntryTime = Date.now();
      } else if (activeSectionId === entry.target.id) {
        logActiveSectionAttention();
        activeSectionId = null;
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  window.addEventListener('beforeunload', logActiveSectionAttention);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      logActiveSectionAttention();
    } else {
      sectionEntryTime = Date.now();
    }
  });
}

function logActiveSectionAttention() {
  if (activeSectionId && sectionEntryTime > 0) {
    const durationMs = Date.now() - sectionEntryTime;
    const durationSeconds = Math.round(durationMs / 1000);
    
    // Only log if user spent at least 2 seconds (filters out quick scrolling)
    if (durationSeconds >= 2) {
      logTelemetry(
        'ATTENTION_FOCUS',
        activeSectionId,
        `Duration: ${durationSeconds}s`,
        `User spent ${durationSeconds} seconds focused reading section: ${activeSectionId.replace('-section', '').replace('-', ' ')}`
      );
    }
    sectionEntryTime = 0;
  }
}

// ================= PROFILE EDIT TABS & SUBMISSIONS =================

function toggleEditProfileForm() {
  const form = document.getElementById('profile-edit-form');
  const btn = document.getElementById('edit-profile-toggle-btn');
  const errorEl = document.getElementById('edit-error-msg');
  
  if (form.style.display === 'none') {
    const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
    if (!activeUser) return;

    document.getElementById('edit-name').value = activeUser.name;
    document.getElementById('edit-phone').value = activeUser.phone;
    document.getElementById('edit-aadhaar').value = activeUser.aadhaar;
    document.getElementById('edit-ward').value = activeUser.ward;
    document.getElementById('edit-pin').value = activeUser.pin;
    
    form.style.display = 'block';
    btn.textContent = '✕ बंद करें (Cancel)';
    btn.style.backgroundColor = 'var(--text-muted)';
  } else {
    form.style.display = 'none';
    errorEl.style.display = 'none';
    btn.textContent = '✏️ प्रोफाइल बदलें (Edit Profile)';
    btn.style.backgroundColor = 'var(--primary)';
  }
}

function handleProfileEditSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('edit-name').value.trim();
  const phone = document.getElementById('edit-phone').value.trim();
  const aadhaar = document.getElementById('edit-aadhaar').value.trim();
  const ward = document.getElementById('edit-ward').value;
  const pin = document.getElementById('edit-pin').value;
  const errorEl = document.getElementById('edit-error-msg');

  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  if (!activeUser) return;

  // Enforce Indian Phone
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ मोबाइल नंबर 6, 7, 8, या 9 से शुरू होना चाहिए और 10 अंकों का होना चाहिए।" : 
      "❌ Mobile number must start with 6, 7, 8, or 9 and be exactly 10 digits.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Whitelist verification
  const approvedMatch = approvedVillagers.find(v => v.Phone === phone);
  if (!approvedMatch) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ यह मोबाइल नंबर ग्राम पंचायत की मतदाता सूची में दर्ज नहीं है। केवल ढाकचा के नागरिक ही पंजीकरण कर सकते हैं।" : 
      "❌ This mobile number is not in the Gram Panchayat voter registry. Only actual residents of Dhakcha can update profiles.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Validate Aadhaar
  if (aadhaar.length !== 12 || isNaN(aadhaar)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ आधार नंबर ठीक 12 अंकों का होना चाहिए।" : 
      "❌ Aadhaar number must be exactly 12 digits.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Validate PIN
  if (pin.length !== 4 || isNaN(pin)) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ सुरक्षा पिन 4 अंकों की संख्या होनी चाहिए।" : 
      "❌ Security PIN must be a 4-digit number.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  const villagers = JSON.parse(localStorage.getItem('dhakcha_villagers') || '[]');
  
  // Check duplicates for OTHER users
  const duplicateExists = villagers.some(v => 
    (v.phone === phone && activeUser.phone !== v.phone) || 
    (v.aadhaar === aadhaar && activeUser.aadhaar !== v.aadhaar)
  );

  if (duplicateExists) {
    const errorMsg = currentLanguage === 'hi' ? 
      "❌ यह मोबाइल नंबर या आधार पहले से ही किसी अन्य नागरिक द्वारा उपयोग किया जा रहा है।" : 
      "❌ This mobile number or Aadhaar is already registered by another citizen.";
    errorEl.innerHTML = errorMsg;
    errorEl.style.display = 'block';
    return;
  }

  // Find and update index
  const userIdx = villagers.findIndex(v => v.phone === activeUser.phone || v.aadhaar === activeUser.aadhaar);
  
  const oldDetails = `Name: ${activeUser.name}, Phone: ${activeUser.phone}, Aadhaar: ${activeUser.aadhaar}, Ward: ${activeUser.ward}`;
  const newDetails = `Name: ${name}, Phone: ${phone}, Aadhaar: ${aadhaar}, Ward: ${ward}`;

  const updatedUser = { name, phone, aadhaar, ward, pin };
  
  if (userIdx !== -1) {
    villagers[userIdx] = updatedUser;
  } else {
    villagers.push(updatedUser);
  }
  
  localStorage.setItem('dhakcha_villagers', JSON.stringify(villagers));
  localStorage.setItem('dhakcha_active_user', JSON.stringify(updatedUser));
  
  logTelemetry(
    'PROFILE_EDIT',
    phone,
    `Before: [${oldDetails}] | After: [${newDetails}]`,
    `User ${activeUser.name} updated profile details. Changes: Name -> ${name}, Ward -> ${ward}, Phone -> ${phone}`
  );

  errorEl.style.display = 'none';
  toggleEditProfileForm();
  checkActiveSession();

  const successMsg = currentLanguage === 'hi' ? 
    "🎉 प्रोफाइल सफलतापूर्वक अपडेट हो गया!" : 
    "🎉 Profile updated successfully!";
  alert(successMsg);
}

function openMoreSchemes() {
  closeModal('schemes-modal');
  openModal('more-schemes-modal');
}

// ================= VILLAGE INSTITUTION PILLAR WORKFLOWS =================

function openPillarDetail(category) {
  const baseModalId = category === 'panchayat' ? 'panchayat-office-modal' : 
                      (category === 'csc' ? 'csc-hub-modal' : `${category}-modal`);
  closeModal(baseModalId);
  
  const files = {
    panchayat: 'Gram Panchayat Office.html',
    csc: 'CSC Center.html',
    school: 'Govt School.html',
    anganwadi: 'Anganwadi Center.html',
    ration: 'Ration Shop.html',
    cultural: 'Culture & Heritage.html'
  };
  
  const targetFile = files[category];
  if (targetFile) {
    window.location.href = targetFile;
  }
}

function getOfficerContact(category) {
  const officers = {
    panchayat: { name: 'श्री संतोष कुमार (Panchayat Secretary)', phone: '9988776654' },
    csc: { name: 'श्री राहुल सिंह (CSC Operator)', phone: '9988776653' },
    school: { name: 'श्रीमती शांति देवी (Headmistress)', phone: '9988776652' },
    anganwadi: { name: 'श्रीमती अनीता देवी (Anganwadi Supervisor)', phone: '9988776651' },
    ration: { name: 'श्री भुवनेश्वर महतो (Ration Dealer)', phone: '9988776650' },
    cultural: { name: 'श्री अमित कुमार (Ward Member/Temple Head)', phone: '9988776649' }
  };
  return officers[category] || null;
}

function switchPillarTab(category, tabName) {
  const modal = document.getElementById(`${category}-detail-modal`);
  if (!modal) return;

  // Update button active state
  const buttons = modal.querySelectorAll('.tab-nav .tab-btn');
  buttons.forEach(btn => {
    const onclickStr = btn.getAttribute('onclick');
    if (onclickStr && onclickStr.includes(`'${tabName}'`)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Toggle tab panels
  const panels = modal.querySelectorAll('.tab-panel');
  panels.forEach(panel => {
    if (panel.id === `${category}-panel-${tabName}`) {
      panel.style.display = 'block';
    } else {
      panel.style.display = 'none';
    }
  });

  logTelemetry('PILLAR_TAB_SWITCH', category, `Tab: ${tabName}`, `User switched to tab ${tabName} in ${category} modal`);
}

function trackCertificateStatus() {
  const appId = document.getElementById('panchayat-tracker-id').value.trim();
  const resultDiv = document.getElementById('panchayat-tracker-result');
  if (!appId) {
    resultDiv.innerHTML = currentLanguage === 'hi' ? '⚠️ कृपया एक वैध आवेदन संख्या दर्ज करें।' : '⚠️ Please enter a valid application ID.';
    resultDiv.style.display = 'block';
    return;
  }

  // Predefined states for tracking
  const statuses = [
    { name: 'Draft / ड्राफ्ट', step: 1, desc: 'Application saved locally.' },
    { name: 'Submitted / जमा किया गया', step: 2, desc: 'Submitted on Jharsewa portal.' },
    { name: 'Under Verification / सत्यापन के अधीन', step: 3, desc: 'Panchayat Secretary Santosh Kumar is verifying land records.' },
    { name: 'Approved / स्वीकृत', step: 4, desc: 'BDO block approval completed.' },
    { name: 'Ready / तैयार', step: 5, desc: 'Certificate is signed and ready for download!' }
  ];

  // Pick state deterministically from appId hash
  let sum = 0;
  for (let i = 0; i < appId.length; i++) sum += appId.charCodeAt(i);
  const statusIdx = sum % statuses.length;
  const currentStatus = statuses[statusIdx];

  let progressHtml = `<div style="margin-top:10px; display:flex; justify-content:space-between; font-size:11px; margin-bottom:8px;">`;
  for (let i = 1; i <= 5; i++) {
    const activeColor = i <= currentStatus.step ? 'var(--secondary)' : '#ddd';
    progressHtml += `<span style="font-weight:700; color:${activeColor}">● Step ${i}</span>`;
  }
  progressHtml += `</div>`;

  let html = '';
  if (currentLanguage === 'hi') {
    html = `📋 <b>आवेदन प्रगति रिपोर्ट (${appId}):</b><br>` +
           `• स्थिति: <span class="status-badge ongoing" style="background-color:var(--secondary); color:white; font-size:12px;">${currentStatus.name}</span><br>` +
           `• विवरण: ${currentStatus.desc}<br>` +
           progressHtml;
  } else {
    html = `📋 <b>Application Progress Report (${appId}):</b><br>` +
           `• Status: <span class="status-badge ongoing" style="background-color:var(--secondary); color:white; font-size:12px;">${currentStatus.name}</span><br>` +
           `• Description: ${currentStatus.desc}<br>` +
           progressHtml;
  }

  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';

  logTelemetry('CERTIFICATE_TRACKING', appId, `Status: ${currentStatus.name}`, `Citizen tracked application ${appId} status: ${currentStatus.name}`);
}

function handleCscDetailBooking(e) {
  e.preventDefault();
  const contact = document.getElementById('csc-book-aadhaar').value.trim();
  const service = document.getElementById('csc-book-service').value;
  const successDiv = document.getElementById('csc-booking-success');

  const bookingId = 'CSC-BOOK-' + Math.floor(100 + Math.random() * 900);
  const timeSlots = ["10:30 AM", "11:30 AM", "02:00 PM", "03:00 PM"];
  const selectedSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];

  const bookings = JSON.parse(localStorage.getItem('dhakcha_csc_bookings') || '[]');
  bookings.push({ bookingId, contact, service, slot: selectedSlot, date: 'कल (Tomorrow)' });
  localStorage.setItem('dhakcha_csc_bookings', JSON.stringify(bookings));

  logTelemetry(
    'CSC_APPOINTMENT_BOOKING',
    bookingId,
    `Service: ${service} | Contact: ${contact} | Slot: ${selectedSlot}`,
    `User booked CSC appointment for '${service}' service at ${selectedSlot}. Token ID: ${bookingId}`
  );

  let html = '';
  if (currentLanguage === 'hi') {
    html = `✅ <b>अपॉइंटमेंट आरक्षित हो गया है!</b><br>` +
           `• टोकन नंबर: <b>${bookingId}</b><br>` +
           `• समय: कल <b>${selectedSlot}</b><br>` +
           `• संचालक: राहुल सिंह (मो: 9988776653)`;
  } else {
    html = `✅ <b>Appointment Booked Successfully!</b><br>` +
           `• Token ID: <b>${bookingId}</b><br>` +
           `• Time: Tomorrow <b>${selectedSlot}</b><br>` +
           `• Operator: Rahul Singh (9988776653)`;
  }

  successDiv.innerHTML = html;
  successDiv.style.display = 'block';
  const f = document.getElementById('csc-detail-booking-form');
  if (f) f.reset();
}

function checkSchoolScholarship() {
  const caste = document.getElementById('scholarship-caste').value;
  const grade = document.getElementById('scholarship-class').value;
  const income = parseInt(document.getElementById('scholarship-income').value) || 0;
  const resultDiv = document.getElementById('scholarship-result');

  let eligible = false;
  let schemeNameHi = '';
  let schemeNameEn = '';
  let amount = 0;

  if (caste === 'sc' || caste === 'st') {
    eligible = true;
    schemeNameHi = 'मुख्यमंत्री विशेष अनुसूचित जाति/जनजाति छात्रवृत्ति';
    schemeNameEn = 'Chief Minister Special SC/ST Scholarship';
    amount = grade === '1_5' ? 1500 : 2500;
  } else if ((caste === 'obc' || caste === 'minority') && income <= 150000) {
    eligible = true;
    schemeNameHi = 'झारखंड राज्य पिछड़ा वर्ग प्री-मैट्रिक छात्रवृत्ति';
    schemeNameEn = 'Jharkhand State OBC Pre-Matric Scholarship';
    amount = grade === '1_5' ? 1000 : 1800;
  } else if (caste === 'general' && income <= 100000) {
    eligible = true;
    schemeNameHi = 'EWS सामान्य वर्ग मेधावी विशेष सहायता';
    schemeNameEn = 'EWS Merit Special Grant';
    amount = 800;
  }

  let html = '';
  if (eligible) {
    if (currentLanguage === 'hi') {
      html = `🎉 <b>बधाई हो! आप छात्रवृत्ति के लिए पात्र हैं:</b><br>` +
             `• योजना: <b>${schemeNameHi}</b><br>` +
             `• छात्रवृत्ति राशि: <b>₹${amount} / वार्षिक</b> (डीबीटी द्वारा बैंक खाते में)<br>` +
             `• आवेदन हेतु आवश्यक दस्तावेज: आधार, बैंक पासबुक, आय प्रमाण पत्र, जाति प्रमाण पत्र।`;
    } else {
      html = `🎉 <b>Congratulations! You are eligible for Scholarship:</b><br>` +
             `• Scheme: <b>${schemeNameEn}</b><br>` +
             `• Scholarship Amount: <b>₹${amount} / Annually</b> (Direct DBT Transfer)<br>` +
             `• Required Documents: Aadhaar, Bank passbook, Income cert, Caste cert.`;
    }
  } else {
    if (currentLanguage === 'hi') {
      html = `ℹ️ <b>आप विशेष नकद छात्रवृत्ति के पात्र नहीं हैं।</b><br>` +
             `• हालांकि, आप 100% निशुल्क पाठ्यपुस्तक, स्कूल यूनिफॉर्म तथा पोषक मध्याह्न भोजन योजना के हकदार हैं।`;
    } else {
      html = `ℹ️ <b>You are not eligible for cash scholarship.</b><br>` +
             `• However, you are eligible for 100% free school books, uniforms, and daily Mid-day Meals.`;
    }
  }

  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';

  logTelemetry('SCHOLARSHIP_CHECK', caste, `Income: ${income} | Grade: ${grade} | Eligible: ${eligible}`, `Citizen checked scholarship eligibility. Status: ${eligible ? 'Eligible' : 'Ineligible'}`);
}

function checkAnganwadiVaccinations() {
  const age = parseInt(document.getElementById('vaccination-age').value) || 0;
  const resultDiv = document.getElementById('vaccination-result');

  const vaccines = [
    { name: 'BCG / HepB-1 / OPV-0', months: 0, desc: 'जन्म के समय (At Birth)' },
    { name: 'OPV-1 / Pentavalent-1 / Rotavirus-1 / IPV-1', months: 1.5, desc: 'डेढ़ महीने पर (6 Weeks)' },
    { name: 'OPV-2 / Pentavalent-2 / Rotavirus-2', months: 2.5, desc: 'ढाई महीने पर (10 Weeks)' },
    { name: 'OPV-3 / Pentavalent-3 / Rotavirus-3 / IPV-2', months: 3.5, desc: 'साढ़े तीन महीने पर (14 Weeks)' },
    { name: 'MR-1 / Vitamin A-1 / JE-1', months: 9, desc: 'नौ महीने पर (9 Months)' },
    { name: 'MR-2 / DPT Booster-1 / OPV Booster', months: 16, desc: '16 से 24 महीने पर (16-24 Months)' }
  ];

  let html = `<table class="ledger-table" style="font-size:12px; margin-top:8px;">` +
             `<thead><tr><th>टीका (Vaccine)</th><th>निर्धारित आयु</th><th>स्थिति (Status)</th></tr></thead><tbody>`;

  vaccines.forEach(v => {
    let statusText = '';
    let statusClass = '';
    
    if (age > v.months + 2) {
      statusText = currentLanguage === 'hi' ? '✅ पूर्ण (Completed)' : '✅ Completed';
      statusClass = 'background-color:rgba(40,167,69,0.1); color:#28a745;';
    } else if (age >= v.months - 0.5 && age <= v.months + 2) {
      statusText = currentLanguage === 'hi' ? '🚨 अभी लगवाएं (Missed/Due)' : '🚨 Missed/Due';
      statusClass = 'background-color:rgba(220,53,69,0.1); color:#dc3545; font-weight:700;';
    } else {
      statusText = currentLanguage === 'hi' ? '📅 आगामी (Upcoming)' : '📅 Upcoming';
      statusClass = 'background-color:rgba(0,123,255,0.1); color:#007bff;';
    }

    html += `<tr><td><b>${v.name}</b><br><small style="color:var(--text-muted);">${v.desc}</small></td>` +
            `<td>${v.months} M</td>` +
            `<td><span style="padding:2px 6px; border-radius:4px; font-size:11px; ${statusClass}">${statusText}</span></td></tr>`;
  });

  html += `</tbody></table>`;
  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';

  logTelemetry('VACCINATION_CHECK', `Age: ${age}`, 'Calculated vaccination calendar', `User queried vaccination schedule for child age: ${age} months`);
}

function calculateRationPillar() {
  const cardType = document.getElementById('ration-detail-card-type').value;
  const members = parseInt(document.getElementById('ration-detail-members').value) || 1;
  const resultDiv = document.getElementById('ration-detail-calc-result');

  logTelemetry(
    'RATION_CALCULATION_PILLAR',
    cardType,
    `Members: ${members}`,
    `User calculated PDS ration for ${members} members under ${cardType} card in details panel`
  );

  let html = '';
  if (cardType === 'ph') {
    const wheat = members * 2;
    const rice = members * 3;
    const cost = (wheat * 2) + (rice * 3);
    
    if (currentLanguage === 'hi') {
      html = `🌾 <b>मासिक राशन पात्रता विवरण (PH कार्ड):</b><br>` +
             `• सरकारी गेहूं: <b>${wheat} किलोग्राम</b> (₹2/kg)<br>` +
             `• सरकारी चावल: <b>${rice} किलोग्राम</b> (₹3/kg)<br>` +
             `• कुल खाद्यान्न: <b>${wheat + rice} किलोग्राम</b><br>` +
             `💰 <b>कुल देय राशि: ₹${cost}</b>`;
    } else {
      html = `🌾 <b>Monthly Ration Details (PH Card):</b><br>` +
             `• Subsidized Wheat: <b>${wheat} kg</b> (₹2/kg)<br>` +
             `• Subsidized Rice: <b>${rice} kg</b> (₹3/kg)<br>` +
             `• Total Grain Weight: <b>${wheat + rice} kg</b><br>` +
             `💰 <b>Total Amount Due: ₹${cost}</b>`;
    }
  } else {
    if (currentLanguage === 'hi') {
      html = `🌾 <b>मासिक राशन पात्रता विवरण (AAY अंत्योदय):</b><br>` +
             `• फ्लैट कोटा: <b>35 किलोग्राम प्रति परिवार</b><br>` +
             `• खाद्यान्न विवरण: 20kg चावल + 15kg गेहूं<br>` +
             `💰 <b>कुल देय राशि: ₹90</b>`;
    } else {
      html = `🌾 <b>Monthly Ration Details (AAY Antyodaya):</b><br>` +
             `• Flat Quota: <b>35 kg per family</b><br>` +
             `• Grain Breakup: 20kg Rice + 15kg Wheat<br>` +
             `💰 <b>Total Amount Due: ₹90</b>`;
    }
  }

  resultDiv.innerHTML = html;
  resultDiv.style.display = 'block';
}

function suggestCulturalEvent(e) {
  e.preventDefault();
  const title = document.getElementById('event-title').value.trim();
  const dateStr = document.getElementById('event-date').value;
  const desc = document.getElementById('event-desc').value.trim();
  const successDiv = document.getElementById('event-suggest-success');

  const eventId = 'EV-CULT-' + Math.floor(100 + Math.random() * 900);
  
  const suggestedEvents = JSON.parse(localStorage.getItem('dhakcha_suggested_events') || '[]');
  suggestedEvents.push({ eventId, title, date: dateStr, desc });
  localStorage.setItem('dhakcha_suggested_events', JSON.stringify(suggestedEvents));

  logTelemetry('CULTURAL_EVENT_PROPOSAL', eventId, `Title: ${title} | Date: ${dateStr}`, `Citizen proposed cultural event: ${title} on ${dateStr}. ID: ${eventId}`);

  let html = '';
  if (currentLanguage === 'hi') {
    html = `✅ <b>उत्सव प्रस्ताव सफलता पूर्वक जमा हो गया है!</b><br>` +
           `• प्रस्ताव आईडी: <b>${eventId}</b><br>` +
           `• ग्राम मुखिया/प्रधान जल्द ही इस आयोजन की समीक्षा करेंगे।`;
  } else {
    html = `✅ <b>Cultural Event Proposal Submitted!</b><br>` +
           `• Proposal ID: <b>${eventId}</b><br>` +
           `• Gram Pradhan/Mukhiya will review this proposal shortly.`;
  }

  successDiv.innerHTML = html;
  successDiv.style.display = 'block';
  document.getElementById('cultural-event-form').reset();
}

function askPillarChat(category, text) {
  const input = document.getElementById(`${category}-chat-input`);
  if (input) {
    input.value = text;
    sendPillarQuestion(category);
  }
}

function sendPillarQuestion(category) {
  const input = document.getElementById(`${category}-chat-input`);
  const messagesBox = document.getElementById(`${category}-chat-messages`);
  if (!input || !messagesBox) return;

  const query = input.value.trim();
  if (!query) return;

  // Append user message
  const userBubble = document.createElement('div');
  userBubble.className = 'mini-chat-bubble user';
  userBubble.textContent = query;
  messagesBox.appendChild(userBubble);
  input.value = '';

  // Scroll to bottom
  messagesBox.scrollTop = messagesBox.scrollHeight;

  // Intent databases
  const kb = {
    panchayat: [
      { keys: ['समय', 'hours', 'time'], hi: 'कार्यालय समय सोमवार से शनिवार सुबह 10:00 बजे से शाम 4:00 बजे तक है (रविवार अवकाश)।', en: 'Office hours are Mon-Sat from 10:00 AM to 4:00 PM (Sunday closed).' },
      { keys: ['प्रमाण पत्र', 'certificate', 'income', 'residence', 'आय', 'निवास'], hi: 'आवेदन के बाद सचिव से सत्यापन पर्ची लगवाएं। अनुमोदन के बाद 7 से 15 दिनों में प्रमाण पत्र तैयार होता है।', en: 'Apply online on Jharsewa, verify with Mukhiya/Secretary. Takes 7 to 15 days.' },
      { keys: ['ग्राम सभा', 'sabha', 'meeting', 'बैठक'], hi: 'अगली ग्राम सभा बैठक 30 जून 2026 को पूर्वाह्न 11:00 बजे पंचायत भवन में होगी।', en: 'Next Gram Sabha meeting is June 30, 2026, at 11:00 AM at Panchayat Bhavan.' }
    ],
    csc: [
      { keys: ['आधार', 'aadhaar', 'सुधार', 'fee', 'फीस'], hi: 'नया आधार निशुल्क है। बायोमेट्रिक सुधार का शुल्क ₹100 और जनसांख्यिकी (नाम/पता) सुधार ₹50 है।', en: 'New Aadhaar is free. Biometric correction is ₹100, demographic correction is ₹50.' },
      { keys: ['पेंशन', 'pension', 'दस्तावेज'], hi: 'वृद्धा/विधवा पेंशन के लिए आधार कार्ड, बैंक खाता, आयु प्रमाण पत्र और वार्ड सदस्य की अनुशंसा आवश्यक है।', en: 'For pension, you need Aadhaar card, bank passbook, age proof, and ward member recommendation.' },
      { keys: ['पैन', 'pan'], hi: 'नया पैन कार्ड सरकारी निर्धारित शुल्क ₹107 में प्रज्ञा केंद्र संचालक राहुल सिंह से बनवा सकते हैं।', en: 'New PAN Card can be made by Operator Rahul Singh for government fixed fee of ₹107.' }
    ],
    school: [
      { keys: ['भोजन', 'mdm', 'menu', 'अंडा'], hi: 'साप्ताहिक मेनू के अनुसार ताजा भोजन मिलता है। सोमवार और बुधवार को उबला अंडा या केला दिया जाता है।', en: 'Fresh food served daily. Mondays and Wednesdays include boiled eggs or bananas.' },
      { keys: ['छात्रवृत्ति', 'scholarship'], hi: 'विद्यालय में आधार और बैंक खाता संख्या जमा करें। राशि सीधे डीबीटी (DBT) के माध्यम से बैंक में जमा होती है।', en: 'Submit Aadhaar and bank details at school. Funds are disbursed directly via DBT.' },
      { keys: ['दाखिला', 'admission', 'प्रवेश'], hi: 'कक्षा 1 से 8 में दाखिला पूर्णतः निशुल्क है। माता-पिता का सहमति पत्र और बच्चे का आधार आवश्यक है।', en: 'Admission to classes 1-8 is free. Parent consent form and child Aadhaar are required.' }
    ],
    aganwadi: [
      { keys: ['पोषाहार', 'ration', 'राशन'], hi: 'पंजीकृत शिशुओं और माताओं को प्रत्येक बुधवार और शनिवार को सूखा पोषाहार राशन पैकेट वितरित किया जाता है।', en: 'Registered infants and mothers receive dry ration packets every Wednesday and Saturday.' },
      { keys: ['टीकाकरण', 'vaccination', 'टीका'], hi: 'प्रत्येक माह के पहले मंगलवार को एएनएम दीदी द्वारा केंद्र पर बच्चों का नियमित टीकाकरण किया जाता है।', en: 'Vaccination is conducted on the 1st Tuesday of every month by the ANM.' },
      { keys: ['गर्भवती', 'pregnancy', 'PMMVY'], hi: 'PMMVY योजना के अंतर्गत पहली बार गर्भवती होने पर पोषण सहायता के लिए ₹5000 की सहायता तीन किस्तों में मिलती है।', en: 'Under PMMVY, first-time pregnant mothers receive ₹5000 support in 3 DBT installments.' }
    ],
    ration: [
      { keys: ['शिकायत', 'dealer', 'डीलर'], hi: 'यदि डीलर कम तौलता है या अधिक पैसे लेता है, तो तुरंत शिकायत टैब में जाएँ और शिकायत दर्ज करें। BSO द्वारा कार्रवाई की जाएगी।', en: 'If the dealer short-weighs or overcharges, file a complaint in the Support tab. BSO will take action.' },
      { keys: ['कितना', 'rate', 'दर', 'wheat', 'rice'], hi: 'PH कार्ड पर प्रति सदस्य 5kg (3kg चावल @₹3, 2kg गेहूं @₹2) और AAY कार्ड पर फ्लैट 35kg प्रति परिवार मिलता है।', en: 'PH card gets 5kg per member (3kg rice @₹3, 2kg wheat @₹2). AAY card gets flat 35kg.' },
      { keys: ['समय', 'time', 'hours'], hi: 'दुकान मंगलवार से रविवार सुबह 9 से 1 और दोपहर 3 से 6 खुलती है (सोमवार बंद)।', en: 'Shop opens Tue-Sun 9-1 and 3-6 (Monday closed).' }
    ],
    cultural: [
      { keys: ['बुकिंग', 'hall', 'chopal', 'चौपाल'], hi: 'चौपाल बुकिंग हेतु वार्ड सदस्य अमित कुमार से अनुमति पत्र प्राप्त करें और ₹500 स्वच्छता शुल्क जमा करें।', en: 'For Chopal booking, get permission from Ward Member Amit Kumar and pay ₹500 cleaning fee.' },
      { keys: ['सोहराई', 'sohrai', 'चित्रकला'], hi: 'सोहराई फसलों और पशुओं का उत्सव है जिसमें प्राकृतिक मिट्टी के रंगों से घर की दीवारों पर चित्रकारी की जाती है।', en: 'Traditional wall painting done using natural soil colors after harvesting.' },
      { keys: ['करमा', 'karma'], hi: 'करमा भाई-बहन के प्रेम और प्रकृति पूजा का पावन पर्व है, जिसमें करम वृक्ष की डाल रोपकर नृत्य-पूजा की जाती है।', en: 'Karma is a festival celebrating sibling bonds and nature, featuring dance around the Karram branch.' }
    ]
  };

  // Match keyword
  let match = null;
  const list = kb[category] || [];
  const queryLower = query.toLowerCase();
  for (const item of list) {
    if (item.keys.some(k => queryLower.includes(k.toLowerCase()))) {
      match = item;
      break;
    }
  }

  let botReply = '';
  if (match) {
    botReply = currentLanguage === 'hi' ? match.hi : match.en;
  } else {
    botReply = currentLanguage === 'hi' ? 
      '🙏 क्षमा करें, मुझे इस श्रेणी के ऑफलाइन डाटाबेस में इस प्रश्न का उत्तर नहीं मिला। कृपया सरल शब्दों में लिखें।' : 
      '🙏 Sorry, I could not find an answer in the offline database for this category. Please try simple keywords.';
  }

  // Delay bot response slightly
  setTimeout(() => {
    const botBubble = document.createElement('div');
    botBubble.className = 'mini-chat-bubble bot';
    botBubble.textContent = botReply;
    messagesBox.appendChild(botBubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    
    if (isTtsEnabled) speakText(botReply);
  }, 500);

  logTelemetry('PILLAR_CHAT_QUERY', category, `Query: ${query}`, `User asked mini assistant: '${query}'`);
}

function getTieredContact(category, stage) {
  const directory = {
    panchayat: {
      l2: { name: 'संतोष कुमार (Panchayat Secretary)', phone: '9988776654', title: 'Local / स्थानीय' },
      l3: { name: 'प्रखंड विकास अधिकारी (BDO Hariharganj)', phone: '9876543210', title: 'Block / प्रखंड' },
      l4: { name: 'जिला पंचायत राज अधिकारी (DPRO Palamu)', phone: '9876543211', title: 'District / जिला' }
    },
    csc: {
      l2: { name: 'राहुल सिंह (CSC VLE Operator)', phone: '9988776653', title: 'Local / स्थानीय' },
      l3: { name: 'रमेश प्रसाद (CSC District Manager)', phone: '9876543220', title: 'Block / प्रखंड' },
      l4: { name: 'राजकीय सूचना प्रौद्योगिकी विभाग (IT Nodal)', phone: '9876543221', title: 'District / जिला' }
    },
    school: {
      l2: { name: 'शांति देवी (School Headmistress)', phone: '9988776652', title: 'Local / स्थानीय' },
      l3: { name: 'प्रखंड शिक्षा प्रसार अधिकारी (BEO)', phone: '9876543230', title: 'Block / प्रखंड' },
      l4: { name: 'जिला शिक्षा अधीक्षक (DSE Palamu)', phone: '9876543231', title: 'District / जिला' }
    },
    anganwadi: {
      l2: { name: 'अनीता देवी (Anganwadi Sevika)', phone: '9988776651', title: 'Local / स्थानीय' },
      l3: { name: 'महिला एवं बाल विकास अधिकारी (CDPO)', phone: '9876543240', title: 'Block / प्रखंड' },
      l4: { name: 'जिला समाज कल्याण अधिकारी (DSWO Palamu)', phone: '9876543241', title: 'District / जिला' }
    },
    ration: {
      l2: { name: 'भुवनेश्वर महतो (PDS Ration Dealer)', phone: '9988776650', title: 'Local / स्थानीय' },
      l3: { name: 'प्रखंड आपूर्ति अधिकारी (BSO Hariharganj)', phone: '9876543250', title: 'Block / प्रखंड' },
      l4: { name: 'जिला आपूर्ति अधिकारी (DSO Palamu)', phone: '9876543251', title: 'District / जिला' }
    },
    cultural: {
      l2: { name: 'अमित कुमार (Ward Member/Cultural Head)', phone: '9988776649', title: 'Local / स्थानीय' },
      l3: { name: 'प्रखंड सांस्कृतिक समन्वयक', phone: '9876543260', title: 'Block / प्रखंड' },
      l4: { name: 'जिला पर्यटन एवं संस्कृति अधिकारी', phone: '9876543261', title: 'District / जिला' }
    }
  };

  const catObj = directory[category];
  if (!catObj) return null;

  if (stage >= 6) {
    return [catObj.l2, catObj.l3, catObj.l4]; // All levels unlocked
  } else if (stage === 5) {
    return [catObj.l2, catObj.l3]; // Level 2 and 3 unlocked
  } else if (stage >= 3) {
    return [catObj.l2]; // Only level 2 unlocked
  }
  return []; // Levels locked
}

function handlePillarComplaint(event, category) {
  event.preventDefault();
  
  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  if (!activeUser) {
    alert(currentLanguage === 'hi' ? 
      '⚠️ शिकायत दर्ज करने के लिए कृपया पहले लॉगिन करें।' : 
      '⚠️ Please login first to submit a complaint.');
    openModal('account-modal');
    return;
  }
  
  const type = document.getElementById(`${category}-comp-type`).value;
  const desc = document.getElementById(`${category}-comp-desc`).value;
  const destination = document.getElementById(`${category}-comp-dest`).value;
  const successDiv = document.getElementById(`${category}-comp-success`);
  
  const prefix = category.substring(0, 3).toUpperCase();
  const ticketNo = `COMP-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
  
  const newComplaint = {
    ticketNo,
    name: activeUser.name,
    phone: activeUser.phone,
    type,
    desc,
    date: new Date().toLocaleDateString(),
    status: currentLanguage === 'hi' ? 'जमा की गई / Submitted' : 'Submitted',
    category,
    destination,
    approved: false,
    stage: 1
  };
  
  const complaints = JSON.parse(localStorage.getItem('dhakcha_complaints') || '[]');
  complaints.push(newComplaint);
  localStorage.setItem('dhakcha_complaints', JSON.stringify(complaints));
  
  logTelemetry(
    'PILLAR_COMPLAINT_SUBMIT',
    ticketNo,
    `Category: ${category} | Dest: ${destination} | Type: ${type} | Desc: ${desc}`,
    `User filed an institution complaint under category '${category}' with Ticket: ${ticketNo}`
  );
  
  let html = '';
  if (currentLanguage === 'hi') {
    html = `✅ <b>आपकी शिकायत दर्ज हो गई है!</b><br>` +
           `• टिकट नंबर: <b>${ticketNo}</b><br>` +
           `• स्थिति: जमा (समीक्षा के बाद अधिकारी संपर्क विवरण अनलॉक किए जाएंगे)<br>` +
           `• कृपया प्रोफाइल में जाकर स्थिति की जांच करें।`;
  } else {
    html = `✅ <b>Complaint Submitted Successfully!</b><br>` +
           `• Ticket Number: <b>${ticketNo}</b><br>` +
           `• Status: Submitted (Officer contacts will unlock after review)<br>` +
           `• You can track status in your Profile.`;
  }
  
  successDiv.innerHTML = html;
  successDiv.style.display = 'block';
  const f = document.getElementById(`${category}-comp-form`);
  if (f) f.reset();
  
  // Refresh profile list
  renderUserProfile(activeUser);
  
  if (isTtsEnabled) {
    const cleanText = html.replace(/<\/?[^>]+(>|$)/g, "");
    speakText(cleanText);
  }
}

function updateComplaintStage(ticketNo, stageIndex) {
  const complaints = JSON.parse(localStorage.getItem('dhakcha_complaints') || '[]');
  const index = complaints.findIndex(c => c.ticketNo === ticketNo);
  if (index !== -1) {
    const stNum = parseInt(stageIndex);
    complaints[index].stage = stNum;
    
    // Set status text based on stage
    const stagesList = [
      { textHi: 'जमा की गई / Submitted', textEn: 'Submitted' },
      { textHi: 'समीक्षा के अधीन / Under Review', textEn: 'Under Review' },
      { textHi: 'स्वीकृत / Approved', textEn: 'Approved' },
      { textHi: 'अधिकारी नियुक्त / Assigned', textEn: 'Officer Assigned' },
      { textHi: 'अग्रेषित / Escalated', textEn: 'Escalated' },
      { textHi: 'समाधानित व बंद / Resolved', textEn: 'Resolved & Closed' }
    ];
    
    const stageObj = stagesList[stNum - 1];
    complaints[index].status = currentLanguage === 'hi' ? stageObj.textHi : stageObj.textEn;
    complaints[index].approved = stNum >= 3;

    localStorage.setItem('dhakcha_complaints', JSON.stringify(complaints));
    
    logTelemetry(
      'COMPLAINT_STAGE_UPDATE_DEMO',
      ticketNo,
      `Set stage: ${stNum} (${stageObj.textEn})`,
      `Complaint ${ticketNo} advanced to stage ${stNum} for simulation testing`
    );
    
    // Refresh user profile
    const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
    if (activeUser) {
      renderUserProfile(activeUser);
    }
  }
}

function mockApproveComplaint(ticketNo) {
  // Backwards compatibility for old approvals
  updateComplaintStage(ticketNo, 3);
}

// ================= COLLAPSIBLE & FOLDABLE HEADER SYSTEM =================
function initCollapsibleHeader() {
  const header = document.querySelector('header');
  const toggleIcon = document.getElementById('header-toggle-icon');
  
  if (!header || !toggleIcon) return;

  // Manual Toggle Function
  window.toggleHeaderManual = function() {
    const isCollapsedNow = header.classList.contains('collapsed');
    if (isCollapsedNow) {
      // Unfold (Expand)
      header.classList.remove('collapsed');
      toggleIcon.textContent = '▲';
    } else {
      // Fold (Collapse)
      header.classList.add('collapsed');
      toggleIcon.textContent = '▼';
    }
    
    logTelemetry('HEADER_MANUAL_TOGGLE', isCollapsedNow ? 'unfolded' : 'folded', 'Current Scroll: ' + window.scrollY, 'User manually toggled header layout');
  };

  // Scroll Listener
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    
    if (scrollY > 50) {
      // Scrolled down: collapse automatically if it was expanded
      if (!header.classList.contains('collapsed')) {
        header.classList.add('collapsed');
        toggleIcon.textContent = '▼';
      }
    }
    // Note: No automatic scroll up expansion! Expanding is strictly manual.
  });
}

function openQuickServiceDetail(category) {
  const modalId = category === 'schemes' ? 'schemes-modal' :
                  category === 'forms' ? 'forms-modal' :
                  category === 'complaints' ? 'complaints-modal' :
                  category === 'benefits' ? 'benefits-modal' :
                  category === 'sabha' ? 'sabha-modal' :
                  category === 'school-mdm' ? 'school-mdm-modal' :
                  category === 'ration-calc' ? 'ration-calc-modal' :
                  category === 'contacts' ? 'contacts-modal' : '';
  if (modalId) {
    closeModal(modalId);
  }

  const files = {
    schemes: 'Government Schemes.html',
    forms: 'Forms Download.html',
    complaints: 'Complaint Portal.html',
    benefits: 'Beneficiary Status Check.html',
    sabha: 'Gram Sabha Notices.html',
    'school-mdm': 'School Mid-Day Meal.html',
    'ration-calc': 'Ration Eligibility.html',
    contacts: 'Important Contacts.html'
  };

  const targetFile = files[category];
  if (targetFile) {
    window.location.href = targetFile;
  }
}

// Dynamic Escalation Contacts Unlock
function checkGrievanceContactsUnlock(category) {
  const complaints = JSON.parse(localStorage.getItem('dhakcha_complaints') || '[]');
  const activeUser = JSON.parse(localStorage.getItem('dhakcha_active_user'));
  
  const lockOverlay = document.getElementById(`${category}-contacts-lock`);
  const contactList = document.getElementById(`${category}-contacts-unlocked`);
  
  if (!lockOverlay && !contactList) return; // Not on this page
  
  if (!activeUser) {
    // If not logged in, show lock and explain login required
    if (lockOverlay) {
      lockOverlay.style.display = 'block';
      lockOverlay.innerHTML = currentLanguage === 'hi' ? 
        '🔒 <b>समीक्षा लंबित:</b> अधिकारी संपर्क विवरण अनलॉक करने के लिए कृपया पहले लॉगिन करें।' : 
        '🔒 <b>Review Pending:</b> Please log in first to unlock officer contact details.';
    }
    if (contactList) contactList.style.display = 'none';
    return;
  }

  const hasApprovedComplaint = complaints.some(c => 
    (c.phone === activeUser.phone || c.name === activeUser.name) && 
    c.category === category && 
    c.approved === true
  );

  if (hasApprovedComplaint) {
    if (lockOverlay) lockOverlay.style.display = 'none';
    if (contactList) contactList.style.display = 'block';
  } else {
    if (lockOverlay) {
      lockOverlay.style.display = 'block';
      lockOverlay.innerHTML = currentLanguage === 'hi' ? 
        '🔒 <b>समीक्षा लंबित:</b> प्रशासनिक समीक्षा द्वारा शिकायत स्वीकृत होने के बाद संपर्क विवरण अनलॉक होंगे।' : 
        '🔒 <b>Review Pending:</b> Contact details will be unlocked after administrative review approves your grievance.';
    }
    if (contactList) contactList.style.display = 'none';
  }
}


