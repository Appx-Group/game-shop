export type GateOp = "+" | "-" | "*" | "/";

export interface GateEffect {
    op: GateOp;
    value: number;
}

export type SegmentType = "gates" | "obstacle" | "coins";

export interface GateSegment {
    type: "gates";
    z: number;
    left: GateEffect;
    right: GateEffect;
    passed?: boolean;
}

export interface ObstacleSegment {
    type: "obstacle";
    z: number;
    pattern: "left" | "right" | "center" | "narrow";
    loss: number;
    passed?: boolean;
}

export interface CoinSegment {
    type: "coins";
    z: number;
    value: number;
    collected?: boolean;
}

export type Segment = GateSegment | ObstacleSegment | CoinSegment;

export interface LevelDef {
    startCount: number;
    speed: number;
    segments: Segment[];
    bossHP: number;
    endRampMultipliers: number[];
}

export type GamePhase = "menu" | "countdown" | "playing" | "boss" | "endRamp" | "results" | "shop";

export interface Upgrades {
    startCount: number;
    speed: number;
    damage: number;
    income: number;
}
