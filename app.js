document.addEventListener("DOMContentLoaded", function () {
  const scene = document.getElementById("scene");
  const bowBtn = document.getElementById("bowBtn");
  const birthdayScene = document.getElementById("birthdayScene");
  const balloons = document.getElementById("balloons");
  const confetti = document.getElementById("confetti");

  const cardOverlay = document.getElementById("cardOverlay");
  const cardClose = document.getElementById("cardClose");
  const cardModal = document.querySelector(".cardModal");

  const modalIcon = document.getElementById("modalIcon");
  const modalLabel = document.getElementById("modalLabel");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalFooter = document.getElementById("modalFooter");

  let opened = false;
  let lastFocusedCard = null;

  /* =====================================================
     CONTENIDO DE LOS CUATRO REGALOS
  ===================================================== */
  const cardData = [
    {
      icon: "💌",
      label: "REGALO 01",
      title: "Un mensaje para ti",
      body:
        "Hoy celebro tu vida, tu forma de hacer especiales los días y todo lo bonito que compartes con las personas que te quieren. Espero que este nuevo año te regale muchísimas razones para sonreír.",
      footer: "Con mucho cariño ✨",
      accent: "#ff8fc5"
    },
    {
      icon: "🎁",
      label: "REGALO 02",
      title: "Cupón sorpresa",
      body:
        "Este cupón vale por un regalo elegido especialmente para ti.",
      footer: "Válido para la cumpleañera 🎀",
      accent: "#ffd86f"
    },
    {
      icon: "📸",
      label: "REGALO 03",
      title: "Nuestro recuerdo",
      body:
        "Cupón para tener una foto conmigo",
      footer: "Para cuando nos veamos 😏",
      accent: "#9e86ff"
    },
    {
      icon: "⭐",
      label: "REGALO 04",
      title: "Un deseo para ti",
      body:
        "Deseo que cumplas tus metas, que nunca te falten personas sinceras a tu lado y que la vida te sorprenda con momentos todavía más bonitos de los que imaginas.",
      footer: "¡Feliz cumpleaños! 🎂",
      accent: "#7fe0c4"
    }
  ];

  /* =====================================================
     CREAR GLOBOS
  ===================================================== */
  function createBalloons(count) {
    if (!balloons) {
      return;
    }

    const total = typeof count === "number" ? count : 16;

    const colors = [
      "#ff6fb5",
      "#8d74ff",
      "#ffd25f",
      "#62d4bd",
      "#ff8d77"
    ];

    balloons.innerHTML = "";

    for (let i = 0; i < total; i += 1) {
      const balloon = document.createElement("span");

      const size = 42 + Math.random() * 44;
      const duration = 14 + Math.random() * 13;
      const delay = -(Math.random() * duration);
      const drift =
        Math.round(Math.random() * 150 - 75) + "px";

      balloon.className = "balloon";

      balloon.style.left =
        Math.random() * 100 + "%";

      balloon.style.setProperty(
        "--size",
        size + "px"
      );

      balloon.style.setProperty(
        "--duration",
        duration + "s"
      );

      balloon.style.setProperty(
        "--delay",
        delay + "s"
      );

      balloon.style.setProperty(
        "--drift",
        drift
      );

      balloon.style.setProperty(
        "--balloon-color",
        colors[
          Math.floor(Math.random() * colors.length)
        ]
      );

      balloons.appendChild(balloon);
    }
  }

  /* =====================================================
     CREAR CONFETI
  ===================================================== */
  function launchConfetti(count) {
    if (!confetti) {
      return;
    }

    const total =
      typeof count === "number" ? count : 95;

    const colors = [
      "#ff6fb5",
      "#ffd86f",
      "#8e67ff",
      "#7fe0c4",
      "#ffffff",
      "#ff927a"
    ];

    confetti.innerHTML = "";

    for (let i = 0; i < total; i += 1) {
      const piece = document.createElement("span");

      const duration =
        3.3 + Math.random() * 3.6;

      const delay =
        Math.random() * 1.4;

      const drift =
        Math.round(Math.random() * 360 - 180) +
        "px";

      const spin =
        Math.round(Math.random() * 1080 - 540) +
        "deg";

      piece.className = "confettiPiece";

      piece.style.left =
        Math.random() * 100 + "%";

      piece.style.width =
        6 + Math.random() * 8 + "px";

      piece.style.height =
        10 + Math.random() * 13 + "px";

      piece.style.borderRadius =
        Math.random() > 0.55 ? "50%" : "3px";

      piece.style.setProperty(
        "--duration",
        duration + "s"
      );

      piece.style.setProperty(
        "--delay",
        delay + "s"
      );

      piece.style.setProperty(
        "--drift",
        drift
      );

      piece.style.setProperty(
        "--spin",
        spin
      );

      piece.style.setProperty(
        "--confetti-color",
        colors[
          Math.floor(Math.random() * colors.length)
        ]
      );

      confetti.appendChild(piece);
    }

    window.setTimeout(function () {
      confetti.innerHTML = "";
    }, 7500);
  }

  /* =====================================================
     ABRIR CAJA DE REGALO
  ===================================================== */
  function openBirthdayGift() {
    if (
      opened ||
      !scene ||
      !birthdayScene
    ) {
      return;
    }

    opened = true;

    scene.classList.add("is-opening");

    if (bowBtn) {
      bowBtn.disabled = true;
    }

    window.setTimeout(function () {
      scene.classList.add("is-revealed");

      birthdayScene.setAttribute(
        "aria-hidden",
        "false"
      );

      launchConfetti();
    }, 1180);
  }

  /* =====================================================
     ABRIR TARJETA
  ===================================================== */
  function openCard(index, trigger) {
    const data = cardData[index];

    if (
      !data ||
      !cardOverlay ||
      !cardModal ||
      !modalIcon ||
      !modalLabel ||
      !modalTitle ||
      !modalBody ||
      !modalFooter
    ) {
      return;
    }

    lastFocusedCard = trigger || null;

    modalIcon.textContent = data.icon;
    modalLabel.textContent = data.label;
    modalTitle.textContent = data.title;
    modalBody.textContent = data.body;
    modalFooter.textContent = data.footer;

    cardModal.style.setProperty(
      "--modal-accent",
      data.accent
    );

    cardOverlay.classList.add("is-open");

    cardOverlay.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.classList.add(
      "modal-open"
    );

    window.setTimeout(function () {
      if (cardClose) {
        cardClose.focus();
      }
    }, 50);
  }

  /* =====================================================
     CERRAR TARJETA
  ===================================================== */
  function closeCard() {
    if (!cardOverlay) {
      return;
    }

    cardOverlay.classList.remove("is-open");

    cardOverlay.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.classList.remove(
      "modal-open"
    );

    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  }

  /* =====================================================
     EVENTO DE LA CAJA
  ===================================================== */
  if (bowBtn) {
    bowBtn.addEventListener(
      "click",
      openBirthdayGift
    );
  }

  /* =====================================================
     EVENTOS DE LAS TARJETAS

     closest() permite abrir la tarjeta aunque pulses
     directamente sobre el emoji, texto o pestaña Ábreme.
  ===================================================== */
  document.addEventListener(
    "click",
    function (event) {
      const card =
        event.target.closest(".giftCard");

      if (!card) {
        return;
      }

      const cardIndex = Number(
        card.getAttribute("data-card")
      );

      if (Number.isNaN(cardIndex)) {
        return;
      }

      openCard(cardIndex, card);
    }
  );

  /* =====================================================
     BOTÓN DE CERRAR
  ===================================================== */
  if (cardClose) {
    cardClose.addEventListener(
      "click",
      closeCard
    );
  }

  /* =====================================================
     CERRAR AL PULSAR FUERA DEL MODAL
  ===================================================== */
  if (cardOverlay) {
    cardOverlay.addEventListener(
      "click",
      function (event) {
        if (event.target === cardOverlay) {
          closeCard();
        }
      }
    );
  }

  /* =====================================================
     CERRAR CON LA TECLA ESCAPE
  ===================================================== */
  document.addEventListener(
    "keydown",
    function (event) {
      if (
        event.key === "Escape" &&
        cardOverlay &&
        cardOverlay.classList.contains(
          "is-open"
        )
      ) {
        closeCard();
      }
    }
  );

  /* =====================================================
     INICIO
  ===================================================== */
  createBalloons();
});