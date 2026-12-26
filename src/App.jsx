import React, { useState } from "react";
import {
  GraduationCap, Brain, ClipboardCheck, MessageCircle,
  ChartNoAxesCombined, Users, Award, ShoppingCart,
  ChevronRight, Menu, X, Video, Languages
} from "lucide-react";
import "./styles/App.css";

export default function App() {
  const [standard, setStandard] = useState(1);
  const [medium, setMedium] = useState("English");
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiry, setEnquiry] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    standard: "1",
    medium: "English",
    message: ""
  });

  const features = [
    { icon: Brain, label: "AI Lessons" },
    { icon: ClipboardCheck, label: "Practice & Quizzes" },
    { icon: MessageCircle, label: "Homework Help" },
    { icon: ChartNoAxesCombined, label: "Progress Tracking" },
    { icon: Users, label: "Personalized Learning" },
    { icon: Award, label: "Certificates" }
  ];

  const submitEnquiry = (event) => {
    event.preventDefault();
    const message = [
      "Hello Malina AI! I would like to enquire about Malina AI Maharashtra Board.",
      `Student name: ${enquiry.studentName}`,
      `Parent name: ${enquiry.parentName}`,
      `WhatsApp number: ${enquiry.phone}`,
      `Standard: ${enquiry.standard}`,
      `Medium: ${enquiry.medium}`,
      `Enquiry: ${enquiry.message || "Please share more details."}`
    ].join("\n");

    window.open(
      `https://wa.me/917507144567?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="malina-page" id="home">
      <header className="topbar">
        <a className="logo" href="#home">
          <span className="logo-icon">
            <GraduationCap />
            <span className="logo-bee">🐝</span>
          </span>
          <span>
            <strong>Malina AI</strong>
            <small>AI Virtual Teacher</small>
          </span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "navigation show" : "navigation"}>
          <a className="active" href="#home">Home</a>
          <a href="#introduction">Introduction</a>
          <a href="#classroom">AI Classroom</a>
          <a href="#courses">Courses</a>
          <a href="#tuition">Tuition Teacher</a>
          <a href="#membership">Membership</a>
          <a href="#enquiry">Enquiry</a>
        </nav>

        <div className="header-right">
          <button className="language-button">
            <Languages size={14} /> EN | मराठी
          </button>
          <a className="login-button" href="#enquiry">Login</a>
          <a className="register-button" href="#enquiry">Register</a>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-panel">
          <div className="teacher-photo">
            <img
              src="/malina-avatar/malina-hero.png"
              alt="Malina AI Teacher"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.classList.add("no-photo");
              }}
            />
            <span className="teacher-fallback">👩🏻‍🏫</span>
          </div>

          <div className="welcome-content">
            <span className="welcome-cap"><GraduationCap size={25} /></span>
            <h1>Learn with<br /><span>Malina AI</span></h1>
            <h2>Your AI Virtual Teacher</h2>
            <p>For a Smarter Learning Journey</p>
          </div>

          <div className="medium-options">
            <button
              className={`medium-card english ${medium === "English" ? "chosen" : ""}`}
              onClick={() => setMedium("English")}
            >
              <span className="book-art">📚</span>
              <strong>English</strong>
              <span className="circle-arrow"><ChevronRight /></span>
            </button>

            <button
              className={`medium-card marathi ${medium === "Marathi" ? "chosen" : ""}`}
              onClick={() => setMedium("Marathi")}
            >
              <span className="book-art">📖</span>
              <strong>Marathi</strong>
              <span className="circle-arrow"><ChevronRight /></span>
            </button>
          </div>
        </section>

        <section className="intro-video-section" id="introduction">
          <div className="section-heading">
            <span className="section-kicker">WELCOME TO MALINA AI</span>
            <h2>Meet Your Child's AI Virtual Teacher</h2>
            <p>Discover Malina AI for Maharashtra State Board learning in English and Marathi.</p>
          </div>
          <div className="video-frame">
            <iframe
              src="https://www.youtube.com/embed/KSTiIEG4cdY"
              title="Malina AI introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section className="standards-bar" id="courses">
          <div className="standards-title">
            <GraduationCap />
            <strong>Standards</strong>
          </div>
          <div className="standards-list">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((number) => (
              <button
                key={number}
                className={`standard standard-${number} ${standard === number ? "selected" : ""}`}
                onClick={() => setStandard(number)}
              >
                {number}
              </button>
            ))}
          </div>
        </section>

        <section className="dashboard-cards">
          <article className="dashboard-card classroom" id="classroom">
            <div className="dashboard-card-heading">
              <span><Brain size={16} /> AI Classroom</span>
              <span className="card-dots">● ●</span>
            </div>
            <div className="classroom-preview">
              <div className="mini-teacher">👩🏻‍🏫</div>
              <div className="whiteboard">
                <span>△</span>
                <span>A + B = ?</span>
                <small>Interactive Whiteboard</small>
              </div>
              <div className="drawing-tools">✏️　🖊️　📐</div>
            </div>
            <a className="card-action" href="#enquiry">
              Explore Classroom <ChevronRight size={15} />
            </a>
          </article>

          <article className="dashboard-card membership" id="membership">
            <div className="membership-icon">👑</div>
            <h3>Monthly<br />Membership</h3>
            <div className="membership-price">₹550</div>
            <p>Complete Learning Access</p>
            <a className="card-action" href="#enquiry">
              Get Membership <ChevronRight size={15} />
            </a>
          </article>

          <article className="dashboard-card tuition" id="tuition">
            <div className="tuition-illustration">🤖</div>
            <h3>AI Tuition<br />Teacher</h3>
            <p>Personalised AI Tuition</p>
            <a className="card-action" href="#enquiry">
              <ShoppingCart size={14} /> Enquire Now
            </a>
            <small className="separate-label">Separate purchase</small>
          </article>
        </section>

        <section className="features-bar">
          {features.map(({ icon: Icon, label }) => (
            <div className="feature-item" key={label}>
              <Icon />
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="enquiry-section" id="enquiry">
          <div className="enquiry-copy">
            <span className="section-kicker">LET'S GET STARTED</span>
            <h2>Enquire About Malina AI</h2>
            <p>Share your details. Our team will help you understand the learning options for your child.</p>
            <div className="enquiry-points">
              <span>✓ Maharashtra State Board · Standards 1–10</span>
              <span>✓ English and Marathi medium</span>
              <span>✓ Monthly membership ₹550</span>
              <span>✓ Free introductory webinar every Sunday</span>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={submitEnquiry}>
            <label>Student name
              <input required value={enquiry.studentName}
                onChange={(e) => setEnquiry({ ...enquiry, studentName: e.target.value })}
                placeholder="Enter student's name" />
            </label>

            <label>Parent name
              <input required value={enquiry.parentName}
                onChange={(e) => setEnquiry({ ...enquiry, parentName: e.target.value })}
                placeholder="Enter parent's name" />
            </label>

            <label>WhatsApp number
              <input required type="tel" inputMode="tel" value={enquiry.phone}
                onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                placeholder="Enter contact number" />
            </label>

            <div className="form-two-columns">
              <label>Standard
                <select value={enquiry.standard}
                  onChange={(e) => setEnquiry({ ...enquiry, standard: e.target.value })}>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>Standard {n}</option>
                  ))}
                </select>
              </label>

              <label>Medium
                <select value={enquiry.medium}
                  onChange={(e) => setEnquiry({ ...enquiry, medium: e.target.value })}>
                  <option>English</option>
                  <option>Marathi</option>
                </select>
              </label>
            </div>

            <label>Enquiry / message
              <textarea rows="3" value={enquiry.message}
                onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                placeholder="What would you like to know?" />
            </label>

            <button className="enquiry-submit" type="submit">
              Send Enquiry on WhatsApp <MessageCircle size={17} />
            </button>
            <small>WhatsApp will open with your details filled in. Please review and tap Send.</small>
          </form>
        </section>

        <section className="webinar-strip" id="webinar">
          <div>
            <Video size={18} />
            <strong>Malina AI Free Learning Webinar</strong>
            <span>Every Sunday · Free introductory session</span>
          </div>
          <a className="webinar-register" href="#enquiry">
            Enquire Now <ChevronRight size={15} />
          </a>
        </section>
      </main>

      <footer className="page-footer">
        <span className="footer-brand"><GraduationCap size={20} /> 🐝 Malina AI</span>
        <small>For Maharashtra State Board · Standards 1–10</small>
        <small>Powered by <a href="https://beehub1technology.netlify.app/" target="_blank" rel="noreferrer">BeeHub1 Technology</a></small>
      </footer>

      <a className="floating-whatsapp"
        href="https://wa.me/917507144567?text=Hello%20Malina%20AI%2C%20I%20would%20like%20to%20know%20more."
        target="_blank" rel="noreferrer" aria-label="Chat with Malina AI on WhatsApp">
        <MessageCircle size={25} />
        <span>Chat with us</span>
      </a>
    </div>
  );
}

