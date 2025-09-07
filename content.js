function getDateFromText(text) {
  let parsed = new Date(text);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function isOlderThanSixMonths(date) {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  return date < sixMonthsAgo;
}

function highlightInactiveChats() {
  const chatItems = document.querySelectorAll(
    "div[aria-label='Chat list'] div[tabindex='-1']"
  );
  chatItems.forEach((chat) => {
    const nameEl = chat.querySelector("span[title]");
    const dateEl = chat.querySelector(
      "span[aria-label][data-testid='msg-meta']"
    );

    if (!nameEl || !dateEl) return;

    const name = nameEl.innerText;
    const dateText = dateEl.getAttribute("aria-label");
    const date = getDateFromText(dateText);

    if (date && isOlderThanSixMonths(date)) {
      chat.style.backgroundColor = "#ffe6e6"; // Light red
      console.log(
        `❌ Inactive Group: ${name} | Last Msg: ${date.toDateString()}`
      );
    }
  });
}

async function autoScrollChats() {
  const chatList = document.querySelector('[aria-label="Chat list"]');
  if (!chatList) {
    console.error("❌ Chat list not found");
    return;
  }

  let lastScrollTop = -1;
  let unchangedCount = 0;

  for (let i = 0; i < 100; i++) {
    chatList.scrollBy(0, 300);
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (chatList.scrollTop === lastScrollTop) {
      unchangedCount++;
      if (unchangedCount >= 3) break;
    } else {
      unchangedCount = 0;
    }
    lastScrollTop = chatList.scrollTop;
  }

  highlightInactiveChats();
}

setTimeout(() => {
  console.log("✅ WhatsApp Group Cleaner started");
  autoScrollChats();
}, 5000);
