'use strict';

(() => {
  const { decompose } = window.PrincipalMath;
  const geometry = { x: 180, y: 161, radius: 112 };
  const radians = degrees => degrees * Math.PI / 180;
  const round = value => +value.toFixed(2);
  const point = (angle, radius = geometry.radius) => ({
    x: round(geometry.x + radius * Math.cos(radians(angle))),
    y: round(geometry.y - radius * Math.sin(radians(angle))),
  });
  const xy = ({ x, y }) => x + ' ' + y;

  function spiral(angle, goal) {
    const pitch = Math.min(19, 64 / Math.max(1, Math.abs(goal) / 360));
    const segments = Math.max(1, Math.ceil(Math.abs(angle) / 4));
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const degrees = angle * i / segments;
      points.push(xy(point(degrees, 36 + pitch * Math.abs(degrees) / 360)));
    }
    return 'M' + points.join(' L');
  }

  function arc(angle) {
    const radius = 60;
    let path = 'M' + xy(point(0, radius));
    for (let degrees = 180; degrees < angle; degrees += 180) {
      path += ' A60 60 0 0 0 ' + xy(point(degrees, radius));
    }
    return path + ' A60 60 0 0 0 ' + xy(point(angle, radius));
  }

  function mount(svg, kind) {
    const { x, y, radius } = geometry;
    const isDirected = kind === 'directed';
    const fixed = { x: x + radius, y };
    const color = isDirected ? 'var(--purple)' : 'var(--orange)';
    const arrow = kind + '-rotation-arrow';
    const axisArrow = kind + '-axis-arrow';
    svg.innerHTML = `<defs>
      <marker id="${axisArrow}" viewBox="0 0 10 10" markerWidth="7" markerHeight="7" refX="8" refY="5" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9" fill="var(--muted)"/></marker>
      <marker id="${arrow}" viewBox="0 0 10 10" markerWidth="12" markerHeight="12" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9" fill="${color}"/></marker>
    </defs>
    <circle cx="${x}" cy="${y}" r="${radius}" fill="var(--soft)" stroke="var(--teal)" stroke-width="2"/>
    <path d="M38 ${y}H322" class="axis" marker-start="url(#${axisArrow})" marker-end="url(#${axisArrow})"/>
    <path d="M${x} 303V19" class="axis" marker-start="url(#${axisArrow})" marker-end="url(#${axisArrow})"/>
    <text x="334" y="${y - 5}" class="circle-label">x</text><text x="${x + 15}" y="18" class="circle-label">y</text>
    <text x="${x - 15}" y="${y + 19}" class="circle-label">O</text>
    <line x1="${x}" y1="${y}" x2="${x + radius + 13}" y2="${y}" stroke="var(--teal)" stroke-width="2.5"/>
    <path data-part="trace" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#${arrow})"/>
    <line data-part="ray" x1="${x}" y1="${y}" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="3.8" fill="var(--ink)"/>
    <circle cx="${fixed.x}" cy="${fixed.y}" r="4" fill="var(--teal)"/>
    <circle data-part="end" r="6" fill="${color}" stroke="var(--card)" stroke-width="1.5"/>
    <text data-part="start-label" x="${fixed.x + 15}" y="${fixed.y + 22}" class="circle-label">A</text>
    <text data-part="end-label" class="circle-label" fill="${color}">B</text>`;
    const get = name => svg.querySelector('[data-part="' + name + '"]');
    const trace = get('trace');
    const ray = get('ray');
    const end = get('end');
    const startLabel = get('start-label');
    const endLabel = get('end-label');
    let previousAngle;
    let previousGoal;

    return {
      update(angle, goal) {
        if (angle === previousAngle && goal === previousGoal) return;
        previousAngle = angle;
        previousGoal = goal;
        const phase = decompose(angle).alpha;
        const endPoint = point(phase);
        const rayPoint = point(phase, radius + 13);
        const labelPoint = point(phase, radius + 23);
        const coincident = phase < 1e-8;
        const nearStart = phase < 12 || phase > 348;
        const hasTrace = Math.abs(angle) > 0.04;
        trace.setAttribute('d', hasTrace ? (isDirected ? spiral(angle, goal) : arc(angle)) : '');
        ray.setAttribute('x2', rayPoint.x);
        ray.setAttribute('y2', rayPoint.y);
        end.setAttribute('cx', endPoint.x);
        end.setAttribute('cy', endPoint.y);
        startLabel.textContent = coincident ? '' : 'A';
        endLabel.textContent = coincident ? 'A = B' : 'B';
        endLabel.setAttribute('x', nearStart ? fixed.x + 29 : labelPoint.x);
        endLabel.setAttribute('y', nearStart ? endPoint.y - 13 : labelPoint.y + 6);
      },
    };
  }

  window.ComparisonDrawing = { geometry, mount };
})();
