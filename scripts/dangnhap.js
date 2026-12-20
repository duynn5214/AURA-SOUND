if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'on-secondary-container': '#686361',
          'surface-container-high': '#eae8e5',
          'on-error': '#ffffff',
          'on-tertiary': '#ffffff',
          'on-background': '#1b1c1a',
          'on-primary-fixed': '#241a00',
          outline: '#7f7663',
          'secondary-container': '#e9e1dd',
          'on-tertiary-fixed-variant': '#27438a',
          'inverse-primary': '#e9c349',
          'inverse-on-surface': '#f2f0ed',
          'tertiary-fixed': '#dbe1ff',
          'primary-fixed': '#ffe088',
          'on-secondary-fixed-variant': '#4a4643',
          'inverse-surface': '#30312f',
          'outline-variant': '#d0c5af',
          'secondary-fixed-dim': '#ccc5c2',
          'surface-container-low': '#f5f3f0',
          'surface-container-lowest': '#ffffff',
          background: '#fbf9f6',
          'on-primary-container': '#554300',
          'surface-container-highest': '#e4e2df',
          'on-primary': '#ffffff',
          'tertiary-container': '#97b0ff',
          secondary: '#625d5b',
          'on-tertiary-fixed': '#00174b',
          'on-tertiary-container': '#254188',
          'surface-variant': '#e4e2df',
          'primary-fixed-dim': '#e9c349',
          'on-secondary': '#ffffff',
          'surface-dim': '#dbdad7',
          'on-primary-fixed-variant': '#574500',
          'on-surface': '#1b1c1a',
          'secondary-fixed': '#e9e1dd',
          'primary-container': '#d4af37',
          'on-error-container': '#93000a',
          'surface-tint': '#735c00',
          error: '#ba1a1a',
          primary: '#735c00',
          tertiary: '#415ba4',
          'surface-container': '#efeeeb',
          'on-secondary-fixed': '#1e1b19',
          'on-surface-variant': '#4d4635',
          'surface-bright': '#fbf9f6',
          surface: '#fbf9f6',
          'tertiary-fixed-dim': '#b4c5ff',
          'error-container': '#ffdad6'
        },
        borderRadius: {
          DEFAULT: '0.125rem',
          lg: '0.25rem',
          xl: '0.5rem',
          full: '0.75rem'
        },
        spacing: {
          'space-xl': '2.5rem',
          'space-md': '1rem',
          gutter: '1.5rem',
          'space-xs': '0.25rem',
          'space-sm': '0.5rem',
          'space-lg': '1.5rem',
          margin: '2rem'
        },
        fontFamily: {
          'display-lg': ['Playfair Display'],
          'headline-lg-mobile': ['Playfair Display'],
          'display-lg-mobile': ['Playfair Display'],
          'label-lg': ['DM Sans'],
          'label-md': ['DM Sans'],
          'label-sm': ['DM Sans'],
          'headline-sm': ['Playfair Display'],
          'headline-md': ['Playfair Display'],
          'body-md': ['DM Sans'],
          'headline-lg': ['Playfair Display'],
          'body-lg': ['DM Sans']
        },
        fontSize: {
          'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '500' }],
          'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '500' }],
          'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '500' }],
          'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.04em', fontWeight: '600' }],
          'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
          'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
          'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }]
        }
      }
    }
  };
}

const passwordInput = document.getElementById('password');
const toggleCheckbox = document.getElementById('toggle-password');
const loginForm = document.getElementById('login-form');
const feedback = document.getElementById('form-feedback');

if (toggleCheckbox && passwordInput) {
  toggleCheckbox.addEventListener('change', () => {
    passwordInput.type = toggleCheckbox.checked ? 'text' : 'password';
  });
}

if (loginForm && passwordInput && feedback) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const usernameEl = document.getElementById('username');
    const username = usernameEl ? usernameEl.value.trim() : '';
    const password = passwordInput.value;

    feedback.classList.remove('hidden', 'text-error', 'text-primary');

    if (!username || !password) {
      feedback.textContent = 'Vui lòng nhập đầy đủ tên người dùng và mật khẩu.';
      feedback.classList.add('text-error');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u) =>
        (u.username === username || u.email === username) &&
        u.password === password
    );

    if (!user) {
      feedback.textContent = 'Sai tên người dùng hoặc mật khẩu.';
      feedback.classList.add('text-error');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    feedback.textContent = 'Đăng nhập thành công.';
    feedback.classList.add('text-primary');
    location.href = 'index.html';
  });
}