// How the paper referee stands for each call. A pose says where the hands go; the joint angles are worked out from that.
// "right" and "left" are the referee's own, so their right hand is on the viewer's left.
import type { RefereeCall } from './options';

/** Distances inside the drawing's viewBox. Both arms are worked out as the viewer's left one, then mirrored. */
export const joints = { shoulder: [150, 215], upper: 100, fore: 110, neck: [200, 190], waist: [200, 400] } as const;

interface Arm {
  hand: [number, number];
  /** 1 lifts the elbow above the line from shoulder to hand; -1 drops it below. */
  bend: 1 | -1;
  shape?: 'open' | 'point';
}
interface Pose { right: Arm; left: Arm; head?: number; body?: number }

const rest: Arm = { hand: [118, 416], bend: 1 };
const poses: Record<RefereeCall, Pose> = {
  hello: { right: { hand: [62, 72], bend: -1 }, left: rest, head: -5, body: -2 },
  rules: { right: { hand: [28, 268], bend: -1 }, left: { hand: [66, 150], bend: -1, shape: 'point' }, head: 4 },
  ready: { right: { hand: [112, 12], bend: -1 }, left: rest },
  start: { right: { hand: [80, 408], bend: 1 }, left: rest, head: 3, body: 3 },
  safe: { right: { hand: [178, 300], bend: 1 }, left: { hand: [178, 330], bend: 1 } },
  out: { right: { hand: [180, 72], bend: -1 }, left: { hand: [-56, 196], bend: 1, shape: 'point' }, head: 7, body: 3 },
  over: { right: { hand: [214, 40], bend: -1 }, left: { hand: [214, 40], bend: -1 } },
};

const degrees = (radians: number) => (radians * 180) / Math.PI;
const wrap = (angle: number, from: number) => ((((angle - from) % 360) + 360) % 360) + from;

/** 0 hangs straight down, 90 points outward, 180 points up. */
function bendArm({ hand, bend }: Arm) {
  const { shoulder: [sx, sy], upper, fore } = joints;
  const [dx, dy] = [hand[0] - sx, hand[1] - sy];
  const reach = Math.min(Math.hypot(dx, dy), upper + fore - 1);
  const toHand = degrees(Math.atan2(-dx, dy));
  const atShoulder = degrees(Math.acos((upper ** 2 + reach ** 2 - fore ** 2) / (2 * upper * reach)));
  const atElbow = 180 - degrees(Math.acos((upper ** 2 + fore ** 2 - reach ** 2) / (2 * upper * fore)));
  const atUpper = toHand + bend * atShoulder;
  const elbowHeight = sy + upper * Math.cos((atUpper * Math.PI) / 180);
  // A hand raised above its elbow turns over, so the thumb stays on the head's side.
  const turn = hand[1] < elbowHeight ? -1 : 1;
  return { shoulder: wrap(atUpper, -90), elbow: -bend * atElbow, turn };
}

/** The pose as CSS variables, for `style`. */
export function poseStyle(call: RefereeCall): string {
  const { right, left, head = 0, body = 0 } = poses[call];
  const [r, l] = [bendArm(right), bendArm(left)];
  const angles = { 'r-shoulder': r.shoulder, 'r-elbow': r.elbow, 'l-shoulder': l.shoulder, 'l-elbow': l.elbow, head, body };
  return Object.entries(angles).map(([name, angle]) => `--${name}:${angle.toFixed(1)}deg`)
    .concat(`--r-turn:${r.turn}`, `--l-turn:${l.turn}`).join(';');
}
export const handShapes = (call: RefereeCall) => ({ right: poses[call].right.shape ?? 'open', left: poses[call].left.shape ?? 'open' });
