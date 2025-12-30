document.addEventListener('DOMContentLoaded', () => {
    const panels = document.querySelectorAll('.tab-panel');
    const tabItems = document.querySelectorAll('.tab-item');

    function switchPanel(targetId) {
        panels.forEach(p => p.classList.remove('active'));
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('active');

        tabItems.forEach(t => t.classList.remove('active'));
        const correspondingTab = document.querySelector(`.tab-item[data-target="${targetId}"]`);
        if (correspondingTab) correspondingTab.classList.add('active');

        const tabsNav = document.getElementById('mainTabsNav');
        if (targetId === 'courses-survey') {
            tabsNav.style.display = 'none';
        } else {
            tabsNav.style.display = 'block';
        }

        if (window.innerWidth < 768) {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('sidebarOverlay').style.display = 'none';
        }
    }

    document.querySelectorAll('.sidebar-trigger').forEach(trigger => {
        trigger.onclick = function() { switchPanel(this.getAttribute('data-target')); };
    });

    document.querySelectorAll('.tab-trigger').forEach(trigger => {
        trigger.onclick = function() { switchPanel(this.getAttribute('data-target')); };
    });

    const openBtn = document.getElementById('openSidebar');
    const closeBtn = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    openBtn.onclick = () => { sidebar.classList.add('open'); overlay.style.display = 'block'; };
    closeBtn.onclick = () => { sidebar.classList.remove('open'); overlay.style.display = 'none'; };
    overlay.onclick = () => { sidebar.classList.remove('open'); overlay.style.display = 'none'; };

    document.querySelectorAll('.submenu-toggle').forEach(btn => {
        btn.onclick = () => btn.parentElement.classList.toggle('open');
    });
});