import Decimal from 'decimal.js';

export const calculationsConfig = [
  {
    id: 'sector-area',
    name: 'Area of Circular Sector',
    inputs: [
      { key: 'r', label: 'Radius', placeholder: 'e.g. 10' },
      { key: 'theta', label: 'Central Angle (degrees)', placeholder: 'e.g. 60' }
    ]
  },
  {
    id: 'arc-length',
    name: 'Circular Arc Length',
    inputs: [
      { key: 'r', label: 'Radius', placeholder: 'e.g. 10' },
      { key: 'theta', label: 'Central Angle (degrees)', placeholder: 'e.g. 60' }
    ]
  },
  {
    id: 'spherical-cap-vol',
    name: 'Spherical Cap Volume',
    inputs: [
      { key: 'r', label: 'Sphere Radius', placeholder: 'e.g. 5' },
      { key: 'h', label: 'Cap Height', placeholder: 'e.g. 2' }
    ]
  },
  {
    id: 'spherical-cap-area',
    name: 'Spherical Cap Surface Area (curved)',
    inputs: [
      { key: 'r', label: 'Sphere Radius', placeholder: 'e.g. 5' },
      { key: 'h', label: 'Cap Height', placeholder: 'e.g. 2' }
    ]
  },
  {
    id: 'capsule-vol',
    name: 'Capsule (Spherocylinder) Volume',
    inputs: [
      { key: 'r', label: 'Radius', placeholder: 'e.g. 5' },
      { key: 'h', label: 'Cylinder Height', placeholder: 'e.g. 10' }
    ]
  },
  {
    id: 'annulus-area',
    name: 'Annulus (Ring) Area',
    inputs: [
      { key: 'R', label: 'Outer Radius', placeholder: 'e.g. 8' },
      { key: 'r', label: 'Inner Radius', placeholder: 'e.g. 5' }
    ]
  },
  {
    id: 'frustum-vol',
    name: 'Conical Frustum Volume',
    inputs: [
      { key: 'R', label: 'Larger Radius', placeholder: 'e.g. 8' },
      { key: 'r', label: 'Smaller Radius', placeholder: 'e.g. 5' },
      { key: 'h', label: 'Height', placeholder: 'e.g. 10' }
    ]
  },
  {
    id: 'torus-surface',
    name: 'Torus Surface Area',
    inputs: [
      { key: 'R', label: 'Major Radius (to tube centre)', placeholder: 'e.g. 10' },
      { key: 'r', label: 'Minor Radius (tube)', placeholder: 'e.g. 3' }
    ]
  },
  {
    id: 'torus-volume',
    name: 'Torus Volume',
    inputs: [
      { key: 'R', label: 'Major Radius (to tube centre)', placeholder: 'e.g. 10' },
      { key: 'r', label: 'Minor Radius (tube)', placeholder: 'e.g. 3' }
    ]
  },
  {
    id: 'ellipse-circum',
    name: 'Ellipse Circumference (Ramanujan approx.)',
    inputs: [
      { key: 'a', label: 'Semi-major axis (a)', placeholder: 'e.g. 8' },
      { key: 'b', label: 'Semi-minor axis (b)', placeholder: 'e.g. 5' }
    ]
  }
];

export function computePiCalculation(typeId, inputs, decimalPlaces) {
  const config = calculationsConfig.find(c => c.id === typeId);
  if (!config) return { error: 'Invalid calculation type' };

  // Validate all required inputs
  for (const inp of config.inputs) {
    const val = inputs[inp.key];
    if (!val || isNaN(Number(val)) || Number(val) <= 0) {
      return { error: `Invalid or missing value for ${inp.label}` };
    }
  }

  // Set precision (extra digits for accuracy during calc)
  Decimal.set({ precision: decimalPlaces + 10 });

  const pi = new Decimal(-1).acos();

  let result;
  switch (typeId) {
    case 'sector-area':
      const r1 = new Decimal(inputs.r);
      const theta1 = new Decimal(inputs.theta);
      result = theta1.div(360).mul(pi.mul(r1.pow(2)));
      break;

    case 'arc-length':
      const r2 = new Decimal(inputs.r);
      const theta2 = new Decimal(inputs.theta);
      result = theta2.div(360).mul(pi.mul(r2.mul(2)));
      break;

    case 'spherical-cap-vol':
      const r3 = new Decimal(inputs.r);
      const h1 = new Decimal(inputs.h);
      result = new Decimal(1).div(3).mul(pi).mul(h1.pow(2)).mul(r3.mul(3).minus(h1));
      break;

    case 'spherical-cap-area':
      const r4 = new Decimal(inputs.r);
      const h2 = new Decimal(inputs.h);
      result = new Decimal(2).mul(pi).mul(r4).mul(h2);
      break;

    case 'capsule-vol':
      const r5 = new Decimal(inputs.r);
      const h3 = new Decimal(inputs.h);
      result = pi.mul(r5.pow(2)).mul(new Decimal(4).div(3).mul(r5).plus(h3));
      break;

    case 'annulus-area':
      const R1 = new Decimal(inputs.R);
      const r6 = new Decimal(inputs.r);
      result = pi.mul(R1.pow(2).minus(r6.pow(2)));
      break;

    case 'frustum-vol':
      const R2 = new Decimal(inputs.R);
      const r7 = new Decimal(inputs.r);
      const h4 = new Decimal(inputs.h);
      result = new Decimal(1).div(3).mul(pi).mul(h4).mul(R2.pow(2).plus(R2.mul(r7)).plus(r7.pow(2)));
      break;

    case 'torus-surface':
      const R3 = new Decimal(inputs.R);
      const r8 = new Decimal(inputs.r);
      result = new Decimal(4).mul(pi.pow(2)).mul(R3).mul(r8);
      break;

    case 'torus-volume':
      const R4 = new Decimal(inputs.R);
      const r9 = new Decimal(inputs.r);
      result = new Decimal(2).mul(pi.pow(2)).mul(R4).mul(r9.pow(2));
      break;

    case 'ellipse-circum':
      const a = new Decimal(inputs.a);
      const b = new Decimal(inputs.b);
      const h = a.minus(b).pow(2).div(a.plus(b).pow(2));
      const denom = new Decimal(10).plus(new Decimal(4).minus(new Decimal(3).mul(h)).sqrt());
      const factor = new Decimal(1).plus(new Decimal(3).mul(h).div(denom));
      result = pi.mul(a.plus(b)).mul(factor);
      break;

    default:
      return { error: 'Calculation not implemented' };
  }

  // Return string rounded exactly to requested decimals
  return { result: result.toFixed(decimalPlaces) };
}