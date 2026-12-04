import { useEffect, useRef } from "react";
import rough from "roughjs";
import GoogleLoginButton from "../auth/GoogleLoginButton";
import "./Login.css";

const LoginIllustration = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const pixelRatio = window.devicePixelRatio || 1;
      const scale = Math.min(width / 760, height / 700);
      const offsetX = (width - 760 * scale) / 2;
      const offsetY = (height - 700 * scale) / 2;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.setTransform(
        pixelRatio * scale,
        0,
        0,
        pixelRatio * scale,
        pixelRatio * offsetX,
        pixelRatio * offsetY
      );

      const sketch = rough.canvas(canvas);
      const ink = "#344658";
      const line = { stroke: ink, strokeWidth: 2, roughness: 1.2 };
      const note = (x, y, color, rotation = 0) => {
        context.save();
        context.translate(x + 54, y + 39);
        context.rotate(rotation);
        sketch.rectangle(-54, -39, 108, 78, {
          ...line,
          fill: color,
          fillStyle: "solid",
          strokeWidth: 1.6,
        });
        sketch.line(-36, -13, 30, -13, { ...line, strokeWidth: 1.5 });
        sketch.line(-36, 5, 15, 5, { ...line, strokeWidth: 1.5 });
        sketch.line(-36, 22, 24, 22, {
          ...line,
          strokeWidth: 1.5,
          stroke: "#7b8991",
        });
        context.restore();
      };

      // A shared whiteboard, filled with the beginnings of a team brainstorm.
      sketch.rectangle(64, 330, 490, 270, {
        ...line,
        fill: "#fffefa",
        fillStyle: "solid",
        strokeWidth: 2.4,
      });
      sketch.line(86, 367, 258, 367, { ...line, strokeWidth: 2 });
      sketch.line(86, 380, 210, 380, {
        ...line,
        strokeWidth: 1.3,
        stroke: "#84909a",
      });
      sketch.ellipse(510, 355, 10, 10, {
        ...line,
        fill: "#94c9b0",
        fillStyle: "solid",
        strokeWidth: 1.2,
      });
      sketch.line(104, 495, 208, 448, { ...line, strokeWidth: 1.8 });
      sketch.line(208, 448, 321, 505, { ...line, strokeWidth: 1.8 });
      sketch.line(321, 505, 442, 438, { ...line, strokeWidth: 1.8 });
      sketch.line(202, 450, 210, 449, { ...line, strokeWidth: 1.8 });
      sketch.line(203, 444, 210, 449, { ...line, strokeWidth: 1.8 });
      sketch.line(315, 502, 323, 506, { ...line, strokeWidth: 1.8 });
      sketch.line(321, 498, 323, 506, { ...line, strokeWidth: 1.8 });
      sketch.line(436, 437, 444, 437, { ...line, strokeWidth: 1.8 });
      sketch.line(439, 432, 444, 437, { ...line, strokeWidth: 1.8 });

      note(94, 410, "#f7d8c8", -0.035);
      note(224, 475, "#f4e7a9", 0.025);
      note(365, 402, "#c8dfef", -0.025);

      // A tiny sketch chart and plant keep the scene feeling like a real desk.
      sketch.line(100, 560, 190, 560, { ...line, strokeWidth: 1.5 });
      sketch.line(100, 560, 100, 520, { ...line, strokeWidth: 1.5 });
      sketch.line(111, 550, 132, 538, { ...line, strokeWidth: 2.4 });
      sketch.line(132, 538, 151, 544, { ...line, strokeWidth: 2.4 });
      sketch.line(151, 544, 180, 519, { ...line, strokeWidth: 2.4 });
      sketch.ellipse(568, 445, 92, 92, {
        ...line,
        fill: "#f7d8c8",
        fillStyle: "solid",
        strokeWidth: 1.7,
      });
      sketch.line(614, 490, 614, 557, { ...line, strokeWidth: 2 });
      sketch.ellipse(592, 515, 25, 13, {
        ...line,
        fill: "#94c9b0",
        fillStyle: "solid",
        strokeWidth: 1.5,
      });
      sketch.ellipse(634, 500, 25, 13, {
        ...line,
        fill: "#94c9b0",
        fillStyle: "solid",
        strokeWidth: 1.5,
      });
      sketch.line(586, 562, 643, 562, { ...line, strokeWidth: 1.8 });
      sketch.line(592, 568, 638, 568, { ...line, strokeWidth: 1.8 });
      sketch.ellipse(639, 372, 15, 15, {
        ...line,
        fill: "#f4e7a9",
        fillStyle: "solid",
        strokeWidth: 1.4,
      });
      sketch.line(630, 400, 651, 400, { ...line, strokeWidth: 1.6 });
      sketch.line(640, 390, 640, 410, { ...line, strokeWidth: 1.6 });
      sketch.line(47, 630, 107, 630, {
        ...line,
        strokeWidth: 1.5,
        stroke: "#a7aaa2",
      });
      sketch.line(654, 600, 706, 600, {
        ...line,
        strokeWidth: 1.5,
        stroke: "#a7aaa2",
      });
    });

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="login-illustration"
      aria-hidden="true"
    />
  );
};

const Login = () => (
  <main className="login-page">
    <section className="login-story" aria-label="Canvasly collaborative whiteboard">
      <LoginIllustration />
      <div className="login-brand">
        <span className="login-brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span>canvasly</span>
      </div>
      <div className="login-story-copy">
        <p className="login-eyebrow">A little space for big ideas</p>
        <h1>
          Make room
          <br />
          for <span>what if.</span>
        </h1>
        <p className="login-story-caption">
          Think out loud, sketch it together, and turn a spark into something
          real.
        </p>
      </div>
      <p className="login-story-footer">Your ideas look good together.</p>
    </section>

    <section className="login-panel">
      <div className="login-card">
        <div className="login-mobile-brand">
          <span className="login-brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>canvasly</span>
        </div>
        <div className="login-card-heading">
          <p className="login-eyebrow">Welcome to your workspace</p>
          <h2>Bring your ideas in.</h2>
          <p>Sign in to pick up where your imagination left off.</p>
        </div>
        <div className="login-provider">
          <GoogleLoginButton />
        </div>
        <p className="login-terms">
          By continuing, you agree to keep the good ideas flowing.
        </p>
      </div>
      <div className="login-panel-footer">
        <span>Simple tools. Shared thinking.</span>
        <span className="login-footer-dot" />
        <span>Canvasly</span>
      </div>
    </section>
  </main>
);

export default Login;
