import {test} from 'node:test';import assert from 'node:assert/strict';import {makeState,count,capacity,stock,harvest,craft,tick,hydrate} from '../src/core.mjs';
test('harvest',()=>{const s=makeState(),n={kind:'tree',id:'a'};assert.equal(harvest(s,n).ok,true);assert.equal(s.inventory.corteza,2);assert.equal(stock(s,n),2)});
test('alternate',()=>{assert.equal(harvest(makeState(),{kind:'tree',id:'a'},1).item,'rama')});
test('depletion and regeneration',()=>{const s=makeState(),n={kind:'tree',id:'a'};for(let i=0;i<3;i++)harvest(s,n);assert.equal(harvest(s,n).ok,false);s.elapsed=181;assert.equal(stock(s,n),3)});
test('atomic full backpack',()=>{const s=makeState(),n={kind:'tree',id:'a'};s.inventory.piedra=24;assert.equal(harvest(s,n).ok,false);assert.equal(stock(s,n),3)});
test('basket',()=>{const s=makeState();s.inventory={fibra:6,rama:2};assert.equal(craft(s,'cesta'),true);assert.equal(capacity(s),48);assert.equal(count(s),0);assert.equal(craft(s,'cesta'),false)});
test('insufficient cost',()=>{const s=makeState();s.inventory.fibra=6;assert.equal(craft(s,'cesta'),false);assert.equal(s.inventory.fibra,6)});
test('stamina',()=>{const s=makeState();tick(s,.1,'run');const before=s.stamina;tick(s,.1,'rest');assert.ok(before<100&&s.stamina>before)});
test('migration',()=>{const s=hydrate({inventory:{rama:2,bad:-1},position:{x:1,z:2}});assert.equal(s.inventory.rama,2);assert.equal(s.inventory.bad,undefined);assert.equal(s.position.z,2);assert.equal(s.clock,480)});
