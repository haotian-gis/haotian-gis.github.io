(() => {
    const viewport = document.querySelector(".ht-news-scroll");
    const list = viewport.querySelector(".ht-news");
    const toggle = document.querySelector(".ht-news-toggle");
    const visibleItems = Array.from(list.children).slice(0, 8);

    if (list.children.length <= visibleItems.length) return;

    const lastVisibleItem = visibleItems[visibleItems.length - 1];
    const atEnd = () => viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= 1;
    const updateToggle = () => {
        toggle.firstChild.nodeValue = atEnd() ? "Latest news " : "Older news ";
        toggle.lastElementChild.textContent = atEnd() ? "\u2191" : "\u2193";
    };
    const updateHeight = () => {
        const height = lastVisibleItem.getBoundingClientRect().bottom -
            list.getBoundingClientRect().top;
        viewport.style.setProperty("--ht-news-height", height + "px");
        updateToggle();
    };

    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-labelledby", "news-heading");
    updateHeight();
    toggle.hidden = false;
    viewport.addEventListener("scroll", updateToggle, { passive: true });
    toggle.addEventListener("click", () => {
        viewport.scrollTop = atEnd() ? 0 : viewport.scrollHeight;
    });

    const observer = new ResizeObserver(updateHeight);
    visibleItems.forEach(item => observer.observe(item));
})();
