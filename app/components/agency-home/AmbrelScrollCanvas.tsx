"use client";

import React, { useEffect, useRef, useState } from 'react';

const MAP_S = [0, 2.5, 3.0, 10.5, 11.1, 18.0];
const MAP_T = [3.2, 5.7, 7.0, 14.5, 15.7, 22.6];
const END = MAP_S[MAP_S.length - 1];
const CAMZ = 6;
const FOV = (30 * Math.PI) / 180;
const HH = CAMZ * Math.tan(FOV / 2);
const SEG = 96;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (s: number, a: number, b: number) => clamp((s - a) / (b - a));
const eo = (t: number) => 1 - Math.pow(1 - t, 3);

function track(keys: [number, number][]): (x: number) => number {
  const n = keys.length;
  const xs = keys.map((k) => k[0]);
  const ys = keys.map((k) => k[1]);
  const d: number[] = [];
  const m: number[] = new Array<number>(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const h = a * a + b * b;
    if (h > 9) {
      const t = 3 / Math.sqrt(h);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  m[0] = 0;
  m[n - 1] = 0;
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

function storyToTau(s: number): number {
  for (let i = 0; i < MAP_S.length - 1; i++) {
    if (s <= MAP_S[i + 1]) {
      return lerp(MAP_T[i], MAP_T[i + 1], (s - MAP_S[i]) / (MAP_S[i + 1] - MAP_S[i]));
    }
  }
  return MAP_T[MAP_T.length - 1];
}

const M4 = {
  persp(f: number, a: number, n: number, fa: number): number[] {
    const t = 1 / Math.tan(f / 2);
    return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, (2 * fa * n) / (n - fa), 0];
  },
  mul(a: number[], b: number[]): number[] {
    const o = new Array<number>(16).fill(0);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        let sum = 0;
        for (let k = 0; k < 4; k++) sum += a[k * 4 + r] * b[c * 4 + k];
        o[c * 4 + r] = sum;
      }
    }
    return o;
  },
  tr(x: number, y: number, z: number): number[] {
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  },
  rx(a: number): number[] {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  },
  ry(a: number): number[] {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  },
  rz(a: number): number[] {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  },
  sc(k: number): number[] {
    return [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1];
  },
  chain(...ms: number[][]): number[] {
    return ms.reduce((acc, m) => M4.mul(acc, m));
  },
};

const TR = {
  aGrow: track([
    [0.2, 0],
    [0.4, 0.26],
    [0.6, 0.43],
    [1.0, 0.72],
    [1.5, 0.9],
    [2.1, 1],
  ]),
  aCut: track([
    [3.2, 0.47],
    [3.6, 0.48],
    [4.6, 0.53],
    [7.0, 0.55],
    [8.6, 0.47],
    [9.2, 0.48],
    [9.6, 0.55],
  ]),
  aBeyond: track([
    [3.2, 0.3],
    [3.45, 0.06],
    [3.7, 0],
  ]),
  aDolly: track([
    [3.2, 0],
    [3.6, 0.5],
    [4.0, 2.4],
    [4.4, 3.2],
    [5.4, 3.5],
  ]),
  aYaw: track([
    [3.2, 0],
    [4.6, 0.18],
    [8.6, 0.3],
  ]),
  aShift: track([
    [9.2, 0],
    [9.6, 0.03],
    [10.2, 0.08],
    [11.5, 0.35],
  ]),
  aAlpha: track([
    [10.2, 1],
    [11.6, 0],
  ]),
  w2X: track([
    [8.5, 0.38],
    [9.1, 0.49],
    [9.25, 0.52],
    [9.8, 0.58],
    [10.5, 0.62],
    [11.5, 0.7],
  ]),
  nX: track([
    [4.6, 0.545],
    [5.3, 0.565],
    [7.0, 0.6],
    [7.4, 0.65],
    [7.8, 0.73],
    [8.2, 0.79],
    [8.6, 0.86],
    [8.9, 0.92],
    [9.2, 0.98],
    [9.6, 1.08],
  ]),
  nY: track([
    [4.6, 0.49],
    [8.2, 0.5],
    [8.6, 0.42],
    [8.9, 0.33],
    [9.2, 0.25],
    [9.6, 0.18],
  ]),
  bTip: track([
    [4.15, 0],
    [4.4, 0.6],
    [4.6, 1],
  ]),
  bRev: track([
    [4.6, 0],
    [4.7, 0.2],
    [4.85, 0.38],
    [5.0, 0.52],
    [5.2, 0.68],
    [5.5, 0.86],
    [5.9, 1],
  ]),
  bLen: track([
    [4.6, 1.3],
    [7.0, 1.3],
    [7.8, 1.12],
    [8.2, 1.15],
    [9.2, 1.3],
  ]),
  bSpr: track([
    [4.6, 1.0],
    [7.0, 1.1],
    [7.8, 1.8],
    [8.2, 2.2],
    [9.2, 2.2],
  ]),
  bDroop: track([
    [4.6, 2.2],
    [7.0, 2.0],
    [7.6, 0.9],
    [8.2, 0.2],
    [9.2, 0.1],
  ]),
  bAlpha: track([
    [9.2, 1],
    [10.5, 0.6],
    [11.6, 0],
  ]),
  cRev: track([
    [9.0, 0],
    [9.3, 0.2],
    [9.6, 0.45],
    [10.0, 0.8],
    [10.4, 1],
  ]),
  cHorn: track([
    [13.0, 1],
    [13.7, 0],
  ]),
  cRb: track([
    [9.0, 0.04],
    [9.6, 0.16],
    [10.0, 0.38],
    [11.0, 0.4],
    [11.6, 0.25],
    [12.0, 0.1],
    [13.1, 0.09],
  ]),
  cAx: track([
    [9.0, 0.52],
    [9.8, 0.58],
    [10.5, 0.62],
    [11.0, 0.66],
    [12.0, 0.5],
  ]),
  cAy: track([
    [9.0, 0.5],
    [11.0, 0.5],
    [12.0, 0.5],
    [15.7, 0.47],
    [16.0, 0.5],
  ]),
  cOff: track([
    [9.0, 1],
    [11.0, 1],
    [12.0, 0],
  ]),
  cRoll: track([
    [9.0, 0],
    [10.0, -0.04],
    [11.5, -0.17],
    [12.0, -0.35],
    [12.4, -0.52],
    [12.8, -0.7],
    [13.1, -1.15],
    [13.4, -1.8],
    [13.7, -2.62],
    [14.0, -3.1],
    [14.5, -3.1416],
    [15.7, -3.1416],
    [16.0, -3.33],
  ]),
  cYaw: track([
    [9.0, 0.2],
    [11.0, 0.5],
    [12.0, 0.3],
    [13.4, 0.45],
    [14.0, 0.12],
    [15.7, 0.1],
    [16.0, 0.2],
  ]),
  cR: track([
    [9.0, 0.3],
    [13.0, 0.3],
    [13.4, 0.62],
    [13.7, 1.0],
    [14.0, 1.2],
    [14.5, 1.35],
    [15.7, 1.35],
    [16.0, 0.03],
  ]),
  cD: track([
    [9.0, 0.3],
    [13.0, 0.6],
    [13.7, 2.4],
    [14.0, 2.75],
    [16.0, 2.75],
  ]),
  cW: track([
    [9.0, 0.9],
    [11.0, 1.2],
    [12.0, 1.0],
    [13.1, 1.0],
    [13.7, 2.4],
    [14.0, 3.6],
    [15.7, 3.6],
    [16.0, 2.0],
    [16.4, 3.4],
  ]),
  cSq: track([
    [16.0, 0],
    [16.4, 1],
  ]),
  cSqS: track([
    [16.0, 0.7],
    [16.4, 0.82],
    [16.8, 0.98],
    [17.2, 1.08],
    [17.6, 1.22],
    [18.0, 1.5],
    [18.4, 1.9],
  ]),
  cSqZ: track([
    [16.4, 0],
    [16.8, 0.6],
    [17.2, 0.9],
    [17.6, 1.4],
    [18.0, 3.0],
    [18.4, 4.4],
  ]),
  cSqX: track([
    [17.4, 0],
    [18.0, 0.6],
    [18.4, 0.7],
  ]),
  cSqY: track([
    [17.3, 0],
    [17.6, 0.04],
    [18.0, -0.12],
    [18.4, 0.2],
  ]),
  cSqRx: track([
    [16.0, 0],
    [16.8, 0.25],
    [17.6, 0.38],
    [18.0, 0.75],
    [18.4, 0.9],
  ]),
  cAlpha: track([
    [8.95, 0],
    [9.0, 1],
    [18.2, 1],
    [18.6, 0],
  ]),
  dAlpha: track([
    [18.55, 0],
    [18.8, 1],
  ]),
  dR0: track([
    [18.6, 0.03],
    [18.8, 0.04],
    [19.2, 0.09],
    [19.6, 0.16],
    [20.2, 0.32],
  ]),
  dR1: track([
    [18.6, 0.05],
    [18.8, 0.09],
    [19.2, 0.19],
    [19.6, 0.45],
    [20.2, 0.95],
  ]),
  dY: track([
    [18.6, 0.5],
    [19.2, 0.5],
    [19.6, 0.47],
    [20.2, 0.44],
  ]),
  dTilt: track([
    [18.6, 0.8],
    [19.6, 0.75],
    [20.2, 0.5],
  ]),
};

