/*
WEBWORKS STUDIO — WEEK 14 PRODUCTION STARTER

Add JavaScript only if your Week 13 MVP requires an interaction.

Rules:
- Prefer native HTML behavior when possible.
- Keep interaction tied to a documented user task.
- Preserve keyboard accessibility and visible focus.
- Do not add libraries unless your Week 13 technical plan justifies them.
*/

"use strict";

console.log("Hill Country Coffee production script connected.");

/*
TODO:
Add only the JavaScript required by your approved MVP.
*/
  const menus = {
      coffee: [
        ["Espresso", "$6.50", "concentrated coffee brewed by forcing hot water under high pressure through finely ground coffee beans"],
        ["Americano", "$5.00", "an espresso-based coffee drink made by diluting espresso with hot water."],
        ["Cappuccino", "$4.75", "Italian espresso-based coffee drink traditionally made with equal parts espresso, steamed milk, and milk foam "],
        ["Latte", "$6.25", "an espresso-based drink made with steamed milk and a thin layer of milk foam"],
        ["Mocha", "$5.25", "combines the flavors of a latte and hot chocolate"],
        ["Drip Coffee", "$3.50", "Freshly roasted single origin of the week"],
        ["Cold Brew", "$6.25", " made by steeping coarsely ground coffee beans in cold or room-temperature water for 12 to 24 hours, then filtering out the grounds"],
      ],
      tea: [
        ["Hot Tea", "$5.25", "Black tea, peach nectar, lemon"],
        ["Iced Tea", "$4.75", "Green tea, fresh mint, agave"],
        ["Chai", "$6.00", "Spiced chai, vanilla, steamed milk"],
        ["Hot Chocolate", "$5.50", "Tart hibiscus, orange, sparkling water"],
        ["Seasonal Beverages", "$4.25", "Bergamot-scented black tea"],
      ],
      bites: [
        [" Breakfast pastries", "$8.50", "Soft egg, cheddar, sage sausage, biscuit"],
        ["Breakfast sandwiches", "$9.25", "Sourdough, avocado, chile crisp, herbs"],
        ["Toasts", "$4.50", "Warm pastry, honey butter, sea salt"],
        ["Grab-and-go lunch items", "$7.25", "Greek yogurt, granola, seasonal fruit"],
        ["Rotating baked goods", "$7.50", "Ham, gruyère, Dijon, flaky croissant"]
      ]
    };

    let cartCount = 0;
    const menu = document.getElementById("menu");

    if (menu) {
      function render(category) {
        document.getElementById("menu-title").textContent = category === "bites" ? "Fresh bites" : `${category[0].toUpperCase() + category.slice(1)} menu`;
        menu.innerHTML = menus[category].map(([name, price, description]) => `
          <article class="item">
            <img class="item-image" src="images/CoffeTexas.png" alt="${name}">
            <div class="item-top"><h3>${name}</h3><span class="price">${price}</span></div>
            <p>${description}</p>
            <button class="add" aria-label="Add ${name}" title="Add to cart">+</button>
          </article>`).join("");
      }

      document.querySelectorAll("nav button").forEach(button => {
        button.addEventListener("click", () => {
          document.querySelector("nav button.active").classList.remove("active");
          button.classList.add("active");
          render(button.dataset.category);
        });
      });

      menu.addEventListener("click", event => {
        if (event.target.classList.contains("add")) {
          cartCount++;
          document.getElementById("count").textContent = cartCount;
        }
      });

      render("coffee");
    }

    const dateButtons = document.querySelectorAll(".date");
    const timeButtons = document.querySelectorAll(".time");
    const seatButtons = document.querySelectorAll(".seat");
    const summaryDate = document.getElementById("summary-date");
    const summaryTime = document.getElementById("summary-time");
    const summarySeat = document.getElementById("summary-seat");
    const partyCount = document.getElementById("count");
    const summaryGuests = document.getElementById("summary-guests");

    dateButtons.forEach(button => {
      button.addEventListener("click", () => {
        document.querySelector(".date.selected")?.classList.remove("selected");
        button.classList.add("selected");
        if (summaryDate) summaryDate.textContent = button.dataset.date;
      });
    });

    timeButtons.forEach(button => {
      button.addEventListener("click", () => {
        document.querySelector(".time.selected")?.classList.remove("selected");
        button.classList.add("selected");
        if (summaryTime) summaryTime.textContent = button.textContent;
      });
    });

    seatButtons.forEach(button => {
      button.addEventListener("click", () => {
        document.querySelector(".seat.selected")?.classList.remove("selected");
        button.classList.add("selected");
        if (summarySeat) summarySeat.textContent = button.querySelector("strong").textContent;
      });
    });

    document.getElementById("minus")?.addEventListener("click", () => {
      const value = Math.max(1, Number(partyCount.textContent) - 1);
      partyCount.textContent = value;
      if (summaryGuests) summaryGuests.textContent = `${value} people`;
    });

    document.getElementById("plus")?.addEventListener("click", () => {
      const value = Number(partyCount.textContent) + 1;
      partyCount.textContent = value;
      if (summaryGuests) summaryGuests.textContent = `${value} people`;
    });



     
    document.querySelectorAll('.date').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.date').forEach(x => x.classList.remove('selected')); b.classList.add('selected');
    }));
    document.querySelectorAll('.time').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.time').forEach(x => x.classList.remove('selected')); b.classList.add('selected');
      document.getElementById('summary-time').textContent = b.textContent;
    }));
    document.querySelectorAll('.seat').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.seat').forEach(x => x.classList.remove('selected')); b.classList.add('selected');
      document.getElementById('summary-seat').textContent = b.querySelector('strong').textContent;
    }));
    let guests = 2;
    document.getElementById('minus').onclick = () => { if (guests > 1) guests--; updateGuests(); };
    document.getElementById('plus').onclick = () => { if (guests < 8) guests++; updateGuests(); };
    function updateGuests() { document.getElementById('count').textContent = guests; document.getElementById('summary-guests').textContent = guests + ' people'; }
  