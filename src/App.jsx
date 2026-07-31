import React, { useState, useEffect, useRef } from 'react'
import {
  ChevronDown,
  MessageSquare,
  PenTool,
  Code2,
  Rocket,
  Star,
  Phone,
  MapPin,
  CheckCircle2,
  Globe,
  ExternalLink,
  Menu,
  X,
  Send,
  ArrowRight,
  Monitor,
  Smartphone,
  Cpu,
  Palette,
  School,
  Cloud,
  Layers,
  Sparkles
} from 'lucide-react'

// Custom SVG Brand Mark Component
const AarvixMark = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 100 105" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M45 10 L10 95 H32 L40 73 H68 L76 95 H98 L63 10 Z" fill="#0B1F3A" />
    <path d="M44 63 L54 35 L64 63 Z" fill="#fff" />
    <circle cx="54" cy="35" r="3" fill="#00D2FF" />
    <line x1="54" y1="35" x2="35" y2="80" stroke="#00D2FF" strokeWidth="2" />
    <circle cx="35" cy="80" r="2.5" fill="#00D2FF" />
  </svg>
)

// Custom SVG Logo Component
const AarvixLogo = ({ className = "h-8" }) => (
  <svg viewBox="0 0 530 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(10, 10)">
      {/* A 1 */}
      <path d="M45 10 L10 95 H32 L40 73 H68 L76 95 H98 L63 10 Z" fill="#0B1F3A" />
      <path d="M44 63 L54 35 L64 63 Z" fill="#fff" />
      <circle cx="54" cy="35" r="3" fill="#00D2FF" />
      <line x1="54" y1="35" x2="35" y2="80" stroke="#00D2FF" strokeWidth="2" />
      <circle cx="35" cy="80" r="2.5" fill="#00D2FF" />
      
      {/* A 2 */}
      <path d="M135 10 L100 95 H122 L130 73 H158 L166 95 H188 L153 10 Z" fill="#0B1F3A" />
      <path d="M134 63 L144 35 L154 63 Z" fill="#fff" />
      <circle cx="144" cy="35" r="3" fill="#00D2FF" />
      <line x1="144" y1="35" x2="125" y2="80" stroke="#00D2FF" strokeWidth="2" />
      <circle cx="125" cy="80" r="2.5" fill="#00D2FF" />

      {/* R */}
      <path d="M198 10 V95 H222 V60 H232 L252 95 H278 L254 56 C268 52 274 42 274 28 C274 16 264 10 244 10 H198 Z M222 28 H240 C246 28 250 30 250 35 C250 40 246 42 240 42 H222 V28 Z" fill="#0B1F3A" />
      <circle cx="230" cy="35" r="2.5" fill="#00D2FF" />
      <line x1="230" y1="35" x2="246" y2="75" stroke="#00D2FF" strokeWidth="2" />
      <circle cx="246" cy="75" r="2.5" fill="#00D2FF" />

      {/* V */}
      <path d="M285 10 L315 95 H337 L367 10 H344 L326 65 L308 10 H285 Z" fill="#0B1F3A" />
      <circle cx="326" cy="65" r="3" fill="#00D2FF" />
      <line x1="308" y1="10" x2="326" y2="65" stroke="#00D2FF" strokeWidth="2" />
      <line x1="344" y1="10" x2="326" y2="65" stroke="#00D2FF" strokeWidth="2" />

      {/* I */}
      <path d="M377 10 H401 V95 H377 Z" fill="#0B1F3A" />
      <circle cx="389" cy="50" r="3" fill="#00D2FF" />
      <line x1="389" y1="10" x2="389" y2="95" stroke="#00D2FF" strokeWidth="2" />
      <circle cx="389" cy="20" r="2.5" fill="#00D2FF" />
      <circle cx="389" cy="80" r="2.5" fill="#00D2FF" />

      {/* X */}
      <path d="M410 10 L440 50 L410 95 H433 L451 69 L469 95 H492 L462 50 L492 10 H469 L451 36 L433 10 H410 Z" fill="#0B1F3A" />
      <circle cx="451" cy="50" r="3" fill="#00D2FF" />
      <line x1="433" y1="10" x2="469" y2="95" stroke="#00D2FF" strokeWidth="2" />
      
      {/* Signal */}
      <path d="M490 10 A 10 10 0 0 1 500 20" stroke="#00D2FF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M494 4 A 16 16 0 0 1 510 20" stroke="#00D2FF" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M498 -2 A 22 22 0 0 1 520 20" stroke="#00D2FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
    <text x="250" y="130" fill="#0B1F3A" fontSize="22" fontWeight="700" letterSpacing="10" textAnchor="middle">
      TECHNOLOGY
    </text>
  </svg>
)

