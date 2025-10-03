export default class LampaModell{
    #lista = [];
    #allapot = 0 //vége van e a játéknak
    #meret = 3;
    constructor(){
        this.listaFeltolt();
    }

    listaFeltolt(){
        for (let i = 0; i < 9; i++) {
            let elem = Math.floor(Math.random()*2);
            this.#lista.push(elem);
        }
    }

    getLista(){
        return this.#lista
    }

    nyertE() {
        for (let i = 0; i < this.#lista.length; i++) {
            if (this.#lista[i] !== 0) {
                return false;
            }
        }
        return true;
}

    setSzin(index){
        if (this.#lista[index]===0) {
            this.#lista[index]=1
        }else{
            this.#lista[index]=0
        }
        const meret = this.#meret;
        // Bal szomszéd indexének meghatározása
        const bal = index % meret !== 0 ? index - 1 : -1;
        // Jobb szomszéd indexének meghatározása
        const jobb = index % meret !== meret - 1 ? index + 1 : -1;
        // Felső szomszéd indexének meghatározása
        const fel = index - meret >= 0 ? index - meret : -1;
        // Alsó szomszéd indexének meghatározása
        const le = index + meret < this.#lista.length ? index + meret : -1;
        // A szomszédok állapotának váltása, ha léteznek
        [bal, jobb, fel, le].forEach(i => {
            if (i !== -1) {
                if (this.#lista[i] === 0) {
                    this.#lista[i] = 1;
                } else {
                    this.#lista[i] = 0;
                }
            }
        });
    }
}