import { Link } from "react-router-dom";
import {
  BsBarChartFill,
  BsCalendar3,
  BsFileEarmarkText,
  BsRobot,
  BsCheckCircleFill,
  BsArrowRight,
  BsList,
  BsX,
  BsBriefcase,
  BsChatDots,
  BsTrophy,
  BsXCircle,
  BsGeoAlt,
} from "react-icons/bs";
import { useState } from "react";
import Logo from "../components/common/Logo";
import useAuth from "../hooks/useAuth";

/* ─────────────────────────────────────────────────────────
   Mock data for the hero product visual
   ───────────────────────────────────────────────────────── */
const mockApplications = [
  { company: "Google",  initials: "G", role: "Software Engineer",    location: "Mountain View, CA", date: "Sep 12", status: "Interview" },
  { company: "Stripe",  initials: "S", role: "Frontend Developer",   location: "San Francisco, CA", date: "Sep 10", status: "Applied" },
  { company: "Vercel",  initials: "V", role: "Full Stack Engineer",  location: "Remote",            date: "Sep 8",  status: "Offer" },
  { company: "Notion",  initials: "N", role: "Product Designer",     location: "New York, NY",      date: "Sep 5",  status: "Applied" },
  { company: "Linear",  initials: "L", role: "Backend Engineer",     location: "Remote",            date: "Sep 2",  status: "Rejected" },
];

