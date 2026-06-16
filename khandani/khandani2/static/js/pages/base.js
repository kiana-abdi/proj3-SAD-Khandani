const sideMenu = document.getElementById('sideMenuRight');
const hamburgerIcon = document.getElementById('headerHamburger');
const mobileHamburger = document.getElementById('mobileHamburger');
const closeMenu = document.getElementById('closeMenuRight');
const menuOverlay = document.getElementById('menuOverlayRight');
const profileCircle = document.getElementById('profileCircle');
const favoriteBtn = document.getElementById('favoriteBtn');
const logoutLinkSide = document.getElementById('logoutLinkSideRight');

const categoryBtn = document.getElementById('categoryBtn');
const categoryMenu = document.getElementById('categoryMenu');

let isLoggedIn = false;
const userLogged = localStorage.getItem('isLoggedIn');
if (userLogged === 'true') {
    isLoggedIn = true; 
}

let logoutMenu = null;

function removeLogoutMenu() {
    if (logoutMenu && logoutMenu.parentNode) {
        logoutMenu.parentNode.removeChild(logoutMenu);
        logoutMenu = null;
    }
}

function createAndShowLogoutMenu(event) {
    removeLogoutMenu();
    
    const rect = profileCircle.getBoundingClientRect();
    logoutMenu = document.createElement('div');
    logoutMenu.id = 'logoutMenu';
    logoutMenu.innerHTML = '<button id="logoutButton"><i class="fas fa-sign-out-alt"></i> خروج</button>';
    logoutMenu.style.position = 'fixed';
    logoutMenu.style.top = (rect.bottom + 5) + 'px';
    logoutMenu.style.right = (window.innerWidth - rect.right) + 'px';
    logoutMenu.style.backgroundColor = 'white';
    logoutMenu.style.border = '1px solid #ddd';
    logoutMenu.style.borderRadius = '8px';
    logoutMenu.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    logoutMenu.style.zIndex = '1000';
    
    const logoutButton = logoutMenu.querySelector('#logoutButton');
    logoutButton.style.padding = '10px 20px';
    logoutButton.style.border = 'none';
    logoutButton.style.backgroundColor = 'transparent';
    logoutButton.style.cursor = 'pointer';
    logoutButton.style.width = '100%';
    logoutButton.style.textAlign = 'right';
    logoutButton.style.fontFamily = 'inherit';
    logoutButton.style.fontSize = '14px';
    logoutButton.style.color = '#333';
    logoutButton.style.display = 'flex';
    logoutButton.style.alignItems = 'center';
    logoutButton.style.gap = '8px';
    
    const icon = logoutButton.querySelector('i');
    if (icon) {
        icon.style.fontSize = '14px';
    }
    
    logoutButton.addEventListener('click', function(e) {
        e.stopPropagation();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('loggedInUsername');
        isLoggedIn = false;
        updateUIByLoginStatus();
        updateSideMenuByLoginStatus();
        removeLogoutMenu();
        window.location.href = "accounts/front_login.html";
    });
    
    document.body.appendChild(logoutMenu);
    
    setTimeout(() => {
        document.addEventListener('click', function removeOnClick(e) {
            if (logoutMenu && !logoutMenu.contains(e.target) && e.target !== profileCircle) {
                removeLogoutMenu();
                document.removeEventListener('click', removeOnClick);
            }
        });
    }, 0);
}

