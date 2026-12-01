export const rules={
  "tree": {
    "name": "Árbol",
    "actions": [
      {
        "item": "corteza",
        "label": "Recoger corteza suelta",
        "seconds": 2.4,
        "amount": 2,
        "pose": "peel"
      },
      {
        "item": "rama",
        "label": "Recoger rama del árbol",
        "seconds": 1.8,
        "amount": 1,
        "pose": "reach"
      }
    ],
    "stock": 3,
    "regen": 180
  },
  "bush": {
    "name": "Arbusto",
    "actions": [
      {
        "item": "bayas",
        "label": "Recolectar bayas",
        "seconds": 1.6,
        "amount": 3,
        "pose": "pick"
      }
    ],
    "stock": 3,
    "regen": 130
  },
  "rock": {
    "name": "Afloramiento",
    "actions": [
      {
        "item": "piedra",
        "label": "Separar piedras sueltas",
        "seconds": 2.8,
        "amount": 2,
        "pose": "scrape"
      }
    ],
    "stock": 3,
    "regen": 240
  },
  "reeds": {
    "name": "Juncos",
    "actions": [
      {
        "item": "fibra",
        "label": "Recolectar fibras",
        "seconds": 2.1,
        "amount": 3,
        "pose": "pull"
      }
    ],
    "stock": 3,
    "regen": 110
  },
  "mushroom": {
    "name": "Hongos",
    "actions": [
      {
        "item": "hongo",
        "label": "Recoger hongos",
        "seconds": 1.2,
        "amount": 1,
        "pose": "pick"
      }
    ],
    "stock": 2,
    "regen": 160
  },
  "pine": {
    "name": "Pino",
    "actions": [
      {
        "item": "piña",
        "label": "Recoger piñas",
        "seconds": 1.7,
        "amount": 2,
        "pose": "reach"
      },
      {
        "item": "rama",
        "label": "Recoger rama del árbol",
        "seconds": 1.8,
        "amount": 1,
        "pose": "reach"
      }
    ],
    "stock": 3,
    "regen": 160
  },
  "clay": {
    "name": "Ribera arcillosa",
    "actions": [
      {
        "item": "arcilla",
        "label": "Recoger arcilla",
        "seconds": 2.5,
        "amount": 2,
        "pose": "scrape"
      }
    ],
    "stock": 4,
    "regen": 200
  },
  "flowers": {
    "name": "Flores silvestres",
    "actions": [
      {
        "item": "flor",
        "label": "Catalogar y recoger flores",
        "seconds": 1.4,
        "amount": 1,
        "pose": "pick"
      }
    ],
    "stock": 3,
    "regen": 100
  }
};
export const recipes={
  "cesta": {
    "cost": {
      "fibra": 6,
      "rama": 2
    },
    "label": "Cesta · +24 espacios"
  },
  "esterilla": {
    "cost": {
      "fibra": 5,
      "corteza": 3
    },
    "label": "Esterilla · descanso mejorado"
  },
  "marcador": {
    "cost": {
      "rama": 2,
      "piedra": 2,
      "flor": 1
    },
    "label": "Marcador · coloca con B"
  },
  "cuaderno": {
    "cost": {
      "corteza": 4,
      "fibra": 3
    },
    "label": "Cuaderno · registro ampliado"
  }
};
export function makeState(){return {inventory:{},gear:{},discoveries:{},nodes:{},markers:[],stamina:100,clock:8*60,elapsed:0,position:{x:0,z:5},yaw:0};}

export function count(s){return Object.values(s.inventory).reduce((a,b)=>a+b,0)}

export function capacity(s){return 24+(s.gear.cesta?24:0)}

export function stock(s,node){const r=rules[node.kind];const n=s.nodes[node.id];return !n||s.elapsed>=n.until?r.stock:n.left}

export function harvest(s,node,index=0){const r=rules[node.kind],a=r?.actions[index];if(!a)return {ok:false,reason:"Acción desconocida"};const left=stock(s,node);if(!left)return {ok:false,reason:"Agotado"};if(count(s)+a.amount>capacity(s))return {ok:false,reason:"Mochila llena"};if(s.stamina<5)return {ok:false,reason:"Necesitas descansar"};s.inventory[a.item]=(s.inventory[a.item]||0)+a.amount;s.discoveries[node.kind]=(s.discoveries[node.kind]||0)+1;s.nodes[node.id]={left:left-1,until:s.elapsed+r.regen};s.stamina=Math.max(0,s.stamina-5);return {ok:true,item:a.item,amount:a.amount}}

export function craft(s,id){const r=recipes[id];if(!r||s.gear[id]&&id!=="marcador")return false;if(!Object.entries(r.cost).every(([k,n])=>(s.inventory[k]||0)>=n))return false;for(const [k,n] of Object.entries(r.cost)){s.inventory[k]-=n;if(!s.inventory[k])delete s.inventory[k]}s.gear[id]=(s.gear[id]||0)+1;return true}

export function tick(s,dt,mode){dt=Math.max(0,Math.min(dt,.1));s.elapsed+=dt;s.clock=(s.clock+dt*4)%1440;const delta=mode==="rest"?(s.gear.esterilla?19:9):mode==="run"?-12:mode==="work"?-.8:mode==="walk"?1:4;s.stamina=Math.max(0,Math.min(100,s.stamina+dt*delta))}

export function hydrate(raw){const s=makeState();if(!raw||typeof raw!=="object")return s;for(const k of Object.keys(s)){if(raw[k]!==undefined&&raw[k]!==null)s[k]=raw[k]}for(const k of ["inventory","gear","discoveries","nodes"]){if(typeof s[k]!=="object"||Array.isArray(s[k]))s[k]={}}for(const k of ["stamina","clock","elapsed","yaw"]){if(!Number.isFinite(s[k]))s[k]=makeState()[k]}if(!s.position||!Number.isFinite(s.position.x)||!Number.isFinite(s.position.z))s.position={x:0,z:5};if(!Array.isArray(s.markers))s.markers=[];for(const k of Object.keys(s.inventory)){if(!Number.isSafeInteger(s.inventory[k])||s.inventory[k]<0)delete s.inventory[k]}return s}