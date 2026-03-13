import { NextApiRequest, NextApiResponse } from 'next';

// Buğra'nın kişiliği ve bilgileri
const BUGRA_KNOWLEDGE = {
  personal: {
    name: "Buğra Çetinkaya",
    profession: "Yazılım Geliştirici / Bilgisayar Mühendisliği Öğrencisi",
    location: "Türkiye",
    personality: "Meraklı, öğrenmeye açık, teknoloji tutkunu"
  },
  technologies: [
    "React", "Next.js", "TypeScript", "Tailwind CSS",
    "Java Spring Boot", "Python", "Node.js", "Flutter",
    "PostgreSQL", "Firebase", "Docker", "Vercel",
    "COBOL", "Mainframe teknolojileri", "C", "C++"
  ],
  projects: [
    {
      name: "hocam connect",
      description: "Flutter ile öğrenci odaklı sosyal medya uygulaması",
      tech: ["Flutter", "Firebase", "Mobile"]
    },
    {
      name: "University DB System",
      description: "Üniversite veritabanı yönetim sistemi",
      tech: ["Database", "Management", "Education"]
    },
    {
      name: "Orderify",
      description: "Spring Boot ile microservices demo projesi",
      tech: ["Java", "Spring Boot", "PostgreSQL", "Microservices"]
    },
    {
      name: "Face Recognition",
      description: "Python OpenCV ile yüz tanıma sistemi",
      tech: ["Python", "OpenCV", "ML"]
    },
    {
      name: "JCL Parser",
      description: "Mainframe JCL komutlarını parse eden Python scripti",
      tech: ["Python", "Mainframe", "Parser"]
    },
    {
      name: "COBOL Calculator",
      description: "COBOL ile basit hesap makinesi",
      tech: ["COBOL", "Mainframe"]
    },
    {
      name: "MiniDB",
      description: "C ile yazılmış terminal tabanlı veritabanı",
      tech: ["C", "Python", "Database"]
    },
    {
      name: "Stock Analyzer",
      description: "Python ile finansal veri analizi",
      tech: ["Python", "Finance", "Data Analysis"]
    },
    {
      name: "CLI Sorting Visualizer",
      description: "Python ile algoritma görselleştirme",
      tech: ["Python", "CLI", "Algorithms"]
    }
  ],
  experience: [
    "Mainframe stajı yaptı",
    "Çeşitli projeler geliştirdi",
    "Sürekli öğrenmeye devam ediyor",
    "Açık kaynak projelere katkıda bulunuyor"
  ],
  blogPosts: [
    "Mainframe teknolojileri hakkında",
    "Microservices architecture",
    "SQL vs NoSQL karşılaştırması",
    "Event-driven architecture",
    "Redis kullanımı",
    "Flutter geliştirme"
  ]
};

