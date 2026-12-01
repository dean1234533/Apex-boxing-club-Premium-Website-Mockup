const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

const timetable = {
  mon: [
    {
      time: "10:00",
      title: "Classic Boxing",
      details: "Technique, bag work, movement, and coached combinations.",
      tag: "All levels",
    },
    {
      time: "17:15",
      title: "Junior Boxing Foundations",
      details:
        "Junior-friendly coaching focused on discipline, fitness, and confidence.",
      tag: "5 to 11",
    },
    {
      time: "18:20",
      title: "Women's Boxing",
      details:
        "Boxing fitness, strength rounds, and skill development in a supportive setting.",
      tag: "Women",
    },
    {
      time: "19:30",
      title: "Boxing Conditioning",
      details:
        "Hard-working circuits, bag rounds, core strength, and endurance.",
      tag: "Fitness",
    },
  ],
  tue: [
    {
      time: "07:00",
      title: "Early Rounds",
      details:
        "Fast-paced bag work, skipping, core, and sharp morning conditioning.",
      tag: "Fitness",
    },
    {
      time: "12:30",
      title: "Lunch Pad Skills",
      details:
        "Short technical session for footwork, defence, and accurate combinations.",
      tag: "Technique",
    },
    {
      time: "18:00",
      title: "Beginners Boxing",
      details:
        "Learn stance, guard, basic punches, and movement with calm coaching.",
      tag: "Beginner",
    },
    {
      time: "19:15",
      title: "Adult Boxing Skills",
      details:
        "Progressive drills, partner work, and controlled technical rounds.",
      tag: "Adults",
    },
  ],
  wed: [
    {
      time: "09:30",
      title: "Boxing Fitness",
      details:
        "High-energy rounds combining bags, bodyweight training, and core work.",
      tag: "All levels",
    },
    {
      time: "16:45",
      title: "Youth Boxing",
      details:
        "Safe coaching for coordination, discipline, teamwork, and confidence.",
      tag: "Youth",
    },
    {
      time: "18:30",
      title: "Personal Training Blocks",
      details:
        "Focused one-to-one coaching slots for technique and tailored fitness.",
      tag: "1:1",
    },
    {
      time: "20:00",
      title: "Advanced Skills",
      details:
        "Sharper footwork, defensive reactions, combinations, and ring craft.",
      tag: "Advanced",
    },
  ],
  thu: [
    {
      time: "10:00",
      title: "Classic Boxing",
      details: "Technical fundamentals, bag rounds, and structured coaching.",
      tag: "All levels",
    },
    {
      time: "17:30",
      title: "Junior Boxing Foundations",
      details:
        "Fun, safe boxing basics for younger members building confidence.",
      tag: "5 to 11",
    },
    {
      time: "18:45",
      title: "Group Class Pass Session",
      details:
        "Flexible group training with mixed drills, bags, and conditioning.",
      tag: "Passes",
    },
    {
      time: "20:00",
      title: "Strength & Conditioning",
      details: "Fitness circuits, power rounds, core, and endurance finishers.",
      tag: "Strength",
    },
  ],
};

const sessionList = document.querySelector("#sessionList");

function renderSessions(day) {
  sessionList.innerHTML = timetable[day]
    .map(
      (session) => `
        <article class="session">
          <div class="time">${session.time}</div>
          <div>
            <h3>${session.title}</h3>
            <p>${session.details}</p>
          </div>
          <span class="tag">${session.tag}</span>
        </article>
      `,
    )
    .join("");
}

document.querySelectorAll(".day-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".day-tabs button").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderSessions(button.dataset.day);
  });
});

renderSessions("mon");

const bookingSummary = document.querySelector("#bookingSummary");
const bookingNotes = document.querySelector("#booking-notes");

function checkedValues(selector) {
  return Array.from(document.querySelectorAll(selector))
    .filter((input) => input.checked)
    .map((input) => input.value);
}

function bookingRequestText() {
  const plan = document.querySelector(
    'input[name="booking-plan"]:checked',
  ).value;
  const sessions = checkedValues(".booking-choice input");
  const days = checkedValues(".day-choice input");
  const notes = bookingNotes.value.trim();
  const sessionText = sessions.length
    ? sessions.join(", ")
    : "No session types selected";
  const dayText = days.length ? days.join(", ") : "No preferred days selected";
  return `${plan}: ${sessionText} on ${dayText}.${notes ? ` Notes: ${notes}` : ""}`;
}

function updateBookingSummary() {
  bookingSummary.replaceChildren(
    Object.assign(document.createElement("strong"), {
      textContent: "Current request",
    }),
    document.createTextNode(bookingRequestText()),
  );
}

document
  .querySelectorAll(
    'input[name="booking-plan"], .booking-choice input, .day-choice input',
  )
  .forEach((input) => {
    input.addEventListener("change", updateBookingSummary);
  });

bookingNotes.addEventListener("input", updateBookingSummary);

document.querySelector("#sendBookingRequest").addEventListener("click", () => {
  const message = document.querySelector("#message");
  const interest = document.querySelector("#interest");
  interest.value = "Weekly / Monthly Session Booking";
  message.value = bookingRequestText();
  document.querySelector("#contact").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  message.focus({ preventScroll: true });
});

updateBookingSummary();

document
  .querySelectorAll(".day-tabs button")
  .forEach((button, i) => button.setAttribute("aria-pressed", String(i === 0)));
menuToggle.addEventListener("click", () =>
  menuToggle.setAttribute(
    "aria-label",
    navLinks.classList.contains("open") ? "Close menu" : "Open menu",
  ),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});
document.querySelector(".form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#formStatus").textContent =
    "Your enquiry preview is complete. This concept site does not send messages. No booking has been made.";
});

const reviewSlides = [...document.querySelectorAll(".review-slide")];
let reviewIndex = 0;
function changeReview(direction) {
  reviewIndex =
    (reviewIndex + direction + reviewSlides.length) % reviewSlides.length;
  reviewSlides.forEach((slide, index) => {
    slide.hidden = index !== reviewIndex;
  });
  document.querySelector("#reviewPosition").textContent =
    `${String(reviewIndex + 1).padStart(2, "0")} / ${String(reviewSlides.length).padStart(2, "0")}`;
}
document
  .querySelector("#previousReview")
  .addEventListener("click", () => changeReview(-1));
document
  .querySelector("#nextReview")
  .addEventListener("click", () => changeReview(1));

// Reveal cards in the reading area on phones and tablets, without scroll handlers.
const cardRevealMedia = matchMedia(
  "(hover: none), (pointer: coarse), (max-width: 1024px)",
);
const classCards = [...document.querySelectorAll(".class-card")];
let cardRevealObserver;

function configureCardReveals() {
  cardRevealObserver?.disconnect();
  classCards.forEach((card) => card.classList.remove("is-revealed"));
  const enabled = cardRevealMedia.matches && "IntersectionObserver" in window;
  document.documentElement.classList.toggle("card-scroll-reveal", enabled);
  if (!enabled) return;

  cardRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(
          "is-revealed",
          entry.isIntersecting && entry.intersectionRatio >= 0.2,
        );
      });
    },
    { rootMargin: "-18% 0px -18% 0px", threshold: 0.2 },
  );
  classCards.forEach((card) => cardRevealObserver.observe(card));
}

cardRevealMedia.addEventListener("change", configureCardReveals);
configureCardReveals();
