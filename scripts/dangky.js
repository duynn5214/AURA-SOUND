if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'on-primary-fixed-variant': '#574500',
          'secondary-container': '#e9e1dd',
          'on-primary': '#ffffff',
          'surface-container-highest': '#e4e2df',
          'on-tertiary-container': '#254188',
          'secondary-fixed': '#e9e1dd',
          'on-secondary-fixed-variant': '#4a4643',
          surface: '#fbf9f6',
          'outline-variant': '#d0c5af',
          'error-container': '#ffdad6',
          'on-secondary-container': '#686361',
          primary: '#735c00',
          'surface-container-low': '#f5f3f0',
          'surface-variant': '#e4e2df',
          'on-background': '#1b1c1a',
          'surface-tint': '#735c00',
          tertiary: '#415ba4',
          'inverse-surface': '#30312f',
          'surface-container-lowest': '#ffffff',
          'inverse-on-surface': '#f2f0ed',
          'surface-dim': '#dbdad7',
          'primary-fixed-dim': '#e9c349',
          'tertiary-fixed-dim': '#b4c5ff',
          'secondary-fixed-dim': '#ccc5c2',
          'surface-container-high': '#eae8e5',
          'on-primary-container': '#554300',
          'on-error': '#ffffff',
          error: '#ba1a1a',
          'on-secondary-fixed': '#1e1b19',
          secondary: '#625d5b',
          'tertiary-container': '#97b0ff',
          background: '#fbf9f6',
          'primary-fixed': '#ffe088',
          'on-primary-fixed': '#241a00',
          outline: '#7f7663',
          'on-error-container': '#93000a',
          'primary-container': '#d4af37',
          'on-tertiary': '#ffffff',
          'on-secondary': '#ffffff',
          'inverse-primary': '#e9c349',
          'on-surface': '#1b1c1a',
          'on-tertiary-fixed-variant': '#27438a',
          'on-surface-variant': '#4d4635',
          'surface-bright': '#fbf9f6',
          'surface-container': '#efeeeb',
          'on-tertiary-fixed': '#00174b',
          'tertiary-fixed': '#dbe1ff'
        },
        borderRadius: {
          DEFAULT: '0.125rem',
          lg: '0.25rem',
          xl: '0.5rem',
          full: '0.75rem'
        },
        spacing: {
          'space-sm': '0.5rem',
          'space-lg': '1.5rem',
          'space-xs': '0.25rem',
          gutter: '1.5rem',
          'space-xl': '2.5rem',
          margin: '2rem',
          'space-md': '1rem'
        },
        fontFamily: {
          'headline-lg': ['Playfair Display'],
          'label-md': ['DM Sans'],
          'headline-md': ['Playfair Display'],
          'body-md': ['DM Sans'],
          'display-lg-mobile': ['Playfair Display'],
          'display-lg': ['Playfair Display'],
          'headline-lg-mobile': ['Playfair Display'],
          'body-lg': ['DM Sans'],
          'headline-sm': ['Playfair Display'],
          'label-lg': ['DM Sans'],
          'label-sm': ['DM Sans'],
          'body-sm': ['DM Sans'],
          'title-md': ['DM Sans']
        },
        fontSize: {
          'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '500' }],
          'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
          'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '500' }],
          'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
          'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
          'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '500' }],
          'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.04em', fontWeight: '600' }],
          'body-sm': ['12px', { lineHeight: '18px', fontWeight: '400' }],
          'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0.04em', fontWeight: '600' }]
        }
      }
    }
  };
}

const registerForm = document.getElementById('register-form');
const emailInput = document.getElementById('reg-email');
const usernameInput = document.getElementById('reg-username');
const passwordInput = document.getElementById('reg-password');
const visibilityCheckbox = document.getElementById('toggle-password-visibility');

if (visibilityCheckbox && passwordInput) {
  visibilityCheckbox.addEventListener('change', function () {
    passwordInput.type = this.checked ? 'text' : 'password';
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username.length < 4) {
      alert('Tên người dùng phải có ít nhất 4 ký tự.');
      return;
    }

    if (password.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const daTonTai = users.some(
      (u) => u.username === username || u.email === email
    );

    if (daTonTai) {
      alert('Tên người dùng hoặc email đã tồn tại.');
      return;
    }

    users.push({ email, username, password });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Đăng ký thành công, chuyển sang đăng nhập.');
    location.href = 'dangnhap.html';
  });
}