const STRAND_GLSL = `
uniform mat4 uVP, uM; uniform int uMode; uniform vec4 uP0,uP1,uP2; uniform float uRev, uTime;
#define PI 3.14159265
const vec3 KQ[16]=vec3[16](
  vec3(-3.802,-1.325,0.000),vec3(-1.807,-0.553,0.212),vec3(-1.193,-0.287,0.113),vec3(-0.836,-0.349,-0.151),
  vec3(-0.457,-0.690,-0.194),vec3(-0.100,-0.182,0.047),vec3(0.425,0.433,0.220),vec3(0.879,0.944,0.070),
  vec3(1.303,0.811,-0.182),vec3(1.404,0.223,-0.168),vec3(1.129,-0.416,0.092),vec3(0.542,-0.785,0.217),
  vec3(-0.033,-0.823,0.024),vec3(0.255,-0.618,-0.204),vec3(1.272,-0.402,-0.133),vec3(4.098,0.167,0.133)
);
vec3 squig(float u){
  float t=clamp(u,0.,1.)*15.; int i=int(min(floor(t),14.)); float f=t-float(i);
  vec3 p0=KQ[max(i-1,0)], p1=KQ[i], p2=KQ[i+1], p3=KQ[min(i+2,15)];
  return 0.5*((2.*p1)+(-p0+p2)*f+(2.*p0-5.*p1+4.*p2-p3)*f*f+(-p0+3.*p1-3.*p2+p3)*f*f*f);
}
vec3 SP(float u, vec4 s1, vec4 s2){
  float phi=s2.z*2.*PI;
  if(uMode==0){
    float L=uP0.x, spr=uP0.y, droop=uP0.z, zs=uP0.w;
    float stem0=uP1.z, kb=uP2.x>0.?uP2.x:1.;
    float lf=stem0+(1.-stem0)*mix(0.5,1.0,s2.x);
    float S=min(u*lf, uRev);
    float stem=uP1.z;
    float th0=s1.x*spr;
    float s0=uP1.x*kb*mix(0.7,1.35,fract(s2.y*3.1));
    float wav=uP1.y*(0.4+abs(s1.x));
    vec2 p=vec2(0.); float ds=S/20.;
    for(int i=0;i<20;i++){
      float s=(float(i)+0.5)*ds; float sb=max(s-stem,0.);
      float sn=sb/kb; float fr=mix(1.6,3.6,fract(s2.w*1.71))*(1.+uP2.y); float sp=0.35+0.55*fract(s2.x*9.13);
      float th=th0*mix(1.-exp(-sb/s0),1.-exp(-pow(sb/s0,2.)),uP1.w)
        + uP1.w*(1.-uP2.z)*th0*0.55*fract(s1.w*5.3+0.2)*sn
        + (wav+uP1.w*mix(0.06,0.2,fract(s2.y*7.1)))*sin(sn*fr+s2.w-uTime*sp*1.4)*smoothstep(0.,0.35,sn)
        - droop/kb*sb*(0.6+0.8*s2.y)*smoothstep(0.,0.1*kb,sb);
      if(droop>0.) th=max(th,-1.62);
      p+=vec2(cos(th),sin(th))*ds;
    }
    p*=L;
    float az=(s2.z-0.5)*1.4;
    vec3 q=vec3(p.x, p.y*cos(az), p.y*sin(az)*zs);
    q.z+=step(0.965,s1.y)*1.7*smoothstep(0.,0.3,S);
    return q;
  } else if(uMode==1){
    float X=uP0.x, R=uP0.y*(1.+uP0.w*(s2.x-0.5)), D=uP0.z;
    float ph=mix((floor(s2.z*72.)+0.5)/72.*2.*PI, phi, uP2.x);
    vec3 A=vec3(-X, R*cos(ph), R*sin(ph));
    vec3 B=vec3( X, R*cos(ph+D), R*sin(ph+D));
    vec3 p=mix(A,B,u);
    float w=1.-u, st=uP2.y;
    float t=clamp((w-st)/(1.-st),0.,1.);
    float rr=uP2.z*pow(t,1.15)*sqrt(s1.x)*(0.7+0.5*s2.x);
    float ah=phi+0.5*t;
    vec3 h=vec3(mix(X,-X,w), rr*cos(ah)+uP2.w*t*t*(s2.x-0.3), rr*sin(ah)*0.45);
    p=mix(p,h,uP2.x);
    vec3 q=squig(u)*vec3(-1.,-1.,1.)*uP1.w + vec3(0., uP1.y*cos(phi), uP1.y*sin(phi));
    return mix(p,q,uP1.x);
  } else {
    float r0=uP0.x, r1=uP0.y*(0.86+0.24*s2.x);
    float r=mix(r0,r1,u);
    float a=phi+uP0.w*u*s1.x;
    return vec3(cos(a)*r, sin(a)*r, -uP0.z*(r-r0));
  }
}`;

