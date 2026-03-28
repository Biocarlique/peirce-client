"use client";
import { handleSubmit } from "$/helpers/handleSubmit";

export function Observations() {
    return (
        <form id="observations" onSubmit={handleSubmit}>
            <label htmlFor="case">case</label>
            <textarea name="case" id="case"></textarea>
            <br />
            <label htmlFor="trigger">trigger</label>
            <input type="text" name="trigger" id="trigger" />
            <br />
            <label htmlFor="thoughts">thoughts</label>
            <textarea name="thoughts" id="thoughts"></textarea>
            <br />
            <label htmlFor="emotions">emotions</label>
            <textarea name="emotions" id="emotions"></textarea>
            <br />
            <label htmlFor="action">action</label>
            <input type="text" name="action" id="action" />
            <br />
            <label htmlFor="consequences">consequences</label>
            <textarea name="consequences" id="consequences"></textarea>
            <br />
            <button type="submit">observations</button>
        </form>
    );
}
