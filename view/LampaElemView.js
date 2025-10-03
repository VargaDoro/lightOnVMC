export default class LampaElemView{
    #szElem = "";
    constructor(adat, index, szElem){
        this.index = index
        this.#szElem = szElem
        this.adat = adat
        this.megjelenit()
        this.elem = document.querySelector(".elem:last-child")
        this.esemenykezelo()
    }

    megjelenit(){
        let html = `<div class="elem" style="background-color:${this.adat === 0 ? 'green' : 'orange'}"></div>`;
        this.#szElem.insertAdjacentHTML("beforeend", html);            
    }

    esemenykezelo(){
        this.elem.addEventListener("click", ()=>{
            const e = new CustomEvent("kivalaszt", {detail : this.index});  
            window.dispatchEvent(e);
        });
    }
}