import React, { useState, useEffect, useRef } from 'react';
import { 
  Cloud, Server, Shield, Database, Cpu, Globe, 
  ChevronDown, Phone, Mail, MapPin, Menu, X, 
  Zap, Lock, LayoutGrid, ArrowRight, CheckCircle,
  Settings, Key, Eye, FileText, RefreshCw, Box,
  Briefcase, CreditCard, Activity, ShieldCheck, HardDrive,
  Repeat, Terminal, ArrowLeft, Check, Star, PlayCircle,
  Layers, Code, BarChart, LifeBuoy, Rocket, Monitor,
  Fingerprint, Share2, Search, Anchor, Network, Minimize2,
  Home, ChevronRight, CheckSquare, BookOpen, HelpCircle,
  Cpu as CpuIcon, GitBranch, Terminal as TerminalIcon,
  Users, FileCheck, Send, Sparkles, Laptop, Wifi, AlertTriangle,
  Bot, Brain, UserCog, Save, ServerCog, CloudRain, ArrowRightLeft, 
  TrendingUp, Compass, ShieldAlert, GlobeLock, FileSearch, EyeOff, 
  FileJson, Landmark, ShoppingBag, Newspaper, Award, Video,
  DatabaseZap, AppWindow, Radio, Workflow
} from 'lucide-react';

// --- CUSTOM STYLES ---
const CustomStyles = () => (
  <style>{`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideDownFade {
      from { opacity: 0; transform: translateY(-10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .animate-fade-in {
      animation: fadeIn 0.3s ease-out forwards;
    }
    .animate-slide-down {
      animation: slideDownFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .glass-nav {
      background: rgba(255, 255, 255, 0.90);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(229, 231, 235, 0.4);
    }
    .mega-menu-glass {
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
    }
    .prose-custom p {
      margin-bottom: 1.5rem;
      line-height: 1.8;
      color: #374151;
    }
    .prose-custom h3 {
      color: #111827;
      font-weight: 700;
      margin-top: 2.5rem;
      margin-bottom: 1rem;
      font-size: 1.5rem;
    }
    .prose-custom ul {
      margin-bottom: 1.5rem;
      list-style-type: disc;
      padding-left: 1.5rem;
    }
    .prose-custom li {
      margin-bottom: 0.5rem;
    }
    /* Logo Gradyanı */
    .logo-gradient {
      background: linear-gradient(to right, #f59e0b, #ea580c);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .icon-gradient {
      stroke: url(#blue-gradient); 
    }
    /* Scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #f1f1f1; 
    }
    ::-webkit-scrollbar-thumb {
      background: #cbd5e1; 
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #94a3b8; 
    }
    body {
      overflow-x: hidden;
    }
  `}</style>
);

// --- GÖRSEL KÜTÜPHANESİ ---
const serviceImages = {
  "llm-service": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
  "gpu-service": "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=2070&auto=format&fit=crop",
  "cloud-server": "https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?q=80&w=2070&auto=format&fit=crop",
  "about-us": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
  "default": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
};

// --- LOGO URL ---
const LOGO_URL = "https://www.bircloud.com/tech/wp-content/uploads/2025/02/Adsiz-tasarim-16-500x113-1.png";

// --- IKON HARİTASI ---
const iconMap = {
  // AI
  "llm-service": Bot,
  "ai-as-a-service": Brain,
  "ai-marketplace": DatabaseZap,
  "agentic-ai": UserCog,
  "gpu-service": Cpu,

  // Cloud
  "iaas": Server,
  "paas": Layers,
  "storage-service": HardDrive,
  "draas": LifeBuoy,
  "baas": Save,
  "cloud-server": Cloud,
  "caas": Box,
  "vps": Monitor,
  "vds": ServerCog,
  "dbaas": Database,
  "security-service": ShieldCheck,
  "vdi": Laptop,
  "ai-cloud": Sparkles,
  "hybrid-cloud": Network,
  "sap-s4hana": Activity,
  "sap-backup": Save,
  "sap-monitoring": BarChart,

  // Services
  "multi-cloud": Globe,
  "hybrid-mgmt": GitBranch,
  "public-mgmt": CloudRain,
  "db-mgmt": Database,
  "monitoring": Activity,
  "container-mgmt": Box,
  "cloud-migration": ArrowRightLeft,
  "cloud-opt": TrendingUp,
  "cloud-sec-mgmt": Lock,
  "iot-mgmt": Wifi,
  "consulting": Briefcase,
  "soc": Eye,

  // Solutions
  "kubernetes": Anchor,
  "docker": Box,
  "rancher": Compass,
  "app-modern": RefreshCw,
  "ids": Search,
  "ips": ShieldAlert,
  "waf": GlobeLock,
  "siem": FileSearch,
  "dlp": EyeOff,
  "firewall": Shield,
  "mysql": Database,
  "mongo": FileJson,
  "redis": Zap,
  "elasticsearch": Search,
  "finance": Landmark,
  "retail": ShoppingBag,
  
  // Corporate
  "about-us": Users,
  "why-us": Star,
  "press": Newspaper,
  "success-stories": Award,
  "career": Briefcase,
  "certificates": CheckCircle,
  "info-sec-policy": FileCheck,
  "webinars": Video
};

// --- ÖZELLİKLER OLUŞTURUCU (FEATURES GENERATOR) ---
const getServiceFeatures = (serviceId, lang) => {
  const featuresDB = {
    // AI
    "gpu-service": ["NVIDIA H100 & A100", "Infiniband Ağ", "Kubernetes Hazır", "Jupyter Entegrasyonu", "Saatlik Faturalama"],
    "llm-service": ["GPT-4 & Claude", "Fine-Tuning Desteği", "Özel VPC İzolasyonu", "Token Bazlı Fiyat", "Düşük Gecikme"],
    
    // Cloud
    "cloud-server": ["NVMe Disk Performansı", "%99.99 Uptime SLA", "Anında Ölçekleme", "Günlük Yedekleme", "Tier 3+ Veri Merkezi"],
    "vps": ["Tam Root Erişimi", "Dedicated IP", "DDoS Koruması", "Linux/Windows OS", "1Gbps Port"],
    "vds": ["İzole Donanım", "Dedike CPU/RAM", "Yüksek IOPS", "Özel VLAN", "Sınırsız Trafik"],
    "baas": ["Otomatik Yedekleme", "Fidye Yazılımı Koruması", "Granüler Kurtarma", "Sınırsız Saklama", "Veeam Teknolojisi"],
    "draas": ["Düşük RPO/RTO", "Tek Tıkla Failover", "Yılda 2 Tatbikat", "Coğrafi Yedeklilik", "İş Sürekliliği"],
    "storage-service": ["S3 API Uyumu", "Sınırsız Ölçekleme", "Veri Şifreleme", "CDN Entegrasyonu", "Uygun Maliyet"],
    "kubernetes": ["Yönetilen Master Node", "Otomatik Ölçekleme", "Ingress Controller", "Kalıcı Depolama", "Sürüm Yönetimi"],
    
    // Security
    "waf": ["OWASP Top 10", "Bot Yönetimi", "SSL Offloading", "Özel Kurallar", "Gerçek Zamanlı Rapor"],
    "firewall": ["L3-L7 Koruma", "VPN Desteği", "IPS/IDS Entegre", "Uygulama Kontrolü", "Web Filtreleme"],
    "soc": ["7/24 İzleme", "Olay Müdahalesi", "Tehdit Avcılığı", "SIEM Analizi", "Haftalık Raporlar"],
    
    // Database
    "dbaas": ["Otomatik Failover", "Point-in-Time Recovery", "Yüksek Erişilebilirlik", "Performans Tuning", "Çoklu Motor Desteği"]
  };

  const defaultFeatures = [
    "7/24 Teknik Destek",
    "Yüksek Performans",
    "Güvenli Altyapı",
    "Esnek Ölçeklenebilirlik",
    "Maliyet Avantajı"
  ];

  return featuresDB[serviceId] || defaultFeatures;
};

