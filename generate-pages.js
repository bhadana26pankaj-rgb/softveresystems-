const fs = require('fs');

const baseHtmlStart = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TITLE}} | Softverse Systems</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="styles.css">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
</head>
<body>

  <!-- ===== NAVBAR ===== -->
  <nav id="navbar" class="navbar">
    <div class="nav-container">
      <a href="index.html" class="nav-logo" id="nav-logo">
          <svg width="34" height="47" viewBox="0 0 34 47" fill="none" xmlns="http://www.w3.org/2000/svg" style="height: 40px; width: auto;">
<path d="M21.0502 32.6528C18.8189 30.9617 16.3098 29.9063 13.87 28.7068C11.9704 27.7729 10.0728 26.8004 8.29314 25.6533C2.60551 21.9873 2.16814 15.0681 3.76769 10.6369C4.73312 7.96242 7.14356 4.9717 9.43481 3.34009C9.30148 4.25249 9.1261 5.14915 9.04632 6.05458C8.7892 8.97285 9.8015 11.3294 12.1025 13.1106C14.3334 14.8375 16.8688 15.9875 19.371 17.2146C21.2343 18.1284 23.079 19.0952 24.8667 20.1533C29.1297 22.6765 30.7603 26.6615 30.6184 31.5028C30.4768 36.3348 27.9871 39.8596 24.3691 42.7005C24.3236 42.7362 24.2478 42.7317 24.0876 42.7688C25.2701 38.7038 24.5412 35.2564 21.0502 32.6528Z" fill="#6879F6"/>
<path d="M18.7318 44.1516C10.9508 48.825 2.95092 44.2403 0 39.4082C0.552202 39.534 1.0327 39.6483 1.51523 39.7528C4.56984 40.4141 7.1758 39.6528 9.28329 37.2403C10.5434 35.7977 11.4617 34.1427 12.2831 32.4204C12.4057 32.1632 12.5393 31.9114 12.6882 31.6167C15.0517 32.6895 17.3324 33.7668 19.4399 35.2324C22.2877 37.2127 22.3357 41.6823 19.4153 43.6532C19.1952 43.8017 18.9864 43.9677 18.7318 44.1516Z" fill="#8FD0E4"/>
<path d="M13.0895 9.7432C11.5224 7.79182 11.6221 5.05913 13.3641 3.35834C16.2017 0.587838 19.6935 -0.335374 23.4799 0.104518C27.6153 0.584966 30.8158 2.8407 33.3107 6.18435C33.3903 6.29106 33.461 6.40546 33.5271 6.52148C33.5447 6.55241 33.5297 6.60265 33.5297 6.70216C33.0071 6.57225 32.5042 6.42883 31.9937 6.32341C28.7408 5.65159 26.0336 6.67506 24.023 9.30271C22.9491 10.7063 22.1753 12.3489 21.2686 13.8853C21.1572 14.0739 21.0617 14.2723 20.9282 14.524C18.2271 13.046 15.2543 12.1429 13.0895 9.7432Z" fill="#8FD0E4"/>
</svg><span class="logo-text" style="text-transform: uppercase; margin-left: 8px; font-size: 20px; color: #1c4a8a;">SOFTVERSE SYSTEMS</span></a>
      <ul class="nav-menu" id="nav-menu">
        <li><a href="index.html#hero" class="nav-link">Home</a></li>
        <li><a href="about.html" class="nav-link">About Us</a></li>
        <li class="nav-dropdown mega-dropdown">
          <a href="index.html#services" class="nav-link active">Services <i class="fas fa-chevron-down"></i></a>
          <div class="dropdown-content mega-menu">
            <div class="mega-col"><h4>Emerging Technology</h4><a href="ai-chatbot-development.html">AI Chatbot Development</a><a href="ai-services.html">AI Consulting</a><a href="ai-machine-learning.html">AI Machine Learning</a><a href="artificial-intelligence.html">Artificial Intelligence</a><a href="chatbot-development.html">Chatbot Development</a><a href="cyber-security.html">Cyber Security</a><a href="generative-ai.html">Generative AI</a></div>
            <div class="mega-col"><h4>Data Analytic</h4><a href="data-analytics-services.html">Data Analytics</a><a href="data-engineering-services.html">Data Engineering</a><a href="data-scientists.html">Data Science</a></div>
            <div class="mega-col"><h4>Our Services</h4><a href="software-development-services.html">Software Development</a><a href="devops-services.html">DevOps</a><a href="digital-marketing-services.html">Digital Marketing</a><a href="ecommerce-development-services.html">Ecommerce Development</a><a href="enterprise-it-solutions.html">Enterprise IT</a><a href="full-stack-development-services.html">Full Stack Development</a><a href="it-staff-augmentation-services.html">IT Staff Augmentation</a><a href="mobile-application-development-services.html">Mobile App Development</a><a href="software-testing-services.html">Software Testing</a><a href="ui-ux-design-services.html">UI UX Design</a><a href="website-design-services.html">Website Design</a><a href="website-development-services.html">Website Development</a></div>
          </div>
        </li>
        <li><a href="technology.html" class="nav-link">Technology</a></li>
        <li><a href="career.html" class="nav-link">Career</a></li>
        <li><a href="contact.html" class="nav-link">Contact Us</a></li>
      </ul>
      <a href="contact.html" class="nav-cta" id="nav-cta">Book a Consultation</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <!-- ===== HERO SECTION ===== -->
  <section class="hero hero-geometric" style="min-height: 55vh;">
    <div class="hero-bg-shapes">
      <div class="geo-shape shape-v"></div>
      <div class="geo-shape shape-circle-1" style="opacity: 0.5;"></div>
      <div class="geo-shape shape-triangle-1"></div>
      <div class="geo-shape shape-triangle-2"></div>
    </div>
    <div class="hero-content text-center">
      <h1 style="font-size: 52px; line-height: 1.2;">{{HEADLINE}}</h1>
      <p style="font-size: 18px; max-width: 800px; margin: 0 auto;">{{SUBTITLE}}</p>
    </div>
  </section>

  <!-- ===== WHAT IS IT ===== -->
  <section class="section" style="background: var(--white); padding-bottom: 60px;">
    <div class="container" style="max-width: 800px; text-align: center;">
      <div class="section-header reveal-up">
        <h2>About <span class="text-gradient">{{TITLE}}</span></h2>
        <p style="text-align: justify; font-size: 18px; color: var(--gray-700); line-height: 1.8; margin-top: 24px;">{{DESC}}</p>
      </div>
    </div>
  </section>

  <!-- ===== SERVICES WE OFFER ===== -->
  <section class="section services-section" style="background: var(--off-white);">
    <div class="container">
      <div class="section-header reveal-up">
        <span class="section-tag"><i class="fas fa-layer-group"></i> Our Offerings</span>
        <h2>Services <span class="text-gradient">We Offer</span></h2>
      </div>
      <div class="services-grid" style="grid-template-columns: repeat(3, 1fr); gap: 30px;">
        <div class="service-card reveal-up" data-delay="0">
          <div class="service-icon"><i class="fas fa-check-circle"></i></div>
          <h3>Custom Development</h3>
          <p>We architect custom {{TITLE}} solutions tailored exactly to your unique organizational goals and infrastructure.</p>
        </div>
        <div class="service-card reveal-up" data-delay="100">
          <div class="service-icon"><i class="fas fa-gear"></i></div>
          <h3>System Integration</h3>
          <p>Seamlessly integrate emerging {{TITLE}} tools into your existing ERP, CRM, and cloud ecosystems.</p>
        </div>
        <div class="service-card reveal-up" data-delay="200">
          <div class="service-icon"><i class="fas fa-shield"></i></div>
          <h3>Maintenance & Support</h3>
          <p>Continuous monitoring, updates, and optimization to ensure your critical systems run flawlessly 24/7.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== WHY CHOOSE US ===== -->
  <section class="section services-section" style="background: var(--white);">
    <div class="container">
      <div class="section-header reveal-up">
        <h2>Why Choose <span class="text-gradient">Softverse</span></h2>
      </div>
      <div class="services-grid" style="grid-template-columns: repeat(3, 1fr); gap: 30px;">
        <div class="job-card glass-panel flex-column reveal-up" data-delay="0">
          <div class="job-card-header">
            <h3>Domain Expertise</h3>
          </div>
          <div class="job-card-body">
            <p>Our engineers have deep contextual knowledge in building large-scale {{TITLE}} architectures.</p>
          </div>
        </div>
        <div class="job-card glass-panel flex-column reveal-up" data-delay="100">
          <div class="job-card-header">
            <h3>Agile Delivery</h3>
          </div>
          <div class="job-card-body">
            <p>We maintain strict agile development cycles guaranteeing fast time-to-market and iterative feedback.</p>
          </div>
        </div>
        <div class="job-card glass-panel flex-column reveal-up" data-delay="200">
          <div class="job-card-header">
            <h3>Scalable Architecture</h3>
          </div>
          <div class="job-card-body">
            <p>We build with the future in mind, ensuring your software scales to handle massive user loads seamlessly.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const baseHtmlEnd = `
  <!-- ===== CTA SECTION ===== -->
  <section class="section cta-section">
    <div class="cta-bg-elements">
      <div class="cta-circle cta-circle-1"></div>
      <div class="cta-circle cta-circle-2"></div>
      <div class="cta-circle cta-circle-3"></div>
    </div>
    <div class="container">
      <div class="cta-content reveal-up">
        <h2>Ready to Build the <span class="text-gradient-light">Future</span>?</h2>
        <p>Let's discuss how Softverse Systems can accelerate your digital transformation. Our experts are ready to help.</p>
        <div class="cta-actions">
          <a href="mailto:sales@softversesystems.com" class="btn btn-white">
            <i class="fas fa-envelope"></i>
            sales@softversesystems.com
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== PARTNERS / CLIENTS SECTION ===== -->
  <section id="partners" class="section partners-section" style="background: var(--white); padding: 60px 0;">
    <div class="container">
      <div class="partners-track-wrapper">
        <div class="partners-track" id="partners-track">
          <div class="partner-logo"><img src="assets/images/partners/kohler.png" alt="Kohler" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/ola.png" alt="OLA" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/persistent.png" alt="Persistent" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/tvs.png" alt="Tvs" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/house-of-student.png" alt="House of Student" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/jpmorgan.png" alt="JPMorgan Chase" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/hcl.png" alt="HCL" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/bloomrx.png" alt="BloomRx" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/experis.png" alt="Experis" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/retronyms.png" alt="Retronyms" loading="lazy" decoding="async"></div>
          <!-- Duplicates for infinite scroll -->
          <div class="partner-logo"><img src="assets/images/partners/kohler.png" alt="Kohler" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/ola.png" alt="OLA" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/persistent.png" alt="Persistent" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/tvs.png" alt="Tvs" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/house-of-student.png" alt="House of Student" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/jpmorgan.png" alt="JPMorgan Chase" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/hcl.png" alt="HCL" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/bloomrx.png" alt="BloomRx" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/experis.png" alt="Experis" loading="lazy" decoding="async"></div>
          <div class="partner-logo"><img src="assets/images/partners/retronyms.png" alt="Retronyms" loading="lazy" decoding="async"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer id="footer" class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="footer-logo">
          <svg width="34" height="47" viewBox="0 0 34 47" fill="none" xmlns="http://www.w3.org/2000/svg" style="height: 40px; width: auto;">
<path d="M21.0502 32.6528C18.8189 30.9617 16.3098 29.9063 13.87 28.7068C11.9704 27.7729 10.0728 26.8004 8.29314 25.6533C2.60551 21.9873 2.16814 15.0681 3.76769 10.6369C4.73312 7.96242 7.14356 4.9717 9.43481 3.34009C9.30148 4.25249 9.1261 5.14915 9.04632 6.05458C8.7892 8.97285 9.8015 11.3294 12.1025 13.1106C14.3334 14.8375 16.8688 15.9875 19.371 17.2146C21.2343 18.1284 23.079 19.0952 24.8667 20.1533C29.1297 22.6765 30.7603 26.6615 30.6184 31.5028C30.4768 36.3348 27.9871 39.8596 24.3691 42.7005C24.3236 42.7362 24.2478 42.7317 24.0876 42.7688C25.2701 38.7038 24.5412 35.2564 21.0502 32.6528Z" fill="#6879F6"/>
<path d="M18.7318 44.1516C10.9508 48.825 2.95092 44.2403 0 39.4082C0.552202 39.534 1.0327 39.6483 1.51523 39.7528C4.56984 40.4141 7.1758 39.6528 9.28329 37.2403C10.5434 35.7977 11.4617 34.1427 12.2831 32.4204C12.4057 32.1632 12.5393 31.9114 12.6882 31.6167C15.0517 32.6895 17.3324 33.7668 19.4399 35.2324C22.2877 37.2127 22.3357 41.6823 19.4153 43.6532C19.1952 43.8017 18.9864 43.9677 18.7318 44.1516Z" fill="#8FD0E4"/>
<path d="M13.0895 9.7432C11.5224 7.79182 11.6221 5.05913 13.3641 3.35834C16.2017 0.587838 19.6935 -0.335374 23.4799 0.104518C27.6153 0.584966 30.8158 2.8407 33.3107 6.18435C33.3903 6.29106 33.461 6.40546 33.5271 6.52148C33.5447 6.55241 33.5297 6.60265 33.5297 6.70216C33.0071 6.57225 32.5042 6.42883 31.9937 6.32341C28.7408 5.65159 26.0336 6.67506 24.023 9.30271C22.9491 10.7063 22.1753 12.3489 21.2686 13.8853C21.1572 14.0739 21.0617 14.2723 20.9282 14.524C18.2271 13.046 15.2543 12.1429 13.0895 9.7432Z" fill="#8FD0E4"/>
</svg><span class="logo-text" style="text-transform: uppercase; margin-left: 8px; font-size: 20px; color: #1c4a8a;">SOFTVERSE SYSTEMS</span></a>
          <p class="footer-tagline">Engineering tomorrow's digital solutions today. Your trusted technology partner for AI, cloud, and enterprise software.</p>
        </div>
        <div class="footer-links-group">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Softverse</a></li>
            <li><a href="technology.html">Technology</a></li>
            <li><a href="hire-developers.html">Hire Developers</a></li>
            <li><a href="career.html">Career</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-links-group">
          <h4>Services</h4>
          <ul>
            <li><a href="software-development-services.html">Software Development</a></li>
            <li><a href="mobile-application-development-services.html">Mobile App Development</a></li>
            <li><a href="artificial-intelligence.html">AI & ML Solutions</a></li>
            <li><a href="cyber-security.html">Cyber Security</a></li>
          </ul>
        </div>
        <div class="footer-links-group">
          <h4>Connect</h4>
          <ul>
            <li><a href="mailto:sales@softversesystems.com">sales@softversesystems.com</a></li>
            <li><a href="mailto:info@softversesystems.com">info@softversesystems.com</a></li>
            <li class="footer-address" style="margin-top: 15px; font-size: 14px; opacity: 0.8; line-height: 1.6;">
              <i class="fas fa-location-dot" style="margin-right: 8px; color: var(--blue);"></i>
              17371 S Manthey Rd,<br>Lathrop, California 95330
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Softverse Systems. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <!-- ===== BACK TO TOP ===== -->
  <button class="back-to-top" id="back-to-top" aria-label="Back to top">
    <i class="fas fa-chevron-up"></i>
  </button>

  <script src="script.js"></script>
</body>
</html>
`;