const VS_STRAND = `#version 300 es
precision highp float;
in vec2 aB; in vec4 aS1; in vec4 aS2;
${STRAND_GLSL}
uniform vec2 uRes; uniform float uDpr, uFill, uAlpha, uWidth, uFocus, uDof, uRevFrom;
uniform vec4 uCut;
uniform vec3 uHi,uMid,uDeep;
out vec3 vCol; out float vA; out float vX; out float vCore;
vec2 scr(vec4 c){ return c.xy/c.w*0.5*uRes; }
void main(){
  float u=aB.x; float e=0.006;
  vec4 c0=uVP*uM*vec4(SP(u,aS1,aS2),1.);
  vec4 ca=uVP*uM*vec4(SP(max(u-e,0.),aS1,aS2),1.);
  vec4 cb=uVP*uM*vec4(SP(min(u+e,1.),aS1,aS2),1.);
  if(c0.w<0.08){ gl_Position=vec4(2.,2.,2.,1.); vA=0.; return; }
  vec2 s0=scr(c0), sa=scr(ca), sb=scr(cb);
  vec2 dir=sb-sa; dir=length(dir)>1e-4?normalize(dir):vec2(1.,0.);
  vec2 n=vec2(-dir.y,dir.x);
  float persp=${CAMZ.toFixed(1)}/c0.w;
  float base=uWidth*uDpr*persp*(0.55+0.9*aS1.y);
  float coc=abs(c0.w-uFocus)*uDof*uDpr;
  float wpx=base+coc;
  vec2 sp=s0+n*aB.y*(wpx*0.5+uDpr*0.9);
  gl_Position=vec4(sp/(0.5*uRes)*c0.w, c0.z, c0.w);
  float vis=uAlpha*step(aS1.w,uFill);
  if(uMode==0){
    float kb=uP2.x>0.?uP2.x:1.;
    float lfv=uP1.z+(1.-uP1.z)*mix(0.5,1.0,aS2.x), S=u*lfv;
    vis*=1.-smoothstep(uRev-0.06*kb,uRev+0.0001,S);
    float ub=clamp((S-uP1.z)/(1.-uP1.z),0.,1.);
    vis*=1.-smoothstep(0.55,1.0,ub)*0.9;
    vis*= uP1.z>0. ? mix(0.012,1.,smoothstep(uP1.z,uP1.z+0.3*kb,S)) : mix(0.1,1.,smoothstep(0.,0.35,S));
  } else {
    float along = uRevFrom>0.5 ? 1.-u : u;
    vis*=1.-smoothstep(uRev-0.04,uRev,along);
    if(uMode==1){ float w=1.-u; vis*=mix(1.,mix(0.02,1.,smoothstep(uP2.y,uP2.y+0.05,w)),uP2.x); }
  }
  vis*=clamp(base/wpx,0.,1.)*(0.3+0.9*aS1.z*aS1.z);
  float xs=s0.x/uRes.x+0.5;
  float side = uCut.y>0.5 ? xs-uCut.x : uCut.x-xs;
  float roff=uMode==0?(fract(aS2.w*3.71+aS1.w*1.3)-0.3)*0.035:0.;
  float beyond=1.-smoothstep(-0.022,0.006,side+roff);
  vis*=mix(1.,uCut.z,beyond);
  float edge=exp(-pow(side*uRes.x/(10.*uDpr),2.))*uCut.w;
  vec3 col;
  if(uMode==0){ float m=abs(aS1.x)*0.9+u*0.45; col=mix(uHi,uMid,smoothstep(0.05,0.55,m)); col=mix(col,uDeep,smoothstep(0.55,1.25,m)); }
  else if(uMode==1){
    float m=abs(u-0.5)*2.; col=mix(uHi,uMid,smoothstep(0.,0.6,m));
    col=mix(col, mix(uDeep,uMid*1.1,aS2.w/6.283), smoothstep(0.55,1.,m));
    col=mix(col, mix(uDeep*1.3,uHi,step(0.7,fract(aS1.w*7.7))), 0.35*fract(aS1.w*3.3)*(1.-uP1.x));
    float ph=aS2.z*6.2832; float rim=pow(abs(cos(ph)),2.);
    vec3 tc=mix(mix(uHi,uMid,0.5+0.25*sin(u*5.)), mix(uMid,uDeep*1.3,0.5+0.5*sin(u*7.+1.)), rim);
    col=mix(col,tc,uP1.x); vis*=mix(1.,mix(1.5,0.12,rim),uP1.x);
  } else {
    col=mix(uHi,uMid,smoothstep(0.,0.45,u)); col=mix(col,uDeep,smoothstep(0.4,1.,u)); vis*=mix(1.1,0.7,u)*smoothstep(0.,0.08,u);
  }
  col+=uHi*edge*0.35;
  vCol=col; vA=vis; vX=aB.y; vCore=clamp(base/3.,0.,1.);
}`;

const FS_STRAND = `#version 300 es
precision highp float;
in vec3 vCol; in float vA; in float vX; in float vCore; out vec4 o;
void main(){ float prof=exp(-vX*vX*2.4); float hl=exp(-vX*vX*14.)*vCore*0.6; float a=(prof+hl)*vA; o=vec4(vCol*a,a); }`;

