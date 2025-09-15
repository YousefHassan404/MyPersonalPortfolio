import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FiExternalLink, FiGithub, FiInfo, FiArrowRight } from 'react-icons/fi';
import './Projects.css';
import { useMode } from '../../Utils/Context/ModeContext';
import { useLanguage } from '../../Utils/Context/LanguageContext';
import mozdakhar from '../../assets/mozdakhar.com.jpeg'
import diggipacks from '../../assets/diggipacks.png'
import law360d from '../../assets/lawer.jpg'


// Default project images - replace with actual images
const defaultImages = {
  diggipacks: diggipacks,
  law360d: law360d,
  muzdakhar: mozdakhar
};

const Projects = () => {
  const { mode } = useMode();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const isVisible = (elementTop < window.innerHeight - 100) && (elementBottom > 0);
        if (isVisible) {
          element.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProjectDetails = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  // بيانات المشاريع ثنائية اللغة
  const projectsData = {
    en: {
      title: "Featured Projects",
      subtitle: "Explore my recent work and contributions",
      projects: [
        {
          id: 'diggipacks-support',
          title: "Automated Customer Support System for Diggipacks – KSA",
          shortTitle: "Diggipacks AI Support",
          period: "05/2025 ",
          category: "AI & Automation",
          image: defaultImages.diggipacks,
          description: "Developed an automated WhatsApp customer support solution for Saudi-based logistics company Diggipacks, integrating AI and shipping provider APIs to streamline inquiries and issue resolution.",
          shortDescription: "AI-powered WhatsApp bot for logistics customer support with 24/7 availability and automated shipment tracking.",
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
          status: "Live",
          demoLink: "https://github.com/YousefHassan404/DiggipacksChatBot2",
          codeLink: "https://github.com/YousefHassan404/DiggipacksChatBot2"
        },
        {
          id: 'law360d-legal',
          title: "Law360D – AI-Powered Legal Assistant - Saudi Arabia",
          shortTitle: "Law360D Legal AI",
          period: "06/2025 ",
          category: "Legal Tech",
          image: defaultImages.law360d,
          description: "Collaborated on Law360D, an intelligent legal assistant designed to help Saudi lawyers analyze legal cases by identifying strengths and weaknesses using an AI model integrated with GPT.",
          shortDescription: "AI-powered legal assistant for Saudi lawyers with automated case analysis and Arabic-first interface design.",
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
          status: "In Development",
          demoLink: "#",
          codeLink: "#"
        },
        {
          id: 'muzdakhar-realestate',
          title: "Muzdakhar – Real Estate Investment Platform - Egypt",
          shortTitle: "Muzdakhar Investment",
          period: "04/2025 ",
          category: "Real Estate",
          image: defaultImages.muzdakhar,
          description: "Developed a full-stack real estate investment platform for Egyptian company Muzdakhar, enabling users to buy, rent, and invest in properties through a share-based ownership model.",
          shortDescription: "Full-stack real estate platform with fractional ownership and investment capabilities for the Egyptian market.",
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
          status: "Completed",
          demoLink: "https://mozdakhar.com/",
          codeLink: "https://github.com/YousefHassan404/muzdkhair-frontend"
        }
      ],
      viewDemo: "Live Demo",
      viewCode: "Source Code",
      moreDetails: "Details...",
      featuresTitle: "Key Features:",
      impactTitle: "Impact:",
      techTitle: "Technologies:",
      statusLabels: {
        "Live": "Live",
        "In Development": "In Development",
        "Completed": "Completed"
      }
    },
    ar: {
      title: "المشاريع المميزة",
      subtitle: "استكشف أعمالي الحديثة ومساهماتي",
      projects: [
        {
          id: 'diggipacks-support',
          title: "نظام دعم العملاء الآلي لـ Diggipacks - المملكة العربية السعودية",
          shortTitle: "Diggipacks الدعم الذكي",
          period: "05/2025 ",
          category: "الذكاء الاصطناعي والأتمتة",
          image: defaultImages.diggipacks,
          description: "قمت بتطوير حل دعم عملاء آلي عبر الواتساب لشركة اللوجستيات السعودية Diggipacks، متكامل مع الذكاء الاصطناعي وواجهات برمجة تطبيقات مزودي الشحن لتبسيط الاستفسارات وحل المشكلات.",
          shortDescription: "بوت واتساب مدعوم بالذكاء الاصطناعي لدعم عملاء اللوجستيات مع إتاحة على مدار 24/7 وتتبع الشحنات الآلي.",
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
          status: "مباشر",
          demoLink: "#",
          codeLink: "#"
        },
        {
          id: 'law360d-legal',
          title: "Law360D - مساعد قانوني مدعوم بالذكاء الاصطناعي - السعودية",
          shortTitle: "Law360D الذكاء القانوني",
          period: "06/2025 ",
          category: "التكنولوجيا القانونية",
          image: defaultImages.law360d,
          description: "تعاونت في تطوير Law360D، مساعد قانوني ذكي صمم لمساعدة المحامين السعوديين في تحليل القضايا القانونية من خلال تحديد نقاط القوة والضعف باستخدام نموذج ذكاء اصطناعي متكامل مع GPT.",
          shortDescription: "مساعد قانوني مدعوم بالذكاء الاصطناعي للمحامين السعوديين مع تحليل القضايا الآلي وواجهة باللغة العربية.",
          features: [
            "تحليل القضايا المدعوم بـ GPT مع الكشف التلقائي عن نقاط القوة والضعف",
            "واجهة مستخدم باللغة العربية مصممة للمحترفين القانونيين",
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
          status: "قيد التطوير",
          demoLink: "https://github.com/YousefHassan404/Law360D",
          codeLink: "https://github.com/YousefHassan404/Law360D"
        },
        {
          id: 'muzdakhar-realestate',
          title: "مزادخر - منصة الاستثمار العقاري - مصر",
          shortTitle: "مزادخر الاستثمار",
          period: "04/2025 ",
          category: "العقارات",
          image: defaultImages.muzdakhar,
          description: "قمت بتطوير منصة استثمار عقاري كاملة لشركة مزادخر المصرية، تمكين المستخدمين من الشراء والتأجير والاستثمار في العقارات من خلال نموذج ملكية قائم على الأسهم.",
          shortDescription: "منصة عقارية كاملة مع إمكانيات الملكية الجزئية والاستثمار للسوق المصري.",
          features: [
            "قوائم عقارات ديناميكية للبيع والتأجير والاستثمار مع فلترة في الوقت الفعلي",
            "وحدة استثمار قائمة على الأسهم تعرض تفاصيل الملكية والتوافر",
            "لوحات تحكم قائمة على الأدوار (المشرف، البائع، التسويق)",
            "مصادقة مستخدمين آمنة وربط العقارات عبر الرقم القومي",
            "واجهة مستخدم بالعربية متوافقة مع RTL وتصميم متجاوب"
          ],
          impact: [
            "تمكين الملكية الجزئية والاستثمار في العقارات",
            "رقمنة إدارة العقارات، تقليل المتابعة اليدوية والأخطاء",
            "توفير أدوات مشرف قابلة للتطوير للمستثمرين والمتابعة العقارية"
          ],
          tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API"],
          status: "مكتمل",
          demoLink: "https://mozdakhar.com/",
          codeLink: "https://github.com/YousefHassan404/muzdkhair-frontend"
        }
      ],
      viewDemo: "التجربة المباشرة",
      viewCode: "كود المصدر",
      moreDetails: "تفاصيل...",
      featuresTitle: "الميزات الرئيسية:",
      impactTitle: "التأثير:",
      techTitle: "التقنيات:",
      statusLabels: {
        "مباشر": "Live",
        "قيد التطوير": "In Development",
        "مكتمل": "Completed"
      }
    }
  };

  const data = projectsData[language];

  const getStatusVariant = (status) => {
    const statusMap = {
      'Live': 'success',
      'مباشر': 'success',
      'In Development': 'warning',
      'قيد التطوير': 'warning',
      'Completed': 'info',
      'مكتمل': 'info'
    };
    return statusMap[status] || 'secondary';
  };

  return (
    <section id="projects" className={`projects-section py-5 ${mode}-mode`}>
      <Container>
        {/* Header Section */}
        <Row>
          <Col lg={12} className="text-center mb-5">
            <div className="projects-header fade-in">
              <h2 className="section-title">{data.title}</h2>
              <p className="section-subtitle">{data.subtitle}</p>
              <div className="title-underline"></div>
            </div>
          </Col>
        </Row>
        
        {/* Projects Grid */}
        <Row>
          {data.projects.map((project, index) => (
            <Col lg={4} md={6} className="mb-4 fade-in" key={index}>
              <Card 
                className={`project-card h-100 ${mode}-card`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Project Image */}
                <div className="project-image-container">
                  <Card.Img 
                    variant="top" 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                  />
                  <div className="project-overlay">
                    <Badge 
                      bg={getStatusVariant(project.status)} 
                      className="status-badge"
                    >
                      {project.status}
                    </Badge>
                    <Badge bg="secondary" className="category-badge">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                <Card.Body className="d-flex flex-column">
                  <div className="project-header mb-3">
                    <h5 className="project-title">{project.shortTitle}</h5>
                    <span className="project-period">{project.period}</span>
                  </div>
                  
                  <p className="project-description flex-grow-1">{project.shortDescription}</p>
                  
                  {/* Tech Stack Preview */}
                  <div className="tech-stack-preview mb-3">
                    <div className="d-flex flex-wrap">
                      {project.tech.slice(0, 4).map((tech, tIndex) => (
                        <span key={tIndex} className="tech-tag-small">{tech}</span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="tech-tag-small more-tech">+{project.tech.length - 4}</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="project-actions d-flex justify-content-between">
                    <div className="d-flex gap-2">
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        href={project.demoLink} 
                        target="_blank"
                        className="action-btn"
                      >
                        <FiExternalLink size={14} className="me-1" />
                        {data.viewDemo}
                      </Button>
                      <Button 
                        variant="outline-secondary" 
                        size="sm"
                        href={project.codeLink} 
                        target="_blank"
                        className="action-btn"
                      >
                        <FiGithub size={14} className="me-1" />
                        {data.viewCode}
                      </Button>
                    </div>
                    
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => handleProjectDetails(project.id)}
                      className="details-btn"
                    >
                      {data.moreDetails}
                      <FiArrowRight size={14} className="ms-1" />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;