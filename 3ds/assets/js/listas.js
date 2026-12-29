// Lista de juegos
const juegos = [
    {
        id: "Adventure Time - The Secret of the Nameless Kingdom",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/aventure.webp",
        altText: "Adventure Time - The Secret of the Nameless Kingdom",
        title: "Adventure Time - The Secret of the Nameless Kingdom (Europe) (En).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
    },       
    {
        id: "Amazing Spider-Man, The",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/spiderman.webp",
        altText: "Amazing Spider-Man, The",
        title: "Amazing Spider-Man, The (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Amazing Spider-Man 2, The",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/spiderman2.webp",
        altText: "Amazing Spider-Man 2, The",
        title: "Amazing Spider-Man 2, The (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga        

    },       
    {
        id: "Angry Birds Trilogy",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/angry.webp",
        altText: "Angry Birds Trilogy",
        title: "Angry Birds Trilogy (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Animal Crossing - New Leaf",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/animal.webp",
        altText: "Animal Crossing - New Leaf",
        title: "Animal Crossing - New Leaf (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Asphalt 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/asphalt.webp",
        altText: "Asphalt 3D",
        title: "Asphalt 3D (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Batman - Arkham Origins Blackgate",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/batman.webp",
        altText: "Batman - Arkham Origins Blackgate",
        title: "Batman - Arkham Origins Blackgate (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Captain America - Super Soldier",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/capitan.webp",
        altText: "Captain America - Super Soldier",
        title: "Captain America - Super Soldier (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Cars 2",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/cars2.webp",
        altText: "Cars 2",
        title: "Cars 2 (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Cartoon Network Battle Cradhers",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/cartoon.webp",
        altText: "Cartoon Network Battle Cradhers",
        title: "Cartoon Network Battle Cradhers (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Detective Pikachu",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/detective.webp",
        altText: "Detective Pikachu",
        title: "Detective Pikachu (Europe) (En,Ja,Fr,De,Es,It,Zh).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Disney Epic Mickey - Power of Illusion",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/epicmickey.webp",
        altText: "Disney Epic Mickey - Power of Illusion",
        title: "Disney Epic Mickey - Power of Illusion (USA) (En,Fr,Es,Pt).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Disney Planes",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/planes.webp",
        altText: "Disney Planes",
        title: "Disney Planes (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Donkey Kong Country Returns 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/donkey.webp",
        altText: "Donkey Kong Country Returns 3D",
        title: "Donkey Kong Country Returns 3D (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Dragon Ball Fusions",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/dbfusions.webp",
        altText: "Dragon Ball Fusions",
        title: "Dragon Ball Fusions (USA).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Dragon Ball Z - Extreme Butoden",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/dbextreme.webp",
        altText: "Dragon Ball Z - Extreme Butoden",
        title: "Dragon Ball Z - Extreme Butoden.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Dragon Quest VIII - Journey of the Cursed King",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/dragonquest.webp",
        altText: "Dragon Quest VIII - Journey of the Cursed King",
        title: "Dragon Quest VIII - Journey of the Cursed King (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Dream Trigger 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/dreamteam.webp",
        altText: "Dream Trigger 3D",
        title: "Dream Trigger 3D (Europe) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Driver - Renegade 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/driver.webp",
        altText: "Driver - Renegade 3D",
        title: "Driver - Renegade 3D (Europe) (En,Fr,De,Es,It,Nl,Pt,Sv,No,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "F1 2011",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/f1.webp",
        altText: "F1 2011",
        title: "F1 2011 (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Farming Simulator 18",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/farming.webp",
        altText: "Farming Simulator 18",
        title: "Farming Simulator 18 (Europe) (En,Fr,De,Es,It,Pt,Pl,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Fast & Furious - Showdown",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fastyfurius.webp",
        altText: "Fast & Furious - Showdown",
        title: "Fast & Furious - Showdown (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "FIFA Soccer 12",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fifa12.webp",
        altText: "FIFA Soccer 12.3ds",
        title: "FIFA Soccer 12 (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "FIFA Soccer 13",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fifa13.webp",
        altText: "FIFA Soccer 13",
        title: "FIFA Soccer 13 (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "FIFA 14 - Legacy Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fifa14.webp",
        altText: "FIFA 14 - Legacy Edition",
        title: "FIFA 14 - Legacy Edition (Europe) (De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "FIFA 15 - Legacy Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fifa15.webp",
        altText: "FIFA 15 - Legacy Edition",
        title: "FIFA 15 - Legacy Edition (Europe) (De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Fire Emblem - Awakening",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fireawa.webp",
        altText: "Fire Emblem - Awakening",
        title: "Fire Emblem - Awakening (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Fire Emblem Echoes - Shadows of Valentia",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/fireechoes.webp",
        altText: "Fire Emblem Echoes - Shadows of Valentia",
        title: "Fire Emblem Echoes - Shadows of Valentia (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Fire Emblem Fates - Limited Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/firelimited.webp",
        altText: "Fire Emblem Fates - Limited Edition",
        title: "Fire Emblem Fates - Limited Edition (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Gravity Falls - Legend of the Gnome Gemulets",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/gravity.webp",
        altText: "Gravity Falls - Legend of the Gnome Gemulets",
        title: "Gravity Falls - Legend of the Gnome Gemulets (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Green Lantern - Rise of the Manhunters",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/green.webp",
        altText: "Green Lantern - Rise of the Manhunters",
        title: "Green Lantern - Rise of the Manhunters (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Hey! Pikmin",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/heypikmin.webp",
        altText: "Hey! Pikmin",
        title: "Hey! Pikmin (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Hot Wheels - World's Best Driver",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/hot.webp",
        altText: "Hot Wheels - World's Best Driver",
        title: "Hot Wheels - World's Best Driver (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Hyrule Warriors Legends",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/hyrule.webp",
        altText: "Hyrule Warriors Legends",
        title: "Hyrule Warriors Legends (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Kid Icarus - Uprising.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kidicarus.webp",
        altText: "Kid Icarus - Uprising.3ds",
        title: "Kid Icarus - Uprising.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        

    },       
    {
        id: "Kingdom Hearts 3D - Dream Drop Distance",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kingdoms.webp",
        altText: "Kingdom Hearts 3D - Dream Drop Distance",
        title: "Kingdom Hearts 3D - Dream Drop Distance (USA) (En,Fr).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Kirby - Planet Robobot",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kirbyrobobot.webp",
        altText: "Kirby - Planet Robobot",
        title: "Kirby - Planet Robobot (Europe).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Kirby - Triple Deluxe",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kirbytriple.webp",
        altText: "Kirby - Triple Deluxe",
        title: "Kirby - Triple Deluxe (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Kirby Battle Royale",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kirbybattle.webp",
        altText: "Kirby Battle Royale",
        title: "Kirby Battle Royale (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Kirby's Extra Epic Yarn",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kirbyepic.webp",
        altText: "Kirby's Extra Epic Yarn",
        title: "Kirby's Extra Epic Yarn (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Kung Fu Panda - Showdown of Legendary Legends",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/kunfupanda.webp",
        altText: "Kung Fu Panda - Showdown of Legendary Legends",
        title: "Kung Fu Panda - Showdown of Legendary Legends (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Legend of Zelda, The - A Link Between Worlds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/zeldalinkbetween.webp",
        altText: "Legend of Zelda, The - A Link Between Worlds",
        title: "Legend of Zelda, The - A Link Between Worlds (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Legend of Zelda, The - Tri Force Heroes",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/zeldatriforce.webp",
        altText: "Legend of Zelda, The - Tri Force Heroes",
        title: "Legend of Zelda, The - Tri Force Heroes (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "LEGO Batman 3 - Beyond Gotham",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legobatman3.webp",
        altText: "LEGO Batman 3 - Beyond Gotham",
        title: "LEGO Batman 3 - Beyond Gotham (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO City Undercover - The Chase Begins",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legocity.webp",
        altText: "LEGO City Undercover - The Chase Begins",
        title: "LEGO City Undercover - The Chase Begins (Europe) (En,Fr,De,Es,It,Nl,Pt,Da,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Jurassic World.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legojurassic.webp",
        altText: "LEGO Jurassic World.3ds",
        title: "LEGO Jurassic World (Spain).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "LEGO Legends of Chima - Laval's Journey",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legochima.webp",
        altText: "LEGO Legends of Chima - Laval's Journey",
        title: "LEGO Legends of Chima - Laval's Journey (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Marvel Super Heroes - Universe in Peril",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legomarvel.webp",
        altText: "LEGO Marvel Super Heroes - Universe in Peril",
        title: "LEGO Marvel Super Heroes - Universe in Peril (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Movie Videogame, The",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legomovie.webp",
        altText: "LEGO Movie Videogame, The",
        title: "LEGO Movie Videogame, The (Europe) (En,Fr,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "LEGO Ninjago - Nindroids.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legoninjago.webp",
        altText: "LEGO Ninjago - Nindroids.3ds",
        title: "LEGO Ninjago - Nindroids (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Ninjago - Shadow of Ronin.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legoninjagoshadow.webp",
        altText: "LEGO Ninjago - Shadow of Ronin.3ds",
        title: "LEGO Ninjago - Shadow of Ronin (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Pirates of the Caribbean - The Video Game.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legopirates.webp",
        altText: "LEGO Pirates of the Caribbean - The Video Game",
        title: "LEGO Pirates of the Caribbean - The Video Game (Europe) (En,Fr,De,Es,It,Nl,Sv,No,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "LEGO Star Wars - The Force Awakens",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legostarwars3.webp",
        altText: "LEGO Star Wars - The Force Awakens",
        title: "LEGO Star Wars - The Force Awakens (Europe) (En,Fr,De,Es,It,Nl,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "LEGO Star Wars III - The Clone Wars",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/legostarwarsawa.webp",
        altText: "LEGO Star Wars III - The Clone Wars",
        title: "LEGO Star Wars III - The Clone Wars (Europe) (En,Fr,De,Es,It,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Luigi's Mansion - Dark Moon",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/luigismansion2.webp",
        altText: "Luigi's Mansion - Dark Moon",
        title: "Luigi's Mansion - Dark Moon (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario & Luigi - Bowser's Inside Story + Bowser Jr.'s Journey",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/maroyluigi.webp",
        altText: "Mario & Luigi - Bowser's Inside Story + Bowser Jr.'s Journey",
        title: "Mario & Luigi - Bowser's Inside Story + Bowser Jr.'s Journey (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario & Luigi - Dream Team Bros",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/marioyluigi2.webp",
        altText: "Mario & Luigi - Dream Team Bros",
        title: "Mario & Luigi - Dream Team Bros. (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Mario & Luigi - Paper Jam Bros",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/marioyluigi3.webp",
        altText: "Mario & Luigi - Paper Jam Bros",
        title: "Mario & Luigi - Paper Jam Bros. (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario & Sonic at the London 2012 Olympic Games",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/marioysonic.webp",
        altText: "Mario & Sonic at the London 2012 Olympic Games",
        title: "Mario & Sonic at the London 2012 Olympic Games (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario and Donkey Kong - Minis on the Move",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/marioydonkey.webp",
        altText: "Mario and Donkey Kong - Minis on the Move",
        title: "Mario and Donkey Kong - Minis on the Move (Europe) (En,Fr,De,Es,It) (eShop).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Mario Kart 7.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/mariokart7.webp",
        altText: "Mario Kart 7.3ds",
        title: "Mario Kart 7.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario Party - Island Tour",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/marioparty.webp",
        altText: "Mario Party - Island Tour",
        title: "Mario Party - Island Tour (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mario Tennis Open",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/mariotennis.webp",
        altText: "Mario Tennis Open",
        title: "Mario Tennis Open (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Mega Man Legacy Collection.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/megaman.webp",
        altText: "Mega Man Legacy Collection.3ds",
        title: "Mega Man Legacy Collection (USA).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Metal Gear Solid 3D - Snake Eater",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/metalgear3d.webp",
        altText: "Metal Gear Solid 3D - Snake Eater",
        title: "Metal Gear Solid 3D - Snake Eater (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Metroid - Samus Returns",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/metroidsamus.webp",
        altText: "Metroid - Samus Returns",
        title: "Metroid - Samus Returns (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Metroid Prime - Federation Force",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/metroidprime.webp",
        altText: "Metroid Prime - Federation Force",
        title: "Metroid Prime - Federation Force (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Minecraft - New Nintendo 3DS Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/minecraft.webp",
        altText: "Minecraft - New Nintendo 3DS Edition",
        title: "Minecraft - New Nintendo 3DS Edition (USA).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Monster Hunter 4 Ultimate",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/monsterhunter4.webp",
        altText: "Monster Hunter 4 Ultimate",
        title: "Monster Hunter 4 Ultimate (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Naruto Powerful Shippuden",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/narutopower.webp",
        altText: "Naruto Powerful Shippuden",
        title: "Naruto Powerful Shippuden (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Naruto Shippuden 3D - The New Era",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/naruto3d.webp",
        altText: "Naruto Shippuden 3D - The New Era",
        title: "Naruto Shippuden 3D - The New Era (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "NASCAR Unleashed.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/nascar.webp",
        altText: "NASCAR Unleashed.3ds",
        title: "NASCAR Unleashed (USA).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Need for Speed - The Run",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/nfstherun.webp",
        altText: "Need for Speed - The Run",
        title: "Need for Speed - The Run (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "New Super Mario Bros. 2",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/newsupermario2.webp",
        altText: "New Super Mario Bros. 2",
        title: "New Super Mario Bros. 2 (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "One Piece - Unlimited Cruise SP",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/opsp.webp",
        altText: "One Piece - Unlimited Cruise SP",
        title: "One Piece - Unlimited Cruise SP (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "One Piece - Unlimited Cruise SP2",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/opsp2.webp",
        altText: "One Piece - Unlimited Cruise SP2",
        title: "One Piece - Unlimited Cruise SP2 (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "One Piece - Unlimited World Red",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/opunlimited.webp",
        altText: "One Piece - Unlimited World Red",
        title: "One Piece - Unlimited World Red (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pac-Man & Galaga Dimensions",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pacman.webp",
        altText: "Pac-Man & Galaga Dimensions",
        title: "Pac-Man & Galaga Dimensions (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pac-Man and the Ghostly Adventures",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pacmanadventure.webp",
        altText: "Pac-Man and the Ghostly Adventures",
        title: "Pac-Man and the Ghostly Adventures (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Pac-Man and the Ghostly Adventures 2",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pacmanadventure2.webp",
        altText: "Pac-Man and the Ghostly Adventures 2",
        title: "Pac-Man and the Ghostly Adventures 2 (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pac-Man Party 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pacmanparty.webp",
        altText: "Pac-Man Party 3D",
        title: "Pac-Man Party 3D (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Paper Mario - Sticker Star",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/papermario.webp",
        altText: "Paper Mario - Sticker Star",
        title: "Paper Mario - Sticker Star (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Pokemon Alpha Sapphire",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonalphasapphire.webp",
        altText: "Pokemon Alpha Sapphire",
        title: "Pokemon Alpha Sapphire (Europe) (En,Ja,Fr,De,Es,It,Ko) (Rev 2).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Moon",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonmoon.webp",
        altText: "Pokemon Moon",
        title: "Pokemon Moon (Europe) (En,Ja,Fr,De,Es,It,Zh,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Omega Ruby",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonomega.webp",
        altText: "Pokemon Omega Ruby",
        title: "Pokemon Omega Ruby (Europe) (En,Ja,Fr,De,Es,It,Ko) (Rev 2).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Rumble World",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonrumble.webp",
        altText: "Pokemon Rumble World",
        title: "Pokemon Rumble World (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Pokemon Sun",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonsun.webp",
        altText: "Pokemon Sun",
        title: "Pokemon Sun (Europe) (En,Ja,Fr,De,Es,It,Zh,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Super Mystery Dungeon",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonmistery.webp",
        altText: "Pokemon Super Mystery Dungeon",
        title: "Pokemon Super Mystery Dungeon (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        

    },       
    {
        id: "Pokemon Ultra Moon",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonultramoon.webp",
        altText: "Pokemon Ultra Moon",
        title: "Pokemon Ultra Moon (Europe) (En,Ja,Fr,De,Es,It,Zh,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Ultra Sun",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonultrasun.webp",
        altText: "Pokemon Ultra Sun",
        title: "Pokemon Ultra Sun (Europe) (En,Ja,Fr,De,Es,It,Zh,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Pokemon X",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemonx.webp",
        altText: "Pokemon X",
        title: "Pokemon X (USA) (En,Ja,Fr,De,Es,It,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pokemon Y",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pokemony.webp",
        altText: "Pokemon Y",
        title: "Pokemon Y (Europe) (En,Ja,Fr,De,Es,It,Ko).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Poochy & Yoshi's Woolly World",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/yoshi.webp",
        altText: "Poochy & Yoshi's Woolly World",
        title: "Poochy & Yoshi's Woolly World (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Power Rangers - Megaforce",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/powerangers.webp",
        altText: "Power Rangers - Megaforce",
        title: "Power Rangers - Megaforce (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pro Evolution Soccer 2011 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pes11.webp",
        altText: "Pro Evolution Soccer 2011 3D",
        title: "Pro Evolution Soccer 2011 3D (Europe) (Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Pro Evolution Soccer 2012 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pes12.webp",
        altText: "Pro Evolution Soccer 2012 3D",
        title: "Pro Evolution Soccer 2012 3D (Europe) (Es,It,Pt,El).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Pro Evolution Soccer 2013 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/pes13.webp",
        altText: "Pro Evolution Soccer 2013 3D",
        title: "Pro Evolution Soccer 2013 3D (Europe) (Es,It,Pt,El).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Project X Zone (Europe).3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/proyectxzone.webp",
        altText: "Project X Zone (Europe).3ds",
        title: "Project X Zone (Europe).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Project X Zone 2",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/proyectxzone2.webp",
        altText: "Project X Zone 2",
        title: "Project X Zone 2 (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Rabbids Rumble",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/rabbids.webp",
        altText: "Rabbids Rumble",
        title: "Rabbids Rumble (Europe) (En,Fr,De,Es,It,Nl,Sv,No,Da).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Rayman 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/rayman3d.webp",
        altText: "Rayman 3D",
        title: "Rayman 3D (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Rayman Origins",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/raymanorigins.webp",
        altText: "Rayman Origins",
        title: "Rayman Origins (Europe) (En,Fr,De,Es,It,Nl).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Regular Show - Mordecai and Rigby in 8-bit Land",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/regularshow.webp",
        altText: "Regular Show - Mordecai and Rigby in 8-bit Land",
        title: "Regular Show - Mordecai and Rigby in 8-bit Land (Europe).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Resident Evil - Revelations",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/revelations.webp",
        altText: "Resident Evil - Revelations",
        title: "Resident Evil - Revelations (USA) (En,Ja,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Resident Evil - The Mercenaries 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/rethemercenaries.webp",
        altText: "Resident Evil - The Mercenaries 3D",
        title: "Resident Evil - The Mercenaries 3D (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Ridge Racer 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/ridgeracer.webp",
        altText: "Ridge Racer 3D",
        title: "Ridge Racer 3D (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Shantae and the Pirate's Curse",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/shantae.webp",
        altText: "Shantae and the Pirate's Curse",
        title: "Shantae and the Pirate's Curse (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Shinobi",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/shinobi.webp",
        altText: "Shinobi",
        title: "Shinobi (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Shovel Knight.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/shovel.webp",
        altText: "Shovel Knight.3ds",
        title: "Shovel Knight (USA).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Sonic & All-Stars Racing Transformed",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/sonicracing.webp",
        altText: "Sonic & All-Stars Racing Transformed",
        title: "Sonic & All-Stars Racing Transformed (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Sonic Boom - Fire & Ice",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/sonicboom.webp",
        altText: "Sonic Boom - Fire & Ice",
        title: "Sonic Boom - Fire & Ice (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Sonic Boom - Shattered Crystal",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/sonicboom2.webp",
        altText: "Sonic Boom - Shattered Crystal",
        title: "Sonic Boom - Shattered Crystal (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Sonic Generations",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/sonicgenerations.webp",
        altText: "Sonic Generations",
        title: "Sonic Generations (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Spider-Man - Edge of Time",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/spidermanedge.webp",
        altText: "Spider-Man - Edge of Time",
        title: "Spider-Man - Edge of Time (Europe) (En,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "SpongeBob SquarePants - Plankton's Robotic Revenge",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/bobesponja.webp",
        altText: "SpongeBob SquarePants - Plankton's Robotic Revenge",
        title: "SpongeBob SquarePants - Plankton's Robotic Revenge (Europe) (En,Fr,De,Es,It,Nl,Sv).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Star Fox 64 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/starfox64.webp",
        altText: "Star Fox 64 3D",
        title: "Star Fox 64 3D (Europe) (En,Fr,De,Es,It) (Rev 3).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Super Mario 3D Land",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/supermarioland.webp",
        altText: "Super Mario 3D Land",
        title: "Super Mario 3D Land (USA) (En,Fr,Es).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Super Mario Maker for Nintendo 3DS",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/mariomaker.webp",
        altText: "Super Mario Maker for Nintendo 3DS",
        title: "Super Mario Maker for Nintendo 3DS (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "SUPER SMASH BROS EUR.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/supersmashbros.webp",
        altText: "SUPER SMASH BROS EUR.3ds",
        title: "SUPER SMASH BROS EUR.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Super Street Fighter IV - 3D Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/streetfigther.webp",
        altText: "Super Street Fighter IV - 3D Edition",
        title: "Super Street Fighter IV - 3D Edition (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Teenage Mutant Ninja Turtles - Danger of the Ooze",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/turtles.webp",
        altText: "Teenage Mutant Ninja Turtles - Danger of the Ooze",
        title: "Teenage Mutant Ninja Turtles - Danger of the Ooze (Europe) (En,Fr,De,Es,It,Nl,Sv).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Tekken 3D - Prime Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/tekken3d.webp",
        altText: "Tekken 3D - Prime Edition",
        title: "Tekken 3D - Prime Edition (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Terraria",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/terraria.webp",
        altText: "Terraria",
        title: "Terraria (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Tetris Ultimate",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/tetris.webp",
        altText: "Tetris Ultimate",
        title: "Tetris Ultimate (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "The Legend of Zelda - Ocarina of Time 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/zeldaocarina.webp",
        altText: "The Legend of Zelda - Ocarina of Time 3D",
        title: "The Legend of Zelda - Ocarina of Time 3D.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "The Legend of Zelda - Twilight Princess",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/zeldatw.webp",
        altText: "The Legend of Zelda - Twilight Princess",
        title: "The Legend of Zelda - Twilight Princess (World) (En,Ja,Fr,De,Es,It) (eShop).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Tom Clancy's Ghost Recon - Shadow Wars",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/tomclancys.webp",
        altText: "Tom Clancy's Ghost Recon - Shadow Wars",
        title: "Tom Clancy's Ghost Recon - Shadow Wars (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "Transformers - Dark of the Moon - Stealth Force Edition",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/transformer.webp",
        altText: "Transformers - Dark of the Moon - Stealth Force Edition",
        title: "Transformers - Dark of the Moon - Stealth Force Edition (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Transformers Prime - The Game",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/transformerprime.webp",
        altText: "Transformers Prime - The Game",
        title: "Transformers Prime - The Game (Europe) (En,Fr,De,Es,It,Nl,Sv).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Turbo - Super Stunt Squad",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/turbo.webp",
        altText: "Turbo - Super Stunt Squad",
        title: "Turbo - Super Stunt Squad (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "WarioWare Gold",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/warioware.webp",
        altText: "WarioWare Gold",
        title: "WarioWare Gold (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "WWE All Stars",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/wweallstar.webp",
        altText: "WWE All Stars",
        title: "WWE All Stars (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Xenoblade Chronicles 3D",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/xenoblade.webp",
        altText: "Xenoblade Chronicles 3D",
        title: "Xenoblade Chronicles 3D (Europe) (En,Fr,De,Es,It).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Yo-Kai Watch.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/yokaiwatch.webp",
        altText: "Yo-Kai Watch.3ds",
        title: "Yo-Kai Watch.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    },       
    {
        id: "Yoshi's New Island",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/yoshiisland.webp",
        altText: "Yoshi's New Island",
        title: "Yoshi's New Island (Europe) (En,Fr,De,Es,It,Nl,Pt,Ru).3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga
        
    },       
    {
        id: "ZELDA Majoras Maks.3ds",
        imgSrc: "https://cdn.jsdelivr.net/gh/Chakielzero/imagenes@main/3ds/zeldamajoras.webp",
        altText: "ZELDA Majoras Maks.3ds",
        title: "ZELDA Majoras Maks.3ds",
        downloadLink2: "https://exe.io/avR0Y" // Segundo enlace de descarga

    }
];

// Agregar todos los juegos al DOM
juegos.forEach(juego => {
    addGameToGallery(juego);
});
