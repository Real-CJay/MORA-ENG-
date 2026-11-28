import { useState } from 'react';

function bits(value: number) {
  return (value & 255).toString(2).padStart(8, '0');
}

export function RegisterAddition({ left, right }: { left: number; right: number }) {
  const [showCarry, setShowCarry] = useState(false);
  const unsignedSum = (left & 255) + (right & 255);
  const carry = unsignedSum >>> 8;
  const result = (unsignedSum << 24) >> 24;
  return (
    <figure className="mora-register-walkthrough">
      <figcaption>8-bit register addition</figcaption>
      <dl>
        <div><dt>A ({left})</dt><dd><code>{bits(left)}</code></dd></div>
        <div><dt>B ({right})</dt><dd><code>{bits(right)}</code></dd></div>
        <div><dt>Result ({result})</dt><dd><code>{showCarry ? `${carry} · ` : ''}{bits(unsignedSum)}</code></dd></div>
      </dl>
      <button className="quiet-button" type="button" aria-pressed={showCarry} onClick={() => setShowCarry(!showCarry)}>
        {showCarry ? 'Hide carry bit' : 'Show carry bit'}
      </button>
      {showCarry && <p>The bit to the left of the separator is beyond the eight-bit register.</p>}
    </figure>
  );
}
