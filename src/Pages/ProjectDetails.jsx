import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Carousel, Badge } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useMode } from '../Utils/Context/ModeContext';
import { useLanguage } from '../Utils/Context/LanguageContext';
import './ProjectDetails.css';
import mozdakhar from '../assets/mozdakhar.com.jpeg'
import mozdakhar1 from '../assets/mozdakhar1.com.jpeg'
import mozdakhar2 from '../assets/mozdakhar.jpg'
import diggipacks from '../assets/diggipacks.png'
import diggipacks1 from '../assets/diggipacks2.png'
import diggipacks2 from '../assets/diggipacks3.png'
import law360d from '../assets/lawer.jpg'
import law360d1 from '../assets/lawer2.jpg'
import law360d2 from '../assets/lawer3.jpg'

const ProjectDetails = () => {
  const { mode } = useMode();
  const { language } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // بيانات المشاريع ثنائية اللغة
  const projectsData = {
    en: [
      {
        id: 'diggipacks-support',
        title: "Automated Customer Support System for Diggipacks – KSA",
        period: "05/2025 – present",
        description: "Developed an automated WhatsApp customer support solution for Saudi-based logistics company Diggipacks, integrating AI and shipping provider APIs to streamline inquiries and issue resolution.",
        fullDescription: "This project involved creating a comprehensive customer support automation system for Diggipacks, a leading logistics company in Saudi Arabia. The system leverages WhatsApp as the primary communication channel, allowing customers to get instant support for their shipping inquiries. By integrating AI capabilities with GPT-3.5, the system can understand and respond to complex customer queries in natural language. The solution also connects with multiple shipping providers' APIs to fetch real-time shipment data and automatically resolve common issues without human intervention.",
        features: [
          "WhatsApp bot (Node.js + whatsapp-web.js) with GPT-3.5 NLP for intelligent responses",
          "Automated shipment tracking and issue escalation via Gmail API",
          "Real-time response forwarding from shipping providers",
          "React/Tailwind dashboard with conversation analytics"
        ],
        impact: [
          "Reduced response time from hours to minutes",
          "Automated 80% of shipping inquiries",
          "Enabled 24/7 AI-powered customer support"
        ],
        tech: ["Node.js", "Express", "React", "Tailwind", "MongoDB", "OpenAI API", "Gmail API"],
        demoLink: "https://github.com/YousefHassan404/DiggipacksChatBot2",
        codeLink: "https://github.com/YousefHassan404/DiggipacksChatBot2",
        images: [
          diggipacks,
          diggipacks1,
          diggipacks2,
          
        ]
      },
      {
        id: 'law360d-legal',
        title: "Law360D – AI-Powered Legal Assistant - Saudi Arabia",
        period: "06/2025 – present",
        description: "Collaborated on Law360D, an intelligent legal assistant designed to help Saudi lawyers analyze legal cases by identifying strengths and weaknesses using an AI model integrated with GPT.",
        fullDescription: "Law360D is an innovative legal tech solution developed for the Saudi market. It assists legal professionals in analyzing case documents, identifying key arguments, and evaluating case strengths and weaknesses. The system uses advanced NLP techniques powered by GPT to understand legal terminology and context. It provides lawyers with actionable insights, helping them build stronger cases and save valuable time on document analysis. The platform features a user-friendly Arabic interface tailored to the specific needs of legal professionals in Saudi Arabia.",
        features: [
          "GPT-powered case analysis with automated strength/weakness detection",
          "Arabic-first interface designed for legal professionals",
          "Role-based access system for lawyers and law firms",
          "Secure user registration and authentication (Node.js)",
          "Responsive frontend built with React.js"
        ],
        impact: [
          "Accelerated legal case assessment for Saudi lawyers",
          "Reduced manual effort in document analysis",
          "Enhanced legal accuracy through AI-powered insights"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI GPT API", "JWT Authentication"],
        demoLink: "https://github.com/YousefHassan404/Law360D",
        codeLink: "https://github.com/YousefHassan404/Law360D",
        images: [
          law360d,
          law360d1,
          law360d2
        ]
      },
      {
        id:'muzdakhar-realestate',
        title: "Muzdakhar – Real Estate Investment Platform - Egypt",
        period: "04/2025 – 06/2025",
        description: "Developed a full-stack real estate investment platform for Egyptian company Muzdakhar, enabling users to buy, rent, and invest in properties through a share-based ownership model.",
        fullDescription: "Muzdakhar is a revolutionary real estate platform that democratizes property investment in Egypt. It allows users to invest in high-value properties through a fractional ownership model, making real estate investment accessible to a wider audience. The platform features comprehensive property listings, detailed investment analytics, and a secure transaction system. Users can browse properties, analyze investment opportunities, and complete purchases entirely online. The platform also includes admin tools for property management, investor relations, and financial tracking.",
        features: [
          "Dynamic property listings for sale, rent, and investment with real-time filtering",
          "Share-based investment module displaying ownership breakdown and availability",
          "Role-based dashboards (Admin, Seller, Marketing)",
          "Secure user authentication and property linking via National ID",
          "Arabic-first, RTL-compatible UI with responsive design"
        ],
        impact: [
          "Enabled fractional ownership and investment in real estate",
          "Digitized property management, reducing manual tracking and errors",
          "Provided scalable admin tools for investor and property oversight"
        ],
        tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API"],
        demoLink: "https://mozdakhar.com/",
        codeLink: "https://github.com/YousefHassan404/muzdkhair-frontend",
        images: [
          mozdakhar,
          mozdakhar1,
          mozdakhar2,
        ]
      }
    ],
    ar: [
      {
        id: 'diggipacks-support',
        title: "نظام دعم العملاء الآلي لـ Diggipacks - المملكة العربية السعودية",
        period: "05/2025 – حتى الآن",
        description: "قمت بتطوير حل دعم عملاء آلي عبر الواتساب لشركة اللوجستيات السعودية Diggipacks، متكامل مع الذكاء الاصطناعي وواجهات برمجة تطبيقات مزودي الشحن لتبسيط الاستفسارات وحل المشكلات.",
        fullDescription: "هذا المشروع يتضمن إنشاء نظام شامل لأتمتة دعم العملاء لشركة Diggipacks، إحدى شركات اللوجستيات الرائدة في السعودية. يستفيد النظام من واتساب كقناة اتصال رئيسية، مما يسمح للعملاء بالحصول على دعم فوري لاستفسارات الشحن الخاصة بهم. من خلال دمج قدرات الذكاء الاصطناعي مع GPT-3.5، يمكن للنظام فهم والرد على استفسارات العملاء المعقدة باللغة الطبيعية. يتصل الحل أيضًا بواجهات برمجة تطبيقات مزودي الشحن متعددة لجلب بيانات الشحن في الوقت الفعلي وحل المشكلات الشائعة تلقائيًا دون تدخل بشري.",
        features: [
          "بوت واتساب (Node.js + whatsapp-web.js) مع معالجة اللغة الطبيعية GPT-3.5 للردود الذكية",
          "تتبع الشحنات الآلي وتصعيد المشكلات عبر Gmail API",
          "إعادة توجيه الردود في الوقت الفعلي من مزودي الشحن",
          "لوحة تحكم React/Tailwind مع تحليلات المحادثات"
        ],
        impact: [
          "تقليل وقت الاستجابة من ساعات إلى دقائق",
          "أتمتة 80% من استفسارات الشحن",
          "تمكين دعم العملاء على مدار 24/7 بالذكاء الاصطناعي"
        ],
        tech: ["Node.js", "Express", "React", "Tailwind", "MongoDB", "OpenAI API", "Gmail API"],
        demoLink: "https://github.com/YousefHassan404/DiggipacksChatBot2",
        codeLink: "https://github.com/YousefHassan404/DiggipacksChatBot2",
        images: [
          diggipacks,
          diggipacks1,
          diggipacks2,
        ]
      },
      {
        id: 'law360d-legal',
        title: "Law360D - مساعد قانوني مدعوم بالذكاء الاصطناعي - السعودية",
        period: "06/2025 – حتى الآن",
        description: "تعاونت في تطوير Law360D، مساعد قانوني ذكي صمم لمساعدة المحامين السعوديين في تحليل القضايا القانونية من خلال تحديد نقاط القوة والضعف باستخدام نموذج ذكاء اصطناعي متكامل مع GPT.",
        fullDescription: "Law360D هو حل تقني قانوني مبتكر تم تطويره للسوق السعودي. يساعد المحترفين القانونيين في تحليل مستندات القضية، وتحديد الحجج الرئيسية، وتقييم نقاط القوة والضعف في القضية. يستخدم النظام تقنيات معالجة اللغة الطبيعية المتقدمة المدعومة بـ GPT لفهم المصطلحات والسياق القانوني. يزود المحامين برؤى قابلة للتنفيذ، helping them بناء قضايا أقوى وتوفير وقت valuable في تحليل المستندات. تتميز المنصة بواجهة مستخدم باللغة العربية سهلة الاستخدام مصممة خصيصًا لاحتياجات المحترفين القانونيين في السعودية.",
        features: [
          "تحليل القضايا المدعوم بـ GPT مع الكشف التلقائي عن نقاط القوة والضعف",
          "واجهة باللغة العربية مصممة للمحترفين القانونيين",
          "نظام صلاحيات قائم على الأدوار للمحامين ومكاتب المحاماة",
          "نظام تسجيل مستخدمين آمن ومصادقة (Node.js)",
          "واجهة أمامية متجاوبة مبنية بـ React.js"
        ],
        impact: [
          "تسريع تقييم القضايا القانونية للمحامين السعوديين",
          "تقليل الجهد اليدوي في تحليل المستندات",
          "تحسين الدقة القانونية من خلال الرؤى المدعومة بالذكاء الاصطناعي"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI GPT API", "JWT Authentication"],
        demoLink: "https://github.com/YousefHassan404/Law360D",
        codeLink: "https://github.com/YousefHassan404/Law360D",
        images: [
          law360d,
          law360d1,
          law360d2
        ]
      },
      {
        id: 'muzdakhar-realestate',
        title: "مزادخر - منصة الاستثمار العقاري - مصر",
        period: "04/2025 – 06/2025",
        description: "قمت بتطوير منصة استثمار عقاري كاملة لشركة مزادخر المصرية، تمكين المستخدمين من الشراء والتأجير والاستثمار في العقارات من خلال نموذج ملكية قائم على الأسهم.",
        fullDescription: "مزادخر هي منصة عقارية ثورية تديمقراطية الاستثمار العقاري في مصر. تسمح للمستخدمين بالاستثمار في العقارات عالية القيمة من خلال نموذج الملكية الجزئية، مما يجعل الاستثمار العقاري في متناول جمهور أوسع. تتميز المنصة بقوائم عقارات شاملة، وتحليلات استثمارية مفصلة، ونظام معاملات آمن. يمكن للمستخدمين تصفح العقارات، وتحليل فرص الاستثمار، وإكمال عمليات الشراء بالكامل عبر الإنترنت. تتضمن المنصة أيضًا أدوات مشرف لإدارة العقارات، وعلاقات المستثمرين، والتتبع المالي.",
        features: [
          "قوائم عقارات ديناميكية للبيع والتأجير والاستثمار مع فلترة في الوقت الفعلي",
          "وحدة استثمار قائمة على الأسهم تعرض تفاصيل الملكية والتوافر",
          "لوحات تحكم قائمة على الأدوار (المشرف، البائع، التسويق)",
          "مصادقة مستخدمين آمنة وربط العقارات عبر الرقم القومي",
          "واجهة مستخدم بالعربية متوافقة مع RTL وتصميم متجاوب"
        ],
        impact: [
          "تمكين الملكية الجزئية والاستثمار في العقارات",
          "رقمنة إدارة العقارات، reducing المتابعة اليدوية والأخطاء",
          "توفير أدوات مشرف قابلة للتطوير للمستثمرين والمتابعة العقارية"
        ],
        tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API"],
        demoLink: "https://mozdakhar.com/",
        codeLink: "https://github.com/YousefHassan404/muzdkhair-frontend",
        images: [
          mozdakhar,
          mozdakhar1,
          mozdakhar2,
          
        ]
      }
    ]
  };

  useEffect(() => {
    // محاكاة جلب بيانات المشروع بناء على الـ ID
    const selectedProject = projectsData[language].find(p => p.id === id);
    setProject(selectedProject);
    
    // تأثيرات عند تحميل الصفحة
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach(el => {
        el.classList.add('animated');
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [id, language]);

  if (!project) {
    return (
      <Container className="project-details-loading">
        <div className="loading-spinner"></div>
      </Container>
    );
  }

  return (
    <div className={`project-details-page ${mode}-mode`}>
      <div className="project-hero">
        <Container>
          <Button 
            variant="outline-light" 
            className="back-button animate-on-scroll"
            onClick={() => navigate(-1)}
          >
            <i className="fas fa-arrow-left me-2"></i>
            {language === 'en' ? 'Back to Projects' : 'العودة إلى المشاريع'}
          </Button>
          
          <Row className="align-items-center min-vh-100">
            <Col lg={6} className="hero-content animate-on-scroll">
              <h1 className="project-title">{project.title}</h1>
              <p className="project-period">{project.period}</p>
              <p className="project-description">{project.description}</p>
              <div className="hero-buttons">
                <Button variant="primary" href={project.demoLink} target="_blank">
                  <i className="fas fa-external-link-alt me-2"></i>
                  {language === 'en' ? 'Live Demo' : 'عرض التجريب'}
                </Button>
                <Button variant="outline-light" href={project.codeLink} target="_blank">
                  <i className="fab fa-github me-2"></i>
                  {language === 'en' ? 'View Code' : 'عرض الكود'}
                </Button>
              </div>
            </Col>
            <Col lg={6} className="hero-image animate-on-scroll">
              <div className="image-container">
                <img 
                  src={project.images[0]} 
                  alt={project.title}
                  className="main-image"
                />
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <section className="project-content">
        <Container>
          {/* معرض الصور */}
          <Row className="project-gallery mb-5">
            <Col lg={12}>
              <h2 className="section-title animate-on-scroll">
                {language === 'en' ? 'Project Gallery' : 'معرض المشروع'}
              </h2>
              <Carousel 
                activeIndex={activeIndex} 
                onSelect={setActiveIndex}
                className="project-carousel animate-on-scroll"
                indicators={false}
              >
                {project.images.map((img, index) => (
                  <Carousel.Item key={index}>
                    <div className="carousel-image-container">
                      <img
                        className="d-block w-100"
                        src={img}
                        alt={`${project.title} screenshot ${index + 1}`}
                      />
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel>
              <div className="carousel-indicators-custom">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    className={index === activeIndex ? 'active' : ''}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>
            </Col>
          </Row>

          {/* التفاصيل الكاملة */}
          <Row className="project-full-details mb-5">
            <Col lg={8} className="mx-auto">
              <Card className={`detail-card ${mode}-card animate-on-scroll`}>
                <Card.Body className="p-4 p-md-5">
                  <h3 className="mb-4">
                    {language === 'en' ? 'Project Details' : 'تفاصيل المشروع'}
                  </h3>
                  <p>{project.fullDescription}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* الميزات والتأثير */}
          <Row className="project-features-impact">
            <Col lg={6} className="mb-4 animate-on-scroll">
              <Card className={`feature-card ${mode}-card h-100`}>
                <Card.Body className="p-4">
                  <h4 className="mb-4">
                    <i className="fas fa-star me-2"></i>
                    {language === 'en' ? 'Key Features' : 'الميزات الرئيسية'}
                  </h4>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6} className="mb-4 animate-on-scroll">
              <Card className={`impact-card ${mode}-card h-100`}>
                <Card.Body className="p-4">
                  <h4 className="mb-4">
                    <i className="fas fa-chart-line me-2"></i>
                    {language === 'en' ? 'Impact' : 'التأثير'}
                  </h4>
                  <ul>
                    {project.impact.map((impact, index) => (
                      <li key={index}>{impact}</li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* التقنيات المستخدمة */}
          <Row className="project-technologies">
            <Col lg={12} className="animate-on-scroll">
              <h3 className="section-title mb-4">
                {language === 'en' ? 'Technologies Used' : 'التقنيات المستخدمة'}
              </h3>
              <div className="tech-badges">
                {project.tech.map((tech, index) => (
                  <Badge key={index} className="tech-badge">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Col>
          </Row>

          {/* دعوة إلى العمل */}
          <Row className="project-cta mt-5">
            <Col lg={8} className="mx-auto text-center animate-on-scroll">
              <Card className={`cta-card ${mode}-card`}>
                <Card.Body className="p-5">
                  <h3 className="mb-3">
                    {language === 'en' ? 'Interested in this project?' : 'مهتم بهذا المشروع؟'}
                  </h3>
                  <p className="mb-4">
                    {language === 'en' 
                      ? "Let's discuss how we can work together on similar projects" 
                      : "لنتناقش حول كيفية العمل معًا على مشاريع مماثلة"}
                  </p>
                  <Button variant="primary" size="lg" href="https://wa.me/201095836766" target="_blank">
                    {language === 'en' ? 'Get In Touch' : 'تواصل معي'}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ProjectDetails;