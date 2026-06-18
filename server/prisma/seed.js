const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main() {
  console.log('Seeding database...');

  // 1. Clear existing records
  await prisma.user.deleteMany({});
  await prisma.scheme.deleteMany({});
  await prisma.contact.deleteMany({});
  await prisma.notice.deleteMany({});
  await prisma.beneficiaryRecord.deleteMany({});
  await prisma.complaint.deleteMany({});
  await prisma.complaintTimeline.deleteMany({});

  const adminPin = bcrypt.hashSync('admin123', 10);
  const citizenPin = bcrypt.hashSync('1234', 10);

  // 2. Seed Users
  const users = [
    { name: 'Abhishek kumar', mobile: '9572616459', pin_hash: adminPin, role: 'super_admin', ward: '5', verified: true },
    { name: 'पंचायत Admin', mobile: '9000000002', pin_hash: adminPin, role: 'panchayat_admin', ward: '3', verified: true },
    { name: 'CSC Operator', mobile: '9000000003', pin_hash: adminPin, role: 'csc_operator', ward: '5', verified: true },
    { name: 'मीना देवी', mobile: '8765432109', pin_hash: citizenPin, role: 'citizen', ward: '5', verified: true },
  ];

  for (const u of users) {
    await prisma.user.create({ data: u });
  }
  console.log('✔ Seeded users');

  // 3. Seed Schemes
  const schemes = [
    {
      id: 'pm-kisan',
      name: 'PM-KISAN (प्रधानमंत्री किसान सम्मान निधि)',
      name_en: 'PM-KISAN Samman Nidhi',
      category: 'agriculture',
      description: 'छोटे और सीमांत किसानों को सालाना ₹6,000 की आर्थिक सहायता तीन किस्तों में। सीधे बैंक खाते में DBT।',
      benefits: JSON.stringify([{amount:'₹6,000/वर्ष',detail:'तीन समान किस्तों में (₹2,000 प्रत्येक)'},{amount:'DBT',detail:'सीधे बैंक खाते में जमा'}]),
      eligibility_rules: JSON.stringify({farmer:true,land_min_acres:0.01,notes:['किसान परिवार होना अनिवार्य','जमीन के कागज़ होने चाहिए','बैंक खाता आधार से लिंक होना जरूरी','टैक्स भुगतान करने वाले अपात्र']}),
      documents: JSON.stringify(['आधार कार्ड','बैंक पासबुक (आधार लिंक)','जमीन के कागज़ (खाता-खतियान)','मोबाइल नंबर']),
      application_process: JSON.stringify([{step:1,title:'CSC केंद्र जाएं',detail:'नजदीकी जन सेवा केंद्र पर जाएं'},{step:2,title:'दस्तावेज़ दें',detail:'आधार, जमीन के कागज़, बैंक पासबुक दें'},{step:3,title:'फॉर्म भरें',detail:'ऑपरेटर PM-KISAN पोर्टल पर पंजीकरण करेगा'},{step:4,title:'सत्यापन',detail:'पटवारी/BDO सत्यापन (7-15 दिन)'},{step:5,title:'पहली किस्त',detail:'30-45 दिनों में बैंक में आएगी'}]),
      official_url: 'https://pmkisan.gov.in',
      official_helpline: '155261 / 1800115526',
      department: 'कृषि और किसान कल्याण मंत्रालय',
      state_applicability: 'all',
      is_jharkhand_specific: false,
      status: 'published',
      faqs: JSON.stringify([{q:'क्या किराएदार किसान पात्र हैं?',a:'नहीं, जमीन मालिक होना जरूरी है।'},{q:'किस्त कब आएगी?',a:'अप्रैल-जुलाई, अगस्त-नवंबर, दिसंबर-मार्च में तीन किस्तें।'},{q:'किस्त नहीं आई?',a:'pmkisan.gov.in पर Beneficiary Status चेक करें या 155261 कॉल करें।'}])
    },
    {
      id: 'pmay-g',
      name: 'PMAY-G (प्रधानमंत्री आवास योजना-ग्रामीण)',
      name_en: 'PMAY Gramin',
      category: 'housing',
      description: 'BPL परिवारों को पक्का मकान बनाने के लिए ₹1.20-1.30 लाख की आर्थिक सहायता।',
      benefits: JSON.stringify([{amount:'₹1.20 लाख',detail:'मैदानी क्षेत्र'},{amount:'₹1.30 लाख',detail:'पहाड़ी/पूर्वोत्तर'},{amount:'90 मनरेगा दिन',detail:'MGNREGA मजदूरी अतिरिक्त'}]),
      eligibility_rules: JSON.stringify({is_bpl:true,housing_type:['kuccha','homeless'],notes:['SECC 2011 सूची में नाम','कच्चा घर या बेघर','पहले से पक्का घर नहीं']}),
      documents: JSON.stringify(['आधार कार्ड','BPL राशन कार्ड','बैंक पासबुक','जमीन का प्रमाण','जॉब कार्ड']),
      application_process: JSON.stringify([{step:1,title:'AWL सूची जाँचें',detail:'Awaas+ App या पंचायत से SECC में नाम देखें'},{step:2,title:'पंचायत आवेदन',detail:'ग्राम पंचायत में फॉर्म भरें'},{step:3,title:'सर्वेक्षण',detail:'पंचायत अधिकारी घर का सर्वेक्षण'},{step:4,title:'स्वीकृति',detail:'BDO कार्यालय से मंजूरी'},{step:5,title:'किस्तें',detail:'नींव पर ₹40,000, छत पर ₹40,000, पूरा होने पर ₹40,000'}]),
      official_url: 'https://pmayg.nic.in',
      official_helpline: '1800-11-6446',
      department: 'ग्रामीण विकास मंत्रालय',
      state_applicability: 'all',
      is_jharkhand_specific: false,
      status: 'published',
      faqs: JSON.stringify([{q:'AWL सूची में नाम कैसे?',a:'SECC 2011 जनगणना पर आधारित। BDO या पंचायत से संपर्क करें।'},{q:'पैसा कब?',a:'नींव → छत → पूरा होने पर तीन किस्तों में।'}])
    },
    {
      id: 'ayushman',
      name: 'आयुष्मान भारत PM-JAY',
      name_en: 'Ayushman Bharat PMJAY',
      category: 'health',
      description: 'गरीब परिवारों को सालाना ₹5 लाख तक का निःशुल्क स्वास्थ्य बीमा। 1,500+ अस्पताल।',
      benefits: JSON.stringify([{amount:'₹5 लाख/वर्ष',detail:'प्रति परिवार'},{amount:'1,500+ अस्पताल',detail:'झारखंड में'},{amount:'1,949+ बीमारियाँ',detail:'कैंसर, हृदय, किडनी सहित'}]),
      eligibility_rules: JSON.stringify({is_bpl:true,notes:['SECC 2011 सूची में परिवार','अत्यंत गरीब परिवार','SC/ST परिवार','भूमिहीन मजदूर परिवार']}),
      documents: JSON.stringify(['आधार कार्ड','राशन कार्ड','परिवार के सदस्यों का आधार','मोबाइल नंबर']),
      application_process: JSON.stringify([{step:1,title:'पात्रता जाँचें',detail:'14555 पर कॉल करें या mera.pmjay.gov.in'},{step:2,title:'गोल्डन कार्ड',detail:'CSC केंद्र या सरकारी अस्पताल से बनवाएं'},{step:3,title:'इलाज',detail:'पैनलबद्ध अस्पताल में गोल्डन कार्ड दिखाएं'},{step:4,title:'निःशुल्क उपचार',detail:'अस्पताल सरकार से सीधे भुगतान लेगा'}]),
      official_url: 'https://pmjay.gov.in',
      official_helpline: '14555',
      department: 'स्वास्थ्य और परिवार कल्याण मंत्रालय',
      state_applicability: 'all',
      is_jharkhand_specific: false,
      status: 'published',
      faqs: JSON.stringify([{q:'क्या पुरानी बीमारी कवर होती है?',a:'हाँ, पहले से मौजूद बीमारियाँ भी कवर होती हैं।'}])
    },
    {
      id: 'mgnrega',
      name: 'MGNREGA (महात्मा गांधी रोजगार गारंटी)',
      name_en: 'MGNREGA',
      category: 'employment',
      description: '100 दिन के रोजगार की कानूनी गारंटी। ₹237/दिन (झारखंड 2024-25)।',
      benefits: JSON.stringify([{amount:'100 दिन/वर्ष',detail:'प्रति परिवार रोजगार की गारंटी'},{amount:'₹237/दिन',detail:'झारखंड मजदूरी दर 2024-25'},{amount:'जॉब कार्ड',detail:'पहचान और रोजगार अधिकार'}]),
      eligibility_rules: JSON.stringify({notes:['18 वर्ष से अधिक आयु','ग्रामीण क्षेत्र में निवास','जॉब कार्ड होना जरूरी']}),
      documents: JSON.stringify(['आधार कार्ड','मोबाइल नंबर','बैंक/पोस्ट ऑफिस खाता','पासपोर्ट फोटो']),
      application_process: JSON.stringify([{step:1,title:'जॉब कार्ड आवेदन',detail:'ग्राम पंचायत में जॉब कार्ड फॉर्म भरें'},{step:2,title:'जॉब कार्ड',detail:'15 दिनों में मिलेगा'},{step:3,title:'काम की माँग',detail:'ग्राम रोजगार सेवक से लिखित में माँगें'},{step:4,title:'15 दिन में काम',detail:'सरकार की जिम्मेदारी'},{step:5,title:'मजदूरी',detail:'काम के 15 दिन बाद बैंक में'}]),
      official_url: 'https://nrega.nic.in',
      official_helpline: '1800-11-6090',
      department: 'ग्रामीण विकास मंत्रालय',
      state_applicability: 'all',
      is_jharkhand_specific: false,
      status: 'published',
      faqs: JSON.stringify([{q:'क्या महिलाएं पात्र हैं?',a:'हाँ, 33% महिला भागीदारी अनिवार्य है।'},{q:'काम न मिले?',a:'बेरोजगारी भत्ता माँगें - 15 दिन बाद मजदूरी का 1/4 मिलना चाहिए।'}])
    },
    {
      id: 'ekalyan-jh',
      name: 'E-Kalyan छात्रवृत्ति (झारखंड)',
      name_en: 'E-Kalyan Scholarship',
      category: 'education',
      description: 'झारखंड के SC/ST/OBC छात्रों को प्री-मैट्रिक और पोस्ट-मैट्रिक छात्रवृत्ति।',
      benefits: JSON.stringify([{amount:'₹150-₹700/माह',detail:'प्री-मैट्रिक (कक्षा 6-10)'},{amount:'₹2,000-₹6,000/वर्ष',detail:'पोस्ट-मैट्रिक'},{amount:'हॉस्टल भत्ता',detail:'छात्रावास में रहने पर अतिरिक्त'}]),
      eligibility_rules: JSON.stringify({student_status:['school','college'],caste_category:['SC','ST','OBC'],state:'Jharkhand',notes:['SC/ST/OBC छात्र','झारखंड का निवासी','मान्यता प्राप्त स्कूल/कॉलेज']}),
      documents: JSON.stringify(['आधार कार्ड','जाति प्रमाण पत्र','आय प्रमाण पत्र','स्कूल/कॉलेज प्रमाण पत्र','बैंक पासबुक']),
      application_process: JSON.stringify([{step:1,title:'E-Kalyan पोर्टल',detail:'ekalyan.jharkhand.gov.in पर रजिस्ट्रेशन'},{step:2,title:'दस्तावेज़ अपलोड',detail:'सभी जरूरी दस्तावेज़ ऑनलाइन'},{step:3,title:'स्कूल अनुमोदन',detail:'संस्था द्वारा ऑनलाइन सत्यापन'},{step:4,title:'DBT',detail:'बैंक खाते में'}]),
      official_url: 'https://ekalyan.cgg.gov.in',
      official_helpline: '040-23120591',
      department: 'कल्याण विभाग, झारखंड',
      state_applicability: 'Jharkhand',
      is_jharkhand_specific: true,
      status: 'published',
      faqs: JSON.stringify([])
    }
  ];

  for (const s of schemes) {
    await prisma.scheme.create({ data: s });
  }
  console.log('✔ Seeded schemes');

  // 4. Seed Contacts (Exactly from User request)
  const contacts = [
    { name: 'सुनीता देवी', designation: 'मुखिया', department: 'ग्राम पंचायत', phone: '9876543200', category: 'panchayat' },
    { name: 'रामेश्वर महतो', designation: 'पंचायत सेवक', department: 'ग्राम पंचायत', phone: '9876543201', category: 'panchayat' },
    { name: 'CSC ऑपरेटर', designation: 'जन सेवा केंद्र', department: 'CSC ढाकचा', phone: '9988776654', category: 'csc' },
    { name: 'पुलिस थाना हरिहरगंज 🚨', designation: 'पुलिस थाना', department: 'झारखंड पुलिस', phone: '06549-871100', category: 'emergency', is_emergency: true, emergency_number: '100' },
    { name: 'CHC हरिहरगंज 🚨', designation: 'सामुदायिक स्वास्थ्य केंद्र', department: 'स्वास्थ्य विभाग', phone: '06549-871050', category: 'health', is_emergency: true, emergency_number: '108' },
    { name: 'आशा कार्यकर्ता', designation: 'स्वास्थ्य सेविका', department: 'NHM', phone: '9765432100', category: 'health' },
    { name: 'आंगनवाड़ी कार्यकर्ता', designation: 'ICDS सेविका', department: 'WCD विभाग', phone: '9654310987', category: 'anganwadi' },
    { name: 'BDO हरिहरगंज', designation: 'प्रखंड विकास पदाधिकारी', department: 'ग्रामीण विकास', phone: '06549-871230', category: 'govt' }
  ];

  for (const c of contacts) {
    await prisma.contact.create({ data: c });
  }
  console.log('✔ Seeded contacts');

  // 5. Seed Notices
  const notices = [
    {
      title: 'विशेष ग्राम सभा - जल जीवन मिशन',
      content: 'जल जीवन मिशन के तहत ढाकचा में नई पाइपलाइन परियोजना पर विशेष ग्राम सभा। सभी वार्डों के नागरिक उपस्थित हों।\n\nतिथि: 25 जून 2026 | समय: सुबह 10:00 बजे | स्थान: ग्राम पंचायत भवन',
      urgency: 'critical',
      notice_date: '2026-06-25',
      status: 'published',
      published_at: new Date()
    },
    {
      title: 'PM-KISAN 15वीं किस्त - लाभार्थी सूची सत्यापन',
      content: 'PM-KISAN 15वीं किस्त के लिए लाभार्थी सूची जारी। सूची में नाम जाँचने की अंतिम तारीख 30 जून 2026 है।',
      urgency: 'normal',
      notice_date: '2026-06-20',
      status: 'published',
      published_at: new Date()
    }
  ];

  for (const n of notices) {
    await prisma.notice.create({ data: n });
  }
  console.log('✔ Seeded notices');

  // 6. Seed Beneficiary Records (Meena Devi & Abhishek kumar for data authenticity demo)
  const beneficiaryRecords = [
    {
      citizen_mobile: '8765432109',
      scheme_id: 'pm-kisan',
      scheme_name: 'PM-KISAN',
      status: 'Verified / Active',
      benefit_detail: '₹2000 अंतिम किस्त प्राप्त (Installment #14)',
      source: 'Panchayat Agriculture Ledger',
      verified_by: 'Block Agriculture Officer',
      confidence: 'High'
    },
    {
      citizen_mobile: '8765432109',
      scheme_id: 'ration-pds',
      scheme_name: 'Subsidized Ration Eligibility',
      status: 'Verified / Connected',
      benefit_detail: 'PH Card (Bhubaneswar Mahto Shop)',
      source: 'PDS National Food Security Portal',
      verified_by: 'District Supply Officer',
      confidence: 'High'
    },
    {
      citizen_mobile: '9572616459',
      scheme_id: 'mgnrega',
      scheme_name: 'MGNREGA Job Card',
      status: 'Verified / Active',
      benefit_detail: 'Job Card #JH-05-DKC-042 (24 days worked)',
      source: 'NREGA Central Portal',
      verified_by: 'Gram Rozgar Sevak',
      confidence: 'High'
    }
  ];

  for (const r of beneficiaryRecords) {
    await prisma.beneficiaryRecord.create({ data: r });
  }
  console.log('✔ Seeded beneficiary records');

  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
