"use strict";
(() => {
  // Web/framing.js
  var clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
  function smooth(x, from, to) {
    const t = clamp((x - from) / (to - from));
    return t * t * (3 - 2 * t);
  }
  var mix = (a, b, t) => a + (b - a) * t;
  function framing(aspect) {
    return mix(0.29, 0.47, smooth(aspect, 1.02, 1.52));
  }
  function notebook(w, h, t) {
    const short = w > h && h <= 690;
    const tall = h >= w;
    const start = Math.max(w, h * 1.6);
    const fit = Math.min(w, h * 1.6);
    const end = short ? Math.min(w * 0.435, h * 0.91) : tall ? Math.min(w * 0.775, h * 0.592) : Math.min(w * 0.7, h * 0.754);
    const width = start * (end / start) ** t;
    const height = width / 1.6;
    const dx = short ? 0.185 * w : 0;
    const dy = (short ? -0.02 : tall ? -0.15 : -0.144) * h;
    const scale = Math.min(1, width / fit);
    return {
      width,
      height,
      x: (w - width) / 2 + dx * smooth(width, w, end),
      y: (h - height) / 2 + dy * smooth(height, h, end / 1.6),
      canvasWidth: w * scale,
      canvasHeight: h * scale,
      left: (width - w * scale) * 0.5,
      top: (height - h * scale) * (height < h * scale ? 0.61 : 0.5)
    };
  }
  function canDarken(state, detail) {
    return !state.queued && state.demo < 0 && state.forage === "idle" && detail.prey == null && !detail.flower && !["hover", "sip", "retreat", "flight", "away", "hop", "eat", "watch"].includes(state.behaviour);
  }

  // Web/Storyboard/shots.js
  var mix2 = (from, to, t) => from + (to - from) * t;
  var pass = (p, a, b, c, d) => smooth(p, a, b) * (1 - smooth(p, c, d));
  var ease = (x) => x * x * x * (10 + x * (6 * x - 15));
  function lens(p, aspect, { dawn, light, flight, wide, reduced, reserve }) {
    const narrow = 1 - smooth(aspect, 0.5, 1.05);
    const sky = 1 - smooth(aspect, 0.86, 1.26);
    const land = smooth(aspect, 1.05, 1.6);
    const above = aspect <= 1;
    const clearance = above ? 0.044 + 0.046 * smooth(aspect, 0.48, 0.55) + 0.22 * smooth(aspect, 0.5, 0.95) : 0.057;
    const inset = above ? 0 : 0.052 * (1 - smooth(aspect, 1.03, 1.33));
    const close = pass(p, 0.1, 0.99, 1.12, 1.91) * (1 - wide);
    const bloom = pass(p, 1.2, 1.93, 2.25, 3.04);
    const evening = smooth(p, 2.26, 3.13);
    const reveal = smooth(p, 3.06, 3.93);
    const early = 1 - smooth(p, 0.1, 0.9);
    const opening = reduced ? 1 : smooth(dawn, 0, 5);
    const glint = reduced ? 0.5 : smooth(light, 0, 4.4);
    const arc = reduced ? 0 : Math.sin(Math.PI * ease(clamp(flight)));
    const chase = reduced ? 0 : pass(flight, 0.44, 0.61, 0.84, 0.98) * bloom;
    const room = 0.9 + 0.1 * land;
    const order = reduced ? Math.round(p) : p;
    const turn = pass(order, 0.08, 0.61, 0.62, 1.04);
    const angle = reduced ? 0 : early * mix2(-0.1, 0.04, opening) - 0.36 * turn + mix2(-0.32, 0.39, glint) * close - 0.12 * narrow * close - (0.18 + 0.74 * arc) * bloom - 0.24 * evening + 0.29 * reveal;
    const tilt = reduced ? 0 : early * 0.018 * opening + (0.03 - 0.085 * glint) * close + (-0.036 + 0.13 * arc) * bloom + 0.023 * (evening - reveal);
    const zoom = room - 0.06 * (1 - opening) * early + (1.12 + 0.05 * narrow - 0.16 * sky) * close - 0.04 * bloom + 0.106 * arc * bloom - 0.049 * evening - (0.058 + 0.07 * sky) * reveal - 0.045 * wide - 0.074 * narrow * chase;
    const orbit = 0.86 * bloom;
    const x = mix2((0.047 + 0.028 * land) * (1 - sky) + (0.076 - 0.014 * sky) * close, 0.256 - 0.061 * sky, orbit) * (1 - reveal) + 0.078 * narrow * chase + inset * (1 - reveal);
    const y = mix2((0.01 - 0.055 * narrow) * early + (0.072 - 0.136 * sky + clearance) * close + 0.043 * sky, -0.18 + 0.15 * sky, orbit) * (1 - reveal);
    return { angle, tilt, zoom, x, y, orbit, glint: close * (0.75 + 0.25 * Math.sin(glint * Math.PI)), reserve };
  }

  // Web/Motion/travel.js
  function travel(t, incoming = 0) {
    const ramp = 0.12;
    const start = clamp(incoming, 0, 1.1);
    const speed = (1 - start * ramp / 2) / (1 - ramp);
    const x = clamp(t);
    const area = (v) => ramp * v ** 3 * (1 - v / 2);
    if (x < ramp) return start * x + (speed - start) * area(x / ramp);
    if (x > 1 - ramp) return 1 - speed * area((1 - x) / ramp);
    return speed * (x - ramp / 2) + start * ramp / 2;
  }
  function follow(value, speed, target, dt, rate = 28, maxSpeed = 2.2) {
    const error = value - target;
    const slope = speed + rate * error;
    const decay = Math.exp(-rate * dt);
    const next = target + (error + slope * dt) * decay;
    if (Math.abs(next - target) < 1e-4 && Math.abs(speed) < 8e-3) return [target, 0];
    const step = maxSpeed * dt;
    return [clamp(next, value - step, value + step), clamp((speed - rate * slope * dt) * decay, -maxSpeed, maxSpeed)];
  }
  function reel(seconds, done, night, reduced) {
    const leg = (a, b) => reduced ? +(seconds >= (a + b) / 2) : travel((seconds - a) / (b - a));
    if (seconds < 10.8) return leg(3.2, 7);
    if (seconds < 14.6) return 1 + leg(10.8, 14.6);
    if (seconds < 24.6 || !done) return 2;
    if (seconds < 28.4) return 2 + leg(24.6, 28.4);
    if (seconds < 33.4 || !night) return 3;
    return 3 + leg(33.4, 39);
  }
  function reflection(start, p, now) {
    if (p <= 0.1 || p >= 1.91) return null;
    return start === null && p >= 0.65 && p <= 1.55 ? now : start;
  }
  var mix3 = (a, b, t) => a + (b - a) * t;
  function freeView(state) {
    const { angle, tilt, zoom } = state;
    return { angle, tilt, zoom, x: 0, y: 0, orbit: 0, glint: 0, reserve: false };
  }
  function blend(from, to, t) {
    if (t >= 1) return to;
    const delta2 = to.angle - from.angle;
    const angle = from.angle + Math.atan2(Math.sin(delta2), Math.cos(delta2)) * t;
    const zoom = from.zoom * (to.zoom / from.zoom) ** t;
    const out = { angle, zoom, reserve: true };
    for (const k of ["tilt", "x", "y", "orbit", "glint"]) out[k] = mix3(from[k], to[k], t);
    return out;
  }
  function transition(from, pull, framing2) {
    return {
      from,
      pull,
      framing: framing2,
      elapsed: 0,
      duration: 0.82 + 0.36 * pull,
      manual: false,
      advance(dt, reduced) {
        this.elapsed += dt;
        return reduced ? 1 : smooth(this.elapsed, 0, this.duration);
      }
    };
  }

  // Web/Direct/path.js
  function flowerOrbit() {
    let phase = 0, speed = 0;
    return {
      get moving() {
        return speed !== 0;
      },
      reset() {
        phase = speed = 0;
      },
      sample(progress, dt) {
        const nearest = progress + Math.round(phase - progress);
        [phase, speed] = follow(phase, speed, nearest, dt, 18, 0.245);
        phase -= Math.floor(phase);
        return phase;
      }
    };
  }
  var keys = ["angle", "tilt", "zoom", "orbit", "glint", "x", "y", "pull"];
  var delta = (key, a, b) => key === "angle" ? Math.atan2(Math.sin(b - a), Math.cos(b - a)) : key === "zoom" ? Math.log(b / a) : b - a;
  function velocity(from, to, dt) {
    if (!from || !dt) return null;
    const v = {};
    for (const k of keys) v[k] = delta(k, from[k], to[k]) / dt;
    return v;
  }
  function passage(from, rate, chapter, alpha, end) {
    const duration = 1.04 + 0.085 * Math.abs(end - chapter) + 0.16 * Math.max(from.pull, +(end === 4));
    let elapsed = 0;
    return {
      end,
      chapter,
      alpha,
      get progress() {
        return clamp(elapsed / duration);
      },
      advance(dt, reduced) {
        elapsed = reduced ? duration : elapsed + dt;
      },
      pose(to) {
        const t = this.progress;
        if (t === 1) return to;
        const k = smooth(t, 0, 1);
        const point = blend(from, to, k);
        point.pull = mix3(from.pull, to.pull, k);
        if (rate) {
          const carry = duration * t * (1 - t) ** 2 * Math.exp(-9 * t);
          for (const key of keys) {
            const slip = clamp(rate[key], -1.6, 1.6) * carry;
            if (key === "zoom") point.zoom *= Math.exp(slip);
            else point[key] += slip;
          }
          for (const key of ["pull", "glint", "orbit"]) point[key] = clamp(point[key]);
        }
        return point;
      }
    };
  }

  // Web/Storyboard/flight.js
  function ripeFlower(detail) {
    const stock = detail.ecology.flowers;
    return detail.flowers.some((f) => f.open && stock.some((e) => e.id === f.id && e.stock >= 0.1));
  }
  function visitorOffers(toast2) {
    const pending = /* @__PURE__ */ new Map();
    const received = "已收到，等它落回枝头就来";
    function current(key, s, detail) {
      if (s.queued === key) return received;
      if (key === "feed" && s.feeding) return "小飞虫已经飞到它身边了";
      if (key === "sip" && detail.flower) {
        if (s.retreating) return "它正从花间飞回枝头";
        return s.behaviour === "sip" ? "它正在吸蜜" : "它正飞向花朵";
      }
    }
    function update(api2, s) {
      if (!pending.size || s.paused) return false;
      const [key, at] = pending.entries().next().value;
      const detail = api2.explain();
      let feedback = current(key, s, detail);
      if (!feedback) {
        if (s.rhythm !== "awake" || s.light !== "day" || !canDarken(s, detail)) return false;
        if (api2.tryOffer(key)) feedback = key === "sip" ? "它正飞向花朵" : "已放出小飞虫";
        else if (key === "sip" && !ripeFlower(detail) && (detail.flowers.some((f) => f.open) || s.t - at > 4))
          feedback = "花蜜还在补充，稍后再试";
        else return false;
      }
      pending.delete(key);
      toast2(feedback);
      return true;
    }
    return {
      get waiting() {
        return pending.size > 0;
      },
      clear() {
        pending.clear();
      },
      update,
      request(key, api2, s) {
        const underway = current(key, s, api2.explain());
        if (underway) return toast2(underway);
        if (!pending.has(key)) pending.set(key, s.t);
        if (update(api2, s) && !pending.has(key)) return;
        toast2(["settling", "sleep", "waking"].includes(s.rhythm) ? "已收到，等它醒来再继续" : received);
      }
    };
  }
  function flightSequence() {
    let start, stage, baseline, afterVisit, chase, last, chaseFrom, done;
    function reset() {
      start = last = afterVisit = chase = null;
      stage = "waiting";
      chaseFrom = 0;
      done = false;
    }
    reset();
    return {
      reset,
      get done() {
        return done;
      },
      get stage() {
        return stage;
      },
      get running() {
        return start !== null && !done;
      },
      get progress() {
        if (start === null || last === null) return 0;
        if (done && stage === "landed") return 1;
        if (chase === null) return Math.min(0.55, (last - start) / 10);
        return Math.min(1, chaseFrom + (1 - chaseFrom) * (last - chase) / 4.05);
      },
      update(api2, s, allow, reduced) {
        if (s.paused || done) return;
        last = s.t;
        if (reduced) {
          done = true;
          stage = "quiet";
          return;
        }
        const detail = api2.explain();
        if (start === null) {
          start = s.t;
          baseline = s.sips;
        }
        const elapsed = s.t - start;
        const clear = s.rhythm === "awake" && s.light === "day" && canDarken(s, detail) && (s.behaviour === "rest" || s.behaviour === "follow") && detail.stage === "wait";
        if (stage === "pursuit") {
          if (!detail.pursuit.active) {
            stage = "landed";
            done = true;
          }
          return;
        }
        if (s.sips > baseline && !detail.flower && afterVisit === null) {
          stage = "return";
          afterVisit = s.t;
        }
        if (elapsed > 20) {
          stage = "rest";
          done = true;
          return;
        }
        if (!clear || !allow || elapsed < 0.72) return;
        if (afterVisit === null) {
          const ripe = ripeFlower(detail);
          if (ripe && stage === "waiting") {
            if (api2.tryOffer("sip")) stage = "nectar";
            return;
          }
          const empty = !ripe && elapsed >= 3.2;
          if (!empty && elapsed < 8) return;
          afterVisit = s.t;
        }
        if (s.t - afterVisit > 0.45 && api2.pursuit()) {
          chaseFrom = Math.min(0.55, (last - start) / 10);
          stage = "pursuit";
          chase = s.t;
        }
      }
    };
  }

  // Web/Direct/director.js
  var $ = (selector) => document.querySelector(selector);
  var fade = (el, alpha) => {
    el.style.opacity = alpha;
    el.inert = alpha < 0.36;
    el.style.visibility = alpha < 1e-3 ? "hidden" : "visible";
  };
  function size(el, w, h, x, y) {
    el.style.cssText = "width:" + w + "px;height:" + h + "px;left:" + x + "px;top:" + y + "px";
  }
  function createStory({ prefs: prefs2, openViewer: openViewer2, offer, resume, toast: toast2 }) {
    const root = document.documentElement, story2 = $("#story");
    const chapters = [...document.querySelectorAll(".chapter")];
    const links = [...$("#waypoints").children], stills = [...$("#posters").children];
    const screen = $("#screen"), world = $("#world"), metal = $("#notebook"), dock = $("#desktop");
    const film = $("#film"), next = $("#next");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = () => prefs2.subtle || media.matches;
    const distance2 = () => Math.max(1, root.scrollHeight - innerHeight);
    const flight = flightSequence();
    const orbitPath = flowerOrbit();
    const visitors = visitorOffers(toast2);
    let api2, viewing = false, raf = 0, timer = 0, previous = 0, lastTouch = -Infinity;
    let width, height, extent, target = 0, p = 0, active = -1, pull = -1, wide = 0;
    let playing = false, seconds = 0, started = false, movement = null;
    let arrived = 0, morning = 0, close = null, sunset = null, night = null, branch = null;
    let lastStep = -1, lastLens, saved = 0, visited = false;
    let speed = 0, wideSpeed = 0, bridge = null, lastFraming = prefs2.framing;
    let desiredPull = 0, lastPose, rate;
    const viewer = $("main");
    function reveal(t) {
      if (t === pull) return;
      pull = t;
      metal.style.visibility = dock.style.visibility = t ? "visible" : "hidden";
      if (!t) {
        screen.removeAttribute("style");
        world.removeAttribute("style");
        return;
      }
      const r = notebook(innerWidth, innerHeight, t);
      size(screen, r.width, r.height, r.x, r.y);
      size(world, r.canvasWidth, r.canvasHeight, r.left, r.top);
      metal.style.opacity = smooth(t, 0, 0.12);
      dock.style.opacity = smooth(t, 0.44, 0.91);
    }
    const pullAt = (position) => reduced() ? +(Math.round(position) === 4) : smooth(position, 3.055, 3.965);
    function paint(out = pullAt(p)) {
      const phase = movement?.progress ?? 1;
      const dest = Math.round(p);
      const i = phase < 0.42 ? movement.chapter : dest;
      story2.toggleAttribute("data-still", reduced());
      desiredPull = out;
      if (!bridge) reveal(out);
      if (active !== i) {
        if (active === 2) visitors.clear();
        active = i;
        story2.toggleAttribute("data-last", i === 4);
        document.body.dataset.chapter = i;
        links.forEach((a, j) => j === i ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current"));
        const to = links[(i + 1) % 5];
        next.href = to.hash;
        next.ariaLabel = i === 4 ? "回到初遇" : "进入" + to.textContent;
      }
      story2.style.setProperty("--shade", 1 - smooth(out, 0.05, 0.7));
      const weight = 1 - smooth(Math.abs(p - dest), 0.19, 0.485);
      const incoming = smooth(phase, 0.44, 0.87);
      const outgoing = 1 - smooth(phase, 0, 0.4);
      chapters.forEach((ch, j) => {
        let opacity = j === 4 ? smooth(out, 0.74, 1) : j === dest ? weight : 0;
        if (movement) {
          const old = movement.alpha[j];
          opacity = j === dest && old > 0 ? mix3(old, opacity, smooth(phase, 0, 0.6)) : old * outgoing + opacity * incoming;
        }
        fade(ch, opacity);
        if (j && !document.body.classList.contains("ready"))
          stills[j].style.opacity = smooth(p, j - 0.7, j - 0.25);
      });
      fade(next, 1 - smooth(out, 0, 0.3));
    }
    function sky(pos) {
      return pos < 0.58 ? "dawn" : pos < 2.51 ? "day" : pos < 2.95 ? "dusk" : "night";
    }
    function lighting(s) {
      let desired = sky(p);
      if (p < 2.51) sunset = night = null;
      else if (sunset === null) sunset = s.t;
      if (desired === "night") {
        if (s.light !== "night" && (p < 3.16 && s.t - sunset < 2.1 || s.t - lastTouch < 0.5 || !canDarken(s, api2.explain()))) desired = "dusk";
        else if (night === null) night = s.t;
      }
      if (s.light !== desired) api2.set({ light: desired });
    }
    function label2() {
      const title = playing ? "停止播放" : started ? "重新播放" : "播放一天";
      film.setAttribute("aria-pressed", String(playing));
      film.ariaLabel = title;
      film.title = playing ? "停止自动滚动，继续自由浏览" : "从初遇开始播放";
      film.querySelector("span").textContent = title;
    }
    function stop() {
      if (playing) {
        playing = false;
        label2();
      }
    }
    function seek(page) {
      target = clamp(page, 0, 4);
      const y = Math.round(target * extent / 4);
      if (Math.abs(y - scrollY) > 0.49) window.scrollTo({ top: y, behavior: "instant" });
    }
    function go(page) {
      stop();
      const end = clamp(page, 0, 4);
      if (movement?.end === end && p === end && !bridge) return;
      const from = lastLens && { ...lastLens, pull: Math.max(0, pull) };
      const alpha = chapters.map((ch) => Number(ch.style.opacity));
      const instant = reduced() || !from || !movement && !bridge && p === end;
      movement = instant ? null : passage(from, rate, active, alpha, end);
      if (bridge) {
        bridge = null;
        frameTo(framing(width / height));
      }
      if (end !== 2 || !visited) orbitPath.reset();
      speed = 0;
      seek(end);
      p = end;
      if (instant) paint();
      request();
    }
    function play() {
      if (playing) {
        stop();
        return;
      }
      resume();
      movement = null;
      speed = 0;
      bridge = null;
      seconds = 0;
      visited = false;
      lastStep = -1;
      close = sunset = night = branch = null;
      flight.reset();
      orbitPath.reset();
      rate = lastPose = null;
      playing = started = true;
      morning = api2?.info().t ?? 0;
      label2();
      seek(0);
      p = 0;
      paint();
      request();
    }
    const atBranch = () => Math.abs(p - 2) < 0.185 && Math.abs(p - target) < 0.026;
    function invite(key) {
      if (viewing || active !== 2) return;
      const s = api2?.info();
      if (!s || s.paused) return offer(key);
      stop();
      lastTouch = s.t;
      visitors.request(key, api2, s);
      request();
    }
    function act(s) {
      if (visitors.update(api2, s)) lastTouch = s.t;
      if (!atBranch()) {
        arrived = s.t;
        if (p < 1.48 || p > 2.52) visited = false;
      } else if (!movement && s.t - arrived > 0.22) {
        if (!visited) {
          flight.reset();
          visited = true;
        }
        flight.update(api2, s, !visitors.waiting && s.t - lastTouch > 1.6, reduced());
      }
      close = reflection(close, p, s.t);
      if (p <= 1.63 || p >= 2.34) branch = null;
      else if (branch === null) branch = s.t;
      lighting(s);
    }
    function frameTo(value) {
      if (value === lastFraming) return;
      api2.set({ framing: value });
      lastFraming = value;
    }
    function aim(shot) {
      if (!lastLens || Object.keys(shot).some((k) => shot[k] !== lastLens[k])) {
        api2.compose(shot);
        lastLens = shot;
      }
    }
    function cross(shot, dt) {
      const t = bridge.advance(dt, reduced());
      const dest = viewing ? prefs2.framing : framing(width / height);
      frameTo(t === 1 ? dest : mix3(bridge.framing, dest, t));
      const end = viewing ? 0 : desiredPull;
      reveal(t === 1 ? end : mix3(bridge.pull, end, t));
      const composed = blend(bridge.from, shot, t);
      if (viewing && bridge.manual) {
        composed.angle = shot.angle;
        composed.zoom = shot.zoom;
        composed.tilt = shot.tilt;
      }
      if (t === 1) {
        if (viewing) {
          api2.compose(null);
          if (!bridge.manual) api2.orbit(0, 0, 0);
          lastLens = null;
        } else aim(shot);
        bridge = null;
      } else aim(composed);
    }
    function update(now) {
      raf = 0;
      if (document.hidden || viewing && !bridge) return;
      const dt = previous ? clamp((now - previous) / 1e3, 0, 0.05) : 0;
      previous = now;
      const s = api2?.info();
      if (viewing) {
        cross(freeView(bridge.manual ? s : { angle: prefs2.rear ? -Math.PI : 0, tilt: 0, zoom: 1 }), dt);
        if (bridge) request();
        return;
      }
      const before = p;
      if (playing && s && !s.paused) {
        const step = lastStep < 0 ? 0 : clamp(s.t - lastStep, 0, 0.24);
        const time = seconds + step;
        if (!flight.done && time > 24.6) seconds = 24.6;
        else if ((night === null || s.t - night < 3.6) && time > 33.4) seconds = 33.4;
        else seconds = time;
        seek(reel(seconds, flight.done, night !== null, reduced()));
        p = target;
        if (seconds >= 39) stop();
      } else if (reduced()) {
        p = Math.round(target);
      } else if (p !== target || speed) {
        ;
        [p, speed] = follow(p, speed, target, dt);
        p = clamp(p, 0, 4);
      }
      if (playing) speed = dt ? (p - before) / dt : 0;
      else if (p === target || reduced()) speed = 0;
      if (s) lastStep = s.t;
      const redrawing = movement || before !== p || pull < 0;
      if (movement) {
        movement.advance(dt, reduced());
        if (movement.progress === 1) movement = null;
      }
      if (redrawing && !movement) paint();
      let ongoing = false;
      if (s) {
        act(s);
        const moving = +["hover", "sip", "retreat", "flight", "away", "hop"].includes(s.behaviour);
        if (reduced()) {
          wide = moving;
          wideSpeed = 0;
        } else if (wide !== moving || wideSpeed) {
          ;
          [wide, wideSpeed] = follow(wide, wideSpeed, moving, dt, moving ? 16 : 7, 5);
          wide = clamp(wide);
        }
        const dawn = s.t - morning, light = close === null ? 0 : s.t - close;
        const reserve = visitors.waiting || !reduced() && (playing || p < 0.55 && dawn < 6 || close !== null && light < 6 || branch !== null && (s.t - branch < 3 || atBranch() && flight.running));
        const phase = orbitPath.sample(visited ? flight.progress : 0, dt);
        const shot = lens(p, width / height, {
          dawn,
          light,
          wide,
          flight: phase,
          reduced: reduced(),
          reserve
        });
        if (bridge) cross(shot, dt);
        else if (movement) {
          const pose = movement.pose({ ...shot, pull: pullAt(p) });
          paint(pose.pull);
          aim(pose);
        } else aim(shot);
        const visible = { ...lastLens, pull };
        rate = velocity(lastPose, visible, dt);
        lastPose = visible;
        ongoing = !s.paused && (visitors.waiting || !reduced() && (wide !== moving || orbitPath.moving || dawn < 5.1 && p < 0.9 || close !== null && light < 4.5 || p > 1.8 && p < 2.2 && flight.running));
      } else if (window.initial && location.hash !== "#play") Object.assign(window.initial, initial());
      if (bridge || movement || playing && s && !s.paused || ongoing || !reduced() && p !== target) request();
      else {
        previous = 0;
        rate = null;
      }
    }
    function request() {
      if (!raf && (!viewing || bridge) && !document.hidden) raf = requestAnimationFrame(update);
    }
    function initial() {
      const light = target >= 2.95 && target < 3.16 ? "dusk" : sky(target);
      return { rear: false, light, framing: framing(innerWidth / innerHeight) };
    }
    function scroll() {
      if (viewing) return;
      if (extent !== distance2()) return resize();
      const fromPage = clamp(scrollY * 4 / extent, 0, 4);
      if (Math.abs(target - fromPage) > 2.1 / extent) {
        stop();
        target = fromPage;
        request();
      }
    }
    function resize() {
      if (viewing) return;
      width = innerWidth;
      height = innerHeight;
      extent = distance2();
      seek(target);
      pull = -1;
      if (api2 && !bridge) frameTo(framing(width / height));
      request();
    }
    function orbit(x, y, z) {
      if (!bridge || !viewing) return api2.orbit(x, y, z);
      bridge.manual = true;
      api2.compose(null);
      api2.orbit(x, y, z);
      const { angle, tilt, zoom } = api2.info();
      lastLens = { ...lastLens, angle, tilt, zoom };
      api2.compose(lastLens);
    }
    function switchMode(toViewer) {
      const state = api2.info();
      const current = { ...freeView(state), ...lastLens, angle: state.angle, tilt: state.tilt, zoom: state.zoom };
      const direct = toViewer && !lastLens && !document.body.classList.contains("ready");
      const fromFrame = viewing && !bridge ? prefs2.framing : lastFraming;
      const laptop = Math.max(0, pull);
      bridge = reduced() || direct ? null : transition(current, laptop, fromFrame);
      if (bridge && !toViewer) bridge.duration = 0.82 + 0.36 * Math.max(laptop, desiredPull);
      previous = 0;
      speed = 0;
      viewing = toViewer;
      root.classList.toggle("observing", viewing);
      const incoming = viewing ? viewer : story2;
      const outgoing = viewing ? story2 : viewer;
      for (const node of [incoming, outgoing]) {
        for (const anim of node.getAnimations()) anim.cancel();
      }
      incoming.hidden = incoming.inert = false;
      outgoing.inert = true;
      if (!bridge) outgoing.hidden = true;
      else {
        outgoing.hidden = false;
        const fade2 = outgoing.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 165, easing: "ease-out", fill: "forwards" });
        fade2.onfinish = () => {
          if (outgoing.inert) outgoing.hidden = true;
          fade2.cancel();
        };
        incoming.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 330, delay: 120, easing: "ease-out", fill: "backwards" });
      }
      if (state.rear !== (viewing && prefs2.rear)) {
        api2.set({ rear: viewing && prefs2.rear });
        api2.orbit(0, 0, 0);
      }
      if (bridge) {
        aim(current);
        request();
      }
    }
    const anchor = links.findIndex((link) => link.hash === location.hash);
    if (anchor >= 0) history.scrollRestoration = "manual";
    document.body.classList.add("story-on");
    target = p = anchor < 0 ? clamp(scrollY * 4 / distance2(), 0, 4) : anchor;
    resize();
    paint();
    story2.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      if (a.hash === "#play") return openViewer2();
      const page = links.findIndex((link) => link.hash === a.hash);
      if (page >= 0) go(page);
    });
    film.onclick = play;
    $("#offer").onclick = () => invite("feed");
    $("#invite").onclick = () => invite("sip");
    for (const ev of ["wheel", "touchstart", "story-stop"]) addEventListener(ev, (e) => {
      if (!viewing && !(e.target instanceof Element && e.target.closest("#film"))) stop();
    }, { passive: true });
    addEventListener("keydown", (e) => {
      if (viewing || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        go(active + (e.key === "ArrowLeft" ? -1 : 1));
      } else if (["ArrowUp", "ArrowDown", "End", "Home", "PageDown", "PageUp", "Escape"].includes(e.key)) stop();
    });
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("hashchange", (event) => {
      if (viewing || event.oldURL.endsWith("#play")) return;
      const index = links.findIndex((link) => link.hash === location.hash);
      if (index >= 0) {
        history.scrollRestoration = "manual";
        go(index);
      }
    });
    addEventListener("resize", resize);
    media.addEventListener("change", request);
    document.addEventListener("visibilitychange", () => {
      previous = 0;
      lastStep = -1;
      if (!document.hidden) request();
    });
    return {
      orbit,
      get viewing() {
        return viewing;
      },
      get initial() {
        return initial();
      },
      attach(scene, direct) {
        api2 = scene;
        lastFraming = direct ? prefs2.framing : framing(width / height);
        morning = api2.info().t;
        if (!direct) request();
        timer = setInterval(request, 150);
      },
      disconnect() {
        clearInterval(timer);
        visitors.clear();
        stop();
        api2 = null;
        movement = bridge = null;
        film.hidden = true;
        paint();
      },
      interact(accepted = true) {
        if (api2 && accepted) {
          lastTouch = api2.info().t;
          stop();
        }
      },
      handleInput(x, y, click) {
        if (viewing || active !== 4) return false;
        if (!click) return true;
        if (!api2?.restingHit(x, y)) return false;
        toast2("夜深了，它在桌面上歇息");
        return true;
      },
      enter(study2) {
        stop();
        visitors.clear();
        saved = target;
        movement = lastPose = rate = null;
        switchMode(true);
        api2.set({ study: study2 });
        if (!bridge) {
          reveal(0);
          api2.compose(null);
          lastLens = null;
          frameTo(prefs2.framing);
        }
      },
      exit() {
        switchMode(false);
        api2.set({ study: "scene" });
        api2.input(-1, -1, false);
        target = p = saved;
        resize();
        paint();
      }
    };
  }

  // Web/app.js
  var $2 = (selector) => document.querySelector(selector);
  var canvas = $2("#forest");
  var panel = $2("#panel");
  var content = $2("#content");
  var icons = {
    back: "M19 12H5m7-7-7 7 7 7",
    feed: "M12 6v14m-3-4c-7 0-8-10-4-10 4 0 5 6 7 9 2-3 3-9 7-9 4 0 3 10-4 10M9 3l3 3 3-3M8 16l-2 3m10-3 2 3",
    sip: "M12 5C5-2 2 6 6 9c-8 2-3 10 2 7-1 8 9 8 8 0 5 3 10-5 2-7 4-3 1-11-6-4ZM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    demo: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M10 8l6 4-6 4Z",
    stop: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9h6v6H9Z",
    actions: "M3 21l13-13M6 18v-6l8-8a4.3 4.3 0 0 1 6 6l-2 2h-4l2 2-4 4Z",
    study: "M2 12S6 5 12 5s10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    settings: "M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M12 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    pause: "M8 5v14M16 5v14",
    play: "M6 4l13 8-13 8Z",
    close: "M6 6l12 12M6 18 18 6",
    full: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
    exit: "M9 4v5H4m11-5v5h5m0 6h-5v5M9 20v-5H4",
    home: "M4 10a8 8 0 1 1 .5 6M4 4v6h6",
    help: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17v.1",
    hide: "M3 3l18 18M6.5 6.5Q4 8 2 12s4 7 10 7q3 0 5-1.5M10 5q7-1 12 7l-2.5 3.5M9 9a4 4 0 0 0 6 6",
    night: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
    day: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2M2 12h2m8 8v2m8-10h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    dawn: "M2 16h20M5 20h14M6 16a6 6 0 0 1 12 0M12 3v4M3 7l2 2m14 0 2-2",
    auto: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2"
  };
  function icon(id) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[id] + '"/></svg>';
  }
  var lights = { dawn: "晨光", day: "日光", dusk: "暮色", night: "月夜", auto: "随时间" };
  var studies = {
    scene: "实景",
    drawing: "线框",
    head: "头部线框",
    skeleton: "骨骼",
    feathers: "羽毛",
    ik: "吸蜜目标"
  };
  var actions = {
    fly: "飞离",
    hop: "跳枝",
    puff: "抖羽",
    preen: "理羽",
    sing: "鸣叫",
    visit: "引蝶",
    inspect: "放飞虫",
    startle: "惊动"
  };
  var palettes = ["紫喉", "红宝石", "安娜", "蓝宝石", "火喉"];
  var hues = ["#b15ddb", "#d9365d", "#ec6bac", "#4795f5", "#f5772e"];
  var activity = {
    rest: "静栖",
    hop: "跳枝",
    sip: "吸蜜",
    hover: "悬停",
    away: "飞出视野",
    flight: "飞行",
    preen: "理羽",
    watch: "观察飞虫",
    eat: "捕食",
    sleep: "睡眠",
    settling: "准备入睡",
    puff: "抖羽",
    follow: "注视",
    sing: "鸣叫",
    clean: "擦喙",
    stretch: "伸展",
    retreat: "回枝",
    flower: "观蝶"
  };
  var storageKey = "perch.web.storyboard.v1";
  var small = matchMedia("(pointer:coarse)").matches;
  var prefs = {
    light: "dawn",
    palette: 0,
    quality: small ? "economy" : "balanced",
    rear: false,
    follow: true,
    feed: true,
    framing: innerWidth / innerHeight < 0.75 ? 0.29 : 0.47,
    subtle: matchMedia("(prefers-reduced-motion: reduce)").matches
  };
  var record = { fed: 0, familiar: 0 };
  function stored() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey));
      if (data && typeof data === "object" && !Array.isArray(data)) return data;
    } catch {
    }
    return {};
  }
  function restore() {
    const data = stored();
    for (const key of ["rear", "follow", "feed", "subtle"])
      if (typeof data[key] === "boolean") prefs[key] = data[key];
    if (typeof data.light === "string" && Object.hasOwn(lights, data.light)) prefs.light = data.light;
    if (["economy", "balanced", "fine"].includes(data.quality)) prefs.quality = data.quality;
    if (Number.isInteger(data.palette) && palettes[data.palette]) prefs.palette = data.palette;
    if (Number.isFinite(data.framing) && data.framing >= 0 && data.framing <= 1) prefs.framing = data.framing;
    if (Number.isSafeInteger(data.fed) && data.fed >= 0) record.fed = data.fed;
    if (Number.isFinite(data.familiar) && data.familiar >= 0 && data.familiar <= 1)
      record.familiar = data.familiar;
    if (Array.isArray(data.ecosystem)) record.ecosystem = data.ecosystem;
    if (Array.isArray(data.experience) && data.experience.length === 6 && data.experience.every(Number.isFinite) && Number.isFinite(data.at)) {
      const days = Math.max(0, Date.now() - data.at) / 864e5;
      record.experience = [0.35, 0.55, 0.35, 0.7, 95, 0].map(
        (v, i) => v + (data.experience[i] - v) * 2 ** (-days / (i === 5 ? 3 : 14))
      );
      record.at = Date.now();
    }
  }
  restore();
  var plumage = document.createElement("small");
  $2(".identity strong").append(plumage);
  function paletteLabel() {
    plumage.textContent = prefs.palette ? " · " + palettes[prefs.palette] + "羽色" : "";
    for (const c of document.querySelectorAll("[data-color]"))
      c.setAttribute("aria-pressed", String(Number(c.dataset.color) === prefs.palette));
  }
  paletteLabel();
  function save(changes, swallow = false) {
    const latest = stored();
    if (Number.isSafeInteger(latest.fed)) record.fed = Math.max(record.fed, latest.fed);
    if (swallow) record.fed++;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...prefs, ...record, ...latest, ...changes, fed: record.fed }));
    } catch {
    }
  }
  var api;
  var paused = false;
  var study = "scene";
  var opened;
  var toastTimer;
  var failed = false;
  var story = createStory({
    prefs,
    touch: small,
    openViewer,
    toast,
    resume() {
      if (!paused) return;
      paused = false;
      toast("");
      syncPause();
    },
    offer(key) {
      if (!api || failed) return unavailable();
      action(key);
    }
  });
  function toast(text) {
    clearTimeout(toastTimer);
    $2("#message").textContent = text;
    if (text) toastTimer = setTimeout(() => $2("#message").textContent = "", 2400);
  }
  function label(button, symbol, name) {
    button.innerHTML = icon(symbol);
    button.ariaLabel = button.title = name;
  }
  function status(info) {
    $2("#behavior").textContent = paused ? "已暂停" : activity[info.behaviour] || "观察中";
    const demo = $2("[data-act=demo]"), playing = info.demo >= 0;
    if (String(playing) !== demo.getAttribute("aria-pressed")) {
      demo.setAttribute("aria-pressed", playing);
      demo.innerHTML = playing ? icon("stop") + "停止" : icon("demo") + "演示";
    }
    const readout = $2(".readout");
    if (readout) readout.textContent = `投喂 ${record.fed} 次 · 熟悉度 ${Math.round(info.familiar * 100)}%`;
  }
  function lightLabel() {
    const light = api?.info().light ?? prefs.light;
    $2("#light").innerHTML = icon(light === "dusk" ? "dawn" : light) + lights[light];
  }
  function setPref(key, value) {
    prefs[key] = value;
    api.set({ [key]: value });
    if (key === "light") lightLabel();
    if (key === "palette") paletteLabel();
    save({ [key]: value });
    status(api.info());
  }
  function action(key) {
    closePanel();
    if (paused && !(key === "demo" && api.info().demo >= 0)) return toast("已暂停，先恢复播放再互动");
    story.interact();
    api.action(key);
    status(api.info());
  }
  function syncPause() {
    if (!api || failed) return;
    api.pause(paused || document.hidden);
    label($2("[data-id=pause]"), paused ? "play" : "pause", paused ? "继续播放 (P)" : "暂停 (P)");
    status(api.info());
  }
  function fail(message) {
    if (failed) return;
    failed = true;
    clearTimeout(slow);
    clearTimeout(timeout);
    document.body.classList.remove("ready");
    if (story.viewing) leaveViewer();
    story.disconnect();
    $2("#show").hidden = true;
    $2("#enter").hidden = $2(".offer").hidden = true;
    toast(message);
    $2("#retry").title = message;
    $2("#retry").hidden = false;
    $2("#retry").onclick = () => location.reload();
    api?.pause(true);
  }
  function unavailable() {
    toast(failed ? "暂时无法互动，可以继续阅读或下载" : "林间场景正在加载，请稍候");
  }
  var hintTimer;
  var requestedViewer = false;
  function openViewer() {
    if (failed) return unavailable();
    if (!api) {
      requestedViewer = !requestedViewer;
      $2("#enter span").textContent = requestedViewer ? "取消进入" : "进入观察窗";
      return toast(requestedViewer ? "加载完成后将进入观察窗" : "继续浏览故事");
    }
    if (story.viewing) return;
    toast("");
    story.enter(study);
    lightLabel();
    hide(false);
    $2("#back").focus({ preventScroll: true });
    $2("#hint").style.opacity = 1;
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => $2("#hint").style.opacity = 0, 6500);
    if (location.hash !== "#play") {
      history.scrollRestoration = "manual";
      if (parent === window) history.pushState({ viewer: true }, "", "#play");
      else history.replaceState(null, "", "#play");
    }
  }
  function leaveViewer() {
    if (!story.viewing) return;
    toast("");
    closePanel();
    if (!failed && api.info().demo >= 0) api.action("demo");
    $2("main").hidden = $2("#show").hidden = true;
    story.exit();
    $2("#enter").focus({ preventScroll: true });
    if (location.hash === "#play") {
      if (history.state?.viewer) history.back();
      else history.replaceState(null, "", location.href.split("#")[0]);
    }
    if (paused && !failed) toast("已暂停，轻点画面继续");
  }
  window.addEventListener("hashchange", () => {
    requestedViewer = false;
    if (!api) return;
    if (location.hash === "#play") openViewer();
    else leaveViewer();
  });
  function receive(m) {
    if (failed) {
      if (m.type === "ready") window.perch.pause(true);
      return;
    }
    switch (m.type) {
      case "ready":
        api = window.perch;
        clearTimeout(timeout);
        clearTimeout(slow);
        $2("#enter span").textContent = "进入观察窗";
        const direct = location.hash === "#play";
        story.attach(api, direct);
        if (direct || requestedViewer) openViewer();
        requestAnimationFrame(() => {
          if (!failed) document.body.classList.add("ready");
        });
        syncPause();
        break;
      case "error":
        console.error(m.message);
        fail("当前以静帧展示。互动需要 WebGL 2 和硬件加速。");
        break;
      case "state":
        status(m);
        break;
      case "fed":
        record.familiar = m.trust;
        save({ familiar: m.trust }, true);
        toast("成功投喂 · 累计 " + record.fed + " 次");
        break;
      case "familiarity":
        record.familiar = m.trust;
        save({ familiar: m.trust });
        break;
      case "ecosystem":
        record.ecosystem = m.values;
        save({ ecosystem: m.values });
        break;
      case "experience":
        record.experience = m.values;
        record.at = Date.now();
        save({ experience: m.values, at: record.at });
        break;
      case "action":
        if (!m.ok)
          toast(
            m.resting ? story.viewing ? "蜂鸟正在休息，可切到日光等它醒来" : "它刚醒来，稍等片刻再试" : m.waiting ? "花蜜还在补充，稍后再试" : "蜂鸟正忙，请稍后再试"
          );
        else if (m.queued) toast("已收到，等它落回枝头就来");
        else if (m.action === "demo") toast("开始演示，约 35 秒");
        else if (m.action === "visit") toast("蝴蝶正在飞来");
        else if (m.action === "feed") toast("已放出小飞虫");
        break;
    }
  }
  var titles = {
    light: "光线",
    actions: "更多动作",
    study: "观察视图",
    settings: "场景设置",
    help: "观察指南"
  };
  function grid(values, attr, selected) {
    return '<div class="grid">' + Object.entries(values).map(
      ([key, name]) => "<button data-" + attr + '="' + key + '"' + (selected === void 0 ? "" : ' aria-pressed="' + (selected === key) + '"') + ">" + name + "</button>"
    ).join("") + "</div>";
  }
  function closePanel() {
    if (!opened) return;
    const restoreFocus = panel.contains(document.activeElement);
    opened.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    if (restoreFocus) opened.focus({ preventScroll: true });
    opened = null;
    content.replaceChildren();
  }
  function openPanel(button) {
    $2("#hint").style.opacity = 0;
    toast("");
    const toggle = opened === button;
    closePanel();
    if (toggle) return;
    opened = button;
    const page = button.dataset.open;
    button.setAttribute("aria-expanded", "true");
    panel.dataset.page = page;
    $2("#heading").textContent = titles[page];
    switch (page) {
      case "light":
        content.innerHTML = grid(lights, "light", api.info().light);
        if (api.info().light !== prefs.light) {
          const note = document.createElement("p");
          note.className = "light-note";
          note.textContent = "沿用故事光线。上次保存的光线为「" + lights[prefs.light] + "」。";
          content.append(note);
        }
        break;
      case "actions":
        content.innerHTML = grid(actions, "act");
        break;
      case "study":
        content.innerHTML = grid(studies, "study", study) + '<div class="row"><button data-id="rear">' + (prefs.rear ? "转到正面" : "转到背面") + '</button><button data-id="home">复位镜头</button></div><label>镜头远近<input type="range" min="0" max="1" step=".01" data-key="framing"></label>';
        $2("input[data-key=framing]").value = prefs.framing;
        break;
      case "settings":
        content.innerHTML = '<div class="colors" aria-label="羽色">' + palettes.map(
          (name, i) => '<button data-color="' + i + '" aria-pressed="' + (i === prefs.palette) + '"><b style="--c:' + hues[i] + '"></b>' + name + "</button>"
        ).join("") + '</div><label>画质<select data-key="quality"><option value="economy">节能</option><option value="balanced">均衡</option><option value="fine">精细</option></select></label>' + Object.entries({ follow: "跟随指针", feed: "点击互动", subtle: "减弱动态效果" }).map(
          ([key, name]) => "<label>" + name + '<input type="checkbox" data-key="' + key + '" ' + (prefs[key] ? "checked" : "") + "></label>"
        ).join("") + '<div class="readout"></div>';
        $2("select").value = prefs.quality;
        status(api.info());
        break;
      case "help":
        content.append($2("#help").content.cloneNode(true));
        break;
    }
    panel.hidden = false;
    panel.scrollTop = 0;
    if (button.matches(":focus-visible")) panel.querySelector("button").focus();
  }
  function observe(mode) {
    study = mode;
    api.set({ study });
    closePanel();
    $2("[data-open=study]").setAttribute("aria-pressed", mode !== "scene");
    toast(studies[mode]);
  }
  function hide(on) {
    closePanel();
    $2("main").hidden = on;
    $2("#show").hidden = !on;
  }
  var commands = {
    back: leaveViewer,
    pause() {
      paused = !paused;
      syncPause();
    },
    home() {
      story.orbit(0, 0, 0);
      toast("镜头已复位");
    },
    rear() {
      setPref("rear", !prefs.rear);
    },
    hide() {
      hide(true);
    },
    show() {
      hide(false);
    },
    close: closePanel,
    async full() {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        toast("此浏览器暂时无法全屏");
      }
    }
  };
  if (!document.fullscreenEnabled) $2("[data-id=full]").hidden = true;
  for (const b of document.querySelectorAll("main button, #show")) {
    const key = b.dataset.open || b.dataset.act || b.dataset.id;
    if (key === "light") continue;
    b.insertAdjacentHTML("afterbegin", icon(key === "show" ? "study" : key));
    if (b.dataset.open) {
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-controls", "panel");
    }
  }
  lightLabel();
  if (small) $2("#hint").textContent = "轻点蜂鸟投喂 · 拖动旋转 · 双指缩放";
  document.addEventListener(
    "fullscreenchange",
    () => label(
      $2("[data-id=full]"),
      document.fullscreenElement ? "exit" : "full",
      document.fullscreenElement ? "退出全屏" : "全屏"
    )
  );
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!api || !b || !story.viewing || failed) return;
    const d = b.dataset;
    if (d.open) return openPanel(b);
    if (d.act) return action(d.act);
    if (d.study) return observe(d.study);
    if (d.color !== void 0) {
      setPref("palette", Number(d.color));
      if (innerWidth <= 700) closePanel();
      return;
    }
    closePanel();
    if (d.light) setPref("light", d.light);
    if (d.id) commands[d.id]();
  });
  content.oninput = (e) => {
    const el = e.target;
    if (el.dataset.key)
      setPref(el.dataset.key, el.type === "range" ? +el.value : el.type === "checkbox" ? el.checked : el.value);
  };
  var fingers = /* @__PURE__ */ new Map();
  var moved = false;
  var distance = () => {
    const [a, b] = fingers.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  };
  function input(e, click) {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (story.handleInput?.(x, y, click)) return;
    if (click && !prefs.feed) return toast("可在设置中开启点击互动");
    api.input(x, y, click);
    if (click) {
      const state = api.info();
      const detail = api.explain();
      story.interact(!!state.queued || !!detail.flower || detail.prey != null);
    }
  }
  canvas.onpointerdown = (e) => {
    if (!api || failed || e.button !== 0) return;
    document.activeElement?.blur();
    if (opened) {
      closePanel();
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    moved = fingers.size > 0;
    fingers.set(e.pointerId, e);
    $2("#hint").style.opacity = 0;
  };
  canvas.onpointermove = (e) => {
    if (!api || failed) return;
    const last = fingers.get(e.pointerId);
    if (!last) {
      if (!fingers.size && !opened && e.pointerType === "mouse" && !e.buttons) input(e, false);
      return;
    }
    if (!story.viewing) {
      if (Math.hypot(e.clientX - last.clientX, e.clientY - last.clientY) > 7) moved = true;
      return;
    }
    if (fingers.size === 2) {
      const before = distance();
      fingers.set(e.pointerId, e);
      const after = distance();
      if (before && after) story.orbit(0, 0, Math.log(after / before));
    } else if (fingers.size === 1) {
      const x = e.clientX - last.clientX, y = e.clientY - last.clientY;
      if (!moved && Math.hypot(x, y) < 5) return;
      moved = true;
      story.orbit(x / innerWidth, y / innerHeight, 0);
      fingers.set(e.pointerId, e);
    }
  };
  canvas.onpointerup = (e) => {
    if (fingers.delete(e.pointerId) && !moved) {
      if (paused && !story.viewing) commands.pause();
      else if (paused) toast("已暂停，按播放键继续");
      else input(e, true);
    }
  };
  canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
    fingers.delete(e.pointerId);
  };
  canvas.onpointerleave = () => {
    if (!fingers.size) api?.input(-1, -1, false);
  };
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!api || failed || !story.viewing) return;
      e.preventDefault();
      const factor = e.deltaMode === 1 ? 0.04 : e.ctrlKey ? 0.01 : 15e-4;
      if (e.deltaY) story.orbit(0, 0, Math.min(0.4, Math.max(-0.4, -e.deltaY * factor)));
    },
    { passive: false }
  );
  document.addEventListener("keydown", (e) => {
    if (!api || failed || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.isComposing) return;
    if (!story.viewing) {
      if (paused && e.key.toLowerCase() === "p") commands.pause();
      return;
    }
    if (e.key === "Escape") {
      if (opened) closePanel();
      else if ($2("main").hidden) hide(false);
      else leaveViewer();
      return;
    }
    if (e.target.matches("input,select") || e.key === " " && e.target.matches("button,a")) return;
    const key = e.key.toLowerCase();
    const mode = { 1: "scene", 2: "head", w: "drawing", s: "skeleton", v: "feathers", i: "ik" }[key];
    const act = { g: "feed", f: "fly", d: "demo", r: "puff", " ": "startle" }[key];
    if (mode) observe(mode === study ? "scene" : mode);
    else if (act) action(act);
    else if (key === "p") commands.pause();
    else if (key === "h") hide(!$2("main").hidden);
    else if (key === "0") commands.home();
    else if (key === "b") commands.rear();
    else if (key === "c") setPref("palette", (prefs.palette + 1) % palettes.length);
    else return;
    e.preventDefault();
  });
  document.addEventListener("visibilitychange", syncPause);
  window.addEventListener("pagehide", () => api?.pause(true));
  window.addEventListener("pageshow", syncPause);
  var slow = setTimeout(() => {
    if (!requestedViewer) $2("#enter span").textContent = "载入观察窗…";
  }, 2200);
  var timeout = setTimeout(() => fail("实时场景加载超时，可继续浏览静帧。"), 9e4);
  window.initial = {
    ...prefs,
    ...location.hash === "#play" ? {} : story.initial,
    viewer: true,
    familiar: record.familiar,
    experience: record.experience,
    ecosystem: record.ecosystem
  };
  try {
    window.webkit ??= {};
    window.webkit.messageHandlers ??= {};
    window.webkit.messageHandlers.perch = { postMessage: receive };
    const script = document.createElement("script");
    script.src = $2("#boot").dataset.bundle;
    script.onerror = () => fail("实时场景未能载入，可继续浏览静帧。");
    document.head.append(script);
  } catch (error) {
    console.error(error);
    fail("浏览器无法启动场景，请更新浏览器后重试。");
  }
})();
