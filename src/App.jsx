import { useState } from "react";
import logo from "./assets/logo.png";
import banner from "./assets/banner.png";
import "./App.css";

const PHONE = "916299720037";
const CLASSES = ["Grade 2", "Grade 3", "Grade 4"];
const ANNUAL_AVAILABLE = false;

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Pricing" },
];

const ABOUT_CARDS = [
  { title: "Simple lessons", text: "Concepts are made clear enough for your child, ensuring the child learns." },
  { title: "Learn from anywhere", text: "Classes are online, your child can join the classes from anywhere!" },
  { title: "Room to ask", text: "Children are encouraged to ask questions until the idea is clear." },
];

const STEPS = [
  { title: "Choose a class and plan", text: "Pick your child's grade and how you'd like to pay." },
  { title: "Message us", text: "Send the ready-made message to us on WhatsApp." },
  { title: "Start learning", text: "We'll reply with the details to get your child started." },
];

const FAQS = [
  { question: "Which classes do you teach?", answer: `We currently only teach the following classes: ${CLASSES.join(", ")}. We will expand further in the near future!` },
  { question: "Are the classes online?", answer: "Yes, SimpleTutor is an online tutoring campaign. Your child will get invited to Zoom calls." },
  { question: "How do I enroll my child?", answer: "Select a grade and a plan, then tap Enroll on WhatsApp. We'll message you from there." },
];

const PLANS = [
  { title: "Weekly", price: "₹420", period: "per week", available: true },
  { title: "Monthly", price: "₹1,600", period: "per month", available: true },
  { title: "Annually", price: "₹19,200", period: "per year", available: ANNUAL_AVAILABLE },
];

export default function App() {
  const [selectedClass, setSelectedClass] = useState(CLASSES[0]);
  const [selectedPlan, setSelectedPlan] = useState("Monthly");

  const message = `I want to get my child admitted to your SimpleTutor Online Tutoring Campaign. Here is the class: ${selectedClass}. Payment plan: ${selectedPlan}`;
  const whatsappUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

  return (
    <div className="page">
      <nav className="nav">
        <a href="#home" className="nav-logo">
          <img src={logo} alt="SimpleTutor home" />
        </a>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
        ))}
      </nav>

      <main>
        <section id="home" className="hero">
          <img src={banner} alt="SimpleTutor online tutoring" className="hero-banner" />
          <h1>Just learn it, <span className="hero-tagline">simply</span>.</h1>
          <p className="hero-text">Online tutoring for {CLASSES.join(", ")}.</p>
          <a href="#get-started" className="button">Get Started</a>
        </section>

        <section id="about" className="section">
          <h2>About SimpleTutor</h2>
          <p>SimpleTutor offers online tutoring that helps children learn in a simple way.</p>
          <div className="cards">
            {ABOUT_CARDS.map((card) => (
              <article key={card.title} className="card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="section section-tinted">
          <h2>Pricing</h2>
          <p>Our online tutoring is affordable. All prices are for each child.</p>
          <div className="cards">
            {PLANS.map((plan) => (
              <article
                key={plan.title}
                className={`card ${plan.title === selectedPlan ? "card-selected" : ""} ${plan.available ? "" : "card-disabled"}`}
              >
                <h3>{plan.title}</h3>
                <p className="price">{plan.price}</p>
                <p>{plan.period}</p>
                {plan.available ? (
                  <a href="#get-started" className="button" onClick={() => setSelectedPlan(plan.title)}>
                    Choose {plan.title.toLowerCase()}
                  </a>
                ) : (
                  <span className="button button-disabled">Unavailable</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>How it works</h2>
          <ol className="cards">
            {STEPS.map((step, index) => (
              <li key={step.title} className="card">
                <span className="step-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="get-started" className="section section-tinted">
          <h2>Get Started</h2>
          <p>Please select your child's grade and a payment plan.</p>
          <div className="enroll">
            <label htmlFor="class-select">Class</label>
            <select
              id="class-select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {CLASSES.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <label htmlFor="plan-select">Plan</label>
            <select
              id="plan-select"
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
            >
              {PLANS.map((plan) => (
                <option key={plan.title} value={plan.title} disabled={!plan.available}>
                  {plan.available ? plan.title : `${plan.title} (unavailable)`}
                </option>
              ))}
            </select>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="button">
              Enroll on WhatsApp
            </a>
          </div>
        </section>

        <section className="section">
          <h2>Common questions</h2>
          <div className="faqs">
            {FAQS.map((faq) => (
              <details key={faq.question} className="faq">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">SimpleTutor. Just learn it, simply.</footer>
    </div>
  );
}