const pages = [
  {
    filename: "ai-chatbot-development.html",
    title: "AI Chatbot Development",
    headline: "Automate Interactions with <br><span class=\"text-gradient\">AI Chatbot Services</span>",
    subtitle: "Deliver personalized, 24/7 customer experiences using sophisticated conversational AI and Natural Language Processing algorithms.",
    desc: "Our AI Chatbot Development services bring engaging, intuitive conversational agents right to your users. By harnessing advanced machine learning and language models, we create bespoke chatbot interfaces that do far more than just answer FAQs—they drive robust engagements, automate lead qualification, and resolve complex issues dynamically while seamlessly blending into your existing business channels."
  },
  {
    filename: "ai-services.html",
    title: "AI Consulting Services",
    headline: "Strategic Edge Through <br><span class=\"text-gradient\">AI Consulting</span>",
    subtitle: "Navigate the complex landscape of Artificial Intelligence with our expert consulting framework to drive massive ROI.",
    desc: "Entering the world of AI requires more than just deploying algorithms; it demands a solid strategic foundation aligned directly with enterprise goals. Softverse Systems provides specialized AI Consulting Services that help businesses identify high-impact processes, mitigate architectural risks, and build long-term AI execution plans that optimize costs and rapidly accelerate their digital transformation."
  },
  {
    filename: "ai-machine-learning.html",
    title: "AI Machine Learning Services",
    headline: "Predict the Future with <br><span class=\"text-gradient\">Machine Learning</span>",
    subtitle: "Turn raw disparate data sets into powerful foresight using custom-built predictive models and deep learning networks.",
    desc: "Machine Learning is the heartbeat of modern intelligence. Our ML expertise allows us to train resilient models that can detect subtle patterns, trigger automated decisions, and continuously learn from vast amounts of operational data. We empower organizations to deploy sophisticated anomaly detection, recommendation engines, and computer vision systems that fundamentally change how their operations run."
  },
  {
    filename: "artificial-intelligence.html",
    title: "Artificial Intelligence Services",
    headline: "Redefine Possibilities with <br><span class=\"text-gradient\">Artificial Intelligence</span>",
    subtitle: "Enhance decision-making, automate complex tasks, and uncover hidden revenue streams using our enterprise-grade AI architecture.",
    desc: "As specialized experts in Artificial Intelligence, Softverse Systems designs end-to-end cognitive solutions. We replace rigid, manual architectures with adaptive, learning systems that process non-linear tasks at scale. Our dedicated AI practice integrates seamlessly into client workflows, delivering unparalleled accuracy, immense cost savings, and the ultimate strategic advantage over competitors."
  },
  {
    filename: "chatbot-development.html",
    title: "Chatbot Development",
    headline: "Engage Audiences with <br><span class=\"text-gradient\">Next-Gen Chatbots</span>",
    subtitle: "Build highly-responsive, multi-channel chatbots engineered to delight customers and supercharge your service capabilities.",
    desc: "Chatbot development moves beyond simple scripts into the realm of intelligent conversational flows. Whether you need a simple rule-based bot or a fully-integrated NLP system, Softverse delivers conversational frameworks designed to scale across the web, mobile applications, and messaging platforms securely—reducing agent overhead and increasing user satisfaction."
  },
  {
    filename: "cyber-security.html",
    title: "Cyber Security Services",
    headline: "Fortify Your Operations with <br><span class=\"text-gradient\">Cyber Security</span>",
    subtitle: "Protect sensitive data, ensure unbroken compliance, and preempt sophisticated digital threats with advanced security protocols.",
    desc: "In an era of relentless digital threats, enterprise security cannot be an afterthought. Our Cyber Security Services provide comprehensive vulnerability assessments, proactive threat hunting, and hardened cloud infrastructures. Softverse Systems takes a zero-trust approach, weaving absolute security into the DNA of the software we build, ensuring your operations remain resilient against any exploit."
  },
  {
    filename: "generative-ai.html",
    title: "Generative AI Development",
    headline: "Unleash Creativity with <br><span class=\"text-gradient\">Generative AI</span>",
    subtitle: "Create dynamic content, generate synthetic data, and automate creative workflows by harnessing large-scale generative models.",
    desc: "Generative AI is shifting paradigms by allowing machines to dynamically create text, imagery, and code. Softverse Systems specializes in fine-tuning and integrating cutting-edge LLMs (Large Language Models) and diffusion network architectures directly into enterprise tools. We help you safely deploy state-of-the-art generative pipelines that innovate workflows while maintaining stringent data privacy controls."
  }
];

pages.forEach(page => {
  let content = baseHtmlStart
    .replaceAll('{{TITLE}}', page.title)
    .replaceAll('{{HEADLINE}}', page.headline)
    .replaceAll('{{SUBTITLE}}', page.subtitle)
    .replaceAll('{{DESC}}', page.desc);
  
  content += baseHtmlEnd;
  fs.writeFileSync('./' + page.filename, content);
  console.log(`Generated: ${page.filename}`);
});