const Instagram = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

// Canvas background node animation
function InteractiveNetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    
    let width = canvas.width = canvas.parentElement.offsetWidth
    let height = canvas.height = canvas.parentElement.offsetHeight
    
    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.parentElement.offsetWidth
      height = canvas.height = canvas.parentElement.offsetHeight
    }
    
    window.addEventListener('resize', handleResize)
    
    const nodes = []
    const nodeCount = 45
    const maxDistance = 140
    
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1.5
      })
    }
    
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      
      nodes.forEach((node, i) => {
        node.x += node.vx
        node.y += node.vy
        
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
        
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(30, 95, 204, 0.4)'
        ctx.fill()
        
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j]
          const dx = node.x - other.x
          const dy = node.y - other.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          if (dist < maxDistance) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            const alpha = (1 - dist / maxDistance) * 0.2
            ctx.strokeStyle = `rgba(30, 95, 204, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      })
      
      animationFrameId = requestAnimationFrame(draw)
    }
    
    draw()
    
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30 z-0" />
}

function App() {
  const [activeProcessTab, setActiveProcessTab] = useState(0)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', brief: '' })

  // Navbar scroll check
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Process Steps Data
  const processTabs = [
    {
      title: "Strategic Consultation",
      desc: "We dive deep into your requirements, target audience, and business goals to draft a comprehensive technical roadmap that ensures scalability and market fit.",
      list: [
        "Market analysis and feasibility study",
        "Tech stack recommendation (React, ML, CV)",
        "Technical architecture & database design"
      ],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtuO5Jmg4hv0nosRhSGnMtmEqmHQeaUUy5dqah96xnHnsglMe8wWAmazIB7_mW3jJ1eqe84d6_vJK3i7AWyN84zHseaHWxwVtmJ-TQwWG1-tbWeFUII6jSkb1GqeV1801lgP9l0IPvVIUgDe1Q8IZmVUHIwYFANwiy8yLoOTxFwgmw_hcj2CiUe4SOQ0TFy4V-wwR52LkGj4zhOytzTU0myj7Y8NuwhLldTtX6dhQLMI-3CTP82_pJ"
    },
    {
      title: "Elite UI/UX Design",
      desc: "Our design process focuses on high-performance interfaces that combine technical authority with intuitive user flows for a seamless experience.",
      list: [
        "Interactive prototypes & Figmas",
        "User persona mapping & architecture",
        "Component-driven fluid design systems"
      ],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtuO5Jmg4hv0nosRhSGnMtmEqmHQeaUUy5dqah96xnHnsglMe8wWAmazIB7_mW3jJ1eqe84d6_vJK3i7AWyN84zHseaHWxwVtmJ-TQwWG1-tbWeFUII6jSkb1GqeV1801lgP9l0IPvVIUgDe1Q8IZmVUHIwYFANwiy8yLoOTxFwgmw_hcj2CiUe4SOQ0TFy4V-wwR52LkGj4zhOytzTU0myj7Y8NuwhLldTtX6dhQLMI-3CTP82_pJ"
    },
    {
      title: "High-Performance Development",
      desc: "Expert engineering using modern frameworks to build robust, secure, and lightning-fast applications tailored to your specific needs.",
      list: [
        "Agile development sprints & check-ins",
        "Full-stack integration with clean API schemas",
        "Code review & automated quality assurance"
      ],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtuO5Jmg4hv0nosRhSGnMtmEqmHQeaUUy5dqah96xnHnsglMe8wWAmazIB7_mW3jJ1eqe84d6_vJK3i7AWyN84zHseaHWxwVtmJ-TQwWG1-tbWeFUII6jSkb1GqeV1801lgP9l0IPvVIUgDe1Q8IZmVUHIwYFANwiy8yLoOTxFwgmw_hcj2CiUe4SOQ0TFy4V-wwR52LkGj4zhOytzTU0myj7Y8NuwhLldTtX6dhQLMI-3CTP82_pJ"
    },
    {
      title: "Scale & Deployment",
      desc: "Continuous integration and delivery pipelines ensure your product launches smoothly and scales effortlessly as your user base grows.",
      list: [
        "CI/CD pipeline configuration",
        "Cloud infrastructure & database scaling",
        "24/7 technical monitoring & handoff support"
      ],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtuO5Jmg4hv0nosRhSGnMtmEqmHQeaUUy5dqah96xnHnsglMe8wWAmazIB7_mW3jJ1eqe84d6_vJK3i7AWyN84zHseaHWxwVtmJ-TQwWG1-tbWeFUII6jSkb1GqeV1801lgP9l0IPvVIUgDe1Q8IZmVUHIwYFANwiy8yLoOTxFwgmw_hcj2CiUe4SOQ0TFy4V-wwR52LkGj4zhOytzTU0myj7Y8NuwhLldTtX6dhQLMI-3CTP82_pJ"
    }
  ]

  // Services Bento Grid data
  const servicesList = [
    {
      icon: <Layers className="w-8 h-8 text-[#1159c6]" />,
      title: "Advanced 3D Websites",
      desc: "Immersive WebGL and Three.js experiences that redefine digital storytelling with fluid interactions and spatial depth."
    },
    {
      icon: <Monitor className="w-8 h-8 text-[#1159c6]" />,
      title: "Management Systems",
      desc: "Robust ERP and CRM solutions designed to streamline workflows, manage complex data, and scale your business operations."
    },
    {
      icon: <Palette className="w-8 h-8 text-[#1159c6]" />,
      title: "Portfolio Websites",
      desc: "Clean, minimalist layouts for creators and professionals that emphasize visual impact and high-performance loading."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-[#1159c6]" />,
      title: "Landing Page Design",
      desc: "High-conversion landing pages built with behavioral science and aesthetic precision to turn visitors into loyal customers."
    },
    {
      icon: <Cpu className="w-8 h-8 text-[#1159c6]" />,
      title: "AI & Machine Learning",
      desc: "Specialized IEEE project support and implementation of predictive models, neural networks, and computer vision systems."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-[#1159c6]" />,
      title: "Mobile App Development",
      desc: "Native and cross-platform applications that deliver fluid performance and intuitive UI across iOS and Android devices."
    }
  ]

  const openWhatsApp = () => {
    window.open("https://wa.me/918122731883?text=Hi%20Aarvix%20Technologies,%20I'm%20interested%20in%20starting%20a%20project!", "_blank")
  }

  const openInstagram = () => {
    window.open("https://instagram.com/aarvix_technologies", "_blank")
  }

  const callNumber = () => {
    window.location.href = "tel:8122731883"
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email) {
      alert("Please fill out your Name and Email Address.")
      return
    }
    
    const whatsappMessage = `Hi Aarvix Technologies, I would like to send an inquiry. Here are my details:

*Name:* ${formData.name}
*Email:* ${formData.email}
*Project Brief:* ${formData.brief || 'No details provided'}`

    const whatsappUrl = `https://wa.me/918122731883?text=${encodeURIComponent(whatsappMessage)}`
    
    setFormSubmitted(true)
    setTimeout(() => {
      window.open(whatsappUrl, "_blank")
      setFormData({ name: '', email: '', brief: '' })
      setFormSubmitted(false)
    }, 1000)
  }

  return (
    <div className="bg-white min-h-screen text-black relative font-sans scroll-smooth">
      {/* TopNavBar */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled 
            ? 'bg-white/80 backdrop-blur-md border-gray-200 py-2 shadow-sm' 
            : 'bg-white/40 backdrop-blur-sm border-transparent py-4'
        }`}
      >
        <nav className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto">
          {/* Left Brand Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AarvixLogo className="h-8 md:h-10 w-auto" />
          </div>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {/* Services hover-menu */}
            <div className="relative group">
              <button 
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1 font-medium text-sm text-gray-700 hover:text-[#1159c6] transition-colors"
              >
                Services <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 rounded-2xl shadow-xl p-4 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Web & 3D Apps</h4>
                    <p className="text-xs text-gray-500">Advanced 3D Web Apps, Management Systems, Custom Portfolios</p>
                  </div>
                  <hr className="border-gray-100" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">AI & Academic</h4>
                    <p className="text-xs text-gray-500">Final Year Projects, IEEE Neural Networks, Computer Vision Models</p>
                  </div>
                </div>
              </div>
            </div>

            <a href="#process" className="font-medium text-sm text-gray-700 hover:text-[#1159c6] transition-colors">Process</a>
            <a href="#services" className="font-medium text-sm text-gray-700 hover:text-[#1159c6] transition-colors">What We Build</a>
            <a href="#contact" className="font-medium text-sm text-gray-700 hover:text-[#1159c6] transition-colors">Contact</a>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="font-medium text-sm text-gray-700 hover:text-[#1159c6] transition-colors">
              Login
            </button>
            <button 
              onClick={openWhatsApp}
              className="bg-[#000615] text-white px-6 py-2.5 rounded-full font-medium text-sm hover:scale-105 active:scale-95 transition-all shadow-md"
            >
              DM 'Project'
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-black focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 z-50 p-6 space-y-4 shadow-lg animate-fade-in-up" style={{ animationDelay: '0s', opacity: 0 }}>
            <div className="space-y-2">
              <p className="font-bold text-xs uppercase text-gray-400 tracking-wider">Services</p>
              <div className="pl-3 space-y-1">
                <span className="block text-sm text-gray-700">3D Web Apps & Management Portals</span>
                <span className="block text-sm text-gray-700">AI / ML & IEEE Academic Projects</span>
              </div>
            </div>
            <hr className="border-gray-100" />
            <a href="#process" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-700 font-medium">Process</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-700 font-medium">What We Build</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-700 font-medium">Contact</a>
            <div className="flex flex-col gap-2 pt-2">
              <button 
                onClick={openWhatsApp}
                className="bg-[#000615] text-white text-center text-sm py-2.5 rounded-full font-medium"
              >
                DM 'Project'
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative pt-32 pb-16 overflow-hidden min-h-[90vh] flex flex-col items-center justify-center bg-white">
        {/* Interactive Floating Particle Network Background */}
        <InteractiveNetworkBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div 
            className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            <Star className="w-4 h-4 fill-[#1159c6] text-[#1159c6]" />
            <span className="text-sm font-semibold text-[#1159c6]">4.9/5 Rating from Engineering Students & Clients</span>
          </div>

          {/* Heading */}
          <h1 
            className="animate-fade-in-up font-bold text-5xl md:text-7xl lg:text-[80px] leading-[1.05] tracking-tight text-[#000615] max-w-4xl mx-auto mb-6"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            Build Real. Move Faster.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#000615] via-[#1159c6] to-[#1159c6]/80">
              Aarvix Powers Your Code.
            </span>
          </h1>

          {/* Subtext */}
          <p 
            className="animate-fade-in-up text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ animationDelay: '0.3s', opacity: 0 }}
          >
            Coimbatore's premier tech studio specializing in high-performance 3D websites, enterprise management systems, and industry-standard final year projects.
          </p>

          {/* CTA Buttons */}
          <div 
            className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: '0.4s', opacity: 0 }}
          >
            <button 
              onClick={() => setShowContactModal(true)}
              className="bg-[#000615] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#services"
              className="border-2 border-gray-300 text-gray-800 px-8 py-4 rounded-full font-semibold text-lg hover:border-black hover:text-black transition-all duration-300 inline-block"
            >
              View Services
            </a>
          </div>
        </div>
      </main>

      {/* Trusted By Strip */}
      <section 
        className="animate-fade-in-up w-full border-y border-gray-100 py-12 bg-gray-50/50"
        style={{ animationDelay: '0.5s', opacity: 0 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">
            Trusted by Leading Institutions & Innovators
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-6 text-sm font-extrabold text-gray-400 tracking-wide">
            <span className="hover:text-gray-700 transition-colors">PACET STUDENTS</span>
            <span className="hover:text-gray-700 transition-colors">GOOGLE SOLUTION CHALLENGE</span>
            <span className="hover:text-gray-700 transition-colors">TN IMPACT 2026</span>
            <span className="hover:text-gray-700 transition-colors">BUILD WITH AI</span>
            <span className="hover:text-gray-700 transition-colors">SMART CART</span>
          </div>
        </div>
      </section>

      {/* Dynamic Process Section (The Nexus Workflow) */}
      <section className="max-w-7xl mx-auto px-6 py-24" id="process">
        <div 
          className="animate-fade-in-up bg-[#0B1F3A] rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden text-white shadow-2xl"
          style={{ animationDelay: '0.6s', opacity: 0 }}
        >
          {/* Subtle Circuit Overlay Lines */}
          <div 
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-5 pointer-events-none"
            style={{ backgroundImage: `url('/tech_circuit_bg.jpg')` }}
          />

          <div className="relative z-10">
            {/* Process Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
              <div className="space-y-4">
                <span className="text-[#5b90ff] font-bold text-xs uppercase tracking-widest">
                  The Nexus Workflow
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  From Blueprint to Launch
                </h2>
              </div>

              {/* Process Tab Buttons */}
              <div className="inline-flex bg-white/5 backdrop-blur-xl p-1.5 rounded-full border border-white/10 flex-wrap sm:flex-nowrap">
                {processTabs.map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveProcessTab(idx)}
                    className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                      activeProcessTab === idx 
                        ? 'bg-white text-[#0B1F3A] shadow-md' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {idx === 0 ? 'Analyze' : idx === 1 ? 'Design' : idx === 2 ? 'Develop' : 'Deploy'}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Content Display */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[380px] transition-all duration-300">
              {/* Tab Text Content */}
              <div className="space-y-8 animate-fade-in-overlay">
                <div className="space-y-6">
                  <h3 className="text-2xl md:text-4xl font-bold text-white">
                    {processTabs[activeProcessTab].title}
                  </h3>
                  <p className="text-lg text-white/80 leading-relaxed">
                    {processTabs[activeProcessTab].desc}
                  </p>
                  <ul className="space-y-4">
                    {processTabs[activeProcessTab].list.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm md:text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#5b90ff] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={callNumber}
                  className="bg-[#5b90ff] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-600 transition-all shadow-md active:scale-95"
                >
                  Schedule a Call
                </button>
              </div>

              {/* Tab Image / Mockup Card */}
              <div className="relative group animate-slide-up-overlay" style={{ transform: 'none' }}>
                <div className="absolute -inset-4 bg-blue-500/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <div className="aspect-video rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
                  <img 
                    alt="Process Step Visual" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={processTabs[activeProcessTab].img} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Services Section */}
      <section className="py-24 bg-gray-50/50" id="services">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-[#1159c6] font-bold text-xs uppercase tracking-widest">
              Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#000615]">
              What We Build
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              From rapid prototypes to enterprise-grade systems, we deliver technical excellence across the stack.
            </p>
          </div>

          {/* Bento Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <div 
                key={index}
                className="group p-8 rounded-3xl bg-white border border-gray-150 hover:border-blue-500/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-[#1159c6] group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#000615] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>
                <button 
                  onClick={() => setShowContactModal(true)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1159c6] hover:gap-4 transition-all text-left"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section / Form */}
      <section className="py-24 max-w-7xl mx-auto px-6" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Text Detail */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#000615]">
              Ready to transform your technical vision?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join hundreds of engineering graduates and small businesses who trust Aarvix for their most critical software architectures and paper support.
            </p>
            
            {/* Avatar Stack */}
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEKqY3_sTg2JgMgyHDCOMetDYiKz9-lneBouCA3Bdp0_D-HIqoPcVoOKMNzqcQhiOu32BLQA-2tC5fWUWbTEKpANBWUHBd4MftwYDVxU3umB4ye32fA4nzd41xSi7UjfxiB3FQhbweBh3Bivz_Yopxgly6XUKlD9icW8InjTAq_osT49Iab47CPk8PyIlAkVQ_jwFH48Nyg0xInqU6MmHXcLjuIXyNEwTWJzV2-e6d7o7CF3d5E9KQ" alt="Avatar 1" />
                <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLbWlEa7PC5Bo1qvA9_X2vjrzJnaFT0nguQcrnnV8gr-DST5HAyhicm3chWWcFqy2JwssQ6hLiZ6sUQExEvVpz0oWZI7DTq5K0Y7cudchHLFlgdqZcJuudCbx7DaJ5VCkmCaqNsjqfmglIF1GZZ6zo5xufzPgfmfTQDrfYKGoiVgKvtKzTbWo6cKg9vaoZvLh5xBsWDIHGlaCmyvHh2ekkVPcpAKSz86FLF9odoeyNm2TLwEmVfNuD" alt="Avatar 2" />
                <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO3ZqeQ6jUx7RXHEnAmEZhITLNsOfTujZqV1hSPAaLeTY04YsOhRBJ17iHKyQcJv6K1O6eht9YjolxgqMkg0s-8OYcMv9ii00MniGCmigYXUSYSe12umVeUJWWQs5VLChkYLYQQiXW7wjF5fuDKPzDNMr_rPMf9K1wU42_XqAlXsBy4_49q6YvNB3bvjCALKOT4653oGtOdYCpqGuDlnLfLFeDReQk3oeMlTIACXQ43Od5nWChTx_m" alt="Avatar 3" />
              </div>
              <p className="text-sm font-semibold text-[#000615]">Join 500+ successful graduates & founders</p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden">
            {formSubmitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">Sending Inquiry...</h3>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe" 
                    className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:border-[#1159c6] outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@company.com" 
                    className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:border-[#1159c6] outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Project Brief</label>
                  <textarea 
                    rows="4" 
                    value={formData.brief}
                    onChange={(e) => setFormData({...formData, brief: e.target.value})}
                    placeholder="Tell us about your project or IEEE domain requirements..." 
                    className="w-full bg-white p-4 rounded-xl border border-gray-200 focus:border-[#1159c6] outline-none transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#000615] text-white py-4 rounded-full font-bold hover:bg-gray-900 transition-transform active:scale-95"
                >
                  Send Project Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000615] text-white rounded-t-[2.5rem] mt-12 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 px-6 max-w-7xl mx-auto">
          {/* Col 1 Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <AarvixLogo className="h-8 w-auto brightness-0 invert" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Engineering tomorrow's digital solutions today with precision and architectural excellence.
            </p>
          </div>

          {/* Col 2 Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5b90ff]">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">Web Development</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Mobile Apps</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI & ML Solutions</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">UI/UX Design</a></li>
            </ul>
          </div>

          {/* Col 3 Company */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5b90ff]">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#process" className="hover:text-white transition-colors">Process Workflow</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Final Year Projects</a></li>
              <li><button onClick={openWhatsApp} className="hover:text-white transition-colors text-left">WhatsApp Support</button></li>
              <li><button onClick={openInstagram} className="hover:text-white transition-colors text-left">Instagram Profile</button></li>
            </ul>
          </div>

          {/* Col 4 Location */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5b90ff]">Location</h4>
            <p className="text-sm text-gray-400">
              Coimbatore, Tamil Nadu<br />India
            </p>
            <div className="flex gap-4 pt-2">
              <button onClick={openWhatsApp} className="text-white hover:text-[#5b90ff] bg-white/10 p-2.5 rounded-full transition-colors">
                <Send className="w-4 h-4" />
              </button>
              <button onClick={openInstagram} className="text-white hover:text-[#5b90ff] bg-white/10 p-2.5 rounded-full transition-colors">
                <Instagram className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Copy strip */}
        <div className="border-t border-white/10 py-8 px-6 text-center text-xs text-gray-500">
          © 2026 Aarvix Technologies. All rights reserved.
        </div>
      </footer>

      {/* Interactive Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in-overlay">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full relative shadow-2xl animate-fade-in-up" style={{ animationDelay: '0s', opacity: 0 }}>
            <button 
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-3">
                <AarvixMark className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1F3A]">Let's Build Your Project</h3>
              <p className="text-sm text-gray-500 mt-1">Ready to bring your vision to life? Connect with us via your preferred platform.</p>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => {
                  openWhatsApp();
                  setShowContactModal(false);
                }}
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4 fill-white" />
                Chat on WhatsApp
              </button>
              
              <button 
                onClick={() => {
                  openInstagram();
                  setShowContactModal(false);
                }}
                className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <Instagram className="w-4 h-4" />
                DM on Instagram
              </button>
              
              <button 
                onClick={() => {
                  window.location.href = "tel:8122731883";
                  setShowContactModal(false);
                }}
                className="w-full border border-gray-200 hover:bg-gray-50 text-gray-700 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call +91 8122731883
              </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-400">
              Coimbatore, Tamil Nadu · aarvix_technologies
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
