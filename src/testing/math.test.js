import { describe,it,expect } from "vitest";
import {add,sub} from './math.js'

describe('math calculation,',()=>{
it('add two numbers',()=>{
    expect(add(2,4)).toBe(6);
})
it('sub two numbers',()=>{
    expect(sub(-3,5)).toBe(-8)
})
})