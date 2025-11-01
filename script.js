
    // Smooth scroll button
    document.getElementById("workBtn").addEventListener("click", () => {
      document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    });

    // Animate on scroll
    const elements = document.querySelectorAll("[data-aos]");
    function animateOnScroll() {
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) el.classList.add("visible");
      });
    }
    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll();

    // Navbar active state
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach(sec => {
        if (scrollY >= sec.offsetTop - 100) current = sec.id;
      });
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) link.classList.add("active");
      });
    });
