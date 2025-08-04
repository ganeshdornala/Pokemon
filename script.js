const form=document.getElementById('pokemonForm');
const cardsContainer=document.getElementById('cardsContainer');
form.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const count=parseInt(document.getElementById('count').value);
    const type=document.getElementById('type').value;
    cardsContainer.innerHTML='Loading...';
    const typeResponse=await fetch(`https://pokeapi.co/api/v2/type/${type}`);
    const typeData=await typeResponse.json();
    const pokemonList=typeData.pokemon.map(p=>p.pokemon);
    const selected=pokemonList.sort(()=>0.5-Math.random()).slice(0,count);
    const pokemonDetails=await Promise.all(
        selected.map(async(p)=>{
            const res=await fetch(p.url);
            return res.json();
        })
    );
    cardsContainer.innerHTML='';
    pokemonDetails.forEach(pokemon=>{
        const card=document.createElement('div');
        card.className='card';
        card.innerHTML=`
        <h3>${pokemon.name}</h3>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
        <p>Type: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
        `;
        cardsContainer.appendChild(card);
    })
})