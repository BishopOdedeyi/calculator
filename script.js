const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const sciButtons = document.querySelectorAll('.sci');
const sciSection = document.getElementById('scientific');
const calculator = document.getElementById('calculator');
const shiftBtn = document.getElementById('shift-btn');

let shiftActive = false;

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('equal')) {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = 'Error';
      }
    } else if (btn.classList.contains('clear')) {
      display.value = '';
    } else if (btn.classList.contains('del')) {
      display.value = display.value.slice(0, -1);
    } else if (!btn.classList.contains('sci') && btn.id !== 'shift-btn') {
      display.value += btn.dataset.value || '';
    }
  });
});

sciButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const func = btn.dataset.func;
    const val = parseFloat(display.value);

    if (isNaN(val)) return;
    switch (func) {
      case 'sin': display.value = Math.sin(val).toFixed(4); break;
      case 'cos': display.value = Math.cos(val).toFixed(4); break;
      case 'tan': display.value = Math.tan(val).toFixed(4); break;
      case 'log': display.value = Math.log10(val).toFixed(4); break;
      case 'sqrt': display.value = Math.sqrt(val).toFixed(4); break;
      case 'pow':
        const power = prompt('Enter exponent:');
        if (power !== null) display.value = Math.pow(val, power);
        break;
    }
  });
});

// Shift button toggles scientific mode
shiftBtn.addEventListener('click', () => {
  shiftActive = !shiftActive;
  shiftBtn.classList.toggle('active', shiftActive);
  sciSection.classList.toggle('hidden', !shiftActive);
  calculator.classList.toggle('scientific-active', shiftActive);
});
