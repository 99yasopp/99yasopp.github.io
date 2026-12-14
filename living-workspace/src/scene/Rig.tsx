import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { useEffect, useRef } from 'react';
import { FLY_DURATION, INTRO_START, OVERVIEW, OVERVIEW_MOBILE, VIEWS, type View } from '../config';
import { useIsMobile, useReducedMotion } from '../hooks';
import { useStore } from '../store';

/** Pulls a view back from its target, so narrow screens still see the whole object. */
const fit = (v: View, k: number): View =>
  k === 1
    ? v
    : {
        px: v.tx + (v.px - v.tx) * k,
        py: v.ty + (v.py - v.ty) * k,
        pz: v.tz + (v.pz - v.tz) * k,
        tx: v.tx,
        ty: v.ty,
        tz: v.tz,
      };

/**
 * Offsets a section view away from the panel: right on desktop, down on mobile.
 * Every view looks down -Z, so the camera's right axis is simply +X.
 */
const compose = (
  v: View,
  open: boolean,
  mobile: boolean,
  aspect: number,
  fov: number,
): View => {
  const out = mobile && open ? fit(v, 2.2) : { ...v };
  if (!open) return out;
  const d = Math.hypot(out.px - out.tx, out.py - out.ty, out.pz - out.tz);
  const halfH = Math.tan((fov * Math.PI) / 360) * d;

  if (mobile) {
    // Bottom sheet: aim lower so the object sits in the strip above it.
    out.ty -= halfH * 0.34;
    out.py -= halfH * 0.34;
  } else {
    // Side panel: slide the framing left by about a third of the free area.
    const shift = halfH * aspect * 0.34;
    out.tx += shift;
    out.px += shift;
  }
  return out;
};

/**
 * Owns the camera. Nothing else in the scene touches it.
 * GSAP tweens one plain object; useFrame reads it every frame and adds the
 * idle parallax on top, so the two never fight.
 */
export function Rig() {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const section = useStore((s) => s.section);
  const ready = useStore((s) => s.ready);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const aspect = size.width / size.height;

  const proxy = useRef<View>({ ...OVERVIEW });
  const started = useRef(false);

  useEffect(() => {
    if (!ready) return;
    const target = compose(
      section ? VIEWS[section] : mobile ? OVERVIEW_MOBILE : OVERVIEW,
      Boolean(section),
      mobile,
      aspect,
      (camera as THREE.PerspectiveCamera).fov ?? 38,
    );

    if (!started.current) {
      started.current = true;
      if (reduce) {
        gsap.set(proxy.current, target);
        return;
      }
      gsap.set(proxy.current, INTRO_START);
      const intro = gsap.to(proxy.current, { ...target, duration: 2.6, ease: 'power2.inOut' });
      return () => {
        intro.kill();
      };
    }

    const tween = gsap.to(proxy.current, {
      ...target,
      duration: reduce ? 0 : FLY_DURATION,
      ease: 'power3.inOut',
      overwrite: 'auto',
    });
    return () => {
      tween.kill();
    };
  }, [section, ready, reduce, mobile, aspect, camera]);

  const look = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const amount = reduce ? 0 : 1;
    const breath = Math.sin(t * 0.55) * 0.006 * amount;
    // Smooth the pointer, not the camera: GSAP already moves the camera smoothly.
    const k = 1 - Math.pow(0.002, delta);
    look.current.x += (state.pointer.x - look.current.x) * k;
    look.current.y += (state.pointer.y - look.current.y) * k;

    const v = proxy.current;
    camera.position.set(
      v.px + look.current.x * 0.075 * amount,
      v.py + look.current.y * 0.04 * amount + breath,
      v.pz,
    );
    camera.lookAt(v.tx, v.ty, v.tz);
  });

  return null;
}