// --- İÇERİK OLUŞTURUCU ---
const generateDeepContent = (title, baseDesc, lang, serviceId) => {
  const contentDict = {
    tr: {
      introBase: "modern işletmelerin dijital dönüşüm süreçlerinde kritik bir rol oynayan, yüksek performanslı ve ölçeklenebilir bir altyapı çözümüdür.",
      introEnd: "BirCloud olarak sunduğumuz bu hizmet, endüstri standartlarının üzerinde bir SLA (%99.99) garantisi ve tamamen yedekli (redundant) donanım mimarisi ile iş sürekliliğinizi güvence altına alır.",
      archTitle: "Teknik Mimari ve Derinlemesine Bakış",
      archP1: `Geleneksel BT altyapılarının aksine, ${title} hizmetimiz "Software-Defined" (Yazılım Tanımlı) bir yaklaşım benimser. Bu sayede donanım bağımlılığı ortadan kalkar ve kaynaklar (CPU, RAM, Disk) tamamen dinamik bir havuzdan yönetilir.`,
      archP2: "Bu çözümün temelinde yatan mimari, mikroservis prensiplerine tam uyumluluk gösterir. Veri düzlemi (Data Plane) ve kontrol düzlemi (Control Plane) birbirinden tamamen izole edilmiştir.",
      secTitle: "Operasyonel Mükemmellik ve Güvenlik",
      secP1: `Güvenlik, ${title} hizmetimizin tasarım aşamasında ele alınan en öncelikli katmandır. Sıfır Güven (Zero Trust) mimarisi üzerine inşa edilen erişim politikaları, en küçük yetki (Least Privilege) prensibine göre yapılandırılır.`,
      listItems: [
        "Tamamen izole edilmiş VPC (Virtual Private Cloud) ortamları.",
        "Kullanıcı bazlı detaylı erişim logları ve denetim izleri (Audit Trails).",
        "Otomatik yama yönetimi (Patch Management) ve zafiyet taramaları.",
        "ISO 27001, PCI-DSS ve KVKK/GDPR uyumluluk matrisleri."
      ],
      faqTitle: "Sıkça Sorulan Sorular (SSS)",
    },
    en: {
        introBase: "is a high-performance and scalable infrastructure solution...",
        introEnd: "As BirCloud, this service...",
        archTitle: "Technical Architecture",
        archP1: "Unlike traditional IT...",
        archP2: "The architecture...",
        secTitle: "Security",
        secP1: "Security is top priority...",
        listItems: ["Isolated VPC", "Audit Trails", "Patch Management", "ISO 27001"],
        faqTitle: "Frequently Asked Questions (FAQ)",
    },
    de: {
        introBase: "ist eine leistungsstarke...",
        introEnd: "Als BirCloud...",
        archTitle: "Technische Architektur",
        archP1: "Im Gegensatz zu...",
        archP2: "Die Architektur...",
        secTitle: "Sicherheit",
        secP1: "Sicherheit ist...",
        listItems: ["Isolierte VPC", "Audit Trails", "Patch Management", "ISO 27001"],
        faqTitle: "Häufig gestellte Fragen (FAQ)",
    }
  };

  const faqDatabase = {
    "llm-service": {
      tr: [
        { q: "Hangi LLM modellerini destekliyorsunuz?", a: "GPT-4, Claude 3, Llama 3 ve Mistral gibi popüler modelleri destekliyoruz." },
        { q: "Verilerimiz yapay zeka eğitiminde kullanılıyor mu?", a: "Hayır, kesinlikle. Verileriniz izole ortamlarda işlenir ve asla genel model eğitimlerinde kullanılmaz." },
        { q: "Ücretlendirme nasıl?", a: "Kullandığın kadar öde modeliyle, işlenen token sayısına göre ücretlendirilirsiniz." }
      ],
      en: [
        { q: "Which LLM models do you support?", a: "We support popular models like GPT-4, Claude 3, Llama 3, and Mistral." },
        { q: "Is our data used for AI training?", a: "Absolutely not. Your data is processed in isolated environments and never used for general training." },
        { q: "How is pricing calculated?", a: "You are billed based on the number of tokens processed via pay-as-you-go." }
      ],
      de: [
        { q: "Welche LLM-Modelle unterstützen Sie?", a: "Wir unterstützen beliebte Modelle wie GPT-4, Claude 3, Llama 3 und Mistral." },
        { q: "Werden unsere Daten für das KI-Training verwendet?", a: "Absolut nicht. Ihre Daten werden in isolierten Umgebungen verarbeitet und nicht für das Training verwendet." },
        { q: "Wie wird die Abrechnung berechnet?", a: "Die Abrechnung erfolgt auf Basis der verarbeiteten Token im Pay-as-you-go-Modell." }
      ]
    },
    "default": {
       tr: [
         { q: `${title} kurulumu ne kadar sürer?`, a: "Otomasyon altyapımız sayesinde servis aktivasyonu genellikle 15 dakika içinde gerçekleşir." },
         { q: "SLA garantiniz nedir?", a: "%99.99 uptime SLA garantisi sunuyoruz." },
         { q: "Veri taşıma desteği var mı?", a: "Evet, uzman ekibimiz geçiş sürecinde destek sağlamaktadır." }
       ],
       en: [
         { q: `How long does setup take for ${title}?`, a: "Service activation usually takes place within 15 minutes thanks to our automation." },
         { q: "What is your SLA guarantee?", a: "We offer a 99.99% uptime SLA guarantee." },
         { q: "Is data migration supported?", a: "Yes, our expert team provides support during the migration process." }
       ],
       de: [
         { q: `Wie lange dauert die Einrichtung von ${title}?`, a: "Die Aktivierung erfolgt dank Automatisierung in der Regel innerhalb von 15 Minuten." },
         { q: "Was ist Ihre SLA-Garantie?", a: "Wir bieten eine 99,99% Uptime-SLA-Garantie." },
         { q: "Gibt es Unterstützung bei der Datenmigration?", a: "Ja, unser Expertenteam unterstützt Sie beim Migrationsprozess." }
       ]
    }
  };

  const t = contentDict[lang] || contentDict.tr;
  const selectedFAQs = faqDatabase[serviceId]?.[lang] || faqDatabase["default"][lang];

  return [
    { type: 'intro', content: baseDesc ? `${baseDesc} ${t.introBase}` : `${title} ${t.introBase} ${t.introEnd}` },
    { type: 'paragraph', content: t.archP1 },
    { type: 'heading', content: t.archTitle },
    { type: 'paragraph', content: t.archP2 },
    { type: 'heading', content: t.secTitle },
    { type: 'paragraph', content: t.secP1 },
    { type: 'list', items: t.listItems },
    { type: 'heading', content: t.faqTitle },
    { type: 'faq', items: selectedFAQs }
  ];
};

