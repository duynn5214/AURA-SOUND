if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'outline-variant': '#d0c5af',
          'surface-dim': '#dbdad7',
          'tertiary-fixed-dim': '#b4c5ff',
          'on-secondary-fixed-variant': '#4a4643',
          'on-tertiary-fixed-variant': '#27438a',
          tertiary: '#415ba4',
          'tertiary-container': '#97b0ff',
          secondary: '#625d5b',
          'surface-container-lowest': '#ffffff',
          'on-background': '#1b1c1a',
          primary: '#735c00',
          'on-primary-fixed-variant': '#574500',
          'secondary-fixed-dim': '#ccc5c2',
          'on-surface-variant': '#4d4635',
          'inverse-on-surface': '#f2f0ed',
          'secondary-fixed': '#e9e1dd',
          'on-tertiary': '#ffffff',
          'tertiary-fixed': '#dbe1ff',
          'inverse-primary': '#e9c349',
          'surface-container-highest': '#e4e2df',
          background: '#fbf9f6',
          'surface-container-high': '#eae8e5',
          'surface-bright': '#fbf9f6',
          'on-primary-fixed': '#241a00',
          'surface-container': '#efeeeb',
          'on-secondary-container': '#686361',
          'surface-variant': '#e4e2df',
          'on-surface': '#1b1c1a',
          surface: '#fbf9f6',
          'on-primary': '#ffffff',
          'on-error-container': '#93000a',
          'on-tertiary-fixed': '#00174b',
          'surface-tint': '#735c00',
          'primary-container': '#d4af37',
          'on-tertiary-container': '#254188',
          'on-secondary-fixed': '#1e1b19',
          'on-primary-container': '#554300',
          error: '#ba1a1a',
          'error-container': '#ffdad6',
          'on-secondary': '#ffffff',
          'primary-fixed': '#ffe088',
          'secondary-container': '#e9e1dd',
          outline: '#7f7663',
          'on-error': '#ffffff',
          'primary-fixed-dim': '#e9c349',
          'surface-container-low': '#f5f3f0',
          'inverse-surface': '#30312f'
        },
        borderRadius: {
          DEFAULT: '0.125rem',
          lg: '0.25rem',
          xl: '0.5rem',
          full: '0.75rem'
        },
        spacing: {
          'space-xl': '2.5rem',
          gutter: '1.5rem',
          margin: '2rem',
          'space-lg': '1.5rem',
          'space-xs': '0.25rem',
          'space-sm': '0.5rem',
          'space-md': '1rem'
        },
        fontFamily: {
          'headline-sm': ['Playfair Display'],
          'headline-md': ['Playfair Display'],
          'headline-lg': ['Playfair Display'],
          'label-md': ['DM Sans'],
          'label-lg': ['DM Sans'],
          'body-lg': ['DM Sans'],
          'body-md': ['DM Sans'],
          'display-lg': ['Playfair Display'],
          'headline-lg-mobile': ['Playfair Display'],
          'display-lg-mobile': ['Playfair Display'],
          'label-sm': ['DM Sans']
        },
        fontSize: {
          'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
          'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '500' }],
          'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '500' }],
          'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
          'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
          'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '500' }],
          'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.01em', fontWeight: '500' }],
          'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.015em', fontWeight: '500' }],
          'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.04em', fontWeight: '600' }]
        }
      }
    }
  };
}

const form = document.getElementById('forgot-password-form');
const emailInput = document.getElementById('email-input');
const emailError = document.getElementById('email-error');
const successMessage = document.getElementById('success-message');
const submittedEmail = document.getElementById('submitted-email');

if (form && emailInput && emailError && successMessage && submittedEmail) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const value = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      emailError.classList.remove('hidden');
      emailInput.classList.add('border-error');
      emailInput.focus();
      return;
    }

    emailError.classList.add('hidden');
    emailInput.classList.remove('border-error');
    submittedEmail.textContent = value;
    successMessage.classList.remove('hidden');
    form.reset();
  });

  emailInput.addEventListener('input', function () {
    if (!emailError.classList.contains('hidden')) {
      emailError.classList.add('hidden');
      emailInput.classList.remove('border-error');
    }
  });
}
