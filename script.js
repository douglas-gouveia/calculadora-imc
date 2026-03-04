const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const resultSection = document.getElementById('resultSection');
const resultValue = document.getElementById('resultValue');
const resultCategory = document.getElementById('resultCategory');
const resultDescription = document.getElementById('resultDescription');
const gaugeFill = document.getElementById('gaugeFill');
const gaugeMarker = document.getElementById('gaugeMarker');
const toggleBtns = document.querySelectorAll('.toggle-btn');
const unitLabelWeight = document.querySelectorAll('.unit-label-weight, .unit-suffix-weight');
const unitLabelHeight = document.querySelectorAll('.unit-label-height, .unit-suffix-height');
const tableRows = document.querySelectorAll('.table-row[data-range]');

let isMetric = true;

const categories = [
  {
    range: 'below',
    max: 18.5,
    label: 'Abaixo do peso',
    description: 'Seu peso está abaixo do recomendado. Consulte um nutricionista.',
    color: '#74b9ff',
    gaugePos: 8,
  },
  {
    range: 'normal',
    max: 25,
    label: 'Peso Normal',
    description: 'Parabéns! Você está em uma faixa de peso saudável.',
    color: '#55efc4',
    gaugePos: 30,
  },
  {
    range: 'overweight',
    max: 30,
    label: 'Sobrepeso',
    description: 'Você está um pouco acima do peso ideal. Pequenos ajustes podem ajudar.',
    color: '#ffeaa7',
    gaugePos: 53,
  },
  {
    range: 'obese1',
    max: 35,
    label: 'Obesidade Grau I',
    description: 'Risco de saúde moderado. Recomenda-se acompanhamento médico.',
    color: '#fdcb6e',
    gaugePos: 67,
  },
  {
    range: 'obese2',
    max: 40,
    label: 'Obesidade Grau II',
    description: 'Risco de saúde alto. Procure orientação médica especializada.',
    color: '#e17055',
    gaugePos: 80,
  },
  {
    range: 'obese3',
    max: Infinity,
    label: 'Obesidade Grau III',
    description: 'Risco de saúde muito alto. Acompanhamento médico urgente.',
    color: '#d63031',
    gaugePos: 93,
  },
];

function getCategory(bmi) {
  return categories.find(c => bmi < c.max);
}

function calculate() {
  const weight = parseFloat(weightInput.value);
  const height = parseFloat(heightInput.value);

  if (!weight || !height || weight <= 0 || height <= 0) {
    shake(weightInput);
    shake(heightInput);
    return;
  }

  let weightKg = weight;
  let heightM = height;

  if (isMetric) {
    heightM = height / 100;
  } else {
    weightKg = weight * 0.453592;
    heightM = height * 0.0254;
  }

  const bmi = weightKg / (heightM * heightM);
  const bmiRounded = Math.round(bmi * 10) / 10;
  const category = getCategory(bmi);

  resultValue.textContent = bmiRounded;
  resultCategory.textContent = category.label;
  resultDescription.textContent = category.description;

  // Update circle color
  const circle = resultValue.parentElement;
  circle.style.borderColor = category.color;
  circle.style.background = category.color + '20';
  resultValue.style.color = category.color;
  resultCategory.style.color = category.color;

  // Update gauge marker
  gaugeMarker.style.left = category.gaugePos + '%';
  gaugeMarker.style.borderColor = category.color;
  gaugeMarker.style.boxShadow = `0 0 10px ${category.color}80`;

  // Highlight table row
  tableRows.forEach(row => row.classList.remove('highlight'));
  const activeRow = document.querySelector(`.table-row[data-range="${category.range}"]`);
  if (activeRow) activeRow.classList.add('highlight');

  resultSection.classList.add('visible');
  resultSection.style.display = 'flex';
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.borderColor = '#d63031';
  el.style.boxShadow = '0 0 0 3px rgba(214, 48, 49, 0.2)';
  setTimeout(() => {
    el.style.borderColor = '';
    el.style.boxShadow = '';
  }, 800);
}

// Toggle metric/imperial
toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    isMetric = btn.dataset.unit === 'metric';

    const wLabel = isMetric ? 'kg' : 'lb';
    const hLabel = isMetric ? 'cm' : 'in';

    document.querySelectorAll('.unit-label-weight, .unit-suffix-weight').forEach(el => el.textContent = wLabel);
    document.querySelectorAll('.unit-label-height, .unit-suffix-height').forEach(el => el.textContent = hLabel);

    weightInput.placeholder = isMetric ? 'Ex: 70' : 'Ex: 154';
    heightInput.placeholder = isMetric ? 'Ex: 170' : 'Ex: 67';

    // Clear result on unit change
    weightInput.value = '';
    heightInput.value = '';
    resultSection.classList.remove('visible');
    resultSection.style.display = 'none';
  });
});

// Calculate on button click
calculateBtn.addEventListener('click', calculate);

// Calculate on Enter key
[weightInput, heightInput].forEach(input => {
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') calculate();
  });
});