// --- İÇERİK VERİTABANI (STANDARDIZE EDİLMİŞ YAPILAR) ---
const translations = {
  tr: {
    topbar: { new: "Yeni: GPU Cloud Yayında!", panel: "Müşteri Paneli" },
    nav: { ai: "YAPAY ZEKA", cloud: "CLOUD", services: "HİZMETLER", solutions: "ÇÖZÜMLER", corporate: "KURUMSAL", blog: "BLOG", contact: "İLETİŞİM" },
    common: { features: "Öne Çıkan Özellikler", getStarted: "Hemen Başlayın", contactExpert: "Mühendise Danışın", techSpecs: "Teknik Özellikler", longDescTitle: "Hizmet Detayları ve Mimari" },
    hero: { title: "Kurumsal Bulut Çözümleri", subtitle: "İşletmenizi geleceğe taşıyacak yüksek performanslı, güvenli ve ölçeklenebilir bulut altyapısı.", cta: "Çözümleri İncele", stats: ["%99.99 SLA", "ISO 27001", "7/24 Destek"] },
    menus: {
      ai: { 
        title: "Yapay Zeka", 
        desc: "Geleceği şekillendiren AI teknolojileri.", 
        items: [ 
          { id: "llm-service", title: "LLM-as-a-Service", desc: "Yüksek performanslı LLM altyapısı." }, 
          { id: "ai-as-a-service", title: "AI-as-a-Service", desc: "İş süreçlerinize anında AI entegrasyonu." }, 
          { id: "ai-marketplace", title: "AI Marketplace", desc: "Sektörel hazır modeller." }, 
          { id: "agentic-ai", title: "Agentic AI", desc: "Otonom yapay zeka ajanları." },
          { id: "gpu-service", title: "GPU as a Service", desc: "NVIDIA H100 & A100 kümeleri." } 
        ] 
      },
      cloud: { 
        title: "Cloud Altyapısı", 
        desc: "Ölçeklenebilir, güvenli ve esnek bulut çözümleri.",
        groups: [
          {
            title: "Private Cloud",
            items: [
              { id: "iaas", title: "Infrastructure as a Service", desc: "Ölçeklenebilir bilgi işlem kaynakları." },
              { id: "paas", title: "Platform as a Service", desc: "Uygulama geliştirme platformu." },
              { id: "storage-service", title: "Storage as a Service", desc: "Güvenli depolama çözümleri." },
              { id: "draas", title: "Disaster Recovery", desc: "Felaket kurtarma hizmeti." },
              { id: "baas", title: "Backup as a Service", desc: "Yedekleme hizmeti." },
              { id: "cloud-server", title: "Cloud Server", desc: "Yüksek performanslı sunucular." },
              { id: "caas", title: "Container as a Service", desc: "Konteyner yönetimi." },
              { id: "vps", title: "VPS Server", desc: "Sanal özel sunucular." },
              { id: "vds", title: "VDS Server", desc: "Sanal dedike sunucular." },
              { id: "dbaas", title: "Database as a Service", desc: "Yönetilen veritabanı." },
              { id: "security-service", title: "Security as a Service", desc: "Bulut güvenliği." },
              { id: "vdi", title: "Virtual Desktop (VDI)", desc: "Sanal masaüstü altyapısı." },
              { id: "ai-cloud", title: "AI Cloud", desc: "Yapay zeka odaklı bulut." }
            ]
          },
          {
            title: "Hybrid & SAP",
            items: [
              { id: "hybrid-cloud", title: "Hybrid Cloud", desc: "Optimum bulut çevikliği." },
              { id: "sap-s4hana", title: "SAP S/4Hana aaS", desc: "Yönetilen SAP altyapısı." },
              { id: "sap-backup", title: "SAP Backup", desc: "SAP verileri için yedekleme." },
              { id: "sap-monitoring", title: "SAP Monitoring", desc: "Performans izleme." }
            ]
          }
        ]
      },
      services: { 
        title: "Yönetilen Hizmetler", 
        desc: "İşinize odaklanın, gerisini bize bırakın.",
        groups: [
          {
            title: "Yönetim & İzleme",
            items: [
              { id: "multi-cloud", title: "Multi-Cloud Mgmt", desc: "Çoklu bulut yönetimi." },
              { id: "hybrid-mgmt", title: "Hybrid-Cloud Mgmt", desc: "Hibrit yapı yönetimi." },
              { id: "public-mgmt", title: "Public Cloud Mgmt", desc: "Genel bulut yönetimi." },
              { id: "db-mgmt", title: "Database Mgmt", desc: "Veritabanı yönetimi." },
              { id: "monitoring", title: "Monitoring Mgmt", desc: "7/24 İzleme." },
              { id: "container-mgmt", title: "Container Mgmt", desc: "K8s ve Docker yönetimi." }
            ]
          },
          {
            title: "Güvenlik & Danışmanlık",
            items: [
              { id: "cloud-migration", title: "Cloud Migration", desc: "Sorunsuz taşıma." },
              { id: "cloud-opt", title: "Cloud Optimization", desc: "Maliyet ve performans." },
              { id: "cloud-sec-mgmt", title: "Cloud Security", desc: "Güvenlik yönetimi." },
              { id: "iot-mgmt", title: "IoT Management", desc: "Nesnelerin interneti." },
              { id: "consulting", title: "Cloud Consulting", desc: "Uzman danışmanlık." },
              { id: "soc", title: "SOC Hizmeti", desc: "Güvenlik operasyonları." }
            ]
          }
        ] 
      },
      solutions: { 
        title: "Çözümler", 
        desc: "Sektörel ve teknolojik uçtan uca çözümler.", 
        groups: [ 
          { 
            title: "DevOps", 
            items: [ 
              { id: "kubernetes", title: "Kubernetes", desc: "Orkestrasyon." }, 
              { id: "docker", title: "Docker", desc: "Konteynerizasyon." }, 
              { id: "rancher", title: "Rancher", desc: "K8s yönetimi." },
              { id: "app-modern", title: "App Modernization", desc: "Uygulama modernizasyonu." }
            ] 
          }, 
          { 
            title: "Güvenlik", 
            items: [ 
              { id: "ids", title: "IDS", desc: "Saldırı tespiti." }, 
              { id: "ips", title: "IPS", desc: "Saldırı önleme." },
              { id: "waf", title: "WAF", desc: "Web güvenlik duvarı." },
              { id: "siem", title: "SIEM", desc: "Olay yönetimi." },
              { id: "dlp", title: "DLP Monitoring", desc: "Veri kaybı önleme." },
              { id: "firewall", title: "Firewall", desc: "Ağ güvenliği." }
            ] 
          },
          { 
            title: "Veritabanı", 
            items: [ 
              { id: "mysql", title: "MySQL", desc: "İlişkisel veritabanı." }, 
              { id: "mongo", title: "MongoDB", desc: "NoSQL çözümü." },
              { id: "redis", title: "Redis", desc: "Önbellekleme." },
              { id: "elasticsearch", title: "Elasticsearch", desc: "Arama motoru." }
            ] 
          },
          {
            title: "Sektörel",
            items: [
              { id: "finance", title: "Finans Bulutu", desc: "BDDK uyumlu." },
              { id: "retail", title: "Perakende & E-Ticaret", desc: "Yüksek trafik." }
            ]
          }
        ] 
      },
      corporate: { 
        title: "Kurumsal", 
        desc: "BirCloud dünyasını keşfedin.", 
        items: [ 
          { id: "about-us", title: "Hakkımızda", desc: "Biz Kimiz?" }, 
          { id: "why-us", title: "Neden BirCloud?", desc: "Fark yaratan özellikler." },
          { id: "press", title: "Basında Biz", desc: "Haberler ve duyurular." },
          { id: "success-stories", title: "Başarı Hikayeleri", desc: "Müşteri deneyimleri." },
          { id: "career", title: "Kariyer Merkezi", desc: "Açık pozisyonlar." },
          { id: "certificates", title: "Sertifikalarımız", desc: "Kalite standartları." },
          { id: "info-sec-policy", title: "Politikalarımız", desc: "ISO 27001 ve diğerleri." },
          { id: "webinars", title: "Webinarlar", desc: "Eğitim ve etkinlikler." }
        ] 
      }
    },
    features: { title: "Keşfedin", subtitle: "İşletmeniz için en uygun altyapı", btnText: "İncele" },
    aiSection: { label: "DÖNÜŞÜM", titlePart1: "Geleceği", titlePart2: "Şekillendir", titlePart3: "", desc: "Yapay zeka altyapısı.", btn: "Başla" },
    footer: { 
      desc: "Dijital Gelecek.", 
      status: "Sistem Durumu: Çalışıyor", 
      copyright: "© 2025 BirCloud.", 
      address: "Biruni Teknopark Kazlıçeşme, Cinoğlu Çk. No:4, 34020 Zeytinburnu/İstanbul" 
    }
  },
  en: {
    topbar: { new: "New: GPU Cloud Live!", panel: "Customer Panel" },
    nav: { ai: "AI", cloud: "CLOUD", services: "SERVICES", solutions: "SOLUTIONS", corporate: "CORPORATE", blog: "BLOG", contact: "CONTACT" },
    common: { features: "Key Features", getStarted: "Get Started", contactExpert: "Contact Engineer", techSpecs: "Technical Specs", longDescTitle: "Service Details & Architecture" },
    hero: { title: "Enterprise Cloud Solutions", subtitle: "High performance, secure and scalable cloud infrastructure to drive your business forward.", cta: "Explore Solutions", stats: ["99.9% SLA", "ISO 27001", "24/7 Support"] },
    menus: {
      ai: { 
        title: "AI Solutions", 
        desc: "Future shaping AI technologies.", 
        items: [ 
          { id: "llm-service", title: "LLM-as-a-Service", desc: "High performance LLM infrastructure." }, 
          { id: "ai-as-a-service", title: "AI-as-a-Service", desc: "Instant AI integration." }, 
          { id: "ai-marketplace", title: "AI Marketplace", desc: "Ready models." }, 
          { id: "agentic-ai", title: "Agentic AI", desc: "Autonomous AI agents." },
          { id: "gpu-service", title: "GPU as a Service", desc: "NVIDIA H100 & A100 clusters." } 
        ] 
      },
      cloud: { 
        title: "Cloud Infrastructure", 
        desc: "Scalable, secure and flexible.", 
        groups: [
          {
            title: "Private Cloud",
            items: [
              { id: "iaas", title: "Infrastructure as a Service", desc: "Scalable compute." },
              { id: "paas", title: "Platform as a Service", desc: "App platform." },
              { id: "storage-service", title: "Storage as a Service", desc: "Secure storage." },
              { id: "draas", title: "Disaster Recovery", desc: "DR service." },
              { id: "baas", title: "Backup as a Service", desc: "Backup service." },
              { id: "cloud-server", title: "Cloud Server", desc: "High performance servers." },
              { id: "caas", title: "Container as a Service", desc: "Container mgmt." },
              { id: "vps", title: "VPS Server", desc: "Virtual private servers." },
              { id: "vds", title: "VDS Server", desc: "Virtual dedicated servers." },
              { id: "dbaas", title: "Database as a Service", desc: "Managed DB." },
              { id: "security-service", title: "Security as a Service", desc: "Cloud security." },
              { id: "vdi", title: "Virtual Desktop (VDI)", desc: "VDI infrastructure." },
              { id: "ai-cloud", title: "AI Cloud", desc: "AI focused cloud." }
            ]
          },
          {
            title: "Hybrid & SAP",
            items: [
              { id: "hybrid-cloud", title: "Hybrid Cloud", desc: "Cloud agility." },
              { id: "sap-s4hana", title: "SAP S/4Hana aaS", desc: "Managed SAP infra." },
              { id: "sap-backup", title: "SAP Backup", desc: "SAP backup." },
              { id: "sap-monitoring", title: "SAP Monitoring", desc: "Performance monitoring." }
            ]
          }
        ]
      },
      services: { 
        title: "Managed Services", 
        desc: "Focus on business, we handle the rest.", 
        groups: [
          {
            title: "Management & Monitoring",
            items: [
              { id: "multi-cloud", title: "Multi-Cloud Mgmt", desc: "Multi cloud mgmt." },
              { id: "hybrid-mgmt", title: "Hybrid-Cloud Mgmt", desc: "Hybrid mgmt." },
              { id: "public-mgmt", title: "Public Cloud Mgmt", desc: "Public cloud mgmt." },
              { id: "db-mgmt", title: "Database Mgmt", desc: "DB mgmt." },
              { id: "monitoring", title: "Monitoring Mgmt", desc: "24/7 Monitoring." },
              { id: "container-mgmt", title: "Container Mgmt", desc: "K8s & Docker mgmt." }
            ]
          },
          {
            title: "Security & Consulting",
            items: [
              { id: "cloud-migration", title: "Cloud Migration", desc: "Seamless migration." },
              { id: "cloud-opt", title: "Cloud Optimization", desc: "Cost & performance." },
              { id: "cloud-sec-mgmt", title: "Cloud Security", desc: "Security mgmt." },
              { id: "iot-mgmt", title: "IoT Management", desc: "IoT solutions." },
              { id: "consulting", title: "Cloud Consulting", desc: "Expert consulting." },
              { id: "soc", title: "SOC Service", desc: "Security ops." }
            ]
          }
        ] 
      },
      solutions: { 
        title: "Solutions", 
        desc: "Sectoral and technological solutions.", 
        groups: [ 
          { 
            title: "DevOps", 
            items: [ 
              { id: "kubernetes", title: "Kubernetes", desc: "Orchestration." }, 
              { id: "docker", title: "Docker", desc: "Containerization." }, 
              { id: "rancher", title: "Rancher", desc: "K8s mgmt." },
              { id: "app-modern", title: "App Modernization", desc: "App modernization." }
            ] 
          }, 
          { 
            title: "Security", 
            items: [ 
              { id: "ids", title: "IDS", desc: "Intrusion detection." }, 
              { id: "ips", title: "IPS", desc: "Intrusion prevention." },
              { id: "waf", title: "WAF", desc: "Web firewall." },
              { id: "siem", title: "SIEM", desc: "Event mgmt." },
              { id: "dlp", title: "DLP Monitoring", desc: "Data loss prevention." },
              { id: "firewall", title: "Firewall", desc: "Network security." }
            ] 
          },
          { 
            title: "Database", 
            items: [ 
              { id: "mysql", title: "MySQL", desc: "Relational DB." }, 
              { id: "mongo", title: "MongoDB", desc: "NoSQL." },
              { id: "redis", title: "Redis", desc: "Caching." },
              { id: "elasticsearch", title: "Elasticsearch", desc: "Search engine." }
            ] 
          },
          {
            title: "Sectoral",
            items: [
              { id: "finance", title: "Finance Cloud", desc: "Banking compliant." },
              { id: "retail", title: "Retail & E-Commerce", desc: "High traffic." }
            ]
          }
        ] 
      },
      corporate: { 
        title: "Corporate", 
        desc: "Discover BirCloud.", 
        items: [ 
          { id: "about-us", title: "About Us", desc: "Who we are?" }, 
          { id: "why-us", title: "Why BirCloud?", desc: "Features." },
          { id: "press", title: "Press", desc: "News." },
          { id: "success-stories", title: "Success Stories", desc: "Cases." },
          { id: "career", title: "Career", desc: "Jobs." },
          { id: "certificates", title: "Certificates", desc: "Standards." },
          { id: "info-sec-policy", title: "Policies", desc: "ISO 27001." },
          { id: "webinars", title: "Webinars", desc: "Events." }
        ] 
      }
    },
    features: { title: "Discover", subtitle: "Best infrastructure for your business", btnText: "Review" },
    aiSection: { label: "TRANSFORMATION", titlePart1: "Shape", titlePart2: "Future", titlePart3: "", desc: "With AI infrastructure.", btn: "Start" },
    footer: { 
      desc: "Digital Future.", 
      status: "System Status: Operational", 
      copyright: "© 2025 BirCloud.", 
      address: "Biruni Teknopark Kazlıçeşme, Cinoğlu Çk. No:4, 34020 Zeytinburnu/İstanbul" 
    }
  },
  de: {
    topbar: { new: "Neu: GPU Cloud Live!", panel: "Kundenpanel" },
    nav: { ai: "KI", cloud: "CLOUD", services: "DIENSTLEISTUNGEN", solutions: "LÖSUNGEN", corporate: "UNTERNEHMEN", blog: "BLOG", contact: "KONTAKT" },
    common: { features: "Hauptmerkmale", getStarted: "Starten", contactExpert: "Experten kontaktieren", techSpecs: "Technische Daten", longDescTitle: "Service-Details & Architektur" },
    hero: { title: "Unternehmens-Cloud-Lösungen", subtitle: "Hochleistungsfähige, sichere und skalierbare Cloud-Infrastruktur, um Ihr Unternehmen voranzubringen.", cta: "Lösungen erkunden", stats: ["99.9% SLA", "ISO 27001", "24/7 Support"] },
    menus: {
      ai: { 
        title: "KI-Lösungen", 
        desc: "Zukunftsweisende KI-Technologien.", 
        items: [ 
          { id: "llm-service", title: "LLM-Dienste", desc: "Hochleistungs-LLM." }, 
          { id: "ai-as-a-service", title: "KI-als-Dienst", desc: "Sofortige Integration." }, 
          { id: "ai-marketplace", title: "KI Marktplatz", desc: "Fertige Modelle." }, 
          { id: "agentic-ai", title: "Autonome Agenten", desc: "Smarte Arbeit." },
          { id: "gpu-service", title: "GPU als Dienst", desc: "NVIDIA H100 & A100." } 
        ] 
      },
      cloud: { 
        title: "Cloud Infrastruktur", 
        desc: "Skalierbar, sicher und flexibel.", 
        groups: [
          {
            title: "Private Cloud",
            items: [
              { id: "iaas", title: "Infrastructure as a Service", desc: "Skalierbare Rechenleistung." },
              { id: "paas", title: "Platform as a Service", desc: "App-Plattform." },
              { id: "storage-service", title: "Storage as a Service", desc: "Sicherer Speicher." },
              { id: "draas", title: "Disaster Recovery", desc: "Notfallwiederherstellung." },
              { id: "baas", title: "Backup as a Service", desc: "Backup-Dienst." },
              { id: "cloud-server", title: "Cloud Server", desc: "Hochleistungs-Server." },
              { id: "caas", title: "Container as a Service", desc: "Container-Verwaltung." },
              { id: "vps", title: "VPS Server", desc: "Virtuelle private Server." },
              { id: "vds", title: "VDS Server", desc: "Virtuelle dedizierte Server." },
              { id: "dbaas", title: "Database as a Service", desc: "Verwaltete Datenbank." },
              { id: "security-service", title: "Security as a Service", desc: "Cloud-Sicherheit." },
              { id: "vdi", title: "Virtual Desktop (VDI)", desc: "VDI-Infrastruktur." },
              { id: "ai-cloud", title: "KI Cloud", desc: "KI-fokussierte Cloud." }
            ]
          },
          {
            title: "Hybrid & SAP",
            items: [
              { id: "hybrid-cloud", title: "Hybrid Cloud", desc: "Cloud-Agilität." },
              { id: "sap-s4hana", title: "SAP S/4Hana aaS", desc: "Verwaltete SAP-Infra." },
              { id: "sap-backup", title: "SAP Backup", desc: "SAP Backup." },
              { id: "sap-monitoring", title: "SAP Monitoring", desc: "Leistungsüberwachung." }
            ]
          }
        ]
      },
      services: { 
        title: "Managed Services", 
        desc: "Fokus auf Geschäft, wir machen den Rest.", 
        groups: [
          {
            title: "Verwaltung & Überwachung",
            items: [
              { id: "multi-cloud", title: "Multi-Cloud Mgmt", desc: "Multi-Cloud." },
              { id: "hybrid-mgmt", title: "Hybrid-Cloud Mgmt", desc: "Hybrid-Mgmt." },
              { id: "public-mgmt", title: "Public Cloud Mgmt", desc: "Public-Cloud." },
              { id: "db-mgmt", title: "Database Mgmt", desc: "DB-Verwaltung." },
              { id: "monitoring", title: "Monitoring Mgmt", desc: "24/7 Überwachung." },
              { id: "container-mgmt", title: "Container Mgmt", desc: "K8s & Docker." }
            ]
          },
          {
            title: "Sicherheit & Beratung",
            items: [
              { id: "cloud-migration", title: "Cloud Migration", desc: "Nahtlose Migration." },
              { id: "cloud-opt", title: "Cloud Optimization", desc: "Kosten & Leistung." },
              { id: "cloud-sec-mgmt", title: "Cloud Security", desc: "Sicherheitsverwaltung." },
              { id: "iot-mgmt", title: "IoT Management", desc: "IoT-Lösungen." },
              { id: "consulting", title: "Cloud Consulting", desc: "Expertenberatung." },
              { id: "soc", title: "SOC Service", desc: "Sicherheitsbetrieb." }
            ]
          }
        ] 
      },
      solutions: { 
        title: "Lösungen", 
        desc: "Sektorale und technologische Lösungen.", 
        groups: [ 
          { 
            title: "DevOps", 
            items: [ 
              { id: "kubernetes", title: "Kubernetes", desc: "Orchestrierung." }, 
              { id: "docker", title: "Docker", desc: "Containerisierung." }, 
              { id: "rancher", title: "Rancher", desc: "K8s-Verwaltung." },
              { id: "app-modern", title: "App Modernization", desc: "App-Modernisierung." }
            ] 
          }, 
          { 
            title: "Sicherheit", 
            items: [ 
              { id: "ids", title: "IDS", desc: "Eindringlingserkennung." }, 
              { id: "ips", title: "IPS", desc: "Eindringlingsverhinderung." },
              { id: "waf", title: "WAF", desc: "Web-Firewall." },
              { id: "siem", title: "SIEM", desc: "Ereignisverwaltung." },
              { id: "dlp", title: "DLP Monitoring", desc: "Datenverlustprävention." },
              { id: "firewall", title: "Firewall", desc: "Netzwerksicherheit." }
            ] 
          }, 
          { 
            title: "Datenbank", 
            items: [ 
              { id: "mysql", title: "MySQL", desc: "Relational." }, 
              { id: "mongo", title: "MongoDB", desc: "NoSQL." },
              { id: "redis", title: "Redis", desc: "Caching." },
              { id: "elasticsearch", title: "Elasticsearch", desc: "Suchmaschine." }
            ] 
          },
          {
            title: "Sektoral",
            items: [
              { id: "finance", title: "Finanz Cloud", desc: "Bankkonform." },
              { id: "retail", title: "Einzelhandel & E-Commerce", desc: "Hoher Traffic." }
            ]
          }
        ] 
      },
      corporate: { 
        title: "Unternehmen", 
        desc: "Entdecken Sie BirCloud.", 
        items: [ 
          { id: "about-us", title: "Über uns", desc: "Wer sind wir?" }, 
          { id: "why-us", title: "Warum BirCloud?", desc: "Funktionen." },
          { id: "press", title: "Presse", desc: "Nachrichten." },
          { id: "success-stories", title: "Erfolgsgeschichten", desc: "Fälle." },
          { id: "career", title: "Karriere", desc: "Jobs." },
          { id: "certificates", title: "Zertifikate", desc: "Standards." },
          { id: "info-sec-policy", title: "Richtlinien", desc: "ISO 27001." },
          { id: "webinars", title: "Webinare", desc: "Veranstaltungen." }
        ] 
      }
    },
    features: { title: "Entdecken", subtitle: "Beste Infrastruktur für Ihr Unternehmen", btnText: "Prüfen" },
    aiSection: { label: "TRANSFORMATION", titlePart1: "Zukunft", titlePart2: "gestalten", titlePart3: "", desc: "Mit KI-Infrastruktur.", btn: "Start" },
    footer: { 
      desc: "Digitale Zukunft.", 
      status: "Systemstatus: Betriebsbereit", 
      copyright: "© 2025 BirCloud.", 
      address: "Biruni Teknopark Kazlıçeşme, Cinoğlu Çk. No:4, 34020 Zeytinburnu/İstanbul" 
    }
  }
};