const statusConfig = {
  Applied:   { dot: "bg-teal-400",    text: "text-teal-400",    bg: "bg-teal-600/10",    border: "border-teal-500/20" },
  Interview: { dot: "bg-amber-400",   text: "text-amber-400",   bg: "bg-amber-500/10",   border: "border-amber-500/20" },
  Offer:     { dot: "bg-emerald-400", text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  Rejected:  { dot: "bg-rose-400",    text: "text-rose-400",    bg: "bg-rose-500/10",    border: "border-rose-500/20" },
};

const statusIcons = {
  Applied:   BsBriefcase,
  Interview: BsChatDots,
  Offer:     BsTrophy,
  Rejected:  BsXCircle,
};

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();

  const features = [
    {
      icon: <BsBarChartFill className="text-lg" />,
      title: "Smart Tracking",
      description: "Track all your applications in one place with powerful filtering and search capabilities."
    },
    {
      icon: <BsRobot className="text-lg" />,
      title: "AI Assistant",
      description: "Get personalized interview prep, resume tips, and career advice powered by AI."
    },
    {
      icon: <BsCalendar3 className="text-lg" />,
      title: "Interview Calendar",
      description: "Never miss an interview with smart scheduling and automated reminders."
    },
    {
      icon: <BsFileEarmarkText className="text-lg" />,
      title: "Resume Manager",
      description: "Store multiple resume versions and track which one you sent to each company."
    },
    {
      icon: <BsBarChartFill className="text-lg" />,
      title: "Analytics Dashboard",
      description: "Visualize your job search progress with insightful charts and metrics."
    },
    {
      icon: <BsCheckCircleFill className="text-lg" />,
      title: "Status Updates",
      description: "Keep track of application stages from submission to offer acceptance."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description: "Sign up for free in seconds. No credit card required, ever."
    },
    {
      number: "02",
      title: "Add Applications",
      description: "Quickly log your job applications with company details and status."
    },
    {
      number: "03",
      title: "Track & Manage",
      description: "Monitor progress, schedule interviews, and stay organized effortlessly."
    },
    {
      number: "04",
      title: "Land Your Dream Job",
      description: "Use insights and AI assistance to optimize your job search strategy."
    }
  ];

  const testimonials = [
    {
      name: "Abdul Wajid",
      role: "Software Engineer at Google",
      initials: "AW",
      color: "bg-teal-700",
      quote: "HireFlow helped me organise my job search and land my dream role at Google. The clean dashboard gave me full visibility over every application."
    },
    {
      name: "Mukesh Patel",
      role: "Product Manager at Meta",
      initials: "MP",
      color: "bg-emerald-700",
      quote: "Tracking 50+ applications was overwhelming until I found HireFlow. The analytics helped me identify patterns and sharpen my approach."
    },
  ];

  const faqs = [
    {
      question: "Is HireFlow really free?",
      answer: "Yes! HireFlow is 100% free for students and job seekers. We believe everyone deserves access to powerful career tools."
    },
    {
      question: "Do I need to install anything?",
      answer: "No installation needed. HireFlow is a web application that works in any modern browser on desktop or mobile."
    },
    {
      question: "How secure is my data?",
      answer: "We take security seriously. All data is encrypted and stored securely. We never share your information with third parties."
    },
    {
      question: "Can I import existing applications?",
      answer: "Yes! You can manually add applications or import them in bulk. We're working on automatic import features too."
    },
    {
      question: "Is there a limit on applications?",
      answer: "No limits! Track as many applications as you need. Our free plan includes unlimited applications, storage, and features."
    },
    {
      question: "Can I access HireFlow on mobile?",
      answer: "Absolutely! HireFlow is fully responsive and works great on smartphones and tablets."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f1115] text-gray-100 font-sans">

      {/* ────────────────────── Navbar ────────────────────── */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0f1115]/90 border-b border-[#23262e]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to={isAuthenticated ? "/dashboard" : "/"}>
              <Logo size={32} />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">Get Started</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Stories</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {!loading && (
                isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="text-sm font-semibold px-6 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30 transition-colors"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/register"
                      className="text-sm font-semibold px-6 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30 transition-colors"
                    >
                      Get Started Free
                    </Link>
                  </>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-lg p-2 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              {mobileMenuOpen ? <BsX className="text-2xl" /> : <BsList className="text-2xl" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-gray-400 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-gray-400 hover:text-white transition-colors">Get Started</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-gray-400 hover:text-white transition-colors">Stories</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-gray-400 hover:text-white transition-colors">FAQ</a>
              <div className="pt-4 border-t border-[#23262e] space-y-3">
                {!loading && (
                  isAuthenticated ? (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-center py-2.5 rounded-lg bg-teal-600 text-white font-semibold"
                    >
                      Go to Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link to="/login" className="block text-center py-2 text-gray-400 hover:text-white transition-colors">
                        Log in
                      </Link>
                      <Link to="/register" className="block text-center py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-semibold">
                        Get Started Free
                      </Link>
                    </>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ────────────────────── Hero Section ────────────────────── */}
      <section className="relative z-10 pt-16 md:pt-24 pb-8 md:pb-12 px-6 overflow-hidden">
        {/* Subtle SVG grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
          style={{ opacity: 0.05 }}
        >
          <defs>
            <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#23262e] mb-8">
            <span className="text-sm text-gray-400">
              Free for students &amp; job seekers — no card required
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-bold tracking-tight text-white mb-6 leading-[1.1] max-w-3xl mx-auto"
            style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
          >
            Your job search, organized.
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
            Track applications, manage interviews, analyze your progress, and store resumes — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="group flex items-center gap-2 text-base font-semibold text-white bg-teal-600 hover:bg-teal-500 px-8 py-4 rounded-lg transition-colors shadow-sm shadow-teal-900/30"
              >
                Go to Dashboard
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <Link
                to="/register"
                className="group flex items-center gap-2 text-base font-semibold text-white bg-teal-600 hover:bg-teal-500 px-8 py-4 rounded-lg transition-colors shadow-sm shadow-teal-900/30"
              >
                Start Tracking — It's Free
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            <a
              href="#features"
              className="flex items-center gap-2 text-base font-semibold text-gray-300 bg-transparent hover:bg-white/5 px-8 py-4 rounded-lg transition-colors border border-[#23262e]"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* ── Product Mock: Applications Table ── */}
        <div className="relative max-w-5xl mx-auto mt-16 md:mt-20 px-0 sm:px-4">
          <div className="rounded-2xl border border-[#23262e] bg-[#16181d] shadow-2xl shadow-black/40 overflow-hidden">
            {/* Mock table header bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#23262e] bg-[#1a1d23]">
              <div className="flex items-center gap-2">
                <BsBriefcase className="text-teal-500 text-sm" />
                <span className="text-sm font-semibold text-gray-200">My Applications</span>
                <span className="text-xs text-gray-500 ml-1">— 24 total</span>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                {Object.entries(statusConfig).map(([status, cfg]) => {
                  const Icon = statusIcons[status];
                  return (
                    <span key={status} className={`inline-flex items-center gap-1.5 text-xs font-medium ${cfg.text}`}>
                      <Icon className="text-[10px]" />
                      {status}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#23262e] bg-[#13151a]">
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Company</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 hidden sm:table-cell">Role</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 hidden lg:table-cell">Location</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 hidden md:table-cell">Applied</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#23262e]">
                  {mockApplications.map((app) => {
                    const cfg = statusConfig[app.status];
                    const Icon = statusIcons[app.status];
                    return (
                      <tr key={app.company} className="hover:bg-[#1e2128] transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#20232a] flex items-center justify-center text-sm font-bold text-gray-300 shrink-0">
                              {app.initials}
                            </div>
                            <span className="font-medium text-gray-200 text-sm">{app.company}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-gray-400 hidden sm:table-cell">{app.role}</td>
                        <td className="px-5 py-3.5 hidden lg:table-cell">
                          <div className="flex items-center gap-1.5 text-sm text-gray-500">
                            <BsGeoAlt className="text-xs shrink-0" />
                            {app.location}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-gray-500 hidden md:table-cell">{app.date}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                            <Icon className="text-[10px]" />
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div className="border-t border-[#23262e] px-5 py-3 bg-[#13151a]">
              <p className="text-xs text-gray-500">
                Showing <span className="font-medium text-gray-400">5</span> of <span className="font-medium text-gray-400">24</span> applications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────── Features Section ────────────────────── */}
      <section id="features" className="relative z-10 py-20 px-6 bg-[#16181d] border-t border-[#23262e]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left column: heading + 3 features */}
            <div>
              <h2
                className="font-bold text-white mb-3 tracking-tight"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
              >
                Everything you need to succeed
              </h2>
              <p className="text-gray-400 mb-10 max-w-sm">
                Powerful features designed to streamline your job search and help you land offers faster.
              </p>
              <div className="space-y-8">
                {features.slice(0, 3).map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="text-teal-500 shrink-0 mt-0.5">{feature.icon}</div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: 3 more features */}
            <div className="space-y-8 lg:pt-16">
              {features.slice(3).map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="text-teal-500 shrink-0 mt-0.5">{feature.icon}</div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────── How It Works Section ────────────────────── */}
      <section id="how-it-works" className="relative z-10 py-20 px-6 bg-[#0f1115]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-bold text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
            >
              Get started in minutes
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Four simple steps to transform your job search experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div
                  className="text-[4rem] font-bold leading-none mb-4 select-none"
                  style={{ color: "#2a2d35" }}
                  aria-hidden="true"
                >
                  {step.number}
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── Testimonials Section ────────────────────── */}
      <section id="testimonials" className="relative z-10 py-20 px-6 bg-[#16181d] border-y border-[#23262e]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-bold text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
            >
              Loved by job seekers
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Join thousands who have landed their dream jobs with HireFlow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <blockquote
                key={index}
                className="border-l-4 border-teal-600/30 pl-5"
              >
                <p className="text-gray-300 mb-5 leading-relaxed text-sm">"{testimonial.quote}"</p>
                <footer className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${testimonial.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── FAQ Section ────────────────────── */}
      <section id="faq" className="relative z-10 py-20 px-6 bg-[#0f1115]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="font-bold text-white mb-4 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
            >
              Frequently asked questions
            </h2>
            <p className="text-gray-400">
              Everything you need to know about HireFlow.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group p-5 rounded-xl border border-[#23262e] bg-[#16181d] hover:bg-[#1a1d23] transition-colors"
              >
                <summary className="flex items-center justify-between cursor-pointer text-base font-semibold text-white">
                  {faq.question}
                  <BsArrowRight className="text-gray-500 group-open:rotate-90 transition-transform shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── CTA Section ────────────────────── */}
      <section className="relative z-10 py-20 px-6 bg-[#16181d] border-y border-[#23262e]">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="font-bold text-white mb-4 tracking-tight"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15 }}
          >
            Ready to land your dream job?
          </h2>
          <p className="text-gray-400 mb-8">
            Join thousands of successful job seekers using HireFlow to organize their search and land amazing opportunities.
          </p>
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="inline-flex items-center gap-2 text-base font-semibold px-8 py-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30 transition-colors"
          >
            {isAuthenticated ? "Go to Dashboard" : "Get Started for Free"}
            <BsArrowRight />
          </Link>
        </div>
      </section>

      {/* ────────────────────── Footer ────────────────────── */}
      <footer className="relative z-10 border-t border-[#23262e] bg-[#0f1115] py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Logo size={28} />
              </div>
              <p className="text-sm text-gray-400 max-w-sm">
                The ultimate job application tracker. Organize your job search, track applications, and land your dream role — completely free.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-teal-400 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">How It Works</a></li>
                <li><a href="#faq" className="hover:text-teal-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/about"          className="hover:text-teal-400 transition-colors">About Us</Link></li>
                <li><Link to="/contact"        className="hover:text-teal-400 transition-colors">Contact</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms"          className="hover:text-teal-400 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-[#23262e] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} HireFlow. All rights reserved.</p>
            <p>Made with ❤️ for job seekers worldwide</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
