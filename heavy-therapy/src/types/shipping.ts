export type TrackingEvent = { time:string; status:string; description:string };
export type TrackingResult = { courier:string; trackingNumber:string; status:string; timeline:TrackingEvent[] };