// --- YENİ SAYFA BİLEŞENLERİ ---

const ContactPage = ({ onBack }) => (
  <div className="animate-fade-in bg-white min-h-screen font-sans">
    <div className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
           <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm self-start md:self-auto">
             <ArrowLeft size={16}/> Ana Sayfa
           </button>
           <h1 className="text-3xl font-bold">İletişim</h1>
           <div className="text-xs opacity-70 hidden md:block">Home / İletişim</div>
        </div>
    </div>

    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* İletişim Bilgileri */}
        <div className="lg:w-1/3 space-y-8">
          <h2 className="text-2xl font-bold text-slate-900 border-b pb-4 mb-6">Bize Ulaşın</h2>
          
          <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Adres</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Biruni Teknopark Kazlıçeşme, Cinoğlu Çk. No:4, 34020 Zeytinburnu/İstanbul
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Telefon</h3>
              <p className="text-slate-600 text-sm">
                +90 850 377 84 87
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">E-Posta</h3>
              <p className="text-slate-600 text-sm">
                info@bircloud.com
              </p>
            </div>
          </div>
        </div>

        {/* İletişim Formu */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Send size={24} className="text-orange-600"/> Mesaj Gönderin
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Adınız</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Adınız" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Soyadınız</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Soyadınız" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">E-Posta Adresi</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="ornek@sirket.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Telefon Numarası</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="05XX XXX XX XX" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Konu</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Mesajınızın konusu" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Mesajınız</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Bize iletmek istediğiniz mesaj..."></textarea>
              </div>
              <button type="button" className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors shadow-lg">
                Mesajı Gönder
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Harita */}
      <div className="w-full h-96 mt-20 bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.650490016335!2d28.91068897655383!3d40.98914697135316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caba8f99190149%3A0x6b45946328325785!2sBiruni%20Teknopark!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
          width="100%" 
          height="100%" 
          style={{border:0}} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="BirCloud Ofis Konumu"
        ></iframe>
      </div>
    </div>
  </div>
);