const VS_BEAD = `#version 300 es
precision highp float;
in vec4 aS1; in vec4 aS2; in vec2 aBd;
${STRAND_GLSL}
uniform vec2 uRes; uniform float uDpr, uAlpha; uniform vec4 uCut;
out float vA;
void main(){
  float u=aBd.x;
  if(uMode==0 && uCut.w>0.001 && aBd.y<0.45){
    float wx0=uCut.x-(fract(aS2.w*3.71+aS1.w*1.3)-0.3)*0.035-0.008;
    float up=0., xp=2., uc=-1.;
    for(int i=1;i<=28;i++){ float uu=float(i)/28.; vec4 cc=uVP*uM*vec4(SP(uu,aS1,aS2),1.);
      if(cc.w<0.08){ up=uu; continue; }
      float xx=cc.x/cc.w*0.5+0.5;
      if(xx<wx0 && xp<1.9){ uc=mix(up,uu,clamp((xp-wx0)/max(xp-xx,1e-4),0.,1.)); break; }
      up=uu; xp=xx; }
    if(uc<0.){ gl_Position=vec4(2.,2.,2.,1.); vA=0.; return; }
    vec4 cw=uVP*uM*vec4(SP(uc,aS1,aS2),1.);
    float r1=fract(aS2.w*7.31+aBd.y*3.7), r2=fract(aS2.w*13.7+aBd.x*5.3);
    cw.x+=(r1-0.5)*0.006*2.*cw.w;
    vA=uAlpha*uCut.w*mix(0.7,1.9,r2)*(0.55+0.45*aS1.z);
    float wsz=min(uRes.x,uRes.y*1.6)/(1440.*uDpr);
    gl_PointSize=min((3.0+r2*r2*10.)*(${CAMZ.toFixed(1)}/cw.w)*mix(0.6,1.,clamp(wsz,0.,1.)),13.)*uDpr;
    vA*=mix(0.55,1.,clamp(wsz*1.6,0.,1.));
    if(r1>0.93){ gl_PointSize=min(gl_PointSize*7.,110.*uDpr); vA*=0.16; }
    gl_Position=cw; return;
  }
  vec4 c=uVP*uM*vec4(SP(u,aS1,aS2),1.);
  if(c.w<0.08){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}
  float xs=c.x/c.w*0.5+0.5;
  float side = uCut.y>0.5 ? xs-uCut.x : uCut.x-xs;
  float vis=uAlpha*smoothstep(-0.002,0.01,side);
  float edge=exp(-pow(side*uRes.x/(16.*uDpr),2.));
  vis*=mix(0.35,1.6,edge)*(1.-smoothstep(uRev-0.04,uRev,u))*smoothstep(0.2,0.45,u);
  vA=vis; gl_PointSize=(1.4+aBd.y*2.4)*uDpr*(${CAMZ.toFixed(1)}/c.w);
  gl_Position=c;
}`;

const FS_BEAD = `#version 300 es
precision highp float; in float vA; out vec4 o; uniform vec3 uHi;
void main(){ vec2 d=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(d))*vA; o=vec4(uHi*a*1.8,a); }`;

const VS_BOKEH = `#version 300 es
precision highp float;
in vec4 aP; uniform vec2 uRes; uniform float uTime, uAlpha, uDpr, uShift;
out float vA;
void main(){
  float sp=0.35+aP.w;
  vec2 p=vec2(fract(aP.x - uTime*0.012*sp - uShift*0.05*sp), fract(aP.y + sin(uTime*0.3+aP.w*9.)*0.01 - uShift*0.03*sp));
  vA=uAlpha*(0.3+0.7*aP.w);
  gl_PointSize=(10.+aP.z*aP.z*150.)*uDpr*uRes.y/(900.*uDpr);
  gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);
}`;

const FS_BOKEH = `#version 300 es
precision highp float; in float vA; out vec4 o; uniform vec3 uMid;
void main(){ float d=length(gl_PointCoord-0.5)*2.; float a=(smoothstep(1.,0.55,d)*0.5+smoothstep(1.,0.85,d)*0.2)*vA*0.42; o=vec4(uMid*a,a);}`;

const VS_Q = `#version 300 es
in vec2 aQ; out vec2 vUv; void main(){vUv=aQ*0.5+0.5; gl_Position=vec4(aQ,0.,1.);}`;

const FS_BLUR = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D uT; uniform vec2 uD;
void main(){ vec4 c=texture(uT,vUv)*0.227027;
  c+=(texture(uT,vUv+uD*1.3846)+texture(uT,vUv-uD*1.3846))*0.316216;
  c+=(texture(uT,vUv+uD*3.2308)+texture(uT,vUv-uD*3.2308))*0.070270; o=c; }`;

const FS_COMP = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uS,uB1,uB2; uniform vec3 uBg,uHi; uniform vec4 uGlow, uGlow2; uniform vec2 uRes;
void main(){
  vec3 s=texture(uS,vUv).rgb, b1=texture(uB1,vUv).rgb, b2=texture(uB2,vUv).rgb;
  vec3 c=s+b1*0.26+b2*0.34;
  vec2 px=vec2(vUv.x,1.-vUv.y)*uRes;
  float d=length(px-uGlow.xy)/(uGlow.w*uRes.y+1.);
  c+=uHi*(exp(-d*d)*0.9+exp(-d*d*0.08)*0.08)*uGlow.z;
  float d2=length(px-uGlow2.xy)/(uGlow2.w*uRes.y+1.);
  c+=uHi*(exp(-d2*d2)*0.9+exp(-d2*d2*0.08)*0.08)*uGlow2.z;
  c=vec3(1.)-exp(-c*0.95);
  o=vec4(uBg+c*(1.-uBg),1.);
}`;

interface ProgramBundle {
  program: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null>;
}

interface StrandSet {
  n: number;
  vao: WebGLVertexArrayObject;
  vaoB: WebGLVertexArrayObject | null;
  nb: number;
}

interface FboTarget {
  f: WebGLFramebuffer;
  t: WebGLTexture;
  w: number;
  h: number;
}

interface SceneObj {
  set: StrandSet;
  mode: number;
  M: number[];
  p0: [number, number, number, number];
  p1: [number, number, number, number];
  p2?: [number, number, number, number];
  rev: number;
  revFrom?: number;
  fill: number;
  alpha: number;
  focus?: number;
  cut: [number, number, number, number];
  width: number;
  beads: number;
}

const HEX = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];
const lin = (c: [number, number, number]): [number, number, number] => [
  Math.pow(c[0], 2.0),
  Math.pow(c[1], 2.0),
  Math.pow(c[2], 2.0),
];

const C_HI = lin(HEX('#FFF3C9'));
const C_MID = lin(HEX('#F7C429'));
const C_DEEP = lin(HEX('#B58412'));
const C_BG = HEX('#11100E');

