'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

const vertexShaderSource = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;
uniform vec3 u_colors[4];

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

vec3 palette(float value) {
  float position = clamp(value, 0.0, 1.0) * 3.0;
  vec3 color = mix(u_colors[0], u_colors[1], smoothstep(0.0, 1.0, position));
  color = mix(color, u_colors[2], smoothstep(1.0, 2.0, position));
  return mix(color, u_colors[3], smoothstep(2.0, 3.0, position));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) /
    min(u_resolution.x, u_resolution.y);
  vec2 q = p * 1.6;
  float time = u_time * 0.22;

  for (int i = 1; i < 5; i++) {
    float index = float(i);
    q.x += 0.27 / index * cos(index * 2.4 * q.y + time + u_seed);
    q.y += 0.27 / index * sin(index * 1.8 * q.x - time * 0.8);
  }

  float flow = fbm(q * 2.1 + vec2(time * 0.15, u_seed));
  float bands = 0.5 + 0.5 * sin(q.x + q.y + flow * 3.0);
  vec3 color = palette(bands);
  float grain = hash21(gl_FragCoord.xy + u_seed * 31.0) - 0.5;
  float vignette = smoothstep(0.25, 0.85, length(uv - 0.5));

  color += grain * 0.035;
  color *= 1.0 - vignette * 0.12;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

function hslToRgb(
  hue: number,
  saturation: number,
  lightness: number
): [number, number, number] {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const hueSegment = hue / 60;
  const secondary = chroma * (1 - Math.abs((hueSegment % 2) - 1));
  let red = 0;
  let green = 0;
  let blue = 0;

  if (hueSegment < 1) [red, green] = [chroma, secondary];
  else if (hueSegment < 2) [red, green] = [secondary, chroma];
  else if (hueSegment < 3) [green, blue] = [chroma, secondary];
  else if (hueSegment < 4) [green, blue] = [secondary, chroma];
  else if (hueSegment < 5) [red, blue] = [secondary, chroma];
  else [red, blue] = [chroma, secondary];

  const offset = lightness - chroma / 2;
  return [red + offset, green + offset, blue + offset];
}

const PALETTE_STYLES = [
  // hue: [min, max], offsets: hue shift per colour, sat/light: per colour
  { name: "warm",    hue: [0, 38],    offsets: [0, 3, 7, 14],     sat: [0.68, 0.74, 0.86, 0.92], light: [0.12, 0.29, 0.54, 0.64] },
  { name: "ocean",   hue: [180, 220], offsets: [0, 5, 10, -15],   sat: [0.70, 0.75, 0.80, 0.85], light: [0.11, 0.28, 0.50, 0.68] },
  { name: "forest",  hue: [85, 150],  offsets: [0, 6, -10, -30],  sat: [0.50, 0.55, 0.60, 0.70], light: [0.10, 0.25, 0.45, 0.65] },
  { name: "sunset",  hue: [255, 290], offsets: [0, 40, 90, 130],  sat: [0.65, 0.70, 0.85, 0.95], light: [0.14, 0.34, 0.56, 0.66] },
  { name: "neon",    hue: [0, 360],   offsets: [0, 0, 120, 180],  sat: [0.80, 0.90, 1.00, 1.00], light: [0.07, 0.20, 0.55, 0.60] },
  { name: "pastel",  hue: [0, 360],   offsets: [0, 30, 60, 90],   sat: [0.45, 0.55, 0.65, 0.70], light: [0.35, 0.65, 0.78, 0.88] },
  { name: "contrast",hue: [0, 360],   offsets: [0, 10, 180, 190], sat: [0.60, 0.70, 0.85, 0.90], light: [0.12, 0.30, 0.54, 0.68] },
  { name: "mono",    hue: [0, 360],   offsets: [0, 0, 0, 0],      sat: [0.40, 0.55, 0.70, 0.80], light: [0.10, 0.28, 0.52, 0.76] },
];

function createWarmPalette(styleName?: string) {
  const style =
    PALETTE_STYLES.find((s) => s.name === styleName) ??
    PALETTE_STYLES[Math.floor(Math.random() * PALETTE_STYLES.length)];

  const [min, max] = style.hue;
  const baseHue = min + Math.random() * (max - min);

  return style.offsets.map((offset, i) => {
    const hue = (baseHue + offset + 360) % 360; // keep within 0–360
    return hslToRgb(hue, style.sat[i], style.light[i]);
  });
}

export function SilkBackground({
  className,
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) {
      console.warn('WebGL is unavailable; showing the static project cover.');
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) {
        console.error('Unable to create the project cover shader.');
        return null;
      }

      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(
          'Unable to compile the project cover shader:',
          gl.getShaderInfoLog(shader)
        );
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      console.error('Unable to create the project cover shader program.');
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(
        'Unable to link the project cover shader:',
        gl.getProgramInfoLog(program)
      );
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      console.error('Unable to create the project cover geometry.');
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const seedLocation = gl.getUniformLocation(program, 'u_seed');
    const colorsLocation = gl.getUniformLocation(program, 'u_colors[0]');
    if (
      !resolutionLocation ||
      !timeLocation ||
      !seedLocation ||
      !colorsLocation
    ) {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      console.error('Unable to locate the project cover shader uniforms.');
      return;
    }

    const palette = createWarmPalette();
    gl.uniform3fv(colorsLocation, new Float32Array(palette.flat()));
    gl.uniform1f(seedLocation, Math.random());

    let frame = 0;
    let visible = document.visibilityState === 'visible';
    let inView = true;
    const startTime = performance.now();

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = Math.min(
        1,
        Math.sqrt(500_000 / Math.max(1, bounds.width * bounds.height * pixelRatio ** 2))
      );
      const width = Math.max(1, Math.round(bounds.width * pixelRatio * scale));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio * scale));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const render = (now: number) => {
      frame = 0;
      if (!visible || !inView) return;

      resizeCanvas();
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, (now - startTime) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = window.requestAnimationFrame(render);
    };

    const requestRender = () => {
      if (visible && inView && frame === 0) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      requestRender();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      if (inView) requestRender();
      else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      visible = document.visibilityState === 'visible';
      if (visible) requestRender();
      else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    requestRender();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  );
}