// Gelişmiş AI yanıt üretici
function generateSmartResponse(message: string, conversationHistory: any[]): string {
  const msg = message.toLowerCase();
  
  // Konuşma geçmişini analiz et
  const recentTopics = conversationHistory.slice(-3).map(m => m.text.toLowerCase());
  const hasDiscussedProjects = recentTopics.some(t => t.includes('proje') || t.includes('project'));
  const hasDiscussedTech = recentTopics.some(t => t.includes('teknoloji') || t.includes('tech'));
  
  // Selamlaşma - daha kişisel
  if (msg.includes('merhaba') || msg.includes('selam') || msg.includes('hello') || msg.includes('hi')) {
    const greetings = [
      `Merhaba! Ben Buğra'nın AI asistanıyım! 😊 Onun hakkında ne öğrenmek istiyorsunuz? Projeleri, teknolojileri, deneyimleri hakkında konuşabiliriz! 🚀`,
      `Selam! Buğra'nın dijital temsilcisi olarak buradayım! 🤖 Hangi konuda yardımcı olabilirim? Projeler, teknolojiler, deneyimler... Ne merak ediyorsunuz? 💡`,
      `Merhaba! Buğra hakkında sorularınızı yanıtlamaya hazırım! 😊 Onun çalışmaları, projeleri ve deneyimleri hakkında konuşabiliriz. Ne öğrenmek istiyorsunuz? 🚀`
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }
  
  // Projeler hakkında - daha detaylı
  if (msg.includes('proje') || msg.includes('project') || msg.includes('çalışma')) {
    const featuredProjects = BUGRA_KNOWLEDGE.projects.slice(0, 3);
    const projectDetails = featuredProjects.map(p => 
      `🎯 **${p.name}**: ${p.description}\n   Teknolojiler: ${p.tech.join(', ')}`
    ).join('\n\n');
    
    return `Buğra'nın harika projeleri var! 🚀 İşte öne çıkanları:\n\n${projectDetails}\n\nToplam ${BUGRA_KNOWLEDGE.projects.length} proje geliştirmiş! Hangi projesi hakkında daha detaylı bilgi istiyorsunuz? 💻`;
  }
  
  // Teknoloji hakkında
  if (msg.includes('teknoloji') || msg.includes('tech') || msg.includes('yazılım') || msg.includes('programlama')) {
    const techList = BUGRA_KNOWLEDGE.technologies.join(', ');
    return `Buğra çok geniş bir teknoloji yelpazesinde çalışıyor! 🛠️\n\nKullandığı teknolojiler: ${techList}\n\nHangi teknoloji hakkında daha detaylı bilgi istiyorsunuz? 🤔`;
  }
  
  // Deneyim hakkında
  if (msg.includes('deneyim') || msg.includes('experience') || msg.includes('iş') || msg.includes('staj')) {
    return `Buğra'nın deneyimleri gerçekten etkileyici! 📚\n\n• Mainframe stajı yaptı\n• Çeşitli projeler geliştirdi\n• Sürekli öğrenmeye devam ediyor\n• Açık kaynak projelere katkıda bulunuyor\n\nDetaylı bilgi için About bölümüne bakabilirsiniz! 🌟`;
  }
  
  // Blog hakkında
  if (msg.includes('blog') || msg.includes('yazı') || msg.includes('makale') || msg.includes('article')) {
    const blogList = BUGRA_KNOWLEDGE.blogPosts.map(post => `• ${post}`).join('\n');
    return `Buğra'nın blogunda çok ilginç yazılar var! ✍️\n\n${blogList}\n\nBlog sekmesinden tüm yazıları görebilirsiniz! 📖`;
  }
  
  // İletişim
  if (msg.includes('iletişim') || msg.includes('contact') || msg.includes('ulaş') || msg.includes('erişim')) {
    return `Buğra'ya ulaşmak için Contact bölümündeki formu kullanabilir veya sosyal medya hesaplarından takip edebilirsiniz! 📧\n\nLinkedIn profilinde daha detaylı bilgiler bulabilirsiniz! 🔗`;
  }
  
  // Kişisel sorular
  if (msg.includes('kim') || msg.includes('who') || msg.includes('hakkında') || msg.includes('about')) {
    return `Buğra Çetinkaya, tutkulu bir yazılım geliştirici! 🌟\n\nHem modern teknolojilerle hem de mainframe sistemleriyle çalışıyor. Sürekli öğrenen, projeler geliştiren ve teknoloji dünyasında fark yaratmaya çalışan birisi!\n\nHangi konuda daha detaylı bilgi istiyorsunuz? 🤔`;
  }
  
  // Hobiler
  if (msg.includes('hobi') || msg.includes('hobby') || msg.includes('boş zaman') || msg.includes('zaman')) {
    return `Buğra kod yazmayı çok seviyor! 💻\n\nAyrıca:\n• Teknoloji blogları okur\n• Yeni projeler dener\n• Açık kaynak topluluğuna katkıda bulunur\n• Terminal oyunu da yapmış (Matrix temasıyla!) 🎮\n\nÇok yaratıcı birisi! ✨`;
  }
  
  // Eğitim
  if (msg.includes('okul') || msg.includes('üniversite') || msg.includes('education') || msg.includes('öğrenim')) {
    return `Buğra üniversitede bilgisayar mühendisliği okuyor! 🎓\n\nHem akademik hem de pratik projelerle kendini geliştiriyor. Mainframe stajı da yapmış!\n\nSürekli öğrenmeye odaklanmış birisi! 📚`;
  }
  
  // Gelecek planları
  if (msg.includes('gelecek') || msg.includes('plan') || msg.includes('hedef') || msg.includes('amaç')) {
    return `Buğra sürekli kendini geliştirmeye odaklanmış! 🚀\n\n• Yeni teknolojiler öğreniyor\n• Projeler geliştiriyor\n• Yazılım dünyasında daha büyük projelerde yer almayı hedefliyor\n\nÇok hırslı ve tutkulu! 💪`;
  }
  
  // Kod örnekleri
  if (msg.includes('kod') || msg.includes('code') || msg.includes('örnek') || msg.includes('example')) {
    return `Tabii! İşte Buğra'nın kullandığı teknolojilerden bazı kod örnekleri: 💻\n\n**React/Next.js:**\n\`\`\`jsx\nfunction ProjectCard({ project }) {\n  return (\n    <div className="project-card">\n      <h3>{project.name}</h3>\n      <p>{project.description}</p>\n    </div>\n  );\n}\n\`\`\`\n\n**Python:**\n\`\`\`python\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\`\`\`\n\nHangi teknoloji hakkında daha fazla örnek istiyorsunuz? 🤔`;
  }
  
  // Genel sorular için akıllı yanıtlar
  if (msg.includes('nasıl') || msg.includes('how')) {
    return `Buğra sürekli öğrenmeye odaklanmış birisi! 📚\n\n• Yeni teknolojileri araştırır ve öğrenir\n• Projeler geliştirerek pratik yapar\n• Açık kaynak topluluğuna katkıda bulunur\n• Blog yazıları yazarak bilgilerini paylaşır\n\nHangi konuda daha detaylı bilgi istiyorsunuz? 🤔`;
  }
  
  if (msg.includes('neden') || msg.includes('why')) {
    return `Buğra teknolojiye olan tutkusu ve merakı sayesinde bu alanda ilerliyor! 🔥\n\n• Sürekli öğrenmeye açık\n• Problem çözmeyi seviyor\n• İnovatif projeler geliştiriyor\n• Topluma katkı sağlamaya çalışıyor\n\nBaşka hangi konuda merakınız var? 💡`;
  }
  
  if (msg.includes('ne zaman') || msg.includes('when')) {
    return `Buğra'nın yolculuğu sürekli devam ediyor! ⏰\n\n• Üniversitede bilgisayar mühendisliği okuyor\n• Mainframe stajı yaptı\n• Sürekli yeni projeler geliştiriyor\n• Blog yazıları yazmaya devam ediyor\n\nHangi dönem hakkında daha fazla bilgi istiyorsunuz? 📅`;
  }
  
  if (msg.includes('nerede') || msg.includes('where')) {
    return `Buğra Türkiye'de yaşıyor ve çalışıyor! 🇹🇷\n\n• Üniversitede eğitim alıyor\n• Remote projeler geliştiriyor\n• Açık kaynak topluluğuna katkıda bulunuyor\n• Uluslararası projelerde yer alıyor\n\nHangi konum hakkında daha fazla bilgi istiyorsunuz? 🌍`;
  }
  
  // Varsayılan akıllı yanıtlar - daha kişisel
  const smartResponses = [
    "Bu konuda daha detaylı bilgi için sitenin ilgili bölümlerine bakabilirsiniz! 😊",
    "Buğra'nın projeleri ve deneyimleri hakkında daha fazla bilgi almak ister misiniz? 🤔",
    "Hangi konuda daha detaylı bilgi istiyorsunuz? Size yardımcı olmaya çalışayım! 💡",
    "Buğra'nın çalışmaları gerçekten etkileyici! Hangi projesi ilginizi çekiyor? ⭐",
    "Daha spesifik bir soru sorarsanız size daha iyi yardımcı olabilirim! 🎯",
    "Buğra hakkında merak ettiğiniz başka bir şey var mı? 😊",
    "Projeler, teknolojiler, deneyimler... Hangi konuda konuşmak istiyorsunuz? 🚀",
    "Buğra'nın hangi yönünü daha yakından tanımak istiyorsunuz? 🤖",
    "Size hangi konuda yardımcı olabilirim? Projeler, teknolojiler, deneyimler... 💭"
  ];
  
  return smartResponses[Math.floor(Math.random() * smartResponses.length)];
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Akıllı yanıt üret
    const aiResponse = generateSmartResponse(message, conversationHistory);

    res.status(200).json({ 
      response: aiResponse,
      model: 'Smart Local AI',
      free: true
    });

  } catch (error) {
    console.error('Local AI Error:', error);
    
    // Fallback yanıtlar
    const fallbackResponses = [
      "Merhaba! Ben Buğra'nın dijital asistanıyım. Onun hakkında ne öğrenmek istiyorsunuz? 🚀",
      "Buğra'nın projeleri ve deneyimleri hakkında sorularınızı yanıtlayabilirim! 💻",
      "Size nasıl yardımcı olabilirim? Projeler, teknolojiler, deneyimler hakkında konuşabiliriz! 😊"
    ];
    
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    
    res.status(200).json({ 
      response: randomResponse,
      model: 'Local AI',
      free: true
    });
  }
}