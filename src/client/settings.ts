export interface Settings {brightness:number;scale:number;volume:number;muted:boolean;motion:boolean;}
const defaults:Settings={brightness:100,scale:100,volume:35,muted:false,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches};
export class Preferences {
  value:Settings={...defaults};
  private audio:AudioContext|null=null;
  constructor(){
    try{
      const stored=JSON.parse(localStorage.getItem('fantes.preferences')||'null');
      if(stored&&typeof stored==='object')for(const key of Object.keys(defaults) as Array<keyof Settings>){
        const value=stored[key];
        if(typeof value===typeof defaults[key]&& (typeof value!=='number'||Number.isFinite(value)))Object.assign(this.value,{[key]:value});
      }
    }catch{/* Defaults remain available when browser storage is unavailable. */}
    this.value.brightness=Math.min(120,Math.max(80,this.value.brightness));
    this.value.scale=Math.min(115,Math.max(85,this.value.scale));
    this.value.volume=Math.min(100,Math.max(0,this.value.volume));
    this.apply();
  }
  set<K extends keyof Settings>(key:K,value:Settings[K]):void{
    this.value[key]=value;this.apply();
    try{localStorage.setItem('fantes.preferences',JSON.stringify(this.value));}catch{/* Current-session preferences still work. */}
  }
  private apply(){
    document.documentElement.style.setProperty('--brightness',`${this.value.brightness/100}`);
    document.documentElement.style.fontSize=`${16*this.value.scale/100}px`;
    document.documentElement.dataset.motion=this.value.motion?'on':'off';
  }
  click(){
    if(this.value.muted||!this.value.volume)return;
    try{
      this.audio??=new AudioContext();void this.audio.resume();
      const osc=this.audio.createOscillator(),gain=this.audio.createGain(),time=this.audio.currentTime;
      osc.type='sine';osc.frequency.setValueAtTime(440,time);osc.frequency.exponentialRampToValueAtTime(220,time+.08);
      gain.gain.setValueAtTime(.035*this.value.volume/100,time);gain.gain.exponentialRampToValueAtTime(.001,time+.09);
      osc.connect(gain);gain.connect(this.audio.destination);osc.start(time);osc.stop(time+.1);
    }catch{/* Sound failure must never block navigation or saving. */}
  }
}
