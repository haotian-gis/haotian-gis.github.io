(() => {
    const viewport = document.querySelector(".ht-news-scroll");
    const list = viewport.querySelector(".ht-news");
    const visibleItems = Array.from(list.children).slice(0, 8);

    if (list.children.length <= visibleItems.length) return;

    const lastVisibleItem = visibleItems[visibleItems.length - 1];
    const updateHeight = () => {
        const height = lastVisibleItem.getBoundingClientRect().bottom -
            list.getBoundingClientRect().top;
        viewport.style.setProperty("--ht-news-height", height + "px");
    };

    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-labelledby", "news-heading");
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    visibleItems.forEach(item => observer.observe(item));
})();