const AboutUsPage = ({ onBack }) => (
  <div className="animate-fade-in bg-[#FDFDFD] min-h-screen font-sans">
    {/* Hero Benzeri Başlık Alanı */}
    <div className="relative py-24 bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <button onClick={onBack} className="absolute left-4 top-4 md:left-0 md:top-0 flex items-center gap-2 text-white/60 hover:text-white transition-colors">
            <ArrowLeft size={16}/> Ana Sayfa
        </button>
        <span className="text-orange-500 font-bold tracking-wider uppercase mb-4 block">BirCloud</span>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">"Hep Bir Adım Önde!"</h1>
        <p className="max-w-3xl mx-auto text-slate-300 text-lg leading-relaxed">
          20 yılı aşkın sektör tecrübesine sahip uzman kadromuzla, güvenilir, ölçeklenebilir ve yüksek performanslı bulut altyapıları sunarak işletmelerin veri yönetimi, yedekleme, güvenlik ve iş sürekliliği süreçlerini en verimli şekilde yönetmelerine destek olmaktayız.
        </p>
      </div>
    </div>

    {/* Kartlar Alanı */}
    <div className="container mx-auto px-4 -mt-16 relative z-20 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Güvenilir Çözümler", desc: "Sürekli değişen dünyaya uyum sağlarken, en yeni teknolojileri hayatın ve iş dünyasının merkezine entegre ediyoruz." },
          { title: "Yenilikçi Teknolojiler", desc: "Sektörün öncü üreticileriyle güçlü iş birlikleri kurarak, en kaliteli ürün ve çözümleri sizlerin hizmetine sunuyoruz." },
          { title: "Çözüm Odaklı Yaklaşım", desc: "Müşterilerimizin ilgisini çeken, katma değer sağlayan ve maliyet avantajı sunan yenilikçi iş modelleri geliştiriyoruz." },
          { title: "Üstün Memnuniyet", desc: "İnovasyonu ve iş sürekliliğini merkeze alarak, müşteri memnuniyetini her zaman bir adım ileri taşıyoruz." }
        ].map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-orange-500 hover:-translate-y-2 transition-transform">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{card.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* İstatistikler */}
    <div className="bg-white py-20 mb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-center gap-16 text-center">
          <div>
            <div className="text-5xl md:text-6xl font-bold text-orange-500 mb-2">100%</div>
            <div className="text-slate-900 font-bold text-lg">Müşteri Memnuniyeti</div>
          </div>
          <div className="w-px h-24 bg-gray-200 hidden md:block"></div>
          <div>
            <div className="text-5xl md:text-6xl font-bold text-orange-500 mb-2">20</div>
            <div className="text-slate-900 font-bold text-lg">Yılı Aşkın Tecrübe</div>
          </div>
        </div>
      </div>
    </div>

    {/* Hakkımızda Metin & Görsel */}
    <div className="container mx-auto px-4 py-10 mb-20">
       <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
             <h2 className="text-3xl font-bold text-orange-500 mb-6">Hakkımızda</h2>
             <div className="prose-custom text-slate-600 text-lg">
                <p>
                  BirCloud olarak, 20 yıllık sektör deneyimine sahip uzman ekibimizle, Türkiye'de teknoloji ve sistem entegrasyonu alanında yenilikçi ve güvenilir çözümler sunuyoruz. 
                </p>
                <p>
                  Profesyonel yönetilebilir hizmetlerimiz sayesinde, işletmelerin BT altyapılarını kesintisiz, güvenli ve maksimum verimlilikle yönetmelerine olanak tanıyoruz.
                </p>
                <p>
                  Gelişen teknolojiye hızla uyum sağlayarak, farklı sektörlerde faaliyet gösteren müşterilerimize özelleştirilmiş, ölçeklenebilir ve sürdürülebilir çözümler sunuyoruz. Güçlü iş ortaklıklarımız ve derin teknik bilgi birikimimiz sayesinde, sistem entegrasyonu, bakım, destek ve yönetilebilir hizmetler konularında fark yaratan bir iş ortağı olmayı hedefliyoruz.
                </p>
             </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Team" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
             <div className="flex gap-6">
                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" alt="Working" className="rounded-2xl shadow-lg w-1/2 h-48 object-cover" />
                <div className="w-1/2 bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-center">
                   <p className="text-sm italic opacity-80">"20 yıllık deneyimimiz ve müşteri odaklı yaklaşımımızla, işletmenizin teknoloji altyapısını en üst seviyeye taşımak için buradayız."</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