const rndF = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export default function AmbrelScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    // Mobile viewports use the zero-JS CSS/SVG Ambrel backdrop so TBT/INP stay near 0 ms
    if (window.innerWidth <= 768) return;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvasEl.getContext('webgl2', {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return;

    // Skip heavy shader compilation on software renderers (SwiftShader / llvmpipe / headless / Subzero)
    const softwareRe = /swiftshader|llvmpipe|software|mesa offscreen|subzero/i;
    const baseRenderer = String(gl.getParameter(gl.RENDERER) || '');
    if (softwareRe.test(baseRenderer)) return;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
      if (softwareRe.test(renderer)) return;
    }

    const hasFloat = gl ? Boolean(gl.getExtension('EXT_color_buffer_float')) : false;
    const isMobile = () => window.innerWidth <= 768;
    let dpr = 1;
    let width = 1;
    let height = 1;
    let hw = HH;

    const programs: ProgramBundle[] = [];
    const createdBuffers: WebGLBuffer[] = [];
    const createdVaos: WebGLVertexArrayObject[] = [];
    const createdFbos: FboTarget[] = [];

    const compileShader = (type: number, src: string): WebGLShader | null => {
      if (!gl) return null;
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const createProgram = (vsSrc: string, fsSrc: string): ProgramBundle | null => {
      if (!gl) return null;
      const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const p = gl.createProgram();
      if (!p) return null;
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.bindAttribLocation(p, 0, 'aQ');
      gl.linkProgram(p);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        gl.deleteProgram(p);
        return null;
      }
      const u: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(p, i);
        if (info) u[info.name] = gl.getUniformLocation(p, info.name);
      }
      const bundle = { program: p, u };
      programs.push(bundle);
      return bundle;
    };

    const createBuf = (data: Float32Array, loc: number, size: number, div: number) => {
      if (!gl) return;
      const b = gl.createBuffer();
      if (!b) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      createdBuffers.push(b);
      if (loc >= 0) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        if (div) gl.vertexAttribDivisor(loc, div);
      }
    };

    const mkFbo = (w: number, h: number): FboTarget | null => {
      if (!gl) return null;
      const sw = Math.max(1, w);
      const sh = Math.max(1, h);
      const t = gl.createTexture();
      const f = gl.createFramebuffer();
      if (!t || !f) return null;
      const useFloat = Boolean(hasFloat && !isMobile());
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        useFloat ? gl.RGBA16F : gl.RGBA8,
        sw,
        sh,
        0,
        gl.RGBA,
        useFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
        null
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      const target = { f, t, w: sw, h: sh };
      createdFbos.push(target);
      return target;
    };

    const destroyFbos = () => {
      if (!gl) return;
      while (createdFbos.length > 0) {
        const item = createdFbos.pop();
        if (item) {
          gl.deleteFramebuffer(item.f);
          gl.deleteTexture(item.t);
        }
      }
    };

    let pS: ProgramBundle | null = null;
    let pB: ProgramBundle | null = null;
    let pK: ProgramBundle | null = null;
    let pBl: ProgramBundle | null = null;
    let pC: ProgramBundle | null = null;
    let vaoK: WebGLVertexArrayObject | null = null;
    let vaoQ: WebGLVertexArrayObject | null = null;
    let fS: FboTarget | null = null;
    let fA: FboTarget | null = null;
    let fB: FboTarget | null = null;
    let fC: FboTarget | null = null;
    let fD: FboTarget | null = null;
    let FAN_A: StrandSet | null = null;
    let FAN_B: StrandSet | null = null;
    let HYP: StrandSet | null = null;
    let IRIS: StrandSet | null = null;
    const bokehCount = 30;

    const makeSet = (
      n: number,
      seed: number,
      kfn: (r: () => number, rn: () => number) => number,
      nb: number
    ): StrandSet | null => {
      if (!gl || !pS || !pB) return null;
      const rnd = rndF(seed);
      const randn = () => {
        let u = 0;
        let v = 0;
        while (!u) u = rnd();
        while (!v) v = rnd();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v);
      };
      const s1 = new Float32Array(n * 4);
      const s2 = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        s1.set([kfn(rnd, randn), rnd(), rnd(), rnd()], i * 4);
        s2.set([rnd(), 0.8 + rnd() * 0.45, rnd(), rnd() * 6.2832], i * 4);
      }
      const base = new Float32Array((SEG + 1) * 4);
      for (let i = 0; i <= SEG; i++) base.set([i / SEG, -1, i / SEG, 1], i * 4);

      const vao = gl.createVertexArray();
      if (!vao) return null;
      createdVaos.push(vao);
      gl.bindVertexArray(vao);
      createBuf(base, gl.getAttribLocation(pS.program, 'aB'), 2, 0);
      createBuf(s1, gl.getAttribLocation(pS.program, 'aS1'), 4, 1);
      createBuf(s2, gl.getAttribLocation(pS.program, 'aS2'), 4, 1);

      let vaoB: WebGLVertexArrayObject | null = null;
      if (nb > 0) {
        const bead1 = new Float32Array(nb * 4);
        const bead2 = new Float32Array(nb * 4);
        const bd = new Float32Array(nb * 2);
        for (let i = 0; i < nb; i++) {
          const k = Math.floor(rnd() * n);
          bead1.set(s1.subarray(k * 4, k * 4 + 4), i * 4);
          bead2.set(s2.subarray(k * 4, k * 4 + 4), i * 4);
          bd.set([0.15 + 0.85 * Math.pow(rnd(), 0.6), rnd()], i * 2);
        }
        vaoB = gl.createVertexArray();
        if (vaoB) {
          createdVaos.push(vaoB);
          gl.bindVertexArray(vaoB);
          createBuf(bead1, gl.getAttribLocation(pB.program, 'aS1'), 4, 1);
          createBuf(bead2, gl.getAttribLocation(pB.program, 'aS2'), 4, 1);
          createBuf(bd, gl.getAttribLocation(pB.program, 'aBd'), 2, 1);
        }
      }
      gl.bindVertexArray(null);
      return { n, vao, vaoB, nb };
    };

    const initGL = () => {
      if (!gl) return false;
      pS = createProgram(VS_STRAND, FS_STRAND);
      pB = createProgram(VS_BEAD, FS_BEAD);
      pK = createProgram(VS_BOKEH, FS_BOKEH);
      pBl = createProgram(VS_Q, FS_BLUR);
      pC = createProgram(VS_Q, FS_COMP);
      if (!pS || !pB || !pK || !pBl || !pC) return false;

      const heroK = (r: () => number, rn: () => number) => {
        const sg = r() < 0.5 ? -1 : 1;
        let a = Math.pow(r(), 0.55);
        if (r() < 0.55) a = Math.round(a * 7) / 7 + rn() * 0.03;
        return clamp(sg * (0.04 + 0.7 * a), -0.8, 0.8);
      };
      const mobile = isMobile();
      FAN_A = makeSet(mobile ? 165 : 300, 11, heroK, mobile ? 360 : 700);
      FAN_B = makeSet(
        mobile ? 250 : 460,
        23,
        (r) => {
          const sg = r() < 0.5 ? -1 : 1;
          return sg * (0.03 + 0.72 * Math.pow(r(), 0.85));
        },
        mobile ? 140 : 260
      );
      HYP = makeSet(mobile ? 140 : 250, 37, (r) => r(), 0);
      IRIS = makeSet(mobile ? 390 : 720, 51, (_, rn) => rn() * 0.5, 0);

      const kp = new Float32Array(bokehCount * 4);
      const rnd = rndF(77);
      for (let i = 0; i < bokehCount; i++) kp.set([rnd(), rnd(), rnd(), rnd()], i * 4);
      vaoK = gl.createVertexArray();
      if (vaoK) {
        createdVaos.push(vaoK);
        gl.bindVertexArray(vaoK);
        createBuf(kp, gl.getAttribLocation(pK.program, 'aP'), 4, 1);
      }

      vaoQ = gl.createVertexArray();
      if (vaoQ) {
        createdVaos.push(vaoQ);
        gl.bindVertexArray(vaoQ);
        createBuf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 0, 2, 0);
      }
      gl.bindVertexArray(null);
      return true;
    };

    const resize = () => {
      dpr = isMobile() ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(window.innerWidth * dpr));
      height = Math.max(1, Math.round(window.innerHeight * dpr));
      canvasEl.width = width;
      canvasEl.height = height;
      hw = (HH * window.innerWidth) / Math.max(1, window.innerHeight);
      if (!gl || !pS) return;
      destroyFbos();
      fS = mkFbo(width, height);
      fA = mkFbo(width >> 2, height >> 2);
      fB = mkFbo(width >> 2, height >> 2);
      fC = mkFbo(width >> 3, height >> 3);
      fD = mkFbo(width >> 3, height >> 3);
    };

    const wx = (sx: number) => (sx - 0.5) * 2 * hw;
    const wy = (sy: number) => (0.5 - sy) * 2 * HH;
    const isPortrait = () => window.innerWidth / Math.max(1, window.innerHeight) < 1 || window.innerWidth <= 820;

    const fanM = (ox: number, oy: number, ang: number, yaw: number, z: number) =>
      M4.chain(
        M4.tr(wx(ox), wy(oy), z),
        [-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        M4.rz(ang),
        M4.ry(yaw)
      );

    let vp: number[] = M4.mul(M4.persp(FOV, 16 / 9, 0.05, 60), M4.tr(0, 0, -CAMZ));
    let gTime = 0;

    const setCommon = (bundle: ProgramBundle, o: SceneObj) => {
      if (!gl) return;
      gl.uniformMatrix4fv(bundle.u.uVP, false, vp);
      gl.uniformMatrix4fv(bundle.u.uM, false, o.M);
      gl.uniform1i(bundle.u.uMode, o.mode);
      gl.uniform4fv(bundle.u.uP0, o.p0);
      gl.uniform4fv(bundle.u.uP1, o.p1);
      gl.uniform4fv(bundle.u.uP2, o.p2 || [0, 0, 0, 0]);
      gl.uniform1f(bundle.u.uRev, o.rev);
      gl.uniform1f(bundle.u.uTime, gTime);
      gl.uniform2f(bundle.u.uRes, width, height);
      gl.uniform1f(bundle.u.uDpr, dpr);
      gl.uniform4fv(bundle.u.uCut, o.cut);
    };

    const drawObj = (o: SceneObj) => {
      if (!gl || !pS || !pB || o.alpha <= 0.003) return;
      gl.useProgram(pS.program);
      setCommon(pS, o);
      gl.uniform1f(pS.u.uRevFrom, o.revFrom || 0);
      gl.uniform1f(pS.u.uFill, o.fill);
      gl.uniform1f(pS.u.uAlpha, o.alpha);
      gl.uniform1f(pS.u.uWidth, o.width);
      gl.uniform1f(pS.u.uFocus, o.focus || CAMZ);
      gl.uniform1f(pS.u.uDof, o.mode === 1 ? 1.2 : 2.2);
      gl.uniform3fv(pS.u.uHi, C_HI);
      gl.uniform3fv(pS.u.uMid, C_MID);
      gl.uniform3fv(pS.u.uDeep, C_DEEP);
      gl.bindVertexArray(o.set.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, o.set.n);

      if (o.beads > 0.01 && o.set.vaoB) {
        gl.useProgram(pB.program);
        setCommon(pB, o);
        gl.uniform1f(pB.u.uAlpha, o.beads * o.alpha);
        gl.uniform3fv(pB.u.uHi, C_HI);
        gl.bindVertexArray(o.set.vaoB);
        gl.drawArraysInstanced(gl.POINTS, 0, 1, o.set.nb);
      }
    };

    const blurPass = (src: FboTarget, dst: FboTarget, dx: number, dy: number) => {
      if (!gl || !pBl || !vaoQ) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.useProgram(pBl.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.t);
      gl.uniform1i(pBl.u.uT, 0);
      gl.uniform2f(pBl.u.uD, dx / src.w, dy / src.h);
      gl.bindVertexArray(vaoQ);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const buildScene = (tau: number, introT: number) => {
      const P = isPortrait();
      const objs: SceneObj[] = [];
      const grow = rm ? 1 : TR.aGrow(introT);
      const fill = rm ? 1 : lerp(0.3, 1, eo(clamp((introT - 0.3) / 1.7)));
      const settle = rm ? 1 : seg(introT, 1.9, 3.0);
      let glow: [number, number, number, number] = [0, 0, 0, 0.02];
      let glow2: [number, number, number, number] = [0, 0, 0, 0.02];

      if (FAN_A && tau < 11.6) {
        const beyond = tau <= 3.2 ? lerp(1, 0.3, settle) : TR.aBeyond(tau);
        const sh = TR.aShift(tau);
        const cutX = (tau <= 3.2 ? 0.47 : TR.aCut(tau)) + sh;
        const oy = (P ? 0.36 : 0.55) + 0.25 * seg(tau, 3.4, 4.4) * (1 - seg(tau, 7.0, 8.4));
        objs.push({
          set: FAN_A,
          mode: 0,
          M: fanM(1.0 + sh, oy, 0, TR.aYaw(tau), TR.aDolly(tau)),
          p0: [
            2.1 * hw * (P ? 1.5 : 1),
            (P ? 2.0 : 2.05) * lerp(1, 0.38, seg(tau, 7.0, 8.4)),
            0.35 * seg(tau, 3.4, 4.4) * (1 - seg(tau, 7.0, 8.4)),
            0.45,
          ],
          p1: [0.3, 0.012 + 0.22 * seg(tau, 3.4, 4.4) - 0.17 * seg(tau, 7.0, 8.4), 0, 1],
          p2: [0, 2.2 * seg(tau, 3.4, 4.4) - 1.6 * seg(tau, 7.0, 8.4), 0, 0],
          rev: grow,
          fill: fill * lerp(1, 0.3, seg(tau, 7.0, 8.0)),
          alpha:
            TR.aAlpha(tau) *
            lerp(1, 0.8, seg(tau, 3.4, 4.2)) *
            lerp(1, 0.75, seg(tau, 7.0, 8.0)),
          focus: CAMZ - TR.aDolly(tau) * 0.9,
          cut: [cutX, 1, beyond, tau > 3.2 ? seg(tau, 3.2, 3.4) * (1 - seg(tau, 7.2, 8.2)) : settle * 0.6],
          width: 2.1,
          beads: tau > 3.2 ? 0.9 : settle * 0.6,
        });
      }

      if (FAN_B && tau > 4.1 && tau < 11.7) {
        const L = TR.bLen(tau) * hw * (P ? 1.5 : 1);
        const nx = TR.nX(tau);
        const ny = P ? lerp(0.42, TR.nY(tau), seg(tau, 8.2, 9.2)) : TR.nY(tau);
        const ox = Math.max(1.06, nx + 0.03);
        const stemW = (ox - nx) * 2 * hw;
        const Lt = L + stemW;
        const st = stemW / Lt;
        objs.push({
          set: FAN_B,
          mode: 0,
          M: fanM(ox, ny, 0, 0.15 * seg(tau, 5.2, 7.0), 0),
          p0: [Lt, TR.bSpr(tau) * (P ? 0.85 : 1), TR.bDroop(tau), 0.55],
          p1: [0.3, 0.03, st, 1],
          p2: [L / Lt, 0, 0.85 * seg(tau, 7.2, 8.2), 0],
          rev: st * TR.bTip(tau) + (1 - st) * TR.bRev(tau),
          fill: lerp(0.55, 0.9, seg(tau, 7.0, 8.2)),
          alpha: TR.bAlpha(tau) * lerp(0.75, 0.8, seg(tau, 7.0, 8.0)),
          cut:
            tau > 8.45
              ? [TR.w2X(tau), 1, 1 - seg(tau, 8.5, 9.05), seg(tau, 8.55, 9.0) * (1 - seg(tau, 10.4, 11.2))]
              : [-1, 1, 1, 0],
          width: lerp(2.8, 1.9, seg(tau, 7.0, 8.2)),
          beads: tau > 8.45 ? 0.9 : 0.6,
          focus: CAMZ + 2.8 * (1 - seg(tau, 7.0, 8.0)),
        });
        glow = [(nx + 0.06) * width, ny * height, 0.5 * seg(TR.bTip(tau), 0.85, 1) * TR.bAlpha(tau), 0.012];
      }

      if (HYP && tau >= 9.0 && tau < 18.6) {
        const X = 2 * hw * (tau > 13.4 ? lerp(0.62, 0.56, seg(tau, 13.4, 14.0)) : 0.62) * (P ? 1.3 : 1);
        const roll = TR.cRoll(tau);
        const off = TR.cOff(tau) * X;
        const axs = TR.cAx(tau);
        const ays = P && tau > 12 ? 0.44 : TR.cAy(tau);
        const ax = wx(axs);
        const ay = wy(ays);
        const sq = TR.cSq(tau);
        const horn = TR.cHorn(tau);
        const stem = 0.12;
        let mx = M4.chain(M4.tr(ax, ay, 0), M4.rz(roll), M4.tr(-off, 0, 0), M4.ry(TR.cYaw(tau)));
        if (sq > 0) {
          const scVal = TR.cSqS(tau) * (P ? 0.75 : 1);
          mx = M4.chain(
            M4.tr(lerp(ax, 0, sq) + TR.cSqX(tau), lerp(ay, 0, sq) + TR.cSqY(tau), TR.cSqZ(tau)),
            M4.rz(lerp(roll, -0.25 - Math.PI, sq)),
            M4.rx(TR.cSqRx(tau)),
            M4.sc(lerp(1, scVal, sq))
          );
        }
        const reff = lerp(TR.cR(tau), TR.cRb(tau), horn);
        objs.push({
          set: HYP,
          mode: 1,
          M: mx,
          p0: [
            X * (sq > 0 ? lerp(1, 1 / Math.max(TR.cSqS(tau), 1), sq) : 1),
            TR.cR(tau) * (P ? 0.75 : 1),
            TR.cD(tau),
            0.3 * horn,
          ],
          p1: [sq, lerp(0.045, 0.05, sq), 0, 1],
          p2: [horn, stem, TR.cRb(tau) * (P ? 0.75 : 1), 0.06],
          rev: TR.cRev(tau),
          revFrom: 1,
          fill: 1,
          alpha:
            TR.cAlpha(tau) *
            (reff < 0.5 ? lerp(0.25, 0.85, clamp(reff / 0.45)) : lerp(0.85, 0.45, clamp((reff - 0.5) / 0.8))) *
            lerp(lerp(0.42, 1, horn), 0.3, sq),
          cut: [-1, 1, 1, 0],
          width: TR.cW(tau) * lerp(lerp(3.8, 0.8, horn), 1.9, sq),
          beads: 0,
          focus: CAMZ + 9 * seg(tau, 12.7, 13.2) * (1 - seg(tau, 13.5, 13.9)),
        });
        if (tau < 12) {
          const nxs = axs - (stem * 2 * X) / (2 * hw);
          glow2 = [nxs * width, ays * height, 0.5 * seg(TR.cRev(tau), 0.08, 0.16) * (1 - seg(tau, 10.6, 11.6)), 0.012];
        }
      }

      if (IRIS && tau >= 18.5) {
        const r1 = TR.dR1(tau) * (P ? 0.62 : 1);
        objs.push({
          set: IRIS,
          mode: 2,
          M: M4.chain(
            M4.tr(0, wy(P ? lerp(0.5, 0.34, seg(tau, 19.2, 20.2)) : TR.dY(tau)), 0),
            M4.rx(TR.dTilt(tau))
          ),
          p0: [TR.dR0(tau) * (P ? 0.62 : 1), r1, 0.25, 0.4],
          p1: [0, 0, 0, 0],
          rev: 1,
          fill: lerp(0.45, 1, seg(tau, 19.2, 20.2)),
          alpha: TR.dAlpha(tau),
          cut: [-1, 1, 1, 0],
          width: 1.6,
          beads: 0,
        });
      }

      return {
        objs,
        glow,
        glow2,
        bokeh: (rm ? 1 : seg(introT, 0.9, 1.8)) * (1 - seg(tau, 3.3, 4.6)),
      };
    };

    const renderGL = (tau: number, introT: number, timeSec: number, story: number) => {
      if (!gl || !pS || !pK || !pC || !fS || !fA || !fB || !fC || !fD || !vaoK || !vaoQ) return;
      gTime = timeSec;
      vp = M4.mul(M4.persp(FOV, width / Math.max(1, height), 0.05, 60), M4.tr(0, 0, -CAMZ));
      const st = buildScene(tau, introT);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fS.f);
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      st.objs.forEach(drawObj);

      if (st.bokeh > 0.01) {
        gl.useProgram(pK.program);
        gl.uniform2f(pK.u.uRes, width, height);
        gl.uniform1f(pK.u.uTime, timeSec);
        gl.uniform1f(pK.u.uAlpha, st.bokeh);
        gl.uniform1f(pK.u.uDpr, dpr);
        gl.uniform1f(pK.u.uShift, story);
        gl.uniform3fv(pK.u.uMid, C_MID);
        gl.bindVertexArray(vaoK);
        gl.drawArraysInstanced(gl.POINTS, 0, 1, bokehCount);
      }

      gl.disable(gl.BLEND);
      blurPass(fS, fA, 1, 0);
      blurPass(fA, fB, 0, 1);
      blurPass(fB, fA, 2, 0);
      blurPass(fA, fB, 0, 2);
      blurPass(fB, fC, 1, 0);
      blurPass(fC, fD, 0, 1);
      blurPass(fD, fC, 2, 0);
      blurPass(fC, fD, 0, 2);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width, height);
      gl.useProgram(pC.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fS.t);
      gl.uniform1i(pC.u.uS, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fB.t);
      gl.uniform1i(pC.u.uB1, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, fD.t);
      gl.uniform1i(pC.u.uB2, 2);
      gl.uniform3fv(pC.u.uBg, C_BG);
      gl.uniform3fv(pC.u.uHi, C_HI);
      gl.uniform4f(pC.u.uGlow, st.glow[0], st.glow[1], st.glow[2], st.glow[3]);
      gl.uniform4f(pC.u.uGlow2, st.glow2[0], st.glow2[1], st.glow2[2], st.glow2[3]);
      gl.uniform2f(pC.u.uRes, width, height);
      gl.bindVertexArray(vaoQ);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    let glReady = false;
    let rafId = 0;
    let startTime = 0;
    let lastTime = 0;
    let lastRenderTime = 0;
    let slowFrames = 0;
    let revealed = false;
    let sSmooth = 0;
    let active = true;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const frame = (now: number) => {
      if (!active || document.hidden) {
        rafId = 0;
        return;
      }
      if (!startTime) startTime = now;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16.7;
      lastTime = now;

      const maxDocScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = clamp(window.scrollY / maxDocScroll, 0, 1);
      const targetS = progress * END;

      sSmooth = rm ? targetS : targetS + (sSmooth - targetS) * Math.exp(-dt / 145);
      if (Math.abs(targetS - sSmooth) < 0.0004) sSmooth = targetS;

      const tau = storyToTau(sSmooth);
      const introT = rm ? 9 : (now - startTime) / 1000;

      const mobileCap = isMobile();
      if (glReady && (!mobileCap || now - lastRenderTime >= 32)) {
        lastRenderTime = now;
        const t0 = performance.now();
        renderGL(tau, introT, now / 1000, sSmooth);
        const renderMs = performance.now() - t0;

        // Runtime circuit breaker: bail out to crisp static SVG/CSS if GPU/CPU is struggling
        if (renderMs > 65) {
          slowFrames += 1;
          if (slowFrames >= 3) {
            active = false;
            rafId = 0;
            setCanvasReady(false);
            return;
          }
        } else {
          slowFrames = 0;
          if (!revealed) {
            revealed = true;
            setCanvasReady(true);
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    const startCanvas = () => {
      if (!active) return;
      glReady = initGL();
      resize();
      if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (glReady && active && !rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const winWithIdle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof winWithIdle.requestIdleCallback === 'function') {
      idleHandle = winWithIdle.requestIdleCallback(startCanvas, { timeout: 450 });
    } else {
      timeoutHandle = window.setTimeout(startCanvas, 120);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      if (idleHandle !== null && typeof winWithIdle.cancelIdleCallback === 'function') {
        winWithIdle.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (gl) {
        destroyFbos();
        createdVaos.forEach((v) => gl.deleteVertexArray(v));
        createdBuffers.forEach((b) => gl.deleteBuffer(b));
        programs.forEach((p) => gl.deleteProgram(p.program));
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#11100E]" aria-hidden="true">
      {/* Instant CSS radial gold glow (Frame 0, mobile & software-WebGL fallback) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(247,196,41,0.16),transparent_48%),radial-gradient(circle_at_22%_82%,rgba(181,132,18,0.12),transparent_44%)]" />
      {/* Zero-JS static curved golden Ambrel fibres for mobile & desktop software-renderer fallback */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
          canvasReady ? 'opacity-0' : 'opacity-60'
        }`}
      >
        <g strokeLinecap="round">
          <path d="M1680 120 C 1280 190, 960 360, 520 560" stroke="#FFF3C9" strokeWidth="1.2" strokeOpacity="0.40" />
          <path d="M1700 180 C 1260 260, 920 430, 440 650" stroke="#F7C429" strokeWidth="1.5" strokeOpacity="0.42" />
          <path d="M1710 245 C 1250 325, 880 510, 380 740" stroke="#F7C429" strokeWidth="1.1" strokeOpacity="0.34" />
          <path d="M1680 315 C 1220 390, 820 580, 320 820" stroke="#B58412" strokeWidth="1.4" strokeOpacity="0.38" />
          <path d="M1690 390 C 1210 460, 780 640, 260 890" stroke="#F7C429" strokeWidth="1.0" strokeOpacity="0.28" />
          <path d="M1700 450 C 1260 470, 880 600, 420 790" stroke="#FFF3C9" strokeWidth="1.1" strokeOpacity="0.28" />
          <path d="M1680 520 C 1280 530, 920 670, 500 880" stroke="#B58412" strokeWidth="1.4" strokeOpacity="0.32" />
          <path d="M1690 590 C 1310 590, 980 720, 620 920" stroke="#F7C429" strokeWidth="1.0" strokeOpacity="0.25" />
          <path d="M1700 60 C 1340 130, 1060 280, 680 460" stroke="#B58412" strokeWidth="1.1" strokeOpacity="0.30" />
          <path d="M1710 15 C 1390 85, 1140 215, 790 390" stroke="#F7C429" strokeWidth="0.9" strokeOpacity="0.24" />
        </g>
      </svg>
      <canvas
        ref={canvasRef}
        className={`hidden md:block h-full w-full transition-opacity duration-500 ${
          canvasReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
