class CartePokemon extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const name = this.getAttribute('name');
        const image = this.getAttribute('image'); 
        const type = this.getAttribute('type');
        
        this.shadowRoot.innerHTML = `
            <style>
                .carte {
                    border: 2px solid #000;
                    padding: 10px;
                    margin: 10px;
                    background-color: #f0f0f0;
                }
                img {
                    width: 100px;
                    height: 100px;
                }
            </style>
            <div class="carte">
                <img src="${image}" alt="${name}">
                <h3>${name}</h3>
                <p>Type: ${type}</p>
            </div>
        `;
    }
}

customElements.define('carte-pokemon', CartePokemon);

class Pokeball extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const image = this.getAttribute('image');
        
        this.shadowRoot.innerHTML = `
            <style>
                .pokeball {
                    width: 50px;
                    height: 50px;
                    background-image: url(${image});
                    background-size: cover;
                }
            </style>
            <div class="pokeball"></div>
        `;
    }
}

customElements.define('Pokeball', Pokeball);
