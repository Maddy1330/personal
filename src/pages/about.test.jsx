
import About from "./about";


import { it,describe,expect} from "vitest";
import { render,screen } from "@testing-library/react";

describe('About Component',()=>{
    it('About text component',()=>{
        render(<About/>)
        const text = screen.getByText("About Me");
        expect(text).toBeInTheDocument();
    })
})