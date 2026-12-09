export function secondsLeft(deadline, now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000));}
export function penalize(deadline,seconds){return deadline-seconds*1000;}
export function frozenSecondsLeft(deadline,freezeUntil,now=Date.now()){return secondsLeft(deadline,Math.max(now,freezeUntil));}
