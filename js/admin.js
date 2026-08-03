const adminSecret = 'hogus';
const adminUser = 'hogus 1234';
const adminPassphrase = 'hogus';

const showAdminModal = () => {
  const modal = document.getElementById('adminModal');
  if (modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }
};

const hideAdminModal = () => {
  const modal = document.getElementById('adminModal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }
};

const showDashboardLock = () => {
  const lock = document.getElementById('dashboardLock');
  if (lock) lock.classList.add('active');
};

const hideDashboardLock = () => {
  const lock = document.getElementById('dashboardLock');
  if (lock) lock.classList.remove('active');
};

if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') {
      showAdminModal();
    }
  });

  const hiddenTap = document.getElementById('hideoutTap');
  if (hiddenTap) {
    let holdTimer = null;
    let holdFired = false;

    const cancelHold = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    hiddenTap.addEventListener('pointerdown', () => {
      holdFired = false;
      cancelHold();
      holdTimer = window.setTimeout(() => {
        holdFired = true;
        window.location.href = 'dashboard.html';
      }, 5000);
    });

    hiddenTap.addEventListener('pointerup', () => {
      if (!holdFired) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      cancelHold();
    });

    hiddenTap.addEventListener('pointerleave', cancelHold);
    hiddenTap.addEventListener('pointercancel', cancelHold);
  }
}

const adminLoginBtn = document.getElementById('adminLoginBtn');
if (adminLoginBtn) {
  adminLoginBtn.addEventListener('click', () => {
    const userInput = document.getElementById('adminUser');
    const passInput = document.getElementById('adminPass');
    const message = document.getElementById('adminMessage');
    const userValue = userInput?.value.trim().toLowerCase();
    const passValue = passInput?.value.trim();

    if (userValue === adminUser && passValue === adminPassphrase) {
      window.location.href = 'dashboard.html';
      return;
    }

    if (message) {
      message.textContent = 'Access denied. Use the Hogus credentials.';
    }
  });
}

const closeAdminBtn = document.getElementById('closeAdminModal');
if (closeAdminBtn) {
  closeAdminBtn.addEventListener('click', hideAdminModal);
}

const dashboardUnlockBtn = document.getElementById('dashboardUnlockBtn');
if (dashboardUnlockBtn) {
  dashboardUnlockBtn.addEventListener('click', () => {
    const userInput = document.getElementById('dashboardAdminUser');
    const passInput = document.getElementById('dashboardAdminPass');
    const message = document.getElementById('dashboardLockMessage');
    const userValue = userInput?.value.trim().toLowerCase();
    const passValue = passInput?.value.trim();

    if (userValue === adminUser && passValue === adminPassphrase) {
      hideDashboardLock();
      return;
    }

    if (message) {
      message.textContent = 'No entry. Only Hogus is allowed here.';
    }
  });
}

const dashboardLock = document.getElementById('dashboardLock');
if (dashboardLock) {
  dashboardLock.addEventListener('click', (event) => {
    if (event.target === dashboardLock) hideDashboardLock();
  });
}