function updateSideMenuByLoginStatus() {
    const sideMenuList = document.querySelector('.side-menu-right-list');
    if (!sideMenuList) return;
    
    const accountItem = sideMenuList.querySelector('li:nth-child(2)');
    const favoritesItem = sideMenuList.querySelector('li:nth-child(3)');
    const logoutItem = sideMenuList.querySelector('li:last-child');
    
    if (isLoggedIn) {
        if (accountItem) accountItem.style.display = 'block';
        if (favoritesItem) favoritesItem.style.display = 'block';
        if (logoutItem) {
            const logoutLink = logoutItem.querySelector('a');
            if (logoutLink) {
                logoutLink.innerHTML = '<i class="fas fa-sign-out-alt"></i> خروج';
                logoutLink.id = 'logoutLinkSideRight';
                logoutLink.href = "#";
            }
            logoutItem.style.display = 'block';
        }
    } else {
        if (accountItem) accountItem.style.display = 'none';
        if (favoritesItem) favoritesItem.style.display = 'none';
        if (logoutItem) {
            const logoutLink = logoutItem.querySelector('a');
            if (logoutLink) {
                logoutLink.innerHTML = '<i class="fas fa-sign-in-alt"></i> ورود / ثبت نام';
                logoutLink.href = "accounts/front_login.html";
                logoutLink.removeAttribute('id');
            }
            logoutItem.style.display = 'block';
        }
    }
}

function updateUIByLoginStatus() {
    if (isLoggedIn) { 
        profileCircle.innerHTML = '<i class="far fa-user"></i>';
        profileCircle.style.backgroundColor = '#6D071A';
        profileCircle.style.width = '42px';
        profileCircle.style.height = '42px';
        profileCircle.style.display = 'flex';
        profileCircle.style.alignItems = 'center';
        profileCircle.style.justifyContent = 'center';
        profileCircle.classList.add('logged-in');
        if (favoriteBtn) favoriteBtn.style.display = 'flex';
    } else {
        profileCircle.innerHTML = '<button class="login-btn-nav" id="loginBtnNav">ورود <span class="separator">|</span> ثبت نام</button>';
        profileCircle.style.backgroundColor = 'transparent';
        profileCircle.style.width = 'auto';
        profileCircle.style.height = 'auto';
        profileCircle.style.display = 'inline-flex';
        profileCircle.classList.remove('logged-in');
        if (favoriteBtn) favoriteBtn.style.display = 'none';
    }
}

updateUIByLoginStatus();
updateSideMenuByLoginStatus();

function openSideMenu() {
    sideMenu.classList.add('open');     
    menuOverlay.classList.add('active'); 
    document.body.style.overflow = 'hidden'; 
}

function closeSideMenu() {
    sideMenu.classList.remove('open');   
    menuOverlay.classList.remove('active'); 
    document.body.style.overflow = '';   
}

if (hamburgerIcon) {
    hamburgerIcon.addEventListener('click', openSideMenu);
}
if (mobileHamburger) {
    mobileHamburger.addEventListener('click', openSideMenu);
}
closeMenu.addEventListener('click', closeSideMenu);
menuOverlay.addEventListener('click', closeSideMenu);

categoryBtn.addEventListener('click', function(event) {
    event.stopPropagation(); 
    categoryMenu.classList.toggle('show');
});

document.addEventListener('click', function(event) {
    if (!categoryBtn.contains(event.target) && !categoryMenu.contains(event.target)) {
        categoryMenu.classList.remove('show');
    }
});

profileCircle.addEventListener('click', function(event) {
    if (isLoggedIn) {
        event.stopPropagation();
        createAndShowLogoutMenu(event);
    } else {
        if (event.target.tagName === 'BUTTON' || event.target.id === 'loginBtnNav') {
            window.location.href = "accounts/front_login.html";
        }
    }
});

if (logoutLinkSide) {
    logoutLinkSide.addEventListener('click', function(e) {
        e.preventDefault(); 
        localStorage.removeItem('isLoggedIn');  
        localStorage.removeItem('loggedInUsername');
        isLoggedIn = false;
        updateUIByLoginStatus();
        updateSideMenuByLoginStatus();
        closeSideMenu();
        window.location.href = "accounts/front_login.html";
    });
}

window.setUserLoggedIn = function() {
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    updateUIByLoginStatus();
    updateSideMenuByLoginStatus();
    removeLogoutMenu();
};

window.setUserLoggedOut = function() {
    isLoggedIn = false;
    localStorage.removeItem('isLoggedIn');
    updateUIByLoginStatus();
    updateSideMenuByLoginStatus();
    removeLogoutMenu();
};