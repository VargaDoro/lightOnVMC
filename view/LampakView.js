import LampaElemView from "./LampaElemView.js";

export default class LampakView{
    #szElem = "";
    #allapotLista = []
    constructor(lista, szElem){
        this.#allapotLista = lista
        this.#szElem = szElem
        this.megjelenit()
    }

    megjelenit(){
        for (let index = 0; index < this.#allapotLista.length; index++) {
            new LampaElemView(this.#allapotLista[index], index, this.#szElem)
        }
    }
}