const InfoSecurityPage = ({ onBack }) => (
  <div className="animate-fade-in bg-white min-h-screen font-sans">
     <div className="bg-[#004d40] text-white py-8">
        <div className="container mx-auto px-4 flex justify-between items-center">
           <button onClick={onBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm">
             <ArrowLeft size={16}/> Ana Sayfa
           </button>
           <h1 className="text-xl font-bold">Bilgi Güvenliği Politikası</h1>
           <div className="text-xs opacity-70">Home / Bilgi Güvenliği Politikası</div>
        </div>
     </div>

     <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="border border-gray-200 rounded-xl p-8 md:p-12 shadow-sm bg-white">
           <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center gap-2 text-3xl font-bold text-slate-800 mb-2">
                <img src={LOGO_URL} alt="BirCloud Logo" className="h-16 w-auto" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight mt-4">BİLGİ GÜVENLİĞİ POLİTİKAMIZ</h2>
           </div>

           <div className="bg-slate-50 p-6 rounded-lg text-sm text-slate-700 leading-relaxed mb-10 border border-slate-100">
             Bulut Bilişim Çözümleri, Her Türlü Bilgisayar Donanımı, Sistem Altyapı Ürünleri ve Yazılım Ürünlerinin Satışı, İhtiyaca Özel Yazılım Geliştirme, Destek Ve Yazılım Danışmanlık Hizmetleri İle Network Ve Siber Güvenlik Süreçlerinin Yönetimi kapsamı dahilindeki faaliyetlerimizin ISO 27001:2022 standardına uygun yürütülmesini garanti altına alır.
           </div>

           <h3 className="font-bold text-lg text-slate-900 mb-6 border-b border-gray-100 pb-2">Bilgi Güvenliği Yönetim Sistemi Politikamız;</h3>
           
           <ul className="space-y-3 text-slate-700 text-sm list-none">
             {[
               "Bilgi Güvenliği Yönetim Sistemini TS/ISO 27001:2022'e göre yönetmeyi,",
               "Bilgi varlıklarımızı korumak için, mevcut en iyi uygulamaları esas alarak varlıkların saklanması, iletilmesi, değiştirilmesi, erişilmesi, işlenmesi faaliyetlerini kontrol altına almayı, görevler ayrılığı prensibi ile süreç içi kontrollerin kurulmuş olmasını sağlamayı,",
               "Bilginin kullanılabilirliğini, bütünlüğünü ve gizliliğini korumayı,",
               "Güvenli alanlarda saklanan varlıklar için fiziksel güvenlik kontrolleri uygulamayı,",
               "Bilgi varlıkları üzerinde oluşabilecek riskleri değerlendirmeyi ve yönetmeyi,",
               "Şirketimizin güvenilirliğini ve itibarını korumayı,",
               "Bilgi güvenliğinin ihlali durumunda gerekli görülen yaptırımları uygulamayı,",
               "Bilgi güvenliğinin ihlaline ilişkin raporlamaların yapılabilmesi ve en kısa sürede aksiyonların alınması amacıyla, gerekli idari yapı, kaynak ve altyapının oluşturulmasının sağlanmasını,",
               "Tabi olduğu ulusal, uluslararası düzenlemelerden, yasal ve ilgili mevzuat gereklerini yerine getirmekten, anlaşmalardan doğan yükümlülüklerini karşılamaktan, iç ve dış paydaşlara yönelik kurumsal sorumluluklarından kaynaklanan bilgi güvenliği gereksinimlerini sağlamayı,",
               "İş / Hizmet sürekliliğine bilgi güvenliği tehditlerinin etkisini azaltmayı, işin sürekliliğini ve sürdürülebilirliğini sağlamayı,",
               "Bilgi Güvenliği Yönetim Sistemine uyum ve sürekli iyileştirmeyi gözetmek için, denetimlerde bulunmayı ve bunların sonuçlarını yönetimin gözden geçirme toplantılarında dikkate almayı,",
               "Bu politikayı tüm çalışanlarımıza duyurmayı ve politikanın uygulamaya konmasında gereken kaynağı ve eğitimi sağlamayı,",
               "Bilgi Güvenliği konusunda tüm paydaşlarımızın bilinçlendirilmesi yönünde sürekli çalışma yapmayı,",
               "Kurulan kontrol altyapısı ile bilgi güvenliği seviyesini korumayı ve iyileştirmeyi taahhüt eder."
             ].map((item, i) => (
               <li key={i} className="flex gap-3 items-start">
                  <ChevronRight size={16} className="text-orange-500 mt-1 flex-shrink-0" />
                  <span>{item}</span>
               </li>
             ))}
           </ul>

           <div className="mt-12 text-center">
              <a 
                href="https://www.bircloud.com/tech/wp-content/uploads/2025/08/PLT.32-Bilgi-Guvenligi-Politikasi.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex bg-slate-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-900 transition-colors items-center gap-2 mx-auto"
              >
                 <FileText size={18} /> Dokümanı İndirmek İçin Tıklayınız
              </a>
              <div className="text-[10px] text-gray-400 mt-6 text-right">
                 PLT.32 Bilgi Güvenliği Politikası - Yayın Tarihi: 02.01.2025 - Rev: 00
              </div>
           </div>
        </div>
     </div>
  </div>
);

// --- BİLEŞENLER ---

const ServiceDetailPage = ({ item, lang, onBack }) => {
  const t = translations[lang];
  const bgImage = serviceImages[item.id] || serviceImages["default"];
   
  // Pass item.id to generateDeepContent
  const detailedContent = generateDeepContent(item.title, item.desc, lang, item.id);
  
  // Dynamic Features
  const dynamicFeatures = getServiceFeatures(item.id, lang);

  // Dynamic Specs Logic
  let specs = [
    "Uptime: %99.99 SLA",
    "Lokasyon: Tier-3+ DC",
    "Security: Arbor DDoS",
    "Support: 7/24 Expert"
  ];
  
  if(item.id && item.id.includes("gpu")) {
      specs = ["GPU: NVIDIA H100/A100", "VRAM: 80GB / Card", "Network: Infiniband", "Framework: PyTorch/TF"];
  } else if(item.id && item.id.includes("storage")) {
      specs = ["Type: Object S3", "Durability: 99.999%", "Encryption: AES-256", "Access: Public/Private"];
  } else if(item.id && (item.id.includes("server") || item.id.includes("vps"))) {
      specs = ["CPU: Intel Xeon / AMD EPYC", "RAM: DDR4 ECC", "Disk: NVMe SSD", "Port: 1-10 Gbps"];
  }

  return (
    <div className="animate-fade-in bg-white min-h-screen font-sans">
      <div className="relative text-white py-32 lg:py-48 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${bgImage})` }}
        ></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/70 backdrop-blur-[2px]"></div>
        
        <div className="container mx-auto px-4 relative z-20">
          <button onClick={onBack} className="flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors group text-sm font-medium">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> {t.nav.backToHome}
          </button>
          
          <div className="flex flex-col lg:flex-row gap-16 items-start">
             <div className="lg:w-2/3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6 bg-orange-500/20 border border-orange-500/40 text-orange-300 backdrop-blur-md">
                   <Cloud size={12} /> Cloud Solution
                </div>
                <h1 className="text-4xl lg:text-7xl font-bold mb-8 leading-tight tracking-tight drop-shadow-xl">{item.title}</h1>
                <p className="text-xl lg:text-2xl text-gray-300 mb-10 leading-relaxed max-w-3xl font-light">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-bold shadow-xl shadow-orange-900/20 transition-all flex items-center gap-2 hover:-translate-y-1">
                    {t.common.getStarted} <ArrowRight size={18} />
                  </button>
                  <button className="bg-white/5 hover:bg-white/10 border border-white/20 text-white px-10 py-4 rounded-xl font-bold transition-all backdrop-blur-sm hover:border-white/40">
                    {t.common.contactExpert}
                  </button>
                </div>
             </div>
             
             <div className="lg:w-1/3 w-full">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                   <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6 pb-4 border-b border-white/10">Metrikler / Metrics</h3>
                   <div className="grid grid-cols-1 gap-6">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Activity size={20}/></div>
                           <span className="text-gray-300">Uptime SLA</span>
                         </div>
                         <span className="text-xl font-bold text-white">%99.99</span>
                      </div>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-green-500/20 rounded-lg text-green-400"><Zap size={20}/></div>
                           <span className="text-gray-300">Port</span>
                         </div>
                         <span className="text-xl font-bold text-white">40 Gbps</span>
                      </div>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><ShieldCheck size={20}/></div>
                           <span className="text-gray-300">DDoS</span>
                         </div>
                         <span className="text-xl font-bold text-white">L7</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="py-24 bg-white border-b border-gray-100">
         <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-20">
               
               <div className="lg:w-2/3">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                     <BookOpen className="text-orange-600"/> {t.common.longDescTitle}
                  </h2>
                  
                  <div className="prose-custom text-lg text-gray-600">
                    {detailedContent.map((block, idx) => {
                      if (block.type === 'intro') return <p key={idx} className="font-medium text-xl text-gray-800 border-l-4 border-orange-500 pl-6 mb-8">{block.content}</p>;
                      if (block.type === 'heading') return <h3 key={idx}>{block.content}</h3>;
                      if (block.type === 'paragraph') return <p key={idx}>{block.content}</p>;
                      if (block.type === 'list') return <ul key={idx}>{block.items.map((li, i) => <li key={i}>{li}</li>)}</ul>;
                      if (block.type === 'faq') return (
                        <div key={idx} className="space-y-4 mt-6">
                          {block.items.map((faq, i) => (
                            <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                              <h4 className="font-bold text-gray-900 flex items-start gap-2 mb-2"><HelpCircle size={20} className="text-orange-500 mt-1 flex-shrink-0"/> {faq.q}</h4>
                              <p className="text-gray-600 pl-7 text-base">{faq.a}</p>
                            </div>
                          ))}
                        </div>
                      );
                      return null;
                    })}
                  </div>
               </div>

               <div className="lg:w-1/3 space-y-12">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Star size={20} className="text-yellow-500"/> {t.common.features}</h3>
                    <div className="space-y-4">
                      {dynamicFeatures.map((feat, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-orange-50 hover:border-orange-100 transition-colors">
                          <CheckCircle size={20} className="text-orange-500 flex-shrink-0" />
                          <span className="font-semibold text-gray-700">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900 text-gray-300 rounded-3xl p-8 shadow-xl">
                      <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                        <Settings size={22}/> {t.common.techSpecs}
                      </h3>
                      <div className="space-y-5">
                        {specs.map((spec, i) => (
                           <div key={i} className="flex items-start gap-4 pb-4 border-b border-gray-800 last:border-0 last:pb-0">
                              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></div>
                              <span className="font-mono text-sm leading-relaxed">{spec}</span>
                           </div>
                        ))}
                      </div>
                      <div className="mt-8 pt-6 border-t border-gray-800">
                         <button className="w-full bg-white text-slate-900 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                            Docs
                         </button>
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- MEGA MENÜ ITEM ---
const MegaMenuItem = ({ icon: Icon, title, desc, onClick }) => (
  <div onClick={onClick} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/80 hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer group border border-transparent hover:border-orange-100/50 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
    <div className="p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-sm text-gray-500 rounded-xl group-hover:from-orange-500 group-hover:to-orange-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/30 transition-all duration-300 flex-shrink-0 group-hover:scale-110">
      {Icon ? <Icon size={24} className="transition-transform duration-300" /> : <Cloud size={24} />}
    </div>
    <div>
      <h4 className="font-bold text-gray-900 text-sm group-hover:text-orange-600 transition-colors duration-200 flex items-center gap-2">
         {title} 
         <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-orange-400" />
      </h4>
      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed group-hover:text-slate-600 line-clamp-2">{desc}</p>
    </div>
  </div>
);

// --- SERVİS KARTI ---
const ServiceCard = ({ icon: Icon, title, desc, btnText, onClick }) => (
  <div onClick={onClick} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all hover:-translate-y-2 h-full flex flex-col cursor-pointer group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-orange-50 transition-colors"></div>
    
    <div className="w-14 h-14 bg-blue-50/50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm relative z-10">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{title}</h3>
    <p className="text-gray-500 mb-6 flex-grow leading-relaxed relative z-10">{desc}</p>
    <div className="w-full h-px bg-gray-100 mb-4 group-hover:bg-orange-100 transition-colors"></div>
    <span className="text-orange-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all relative z-10">
      {btnText} <ArrowRight size={16} />
    </span>
  </div>
);

// --- ANA UYGULAMA ---

export default function App() {
  const [lang, setLang] = useState('tr');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
   
  const [activePage, setActivePage] = useState('home');
  const [currentServiceId, setCurrentServiceId] = useState(null);
  const leaveTimeoutRef = useRef(null);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownEnter = (menu) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const handleDropdownLeave = () => {
    leaveTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const navigateTo = (item) => {
    setCurrentServiceId(item.id);
    setActivePage('detail');
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };
  
  const navigateToContact = () => {
    setCurrentServiceId('contact');
    setActivePage('detail');
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setActivePage('home');
    setCurrentServiceId(null);
    window.scrollTo(0, 0);
  };

  const getIconForIndex = (index) => {
    const icons = [Cloud, Shield, Server, Database, Globe, LayoutGrid, Lock, Cpu, RefreshCw, Box, Key, Eye, FileText, Settings, Share2, Monitor, Anchor, Fingerprint, Search, Rocket];
    return icons[index % icons.length];
  };

  // Menü öğesini tüm yapı içinde bulmak için yardımcı fonksiyon
  const findPageContent = (menus, pageId) => {
    if (!menus) return null;
    let allItems = [];
    
    // Helper to extract items recursively
    const extractItems = (obj) => {
      if (obj.items) {
        allItems = [...allItems, ...obj.items];
        // If items also have groups or nested items (not current structure but safe)
        obj.items.forEach(extractItems);
      }
      if (obj.groups) {
        obj.groups.forEach(g => extractItems(g));
      }
    };

    Object.values(menus).forEach(menu => extractItems(menu));
    
    return allItems.find(item => item.id === pageId);
  };

  const activeContentItem = currentServiceId ? findPageContent(t.menus, currentServiceId) : null;

  const renderContent = () => {
      if (activePage === 'home') {
          return (
            <>
              <section className="relative bg-slate-900 text-white py-24 lg:py-40 overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none -mr-40 -mt-40 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -ml-20 -mb-20"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
                
                <div className="container mx-auto px-4 relative z-10">
                  <div className="max-w-4xl mx-auto text-center animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-orange-300 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide mb-8 backdrop-blur-md">
                       <Rocket size={12} /> NEXT-GEN CLOUD
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8 tracking-tight">
                      {t.hero.title.split(' ').slice(0, -1).join(' ')} <br/>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{t.hero.title.split(' ').pop()}</span>
                    </h1>
                    <p className="text-lg lg:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">{t.hero.subtitle}</p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                      <button onClick={() => navigateTo(t.menus.cloud.groups[0].items[5])} className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-xl shadow-orange-900/30 flex items-center justify-center gap-2 hover:-translate-y-1">
                         {t.hero.cta} <ArrowRight size={18} />
                      </button>
                      <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-4 rounded-xl font-bold transition-all backdrop-blur-sm flex items-center justify-center gap-2 hover:border-white/30">
                         Talk to Sales
                      </button>
                    </div>
                    <div className="mt-16 flex flex-wrap justify-center gap-4 lg:gap-12 text-sm font-semibold text-slate-400">
                       {t.hero.stats.map((stat, i) => (
                          <div key={i} className="flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                             <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div> {stat}
                          </div>
                       ))}
                    </div>
                  </div>
                </div>
              </section>
              
              <section className="py-24 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.05)] border-t border-gray-100">
                <div className="container mx-auto px-4">
                  <div className="text-center mb-20">
                     <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">{t.features.title}</h2>
                     <p className="text-slate-500 max-w-2xl mx-auto text-lg">{t.features.subtitle}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                     <ServiceCard icon={Cloud} title="Multi-Cloud" desc="AWS, Azure & Local Cloud Management." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.services.groups[0].items[0])} />
                     <ServiceCard icon={Shield} title="Cloud Security" desc="WAF & DDoS Protection." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.services.groups[1].items[2])} />
                     <ServiceCard icon={Server} title="Cloud Server" desc="NVMe High Perf Servers." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.cloud.groups[0].items[5])} />
                     <ServiceCard icon={Database} title="DBaaS" desc="Managed PostgreSQL / MySQL." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.cloud.groups[0].items[9])} />
                     
                     <ServiceCard icon={Cpu} title="GPU Cloud" desc="H100/A100 AI Training." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.ai.items[4])} />
                     <ServiceCard icon={LayoutGrid} title="Kubernetes" desc="Managed K8s Clusters." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.solutions.groups[0].items[0])} />
                     <ServiceCard icon={Lock} title="Disaster Recovery" desc="Business Continuity." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.cloud.groups[0].items[3])} />
                     <ServiceCard icon={Globe} title="CDN" desc="Global Content Delivery." btnText={t.features.btnText} onClick={() => navigateTo(t.menus.cloud.groups[0].items[0])} />
                  </div>
                </div>
              </section>
              
              <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-gray-200">
                 <div className="container mx-auto px-4">
                   <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden relative shadow-2xl">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/30 blur-[150px] rounded-full pointer-events-none"></div>
                     
                     <div className="flex flex-col lg:flex-row items-center relative z-10 p-8 lg:p-20 gap-16">
                        <div className="lg:w-1/2">
                           <span className="text-orange-500 font-bold tracking-widest text-xs mb-4 block uppercase">{t.aiSection.label}</span>
                           <h2 className="text-4xl lg:text-6xl font-bold mb-8 text-white leading-tight">
                             {t.aiSection.titlePart1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{t.aiSection.titlePart2}</span>
                             <br/>{t.aiSection.titlePart3}
                           </h2>
                           <p className="text-slate-400 mb-10 text-xl leading-relaxed">{t.aiSection.desc}</p>
                           <button onClick={() => navigateTo(t.menus.ai.items[1])} className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-xl">
                             {t.aiSection.btn}
                           </button>
                        </div>
                        <div className="lg:w-1/2 w-full">
                           <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                              <div className="space-y-4">
                                {t.menus.ai.items.slice(0,4).map((item, i) => (
                                  <div key={i} onClick={() => navigateTo(item)} className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-5">
                                       <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">{i + 1}</div>
                                       <div>
                                          <span className="font-bold text-lg text-white block group-hover:text-orange-300 transition-colors">{item.title}</span>
                                          <span className="text-xs text-slate-400">{item.desc}</span>
                                       </div>
                                    </div>
                                    <ArrowRight className="text-slate-600 group-hover:text-white transition-colors" />
                                  </div>
                                ))}
                              </div>
                           </div>
                        </div>
                     </div>
                   </div>
                 </div>
              </section>
            </>
          );
      } else if (currentServiceId === 'about-us') {
          return <AboutUsPage onBack={goHome} />;
      } else if (currentServiceId === 'info-sec-policy') {
          return <InfoSecurityPage onBack={goHome} />;
      } else if (currentServiceId === 'contact') {
          return <ContactPage onBack={goHome} />;
      } else {
          return <ServiceDetailPage item={activeContentItem || {}} lang={lang} onBack={goHome} />;
      }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-gray-800 overflow-x-hidden">
      <CustomStyles />
      
      {/* TOP BAR */}
      <div className="bg-slate-900 py-2.5 text-xs font-medium text-slate-300 hidden md:block relative z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-8">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Phone size={14} /> +90 850 377 84 87</span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Mail size={14} /> info@bircloud.com</span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-orange-400"><Zap size={14} /> {t.topbar.new}</span>
          </div>
          <div className="flex gap-6 items-center">
            <div className="flex gap-2">
              {['tr', 'en', 'de'].map((l) => (
                <button key={l} onClick={() => setLang(l)} className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-colors ${lang === l ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white bg-slate-800'}`}>{l}</button>
              ))}
            </div>
            <a href="#" className="flex items-center gap-2 hover:text-white transition-colors bg-slate-800 px-3 py-1 rounded-full"><Lock size={12} /> {t.topbar.panel}</a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-lg py-3 backdrop-blur-md' : 'glass-nav py-4'}`}>
        <div className="container mx-auto px-4 relative">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-2xl font-bold text-slate-900 cursor-pointer group" onClick={goHome}>
              <img src={LOGO_URL} alt="BirCloud Logo" className="h-10 w-auto" />
            </div>

            <div className="hidden lg:flex items-center gap-1 font-semibold text-sm text-slate-600">
              {['ai', 'cloud', 'services', 'solutions', 'corporate'].map((menuKey) => (
                <div key={menuKey} className="group px-4 py-3 cursor-pointer static" onMouseEnter={() => handleDropdownEnter(menuKey)} onMouseLeave={handleDropdownLeave}>
                  <button className={`flex items-center gap-1.5 transition-colors ${activeDropdown === menuKey ? 'text-orange-600' : 'hover:text-orange-600'}`}>
                    {t.nav[menuKey]} <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === menuKey ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {activeDropdown === menuKey && (
                    <div className="absolute top-full left-0 w-full mega-menu-glass shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border-t border-slate-100 z-50 animate-slide-down origin-top transform">
                        <div className="container mx-auto px-4">
                           <div className="flex py-10">
                             {/* Sol Taraf: Menü Açıklaması */}
                             <div className="hidden md:block w-72 bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl mr-10 h-full border border-slate-100 shadow-inner relative overflow-hidden group/sidebar">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover/sidebar:opacity-50 transition-opacity duration-500"></div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2 relative z-10">{t.menus[menuKey].title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed mb-6 relative z-10">
                                   {t.menus[menuKey].desc}
                                </p>
                                {menuKey === 'ai' && (
                                  <div className="bg-white p-5 rounded-xl border border-orange-100 shadow-lg shadow-orange-100/50 relative overflow-hidden group/card cursor-pointer hover:-translate-y-1 transition-transform duration-300" onClick={() => navigateTo(t.menus.ai.items[4])}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-pink-600 opacity-0 group-hover/card:opacity-10 transition-opacity duration-300"></div>
                                    <div className="flex items-center gap-2 text-xs font-bold text-orange-600 mb-2"><Sparkles size={12} fill="currentColor"/> ÖNE ÇIKAN</div>
                                    <div className="font-bold text-slate-900 text-base mb-1">GPU Cloud</div>
                                    <p className="text-xs text-slate-500 leading-relaxed">H100 Kümeleri ile Yapay Zeka Eğitimi.</p>
                                  </div>
                                )}
                             </div>

                             {/* Sağ Taraf: Linkler */}
                             <div className="flex-1">
                               {t.menus[menuKey].groups ? (
                                  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8">
                                     {t.menus[menuKey].groups.map((group, i) => (
                                       <div key={i}>
                                          <h4 className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-4 border-b border-orange-100 pb-2">{group.title}</h4>
                                          <div className="space-y-2">
                                            {group.items.map((item, j) => (
                                              <div key={j} onClick={() => navigateTo(item)} className="flex items-start gap-2 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-all duration-200 group/item">
                                                <div className="mt-0.5 text-orange-500 opacity-70 group-hover/item:opacity-100">
                                                  {iconMap[item.id] ? React.createElement(iconMap[item.id], { size: 16 }) : <Cloud size={16}/>}
                                                </div>
                                                <div>
                                                  <div className="font-bold text-sm text-slate-700 group-hover/item:text-orange-700 transition-colors">{item.title}</div>
                                                  <div className="text-[10px] text-slate-400 group-hover/item:text-slate-500 line-clamp-1">{item.desc}</div>
                                                </div>
                                              </div>
                                            ))}
                                          </div>
                                       </div>
                                     ))}
                                  </div>
                                ) : (
                                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                     {t.menus[menuKey].items.map((item, idx) => (
                                       <MegaMenuItem key={idx} icon={iconMap[item.id] || Cloud} title={item.title} desc={item.desc} onClick={() => navigateTo(item)} />
                                     ))}
                                  </div>
                                )}
                             </div>
                           </div>
                        </div>
                    </div>
                  )}
                </div>
              ))}
              <div className="h-6 w-px bg-gray-200 mx-4"></div>
              <button className="hover:text-orange-600 transition-colors px-2 text-sm font-semibold text-slate-600">{t.nav.blog}</button>
              <button onClick={navigateToContact} className="ml-4 bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-slate-200 hover:shadow-orange-200">{t.nav.contact}</button>
            </div>
            <button className="lg:hidden p-2 text-slate-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-4 animate-fade-in z-50 h-[calc(100vh-80px)] overflow-y-auto">
             {['ai', 'cloud', 'services', 'solutions', 'corporate'].map((menuKey) => (
                <div key={menuKey} className="mb-6">
                   <h3 className="font-bold text-orange-600 uppercase text-xs mb-3 tracking-wider">{t.nav[menuKey]}</h3>
                   <div className="pl-4 space-y-3 border-l-2 border-gray-100 ml-1">
                      {t.menus[menuKey].groups 
                        ? t.menus[menuKey].groups.flatMap(g => g.items).map((item, i) => <div key={i} onClick={() => navigateTo(item)} className="text-sm font-medium text-gray-600 py-1.5 active:text-orange-600">{item.title}</div>)
                        : t.menus[menuKey].items.map((item, i) => <div key={i} onClick={() => navigateTo(item)} className="text-sm font-medium text-gray-600 py-1.5 active:text-orange-600">{item.title}</div>)
                      }
                   </div>
                </div>
             ))}
             <button onClick={navigateToContact} className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold mt-4 shadow-lg">{t.nav.contact}</button>
          </div>
        )}
      </nav>

      {renderContent()}

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-20 text-sm border-t border-slate-900">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                {/* Logo ve İletişim */}
                <div className="lg:col-span-1">
                   <div className="flex items-center gap-2.5 text-2xl font-bold text-white mb-6">
                     <img src={LOGO_URL} alt="BirCloud Logo" className="h-8 w-auto" />
                   </div>
                   <div className="space-y-4 text-xs leading-relaxed">
                      <div className="flex items-start gap-3">
                        <MapPin size={16} className="text-orange-500 mt-0.5 flex-shrink-0"/>
                        <span>{t.footer.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone size={16} className="text-orange-500 flex-shrink-0"/>
                        <span>+90 850 377 84 87</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail size={16} className="text-orange-500 flex-shrink-0"/>
                        <span>info@bircloud.com</span>
                      </div>
                   </div>
                   <div className="flex gap-3 mt-6">
                      {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors cursor-pointer"><Share2 size={14}/></div>)}
                   </div>
                </div>

                {/* Footer Menüler - Dinamik */}
                <div>
                   <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">BirCloud Cloud</h4>
                   <ul className="space-y-2.5 text-xs">
                      {t.menus.cloud.groups[0].items.slice(0, 8).map((item, i) => (
                        <li key={i}><a href="#" onClick={(e) => {e.preventDefault(); navigateTo(item)}} className="hover:text-orange-500 transition-colors">{item.title}</a></li>
                      ))}
                   </ul>
                </div>

                <div>
                   <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Hizmetler & AI</h4>
                   <ul className="space-y-2.5 text-xs">
                      {t.menus.services.groups[0].items.slice(0, 5).map((item, i) => (
                        <li key={i}><a href="#" onClick={(e) => {e.preventDefault(); navigateTo(item)}} className="hover:text-orange-500 transition-colors">{item.title}</a></li>
                      ))}
                      <div className="h-px bg-slate-900 my-3"></div>
                      {t.menus.ai.items.slice(0, 3).map((item, i) => (
                        <li key={i}><a href="#" onClick={(e) => {e.preventDefault(); navigateTo(item)}} className="hover:text-orange-500 transition-colors">{item.title}</a></li>
                      ))}
                   </ul>
                </div>

                <div>
                   <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Çözümler</h4>
                   <ul className="space-y-2.5 text-xs">
                      {t.menus.solutions.groups.flatMap(g => g.items).slice(0, 8).map((item, i) => (
                        <li key={i}><a href="#" onClick={(e) => {e.preventDefault(); navigateTo(item)}} className="hover:text-orange-500 transition-colors">{item.title}</a></li>
                      ))}
                   </ul>
                </div>

                <div>
                   <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Kurumsal</h4>
                   <ul className="space-y-2.5 text-xs">
                      {t.menus.corporate.items.map((item, i) => (
                        <li key={i}><a href="#" onClick={(e) => {e.preventDefault(); navigateTo(item)}} className="hover:text-orange-500 transition-colors">{item.title}</a></li>
                      ))}
                   </ul>
                </div>
            </div>

            <div className="pt-8 border-t border-slate-900 text-center text-xs text-slate-600 flex flex-col md:flex-row justify-between items-center gap-4">
               <div>{t.footer.copyright}</div>
               <div className="flex gap-6">
                  <span>{t.footer.status} <span className="text-green-500 font-bold ml-1">●</span></span>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
