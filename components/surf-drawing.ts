// Original canvas illustration, recovered from the owner’s Framer portfolio.
// Source: https://ronanantoque.framer.website/ (December 5, 2026).
const K = {sky: "#173b40", sun: "#ef927e", foam: "#f4e3bc", mint: "#a9d0bb", sea: "#3f8e89", deep: "#266364", ink: "#102f32", gold: "#e8ae63", feather: "#fff0cc"};
function fillPath(e: CanvasRenderingContext2D,t: string,n: string){e.fillStyle=n,e.fill(new Path2D(t))}function strokePath(e: CanvasRenderingContext2D,t: string,n: string,r: number){e.strokeStyle=n,e.lineWidth=r,e.lineCap=`round`,e.lineJoin=`round`,e.stroke(new Path2D(t))}function circle(e: CanvasRenderingContext2D,t: number,n: number,r: number,i: string){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function drawChicken(e: CanvasRenderingContext2D){fillPath(e,`M-70 0Q-33-9 22-10Q60-12 79-4Q83-1 73 4Q24 17-38 10Q-61 8-70 0Z`,K.sun),strokePath(e,`M-65 3Q-36 13 14 10Q61 8 75 0`,K.ink,2),strokePath(e,`M-48 3Q11 6 55-4`,K.foam,2),strokePath(e,`M-17-38L-27-12L-23-5L-9-5M20-38L26-15L36-8L48-10`,K.ink,7),strokePath(e,`M-17-38L-27-12L-23-5L-9-5M20-38L26-15L36-8L48-10`,K.gold,4),fillPath(e,`M-23-38Q-47-39-62-60Q-48-59-51-74Q-35-68-27-73Q-23-63-9-61Z`,K.ink),fillPath(e,`M-21-44Q-43-47-54-59Q-42-56-44-66Q-33-61-30-65Q-26-57-13-54Z`,K.mint),fillPath(e,`M-5-66Q-30-61-45-72Q-50-81-57-84Q-60-76-55-69Q-72-82-68-70Q-60-57-41-54L-16-54Z`,K.foam),fillPath(e,`M26-104Q24-118 37-126Q46-131 46-120Q55-129 61-120Q64-115 56-110Q63-114 66-108Q64-100 50-100Z`,K.sun),fillPath(e,`M-21-64Q-3-77 8-80Q19-83 17-98Q20-115 39-115Q61-115 66-95Q68-78 54-70Q49-65 42-66Q36-42 22-36Q9-29-14-36Q-33-40-32-52Q-31-59-21-64Z`,K.feather),fillPath(e,`M-30-48Q-16-39 3-44Q28-48 38-66Q37-40 20-35Q-11-26-28-40Z`,`#dcba86`),fillPath(e,`M-18-56Q-1-64 11-66Q19-59 21-52Q12-42-8-41Q-13-47-18-56Z`,K.deep),strokePath(e,`M-11-51Q-1-53 11-57M-7-46L14-52`,K.mint,2),fillPath(e,`M12-64Q29-58 48-63Q62-68 69-76Q70-86 76-83Q78-79 76-73Q87-82 89-77Q86-69 76-65Q64-53 46-48Q33-46 19-51Z`,K.foam),strokePath(e,`M23-53Q42-46 57-54`,`#bd9d73`,1.5),fillPath(e,`M60-98Q73-99 83-91L66-87L59-90Z`,K.gold),strokePath(e,`M65-90Q73-90 81-91`,K.ink,1.4),fillPath(e,`M62-87Q68-84 62-76Q55-75 56-83Z`,K.sun),strokePath(e,`M46-99Q51-102 57-98M48-91Q53-88 57-92`,K.ink,2),circle(e,51,-91,1.45,K.ink)}

const day = { ...K, sky: "#ffdfaf", ripple: "#72b1a0", horizon: "#66a8a0" };
const nightSea = {
  ...K, sky: "#103046", sea: "#2b7794", deep: "#205370", ink: "#0c283b",
  foam: "#e8f8ff", mint: "#91d7e9", ripple: "#569bb0", horizon: "#29617d",
};

function drawReflections(ctx: CanvasRenderingContext2D, phase: number, moonX: number) {
  // The water moves under the moon. Keep its reflection centered in sky coordinates.
  ctx.save();
  ctx.translate(moonX - 25 * Math.sin(phase), 0);
  for (let j = 0; j < 11; j++) {
    const x = Math.sin(phase * 2 + j * 7) * (11 + j);
    const half = 11 + 12 * (1 + Math.sin(phase + j * 3.8));
    const y = 203 + 6 * j + Math.cos(phase + j);
    ctx.globalAlpha = (.82 - j * .055) * (.8 + .2 * Math.sin(phase * 2 + j));
    strokePath(ctx, `M${x - half} ${y}h${2 * half}m9 0h8`, j % 3 ? "#b5edff" : "#fff7db", 2);
  }
  ctx.restore();
}

export function drawSurf(e: CanvasRenderingContext2D, t: number, n: number, r: number, night: boolean) {
  if (t <= 0 || n <= 0) return;
  const i = r * Math.PI * 2, a = Math.sin(i), o = t * 330 / n;
  const s = o >= 1120 ? (1120 - o) / 2 : Math.min(1120 - o, Math.max(0, 615 - o / 2));
  const water = night ? nightSea : day;
  const moonX = Math.min(902, s + o - 50);
  e.fillStyle = water.sky;
  e.fillRect(0, 0, t, n);
  e.save();
  e.scale(n / 330, n / 330);
  e.translate(-s, 0);
  if (night) {
    e.save();
    e.translate(moonX, 63);
    const halo = e.createRadialGradient(0, 0, 30, 0, 0, 146);
    halo.addColorStop(0, "#99dff680");
    halo.addColorStop(1, "#99dff600");
    e.fillStyle = halo;
    e.fillRect(-146, -146, 292, 292);
    circle(e, 0, 0, 37, "#d5edee");
    circle(e, -3, -3, 33, "#fff6d8");
    circle(e, -19, -11, 6, "#e9dcbd");
    circle(e, 8, 18, 4, "#e9dcbd");
    e.restore();
    for (let star = 0; star < 31; star++) {
      const x = (star * 167 + 45) % 1111;
      if (Math.abs(x - moonX) > 40) circle(e, x, 13 + (star * 53) % 135, star % 5 ? .9 : 1.8, "#a7dde8");
    }
  } else {
    circle(e, 761, 93, 47, K.sun);
    strokePath(e, "M720 115H802M728 124H794M739 133H783", water.sky, 2);
    strokePath(e, "M364 67Q372 61 379 67Q388 61 395 67M875 53Q882 47 888 53Q895 48 901 53", K.ink, 1.6);
  }
  strokePath(e, "M168 93H281M210 104H322M860 105H942M909 116H972M807 151H864", water.ripple, 1.5);
  fillPath(e, "M-150 187Q-35 154 131 178T387 169T674 182T943 171T1280 182V350H-150Z", water.horizon);
  strokePath(e, "M-40 191Q122 174 250 198M778 187Q928 160 1080 185", water.ripple, 2);
  e.save();
  e.translate(25*a,6*Math.cos(i));
  fillPath(e,`M-180 268C-15 260 185 274 287 218C369 174 378 122 446 115C498 110 531 129 550 153C516 136 479 143 477 168C474 196 530 225 589 221Q659 217 739 202C871 176 975 190 1290 222V360H-180Z`,water.sea);
  fillPath(e,`M-180 285C34 275 192 289 321 217C392 176 402 129 455 126C489 123 507 134 513 140C485 140 463 152 464 174C465 208 517 229 581 231Q649 231 765 208C900 185 1085 223 1290 241V360H-180Z`,water.deep);
  strokePath(e,`M295 218C374 174 384 126 450 120Q503 113 547 151Q493 126 478 155`,water.foam,5);
  strokePath(e,`M333 217C391 180 393 145 436 136M474 170Q470 199 523 214M542 221Q599 232 669 214M752 205Q849 184 936 198`,water.mint,2.6);
  strokePath(e,`M85 274Q224 281 319 233M367 220Q416 187 431 158M487 218Q545 245 603 239M746 235Q833 213 935 222`,water.ripple,1.7);
  if (night) drawReflections(e, i, moonX);
  for(let[t,[n,r,a]]of[[491,106,3.1],[511,112,1.9],[538,121,2.7],[557,136,1.7],[565,146,3],[574,157,1.3],[533,112,1.4]].entries())circle(e,n+5*Math.sin(i+t),r+2*Math.cos(i+t),a,t%2?water.mint:water.foam);
  let c=24*Math.sin(i+.65),l=655+c,u=213-c*.17+2*Math.sin(i*2);
  e.save();
  e.translate(l,u);
  e.rotate((-7+5*Math.sin(i+.8))*Math.PI/180);
  strokePath(e,`M-133 7Q-110 2-75 4M-106 12Q-90 10-65 10`,water.foam,1.8);
  drawChicken(e);
  e.restore();
  e.restore();
  e.save();
  e.translate(-16*a,4*a);
  fillPath(e,`M-160 308Q41 272 237 299T627 289T1010 286T1300 281V350H-160Z`,water.ink);
  strokePath(e,`M-100 296Q37 277 182 291M310 303Q418 304 488 293M623 289Q776 261 916 281M998 287Q1112 298 1250 280`,water.ripple,2);
  e.restore();
  e.restore();
}
