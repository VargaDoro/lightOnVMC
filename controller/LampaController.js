import LampaModell from "../modell/LampaModell.js";
import LampakView from "../view/LampakView.js";

export default class LampaController{
    #szElem
    #LampaModell = {}
    #LampaLista = []
    constructor(){
        this.#LampaModell = new LampaModell()
        this.#LampaLista =  [...this.#LampaModell.getLista()];
        this.#szElem = document.querySelector("article");
        this.#szElem.innerHTML = "";
        new LampakView(this.#LampaLista, this.#szElem);
        this.esemenykezelo()
    }

    esemenykezelo(){
        window.addEventListener("kivalaszt", (event)=>{
            this.#LampaModell.setSzin(event.detail);
            this.#LampaLista =  [...this.#LampaModell.getLista()];
            this.#szElem.innerHTML = "";
            new LampakView(this.#LampaLista, this.#szElem);
        }) 
    }
}