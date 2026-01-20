  window.addEventListener("load", () => {
    const counters = document.querySelectorAll(".counter-number");

    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const suffix = counter.getAttribute("data-suffix") || "";
      const format = counter.getAttribute("data-format");

      let count = 0;
      const increment = target / 100;

      const updateCounter = () => {
        count += increment;

        if (count < target) {
          counter.innerText = Math.floor(count);
          requestAnimationFrame(updateCounter);
        } else {
          if (format === "billion") {
            counter.innerText = "1.2 billion";
          } else {
            counter.innerText = target + suffix;
          }
        }
      };

      updateCounter();
    });
  });