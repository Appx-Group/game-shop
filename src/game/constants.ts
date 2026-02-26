export const MAX_UNITS = 500;
export const TRACK_WIDTH = 10;
export const TRACK_HALF_WIDTH = TRACK_WIDTH / 2;
export const TRACK_SEGMENT_LENGTH = 40;
export const TRACK_SEGMENT_COUNT = 10;
export const UNIT_SPREAD_RADIUS = 3.0;
export const UNIT_SIZE = 0.25;
export const LERP_SPEED = 8;
export const WOBBLE_SPEED_X = 3;
export const WOBBLE_SPEED_Z = 2.5;
export const WOBBLE_AMPLITUDE_X = 0.02;
export const WOBBLE_AMPLITUDE_Z = 0.015;
export const GATE_WIDTH = 4.5;
export const GATE_HEIGHT = 3;
export const GATE_GAP = 1;
export const OBSTACLE_HEIGHT = 2;
export const BOSS_SIZE = 4;
export const CAMERA_OFFSET_Y = 18;
export const CAMERA_OFFSET_Z = -8;
export const CAMERA_LOOK_AHEAD = 12;
export const BASE_SPEED = 8;
export const END_RAMP_STEP_HEIGHT = 0.5;
export const END_RAMP_STEP_DEPTH = 3;
export const BOSS_FIGHT_CHARGE_SPEED = 15;
export const BOSS_DAMAGE_INTERVAL = 0.05;
export const END_RAMP_SPEED = 5;
export const END_RAMP_TIMEOUT = 4;
export const COUNTDOWN_DURATION = 0.7;

export const UPGRADE_COSTS: Record<string, number[]> = {
    startCount: [50, 150, 400, 1000, 2500],
    speed: [100, 300, 700, 1500, 3500],
    damage: [100, 300, 700, 1500, 3500],
    income: [75, 200, 500, 1200, 3000],
};

export const UPGRADE_VALUES: Record<string, number[]> = {
    startCount: [5, 10, 15, 25, 40, 60],
    speed: [0, 0.5, 1, 1.5, 2, 3],
    damage: [1, 1.5, 2, 2.5, 3, 4],
    income: [1, 1.25, 1.5, 1.75, 2, 2.5],
};
