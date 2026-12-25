/* ==========================================================================
   DISTORSIÓN v0.3.0 — Quiz de Rock & Metal
   Motor híbrido (Vinilo Real vía JSONP + Riffs Distorsionados Offline)
   + Cargador de catálogo externo catalog.json (1.000+ entradas)
   100 % independiente · Prefijo localStorage: distorsion_*
   ========================================================================== */

(() => {
  "use strict";

  const APP_VERSION = "v0.3.0";
  const STORAGE_KEY = "distorsion_state_v1";
  const THEME_KEY = "distorsion_theme";

  /* ==================== 1. LOS 8 SUBGÉNEROS ==================== */

  const GENRES = [
    { id: "classic", name: "Classic & Blues Rock", short: "Classic Rock", icon: "🎸", title: "Alma de Vinilo 70s" },
    { id: "hard",    name: "Hard Rock & Glam",     short: "Hard Rock",    icon: "⚡", title: "Rey del Estadio" },
    { id: "heavy",   name: "Heavy & Power Metal",  short: "Heavy Metal",  icon: "🤘", title: "Guerrero del Acero" },
    { id: "thrash",  name: "Thrash & Extremo",     short: "Thrash Metal", icon: "🔥", title: "Señor del Mosh Pit" },
    { id: "punk",    name: "Punk & Post-Punk",     short: "Punk Rock",    icon: "🧷", title: "Espíritu Rebelde" },
    { id: "grunge",  name: "Grunge & Stoner 90s",  short: "Grunge / 90s", icon: "🌧️", title: "Hijo de Seattle" },
    { id: "prog",    name: "Prog, Nu & Moderno",   short: "Prog & Nu",    icon: "🧬", title: "Arquitecto del Riff" },
    { id: "espanol", name: "Rock & Metal Español", short: "En Español",   icon: "🇪🇸", title: "Leyenda del Garito" }
  ];

  const GENRE_MAP = Object.fromEntries(GENRES.map((g) => [g.id, g]));

  /* ==================== 2. CATÁLOGO BASE + CARGADOR 1.000 ==================== */

  const BASE_SONGS = [
    // Classic & Blues Rock
    { id: "c1",  g: "classic", band: "Led Zeppelin", title: "Whole Lotta Love", year: 1969, album: "Led Zeppelin II", tier: 1 },
    { id: "c2",  g: "classic", band: "Led Zeppelin", title: "Stairway to Heaven", year: 1971, album: "Led Zeppelin IV", tier: 1 },
    { id: "c3",  g: "classic", band: "Jimi Hendrix", title: "Purple Haze", year: 1967, album: "Are You Experienced", tier: 1 },
    { id: "c4",  g: "classic", band: "Jimi Hendrix", title: "Voodoo Child", year: 1968, album: "Electric Ladyland", tier: 1 },
    { id: "c5",  g: "classic", band: "The Rolling Stones", title: "Satisfaction", year: 1965, album: "Out of Our Heads", tier: 1 },
    { id: "c6",  g: "classic", band: "The Rolling Stones", title: "Paint It Black", year: 1966, album: "Aftermath", tier: 1 },
    { id: "c7",  g: "classic", band: "Pink Floyd", title: "Money", year: 1973, album: "The Dark Side of the Moon", tier: 1 },
    { id: "c8",  g: "classic", band: "Pink Floyd", title: "Comfortably Numb", year: 1979, album: "The Wall", tier: 1 },
    { id: "c9",  g: "classic", band: "Dire Straits", title: "Sultans of Swing", year: 1978, album: "Dire Straits", tier: 1 },
    { id: "c10", g: "classic", band: "Cream", title: "Sunshine of Your Love", year: 1967, album: "Disraeli Gears", tier: 1 },
    { id: "c11", g: "classic", band: "The Doors", title: "Light My Fire", year: 1967, album: "The Doors", tier: 1 },
    { id: "c12", g: "classic", band: "Lynyrd Skynyrd", title: "Sweet Home Alabama", year: 1974, album: "Second Helping", tier: 1 },
    { id: "c13", g: "classic", band: "Fleetwood Mac", title: "The Chain", year: 1977, album: "Rumours", tier: 1 },

    // Hard Rock & Glam
    { id: "h1",  g: "hard", band: "AC/DC", title: "Back in Black", year: 1980, album: "Back in Black", tier: 1 },
    { id: "h2",  g: "hard", band: "AC/DC", title: "Highway to Hell", year: 1979, album: "Highway to Hell", tier: 1 },
    { id: "h3",  g: "hard", band: "Deep Purple", title: "Smoke on the Water", year: 1972, album: "Machine Head", tier: 1 },
    { id: "h4",  g: "hard", band: "Deep Purple", title: "Highway Star", year: 1972, album: "Machine Head", tier: 1 },
    { id: "h5",  g: "hard", band: "Guns N' Roses", title: "Sweet Child O' Mine", year: 1987, album: "Appetite for Destruction", tier: 1 },
    { id: "h6",  g: "hard", band: "Guns N' Roses", title: "Welcome to the Jungle", year: 1987, album: "Appetite for Destruction", tier: 1 },
    { id: "h7",  g: "hard", band: "Van Halen", title: "Runnin' with the Devil", year: 1978, album: "Van Halen", tier: 1 },
    { id: "h8",  g: "hard", band: "Van Halen", title: "Jump", year: 1984, album: "1984", tier: 1 },
    { id: "h9",  g: "hard", band: "Queen", title: "Bohemian Rhapsody", year: 1975, album: "A Night at the Opera", tier: 1 },
    { id: "h10", g: "hard", band: "Aerosmith", title: "Walk This Way", year: 1975, album: "Toys in the Attic", tier: 1 },
    { id: "h11", g: "hard", band: "Bon Jovi", title: "Livin' on a Prayer", year: 1986, album: "Slippery When Wet", tier: 1 },
    { id: "h12", g: "hard", band: "KISS", title: "Rock and Roll All Nite", year: 1975, album: "Dressed to Kill", tier: 1 },
    { id: "h13", g: "hard", band: "Mötley Crüe", title: "Kickstart My Heart", year: 1989, album: "Dr. Feelgood", tier: 1 },

    // Heavy & Power Metal
    { id: "m1",  g: "heavy", band: "Black Sabbath", title: "Iron Man", year: 1970, album: "Paranoid", tier: 1 },
    { id: "m2",  g: "heavy", band: "Black Sabbath", title: "Paranoid", year: 1970, album: "Paranoid", tier: 1 },
    { id: "m3",  g: "heavy", band: "Iron Maiden", title: "The Trooper", year: 1983, album: "Piece of Mind", tier: 1 },
    { id: "m4",  g: "heavy", band: "Iron Maiden", title: "Fear of the Dark", year: 1992, album: "Fear of the Dark", tier: 1 },
    { id: "m5",  g: "heavy", band: "Judas Priest", title: "Breaking the Law", year: 1980, album: "British Steel", tier: 1 },
    { id: "m6",  g: "heavy", band: "Judas Priest", title: "Painkiller", year: 1990, album: "Painkiller", tier: 1 },
    { id: "m7",  g: "heavy", band: "Dio", title: "Holy Diver", year: 1983, album: "Holy Diver", tier: 1 },
    { id: "m8",  g: "heavy", band: "Ozzy Osbourne", title: "Crazy Train", year: 1980, album: "Blizzard of Ozz", tier: 1 },
    { id: "m9",  g: "heavy", band: "Motörhead", title: "Ace of Spades", year: 1980, album: "Ace of Spades", tier: 1 },
    { id: "m10", g: "heavy", band: "Helloween", title: "I Want Out", year: 1988, album: "Keeper of the Seven Keys Pt. II", tier: 1 },
    { id: "m11", g: "heavy", band: "Blind Guardian", title: "Mirror Mirror", year: 1998, album: "Nightfall in Middle-Earth", tier: 1 },
    { id: "m12", g: "heavy", band: "Rainbow", title: "Stargazer", year: 1976, album: "Rising", tier: 1 },
    { id: "m13", g: "heavy", band: "Accept", title: "Balls to the Wall", year: 1983, album: "Balls to the Wall", tier: 1 },

    // Thrash & Metal Extremo
    { id: "t1",  g: "thrash", band: "Metallica", title: "Master of Puppets", year: 1986, album: "Master of Puppets", tier: 1 },
    { id: "t2",  g: "thrash", band: "Metallica", title: "Enter Sandman", year: 1991, album: "Metallica (Black Album)", tier: 1 },
    { id: "t3",  g: "thrash", band: "Megadeth", title: "Symphony of Destruction", year: 1992, album: "Countdown to Extinction", tier: 1 },
    { id: "t4",  g: "thrash", band: "Megadeth", title: "Holy Wars", year: 1990, album: "Rust in Peace", tier: 1 },
    { id: "t5",  g: "thrash", band: "Slayer", title: "Raining Blood", year: 1986, album: "Reign in Blood", tier: 1 },
    { id: "t6",  g: "thrash", band: "Slayer", title: "Angel of Death", year: 1986, album: "Reign in Blood", tier: 1 },
    { id: "t7",  g: "thrash", band: "Anthrax", title: "Madhouse", year: 1985, album: "Spreading the Disease", tier: 1 },
    { id: "t8",  g: "thrash", band: "Pantera", title: "Walk", year: 1992, album: "Vulgar Display of Power", tier: 1 },
    { id: "t9",  g: "thrash", band: "Pantera", title: "Cowboys from Hell", year: 1990, album: "Cowboys from Hell", tier: 1 },
    { id: "t10", g: "thrash", band: "Sepultura", title: "Roots Bloody Roots", year: 1996, album: "Roots", tier: 1 },
    { id: "t11", g: "thrash", band: "Death", title: "Crystal Mountain", year: 1995, album: "Symbolic", tier: 1 },
    { id: "t12", g: "thrash", band: "Gojira", title: "Stranded", year: 2016, album: "Magma", tier: 1 },
    { id: "t13", g: "thrash", band: "Testament", title: "Practice What You Preach", year: 1989, album: "Practice What You Preach", tier: 1 },

    // Punk, Post-Punk & New Wave
    { id: "p1",  g: "punk", band: "Ramones", title: "Blitzkrieg Bop", year: 1976, album: "Ramones", tier: 1 },
    { id: "p2",  g: "punk", band: "The Clash", title: "London Calling", year: 1979, album: "London Calling", tier: 1 },
    { id: "p3",  g: "punk", band: "The Clash", title: "Should I Stay or Should I Go", year: 1982, album: "Combat Rock", tier: 1 },
    { id: "p4",  g: "punk", band: "Sex Pistols", title: "Anarchy in the U.K.", year: 1977, album: "Never Mind the Bollocks", tier: 1 },
    { id: "p5",  g: "punk", band: "Joy Division", title: "Love Will Tear Us Apart", year: 1980, album: "Single", tier: 1 },
    { id: "p6",  g: "punk", band: "The Cure", title: "Boys Don't Cry", year: 1979, album: "Three Imaginary Boys", tier: 1 },
    { id: "p7",  g: "punk", band: "Green Day", title: "Basket Case", year: 1994, album: "Dookie", tier: 1 },
    { id: "p8",  g: "punk", band: "The Offspring", title: "Self Esteem", year: 1994, album: "Smash", tier: 1 },
    { id: "p9",  g: "punk", band: "Bad Religion", title: "American Jesus", year: 1993, album: "Recipe for Hate", tier: 1 },
    { id: "p10", g: "punk", band: "Misfits", title: "Last Caress", year: 1980, album: "Beware", tier: 1 },
    { id: "p11", g: "punk", band: "Dead Kennedys", title: "Holiday in Cambodia", year: 1980, album: "Fresh Fruit for Rotting Vegetables", tier: 1 },
    { id: "p12", g: "punk", band: "Iggy and the Stooges", title: "Search and Destroy", year: 1973, album: "Raw Power", tier: 1 },
    { id: "p13", g: "punk", band: "Blink-182", title: "All the Small Things", year: 1999, album: "Enema of the State", tier: 1 },

    // Grunge, Stoner & Alternativo 90s
    { id: "g1",  g: "grunge", band: "Nirvana", title: "Smells Like Teen Spirit", year: 1991, album: "Nevermind", tier: 1 },
    { id: "g2",  g: "grunge", band: "Nirvana", title: "Come As You Are", year: 1991, album: "Nevermind", tier: 1 },
    { id: "g3",  g: "grunge", band: "Pearl Jam", title: "Alive", year: 1991, album: "Ten", tier: 1 },
    { id: "g4",  g: "grunge", band: "Pearl Jam", title: "Even Flow", year: 1991, album: "Ten", tier: 1 },
    { id: "g5",  g: "grunge", band: "Soundgarden", title: "Black Hole Sun", year: 1994, album: "Superunknown", tier: 1 },
    { id: "g6",  g: "grunge", band: "Alice in Chains", title: "Man in the Box", year: 1990, album: "Facelift", tier: 1 },
    { id: "g7",  g: "grunge", band: "Alice in Chains", title: "Would?", year: 1992, album: "Dirt", tier: 1 },
    { id: "g8",  g: "grunge", band: "Stone Temple Pilots", title: "Plush", year: 1992, album: "Core", tier: 1 },
    { id: "g9",  g: "grunge", band: "Queens of the Stone Age", title: "No One Knows", year: 2002, album: "Songs for the Deaf", tier: 1 },
    { id: "g10", g: "grunge", band: "Kyuss", title: "Green Machine", year: 1992, album: "Blues for the Red Sun", tier: 1 },
    { id: "g11", g: "grunge", band: "Smashing Pumpkins", title: "1979", year: 1995, album: "Mellon Collie", tier: 1 },
    { id: "g12", g: "grunge", band: "Foo Fighters", title: "Everlong", year: 1997, album: "The Colour and the Shape", tier: 1 },
    { id: "g13", g: "grunge", band: "The White Stripes", title: "Seven Nation Army", year: 2003, album: "Elephant", tier: 1 },

    // Prog, Nu-Metal & Moderno
    { id: "n1",  g: "prog", band: "Rush", title: "Tom Sawyer", year: 1981, album: "Moving Pictures", tier: 1 },
    { id: "n2",  g: "prog", band: "Tool", title: "Schism", year: 2001, album: "Lateralus", tier: 1 },
    { id: "n3",  g: "prog", band: "Dream Theater", title: "Pull Me Under", year: 1992, album: "Images and Words", tier: 1 },
    { id: "n4",  g: "prog", band: "Rage Against the Machine", title: "Killing in the Name", year: 1992, album: "Rage Against the Machine", tier: 1 },
    { id: "n5",  g: "prog", band: "System of a Down", title: "Chop Suey!", year: 2001, album: "Toxicity", tier: 1 },
    { id: "n6",  g: "prog", band: "System of a Down", title: "Toxicity", year: 2001, album: "Toxicity", tier: 1 },
    { id: "n7",  g: "prog", band: "Linkin Park", title: "In the End", year: 2000, album: "Hybrid Theory", tier: 1 },
    { id: "n8",  g: "prog", band: "Slipknot", title: "Duality", year: 2004, album: "Vol. 3", tier: 1 },
    { id: "n9",  g: "prog", band: "Korn", title: "Freak on a Leash", year: 1998, album: "Follow the Leader", tier: 1 },
    { id: "n10", g: "prog", band: "Deftones", title: "My Own Summer", year: 1997, album: "Around the Fur", tier: 1 },
    { id: "n11", g: "prog", band: "Muse", title: "Plug In Baby", year: 2001, album: "Origin of Symmetry", tier: 1 },
    { id: "n12", g: "prog", band: "Rammstein", title: "Du Hast", year: 1997, album: "Sehnsucht", tier: 1 },
    { id: "n13", g: "prog", band: "Mastodon", title: "Blood and Thunder", year: 2004, album: "Leviathan", tier: 1 },

    // Rock & Metal en Español
    { id: "e1",  g: "espanol", band: "Extremoduro", title: "So Payaso", year: 1996, album: "Agila", tier: 1 },
    { id: "e2",  g: "espanol", band: "Extremoduro", title: "Standby", year: 2002, album: "Yo, minoría absoluta", tier: 1 },
    { id: "e3",  g: "espanol", band: "Héroes del Silencio", title: "Entre dos tierras", year: 1990, album: "Senderos de traición", tier: 1 },
    { id: "e4",  g: "espanol", band: "Barón Rojo", title: "Resistiré", year: 1982, album: "Volumen brutal", tier: 1 },
    { id: "e5",  g: "espanol", band: "Barón Rojo", title: "Los rockeros van al infierno", year: 1982, album: "Volumen brutal", tier: 1 },
    { id: "e6",  g: "espanol", band: "Platero y Tú", title: "El roce de tu cuerpo", year: 1992, album: "Muy deficiente", tier: 1 },
    { id: "e7",  g: "espanol", band: "Marea", title: "Corazón de mimbre", year: 2002, album: "Besos de perro", tier: 1 },
    { id: "e8",  g: "espanol", band: "Mägo de Oz", title: "Fiesta Pagana", year: 2000, album: "Finisterra", tier: 1 },
    { id: "e9",  g: "espanol", band: "Soda Stereo", title: "De música ligera", year: 1990, album: "Canción animal", tier: 1 },
    { id: "e10", g: "espanol", band: "Ángeles del Infierno", title: "Maldito sea tu nombre", year: 1984, album: "Pacto con el diablo", tier: 1 },
    { id: "e11", g: "espanol", band: "Loquillo y Trogloditas", title: "Cadillac Solitario", year: 1983, album: "El ritmo del garaje", tier: 1 },
    { id: "e12", g: "espanol", band: "Saratoga", title: "Perro Traidor", year: 2000, album: "Vientos de guerra", tier: 1 },
    { id: "e13", g: "espanol", band: "Barricada", title: "En blanco y negro", year: 1991, album: "Por instinto", tier: 1 }
  ];

  let SONGS = [...BASE_SONGS];

  function mergeCatalog(extraSongs) {
    if (!Array.isArray(extraSongs) || !extraSongs.length) return;
    const seen = new Set(SONGS.map((s) => `${s.g}::${s.band.toLowerCase()}::${s.title.toLowerCase()}`));
    const merged = [...SONGS];
    for (const s of extraSongs) {
      if (!s || !s.g || !s.band || !s.title || !GENRE_MAP[s.g]) continue;
      const key = `${s.g}::${String(s.band).toLowerCase()}::${String(s.title).toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({
        id: String(s.id || `ext_${merged.length}`),
        g: s.g,
        band: String(s.band),
        title: String(s.title),
        year: Number(s.year) || 1990,
        album: String(s.album || "Catálogo"),
        tier: Number(s.tier) || 2
      });
    }
    SONGS = merged;
  }

  async function loadExternalCatalog() {
    try {
      const res = await fetch("./catalog.json?v=0.3.0", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.songs;
      if (Array.isArray(list)) {
        mergeCatalog(list);
      }
    } catch {
      // En file:// o sin red se mantiene BASE_SONGS sin errores
    }
  }

  /* ==================== 3. RIFFS DISTORSIONADOS (100 % OFFLINE) ==================== */

  const RIFFS = [
    {
      id: "r_smoke", g: "hard", band: "Deep Purple", title: "Smoke on the Water", bpm: 112,
      notes: [[55,1,true],[58,1,true],[60,1.5,true],[55,1,true],[58,1,true],[61,0.5,true],[60,2,true],[55,1,true],[58,1,true],[60,1.5,true],[58,1,true],[55,2,true]],
      tab: "G|--0--3--5---0--3--6-5---0--3--5---3--0--|\nD|--0--3--5---0--3--6-5---0--3--5---3--0--|"
    },
    {
      id: "r_back", g: "hard", band: "AC/DC", title: "Back in Black", bpm: 96,
      notes: [[40,1.5,true],[0,0.5,false],[50,0.35,true],[50,0.35,true],[50,0.8,true],[0,0.5,false],[45,0.35,true],[45,0.35,true],[45,0.8,true],[67,0.5,false],[64,0.5,false],[62,0.5,false],[59,0.5,false]],
      tab: "E|--0-------3-0-------------|\nA|------0-0-0---2-0---------|\nD|----0-0-0-------2-0-------|"
    },
    {
      id: "r_sunshine", g: "classic", band: "Cream", title: "Sunshine of Your Love", bpm: 114,
      notes: [[50,0.5,false],[50,0.5,false],[48,0.5,false],[50,0.5,false],[0,0.5,false],[45,0.5,false],[44,0.5,false],[43,0.5,false],[38,0.75,false],[41,0.5,false],[38,1.25,false]],
      tab: "D|--12-12-10-12-------------|\nA|--------------12-11-10----|\nE|-----------------------10-|"
    },
    {
      id: "r_satisf", g: "classic", band: "The Rolling Stones", title: "(I Can't Get No) Satisfaction", bpm: 136,
      notes: [[47,1,true],[47,0.5,true],[0,0.5,false],[47,0.5,true],[49,0.5,true],[50,1,true],[50,0.5,true],[50,0.5,true],[49,0.5,true],[49,0.5,true],[47,1.5,true]],
      tab: "A|--2-2---2-4-5---5-5-4-4-2-|"
    },
    {
      id: "r_ironman", g: "heavy", band: "Black Sabbath", title: "Iron Man", bpm: 100,
      notes: [[47,1.5,true],[50,1.5,true],[50,0.75,true],[52,0.75,true],[52,1,true],[55,0.35,true],[54,0.35,true],[55,0.35,true],[54,0.35,true],[55,0.35,true],[50,1,true],[50,0.75,true],[52,1.25,true]],
      tab: "A|--2---5---5-7-7---10-9-10-9-10-5-5-7--|\nE|--0---3---3-5-5---8--7-8--7-8--3-3-5--|"
    },
    {
      id: "r_breaking", g: "heavy", band: "Judas Priest", title: "Breaking the Law", bpm: 148,
      notes: [[45,0.5,true],[47,0.5,true],[48,0.5,true],[45,0.5,true],[47,0.5,true],[48,0.5,true],[45,0.5,true],[47,0.5,true],[48,0.5,true],[41,0.5,true],[43,0.5,true],[45,0.5,true],[41,0.5,true],[43,0.5,true],[45,0.5,true],[43,0.5,true]],
      tab: "A|--0-2-3-0-2-3-0-2-3-------|\nE|--------------------1-3-5-|"
    },
    {
      id: "r_sandman", g: "thrash", band: "Metallica", title: "Enter Sandman", bpm: 123,
      notes: [[40,0.75,false],[52,0.5,false],[55,0.5,false],[46,0.5,false],[45,0.5,false],[52,0.75,false],[40,0.75,false],[52,0.5,false],[55,0.5,false],[46,0.5,false],[45,0.5,false],[52,0.75,false]],
      tab: "A|----7-------7-----|\nD|------5-------5---|\nE|--0-----6-5-----0-|"
    },
    {
      id: "r_symphony", g: "thrash", band: "Megadeth", title: "Symphony of Destruction", bpm: 140,
      notes: [[41,0.5,true],[40,1.5,true],[0,0.5,false],[41,0.5,true],[40,1.5,true],[0,0.5,false],[41,0.5,true],[40,0.5,true],[43,0.5,true],[41,0.5,true],[40,1.5,true]],
      tab: "E|--1-0---1-0---1-0-3-1-0---|\nA|--3-2---3-2---3-2-5-3-2---|"
    },
    {
      id: "r_blitz", g: "punk", band: "Ramones", title: "Blitzkrieg Bop", bpm: 176,
      notes: [[45,0.5,true],[45,0.5,true],[45,0.5,true],[45,0.5,true],[45,0.5,true],[45,0.5,true],[50,0.5,true],[50,0.5,true],[52,0.5,true],[52,0.5,true],[45,0.5,true],[45,0.5,true],[45,0.5,true],[45,0.5,true]],
      tab: "A|--0-0-0-0-0-0-5-5-7-7-0-0-|\nE|--5-5-5-5-5-5-x-x-x-x-5-5-|"
    },
    {
      id: "r_london", g: "punk", band: "The Clash", title: "London Calling", bpm: 134,
      notes: [[40,0.5,true],[40,0.5,true],[40,0.5,true],[40,0.5,true],[47,1,true],[45,1,true],[43,0.5,true],[43,0.5,true],[43,0.5,true],[43,0.5,true],[40,1.5,true]],
      tab: "E|--0-0-0-0-7-5-3-3-3-3-0---|"
    },
    {
      id: "r_teen", g: "grunge", band: "Nirvana", title: "Smells Like Teen Spirit", bpm: 117,
      notes: [[41,0.5,true],[41,0.5,true],[41,0.5,true],[46,0.5,true],[46,1,true],[44,0.5,true],[44,0.5,true],[44,0.5,true],[49,0.5,true],[49,1,true]],
      tab: "A|--3-3-3-1-1---6-6-6-4-4---|\nE|--1-1-1-x-x---4-4-4-x-x---|"
    },
    {
      id: "r_seven", g: "grunge", band: "The White Stripes", title: "Seven Nation Army", bpm: 124,
      notes: [[40,1.5,true],[40,0.5,true],[43,0.75,true],[40,0.75,true],[38,0.5,true],[36,2,true],[35,2,true]],
      tab: "A|--7---7-10-7-5-3---2------|"
    },
    {
      id: "r_killing", g: "prog", band: "Rage Against the Machine", title: "Killing in the Name", bpm: 92,
      notes: [[38,0.5,true],[38,0.5,true],[50,0.5,false],[49,0.5,false],[50,0.5,false],[38,0.5,true],[38,0.5,true],[50,0.5,false],[49,0.5,false],[50,0.5,false],[41,0.5,true],[40,0.5,true],[38,1,true]],
      tab: "Drop D:\nD|--0-0-12-11-12-0-0-3-2-0--|"
    },
    {
      id: "r_duhast", g: "prog", band: "Rammstein", title: "Du Hast", bpm: 125,
      notes: [[40,0.5,true],[40,0.5,true],[43,0.5,true],[40,0.5,true],[45,0.5,true],[40,0.5,true],[43,0.5,true],[40,0.5,true],[47,0.5,true],[45,0.5,true],[43,0.5,true],[40,1,true]],
      tab: "E|--0-0-3-0-5-0-3-0-7-5-3-0-|"
    },
    {
      id: "r_entre", g: "espanol", band: "Héroes del Silencio", title: "Entre dos tierras", bpm: 142,
      notes: [[47,0.5,false],[54,0.5,false],[59,0.5,false],[54,0.5,false],[50,0.5,false],[54,0.5,false],[59,0.5,false],[54,0.5,false],[43,0.5,false],[50,0.5,false],[55,0.5,false],[50,0.5,false],[45,0.5,false],[52,0.5,false],[57,0.5,false],[52,0.5,false]],
      tab: "B|--0---3---0---2---|\nG|----4---4---0---2-|\nD|--4---4---0---2---|"
    },
    {
      id: "r_resistire", g: "espanol", band: "Barón Rojo", title: "Resistiré", bpm: 150,
      notes: [[40,0.5,true],[40,0.5,true],[43,0.5,true],[45,1,true],[40,0.5,true],[40,0.5,true],[43,0.5,true],[47,0.5,true],[45,1,true],[43,0.5,true],[42,0.5,true],[40,1.5,true]],
      tab: "E|--0-0-3-5---0-0-3-7-5-3-2-0-|"
    }
  ];

  /* ==================== 4. BANCO DE TRIVIAL RÁPIDO ==================== */

  const TRIVIA = [
    { g: "classic", q: "¿Qué guitarrista tocó el solo de 'Stairway to Heaven' con una Fender Telecaster de 1959?", opts: ["Jimmy Page", "Eric Clapton", "David Gilmour", "Keith Richards"], a: 0, info: "Jimmy Page grabó el mítico solo con su Telecaster 'Dragon', aunque en directo usaba su Gibson EDS-1275 de doble mástil." },
    { g: "classic", q: "¿Qué disco de Pink Floyd incluye una caja registradora abriendo el tema 'Money'?", opts: ["The Dark Side of the Moon", "Wish You Were Here", "Animals", "The Wall"], a: 0, info: "'Money' está en compás de 7/4 y pertenece a 'The Dark Side of the Moon' (1973)." },
    { g: "classic", q: "¿Cómo se llamaba la banda de blues-rock de Eric Clapton, Jack Bruce y Ginger Baker?", opts: ["Cream", "The Yardbirds", "Blind Faith", "Free"], a: 0, info: "Cream fue el primer gran 'power trio' del rock pesado y publicó 'Sunshine of Your Love' en 1967." },
    { g: "hard", q: "¿Qué guitarrista popularizó el 'tapping' a dos manos con el instrumental 'Eruption' (1978)?", opts: ["Eddie Van Halen", "Slash", "Angus Young", "Ritchie Blackmore"], a: 0, info: "Eddie Van Halen revolucionó la guitarra eléctrica en 1978 con 'Eruption' en el debut homónimo de Van Halen." },
    { g: "hard", q: "¿Qué suceso real inspiró la letra de 'Smoke on the Water' de Deep Purple?", opts: ["El incendio del Casino de Montreux", "Un apagón en Londres", "Una tormenta en Woodstock", "Un accidente de avión"], a: 0, info: "Un asistente disparó una bengala durante un concierto de Frank Zappa en Montreux (1971) y el humo cubrió el lago Lemán." },
    { g: "hard", q: "¿En homenaje a qué vocalista fallecido grabó AC/DC el álbum 'Back in Black' (1980)?", opts: ["Bon Scott", "Phil Lynott", "Freddie Mercury", "Ronnie James Dio"], a: 0, info: "Tras la muerte de Bon Scott en febrero de 1980, Brian Johnson se unió a AC/DC y grabaron uno de los discos más vendidos de la historia." },
    { g: "heavy", q: "¿Por qué Tony Iommi (Black Sabbath) afinaba su guitarra más grave y usaba prótesis en los dedos?", opts: ["Perdió las puntas de dos dedos en una fábrica", "Para imitar a un contrabajo", "Por una apuesta con Ozzy", "Porque se le rompían las cuerdas"], a: 0, info: "Su accidente industrial le llevó a aflojar las cuerdas bajando la afinación, creando por accidente el sonido oscuro del Heavy Metal." },
    { g: "heavy", q: "¿Quién popularizó el gesto universal de los 'cuernos del metal' (Maloik) en los escenarios?", opts: ["Ronnie James Dio", "Rob Halford", "Bruce Dickinson", "Lemmy Kilmister"], a: 0, info: "Dio lo aprendió de su abuela italiana para ahuyentar el mal de ojo y lo adoptó al entrar en Black Sabbath en 1979." },
    { g: "heavy", q: "¿Cómo se llama la inseparable mascota que aparece en las portadas de Iron Maiden?", opts: ["Eddie", "Vic Rattlehead", "Snaggletooth", "Murray"], a: 0, info: "Eddie the Head fue creado por Derek Riggs y debutó en la portada del primer disco de Iron Maiden en 1980." },
    { g: "thrash", q: "¿Qué cuatro bandas forman el famoso 'Big Four' del Thrash Metal estadounidense?", opts: ["Metallica, Megadeth, Slayer y Anthrax", "Metallica, Pantera, Slayer y Exodus", "Megadeth, Testament, Slayer y Kreator", "Metallica, Sepultura, Anthrax y Pantera"], a: 0, info: "El 'Big Four' se reunió por primera vez en el mismo escenario en la gira Sonisphere de 2010." },
    { g: "thrash", q: "¿En qué banda tocaba Dave Mustaine antes de fundar Megadeth en 1983?", opts: ["Metallica", "Slayer", "Exodus", "Anthrax"], a: 0, info: "Mustaine fue el primer guitarrista solista de Metallica y coescribió varios temas de 'Kill 'Em All' y 'Ride the Lightning'." },
    { g: "thrash", q: "¿Qué legendario guitarrista de Pantera era famoso por su guitarra Dean con dibujo de rayos?", opts: ["Dimebag Darrell", "Zakk Wylde", "Kerry King", "Marty Friedman"], a: 0, info: "Dimebag Darrell definió el Groove Metal de los 90 con riffs demoledores como 'Walk' y 'Cowboys from Hell'." },
    { g: "punk", q: "¿Qué club de Nueva York fue la cuna de Ramones, Blondie, Television y Talking Heads?", opts: ["CBGB", "The Cavern", "Whisky a Go Go", "Marquee Club"], a: 0, info: "El CBGB (Country, BlueGrass, and Blues) en el Bowery de Manhattan se convirtió en el templo del punk neoyorquino." },
    { g: "punk", q: "¿Con qué técnica tocaba casi todos sus riffs Johnny Ramone para lograr ese muro de sonido?", opts: ["Solo golpes hacia abajo (downpicking)", "Dedos sin púa", "Arco de violín", "Slide de cristal"], a: 0, info: "Johnny Ramone tocaba acordes de cejilla rapidísimos exclusivamente con púa hacia abajo." },
    { g: "punk", q: "¿Qué banda británica mezcló punk con reggae, ska y rockabilly en el doble álbum 'London Calling'?", opts: ["The Clash", "Sex Pistols", "The Damned", "Buzzcocks"], a: 0, info: "Publicado en diciembre de 1979, 'London Calling' es considerado uno de los discos más influyentes de la historia del rock." },
    { g: "grunge", q: "¿Qué ciudad estadounidense fue el epicentro del movimiento Grunge a principios de los 90?", opts: ["Seattle", "Detroit", "Los Ángeles", "Austin"], a: 0, info: "Nirvana, Pearl Jam, Soundgarden y Alice in Chains surgieron de la escena de Seattle y el sello Sub Pop." },
    { g: "grunge", q: "¿Qué batería de Nirvana fundó después Foo Fighters grabando casi todos los instrumentos del primer disco?", opts: ["Dave Grohl", "Chad Channing", "Matt Cameron", "Taylor Hawkins"], a: 0, info: "Tras el final de Nirvana en 1994, Dave Grohl grabó él solo las maquetas que dieron origen a Foo Fighters." },
    { g: "grunge", q: "¿De qué mítica banda de Stoner Rock salió Josh Homme antes de liderar Queens of the Stone Age?", opts: ["Kyuss", "Monster Magnet", "Sleep", "Fu Manchu"], a: 0, info: "Kyuss tocaba en fiestas ilegales en el desierto de California usando amplificadores de bajo para la guitarra." },
    { g: "prog", q: "¿En qué afinación está compuesto el riff principal de 'Killing in the Name' (Rage Against the Machine)?", opts: ["Drop D", "Estándar en Mi", "Open G", "Drop A"], a: 0, info: "Tom Morello bajó la 6ª cuerda a Re (Drop D), técnica clave para el peso del rock alternativo y nu-metal de los 90." },
    { g: "prog", q: "¿Qué trío canadiense de Rock Progresivo contaba con el virtuoso batería Neil Peart?", opts: ["Rush", "Genesis", "Yes", "King Crimson"], a: 0, info: "Geddy Lee, Alex Lifeson y Neil Peart llevaron el rock progresivo a estadios con discos como 'Moving Pictures' (1981)." },
    { g: "prog", q: "¿Qué banda de metal progresivo construyó el tema 'Lateralus' siguiendo la secuencia de Fibonacci?", opts: ["Tool", "Dream Theater", "Opeth", "Meshuggah"], a: 0, info: "Tool sincronizó las sílabas de la voz y los compases (9/8, 8/8, 7/8) con la famosa sucesión matemática." },
    { g: "espanol", q: "¿En qué estudio mítico de Londres grabó Barón Rojo su obra maestra 'Volumen brutal' (1982)?", opts: ["Kingsway Studios (de Ian Gillan)", "Abbey Road", "Electric Lady", "Sun Studio"], a: 0, info: "Ian Gillan (cantante de Deep Purple) era el dueño del estudio y el disco incluso se editó en inglés para Europa." },
    { g: "espanol", q: "¿Qué guitarrista fundó Platero y Tú antes de triunfar con Fito & Fitipaldis?", opts: ["Fito Cabrales", "Iñaki 'Uoho' Antón", "Robe Iniesta", "Juan Valdivia"], a: 0, info: "Fito Cabrales e Iñaki 'Uoho' Antón forjaron algunos de los mejores discos de rock urbano en español de los 90." },
    { g: "espanol", q: "¿De qué ciudad española salieron Héroes del Silencio?", opts: ["Zaragoza", "Bilbao", "Madrid", "Sevilla"], a: 0, info: "Formados en Zaragoza en 1984, arrasaron en España, Latinoamérica y Alemania con 'Senderos de traición' y 'El espíritu del vino'." }
  ];

  /* ==================== 5. ESTADO Y PERSISTENCIA ==================== */

  function createDefaultState() {
    const mastery = {};
    GENRES.forEach((g) => {
      mastery[g.id] = { correct: 0, total: 0 };
    });
    return {
      audioMode: "hybrid",
      festivalBest: 0,
      gamesPlayed: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      bestStreak: 0,
      mastery,
      daily: {
        lastDate: "",
        streak: 0,
        lastResult: null
      }
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        mastery: { ...def.mastery, ...(parsed.mastery || {}) },
        daily: { ...def.daily, ...(parsed.daily || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  /* ==================== 6. MOTOR DE AUDIO HÍBRIDO ==================== */

  let audioCtx = null;
  let currentHtmlAudio = null;
  let previewStopTimer = null;
  let activeOscNodes = [];
  const itunesCache = new Map();

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function stopAllAudio() {
    if (previewStopTimer) {
      clearTimeout(previewStopTimer);
      previewStopTimer = null;
    }
    if (currentHtmlAudio) {
      try {
        currentHtmlAudio.pause();
        currentHtmlAudio.currentTime = 0;
      } catch {}
      currentHtmlAudio = null;
    }
    activeOscNodes.forEach((n) => {
      try { n.stop(); } catch {}
    });
    activeOscNodes = [];
    setAudioVisuals(false);
  }

  function setAudioVisuals(playing, statusText) {
    const disc = $("vinyl-disc");
    const eq = $("eq-bars");
    const st = $("audio-status");
    if (disc) disc.classList.toggle("spinning", playing);
    if (eq) eq.classList.toggle("active", playing);
    if (st && statusText !== undefined) st.textContent = statusText;
  }

  function makeDistortionCurve(amount = 140) {
    const samples = 44100;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function playSynthRiff(riff) {
    stopAllAudio();
    const ctx = ensureAudioCtx();
    if (!ctx) {
      setAudioVisuals(false, "Tu navegador no soporta Web Audio.");
      return;
    }

    const beatSec = 60 / riff.bpm;
    const now = ctx.currentTime + 0.06;

    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(170);
    shaper.oversample = "2x";

    const cabFilter = ctx.createBiquadFilter();
    cabFilter.type = "lowpass";
    cabFilter.frequency.value = 2500;
    cabFilter.Q.value = 1.6;

    const midBoost = ctx.createBiquadFilter();
    midBoost.type = "peaking";
    midBoost.frequency.value = 950;
    midBoost.gain.value = 4.5;

    const master = ctx.createGain();
    master.gain.value = 0.28;

    shaper.connect(midBoost);
    midBoost.connect(cabFilter);
    cabFilter.connect(master);
    master.connect(ctx.destination);

    let t = now;
    riff.notes.forEach(([midi, beats, isPower]) => {
      const dur = beats * beatSec;
      if (midi > 0) {
        const freqs = isPower ? [midiToFreq(midi), midiToFreq(midi + 7)] : [midiToFreq(midi)];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = idx === 0 ? "sawtooth" : "square";
          osc.frequency.setValueAtTime(f, t);

          noteGain.gain.setValueAtTime(0.001, t);
          noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.65 : 0.35, t + 0.015);
          noteGain.gain.exponentialRampToValueAtTime(0.01, t + dur * 0.92);

          osc.connect(noteGain);
          noteGain.connect(shaper);
          osc.start(t);
          osc.stop(t + dur);
          activeOscNodes.push(osc);
        });
      }
      t += dur;
    });

    const totalDur = t - now;
    const numBeats = Math.floor(totalDur / beatSec);
    for (let b = 0; b < numBeats; b++) {
      const bt = now + b * beatSec;
      const kick = ctx.createOscillator();
      const kGain = ctx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(b % 2 === 0 ? 120 : 180, bt);
      kick.frequency.exponentialRampToValueAtTime(42, bt + 0.09);
      kGain.gain.setValueAtTime(0.16, bt);
      kGain.gain.exponentialRampToValueAtTime(0.001, bt + 0.1);
      kick.connect(kGain);
      kGain.connect(ctx.destination);
      kick.start(bt);
      kick.stop(bt + 0.11);
      activeOscNodes.push(kick);
    }

    setAudioVisuals(true, `🎸 Riff distorsionado (${riff.bpm} BPM · Offline)`);
    previewStopTimer = setTimeout(() => {
      setAudioVisuals(false, "Pulsa 'Escuchar de nuevo' para repetir el riff");
    }, Math.ceil(totalDur * 1000) + 120);
  }

  function fetchItunesPreview(song) {
    const cleanTitle = String(song.title).replace(/\s*\(Sesión \d+\)$/i, "");
    const cacheKey = `${song.band}::${cleanTitle}`;
    if (itunesCache.has(cacheKey)) return Promise.resolve(itunesCache.get(cacheKey));
    return new Promise((resolve) => {
      const cbName = "distorsionItunesCb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
      const script = document.createElement("script");
      let settled = false;

      const finish = (val) => {
        if (settled) return;
        settled = true;
        delete window[cbName];
        if (script.parentNode) script.parentNode.removeChild(script);
        itunesCache.set(cacheKey, val);
        resolve(val);
      };

      const timer = setTimeout(() => finish(null), 6000);

      window[cbName] = (data) => {
        clearTimeout(timer);
        const match = (data && data.results ? data.results : []).find((r) => r.previewUrl);
        finish(match ? match.previewUrl : null);
      };

      script.onerror = () => {
        clearTimeout(timer);
        finish(null);
      };

      const term = encodeURIComponent(`${song.band} ${cleanTitle}`);
      script.src = `https://itunes.apple.com/search?term=${term}&entity=song&limit=5&callback=${cbName}`;
      document.head.appendChild(script);
    });
  }

  async function playVinylPreview(song) {
    stopAllAudio();
    setAudioVisuals(false, "Conectando con el vinilo original...");
    const previewUrl = await fetchItunesPreview(song);
    if (!previewUrl) {
      setAudioVisuals(false, "Sin señal de estudio: pulsa de nuevo o cambia a modo Offline.");
      return false;
    }
    try {
      const audio = new Audio(previewUrl);
      audio.volume = 0.85;
      currentHtmlAudio = audio;
      await audio.play();
      setAudioVisuals(true, "💿 Sonando grabación original (fragmento 9s)");
      previewStopTimer = setTimeout(() => {
        if (currentHtmlAudio === audio) {
          audio.pause();
          setAudioVisuals(false, "Fragmento terminado · Pulsa para volver a oírlo");
        }
      }, 9000);
      return true;
    } catch {
      setAudioVisuals(false, "Pulsa ▶ ESCUCHAR DE NUEVO para activar el sonido");
      return false;
    }
  }

  function playSfx(ok) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = ok ? [330, 440, 659] : [180, 145];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = ok ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      gain.gain.setValueAtTime(0.12, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.2);
    });
  }

  /* ==================== 7. GENERADOR DE PREGUNTAS ==================== */

  function createRng(seedNum) {
    let s = seedNum >>> 0;
    return function () {
      s += 0x6d2b79f5;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng = Math.random) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickWeightedSong(pool, rng, usedIds, prefix = "v_") {
    const fresh = pool.filter((s) => !usedIds.has(prefix + s.id));
    const candidates = fresh.length ? fresh : pool;
    const weighted = [];
    for (const s of candidates) {
      const weight = s.tier === 1 ? 4 : s.tier === 2 ? 2 : 1;
      for (let w = 0; w < weight; w++) weighted.push(s);
    }
    const chosen = weighted[Math.floor(rng() * weighted.length)] || candidates[0];
    usedIds.add(prefix + chosen.id);
    return chosen;
  }

  function uniqueBands(songs) {
    return [...new Set(songs.map((s) => s.band))];
  }

  function buildQuestion(genreFilter = null, rng = Math.random, usedIds = new Set()) {
    const poolTypes = state.audioMode === "offline"
      ? ["riff", "intruso", "timeline", "trivial", "riff", "trivial"]
      : ["vinilo", "riff", "intruso", "timeline", "trivial", "vinilo"];

    const pickedType = poolTypes[Math.floor(rng() * poolTypes.length)];
    const songsPool = genreFilter ? SONGS.filter((s) => s.g === genreFilter) : SONGS;

    if (pickedType === "riff") {
      const riffPool = genreFilter ? RIFFS.filter((r) => r.g === genreFilter) : RIFFS;
      const fresh = riffPool.filter((r) => !usedIds.has(r.id));
      const riff = (fresh.length ? fresh : riffPool)[Math.floor(rng() * (fresh.length || riffPool.length))];
      if (riff) {
        usedIds.add(riff.id);
        const correctLabel = `${riff.band} — ${riff.title}`;
        const distractors = shuffle(
          BASE_SONGS.filter((s) => s.band !== riff.band && (genreFilter ? s.g === genreFilter : true)),
          rng
        )
          .slice(0, 3)
          .map((s) => `${s.band} — ${s.title}`);

        const opts = shuffle([correctLabel, ...distractors], rng);
        return {
          type: "riff",
          typeLabel: "🎸 RIFF AL DESNUDO",
          genreId: riff.g,
          audioKind: "riff",
          riff,
          question: "Escucha este riff con guitarra distorsionada. ¿Qué himno es?",
          subtext: "Audio sintetizado en directo · 100 % offline",
          options: opts,
          correctIndex: opts.indexOf(correctLabel),
          detail: `¡Es "${riff.title}" de ${riff.band}! (${GENRE_MAP[riff.g].name})`,
          tab: riff.tab
        };
      }
    }

    if (pickedType === "vinilo" && state.audioMode === "hybrid") {
      const song = pickWeightedSong(songsPool, rng, usedIds, "v_");
      const askGenre = !genreFilter && rng() < 0.35;

      if (askGenre) {
        const correctGenre = GENRE_MAP[song.g].name;
        const others = shuffle(GENRES.filter((g) => g.id !== song.g), rng)
          .slice(0, 3)
          .map((g) => g.name);
        const opts = shuffle([correctGenre, ...others], rng);
        return {
          type: "vinilo",
          typeLabel: "💿 VINILO REAL",
          genreId: song.g,
          audioKind: "vinyl",
          song,
          question: "Escucha el fragmento original: ¿a qué subgénero pertenece?",
          subtext: "Fragmento de estudio de 9 segundos",
          options: opts,
          correctIndex: opts.indexOf(correctGenre),
          detail: `Sonaba "${song.title}" de ${song.band} (${song.year}) — ${correctGenre}.`
        };
      } else {
        const correctLabel = `${song.band} — ${song.title}`;
        const distractors = shuffle(
          songsPool.filter((s) => s.band !== song.band),
          rng
        )
          .slice(0, 3)
          .map((s) => `${s.band} — ${s.title}`);
        const opts = shuffle([correctLabel, ...distractors], rng);
        return {
          type: "vinilo",
          typeLabel: "💿 VINILO REAL",
          genreId: song.g,
          audioKind: "vinyl",
          song,
          question: "Suena el disco original. ¿Qué banda y canción estás escuchando?",
          subtext: "Fragmento de estudio de 9 segundos",
          options: opts,
          correctIndex: opts.indexOf(correctLabel),
          detail: `Era "${song.title}" de ${song.band}, del álbum "${song.album}" (${song.year}).`
        };
      }
    }

    if (pickedType === "intruso") {
      const targetGenreId = genreFilter || GENRES[Math.floor(rng() * GENRES.length)].id;
      const inBands = shuffle(uniqueBands(SONGS.filter((s) => s.g === targetGenreId)), rng).slice(0, 3);
      const outSongs = SONGS.filter((s) => s.g !== targetGenreId);
      const intrusoSong = outSongs[Math.floor(rng() * outSongs.length)];
      const opts = shuffle([...inBands, intrusoSong.band], rng);
      return {
        type: "intruso",
        typeLabel: "🕵️ EL INTRUSO",
        genreId: targetGenreId,
        audioKind: null,
        question: `Caza al INTRUSO: ¿qué banda NO pertenece a ${GENRE_MAP[targetGenreId].name}?`,
        subtext: "Tres encajan en el estilo y una se ha colado",
        options: opts,
        correctIndex: opts.indexOf(intrusoSong.band),
        detail: `${intrusoSong.band} es el intruso: pertenece a ${GENRE_MAP[intrusoSong.g].name}.`
      };
    }

    if (pickedType === "timeline") {
      const byYear = [];
      const seenYears = new Set();
      for (const s of shuffle(songsPool.length >= 8 ? songsPool : SONGS, rng)) {
        if (!seenYears.has(s.year)) {
          seenYears.add(s.year);
          byYear.push(s);
        }
        if (byYear.length === 4) break;
      }
      const askOldest = rng() < 0.5;
      const sorted = [...byYear].sort((a, b) => (askOldest ? a.year - b.year : b.year - a.year));
      const winner = sorted[0];
      const opts = byYear.map((s) => `${s.band} — ${s.title}`);
      const winnerLabel = `${winner.band} — ${winner.title}`;
      return {
        type: "timeline",
        typeLabel: "📅 LÍNEA TEMPORAL",
        genreId: winner.g,
        audioKind: null,
        question: askOldest
          ? "¿Cuál de estos temazos se publicó PRIMERO?"
          : "¿Cuál de estos temazos es el MÁS RECIENTE?",
        subtext: "Pon a prueba tu cronología rockera",
        options: opts,
        correctIndex: opts.indexOf(winnerLabel),
        detail: `"${winner.title}" de ${winner.band} salió en ${winner.year} (álbum "${winner.album}").`
      };
    }

    const tPool = genreFilter ? TRIVIA.filter((t) => t.g === genreFilter) : TRIVIA;
    const freshT = tPool.filter((t) => !usedIds.has("tr_" + t.q));
    const item = (freshT.length ? freshT : tPool)[Math.floor(rng() * (freshT.length || tPool.length))];
    usedIds.add("tr_" + item.q);
    const correctText = item.opts[item.a];
    const shuffledOpts = shuffle(item.opts, rng);
    return {
      type: "trivial",
      typeLabel: "⚡ TRIVIAL RÁPIDO",
      genreId: item.g,
      audioKind: null,
      question: item.q,
      subtext: "",
      options: shuffledOpts,
      correctIndex: shuffledOpts.indexOf(correctText),
      detail: item.info
    };
  }

  /* ==================== 8. MOTOR DE PARTIDA ==================== */

  const ROUND_SECONDS = 18;
  let game = null;
  let roundTimer = null;
  let duel = null;

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function dateSeed(key) {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function switchView(viewName) {
    stopAllAudio();
    clearInterval(roundTimer);
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add("active");
    const btn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
    if (btn) btn.classList.add("active");

    if (viewName === "jugar") {
      showPlayMenu();
      renderGenreGrid();
    } else if (viewName === "diario") {
      renderDailyView();
    } else if (viewName === "adn") {
      renderAdnView();
    }
  }

  function showPlayMenu() {
    $("play-menu").classList.remove("hidden");
    $("game-arena").classList.add("hidden");
    $("game-results").classList.add("hidden");
    $("festival-best").textContent = `${state.festivalBest} pts`;
    $("audio-mode-pill").textContent = state.audioMode === "hybrid" ? `Híbrido · ${SONGS.length} temas` : "Solo Offline 🔌";
    $("header-streak").textContent = String(state.bestStreak);
  }

  function startSession(config) {
    ensureAudioCtx();
    stopAllAudio();
    clearInterval(roundTimer);

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $("view-jugar").classList.add("active");

    $("play-menu").classList.add("hidden");
    $("game-results").classList.add("hidden");
    $("game-arena").classList.remove("hidden");

    game = {
      mode: config.mode,
      genreId: config.genreId || null,
      maxRounds: config.maxRounds || null,
      lives: config.lives || null,
      round: 0,
      score: 0,
      correct: 0,
      streak: 0,
      bestSessionStreak: 0,
      answered: false,
      currentQ: null,
      usedIds: new Set(),
      rng: config.rng || Math.random,
      dailyEmojis: [],
      duelPlayerIdx: config.duelPlayerIdx ?? null
    };

    nextRound();
  }

  function nextRound() {
    stopAllAudio();
    clearInterval(roundTimer);

    if (game.lives !== null && game.lives <= 0) {
      finishSession();
      return;
    }
    if (game.maxRounds !== null && game.round >= game.maxRounds) {
      finishSession();
      return;
    }

    game.round++;
    game.answered = false;
    game.currentQ = buildQuestion(game.genreId, game.rng, game.usedIds);

    renderArenaQuestion();
  }

  function renderArenaQuestion() {
    const q = game.currentQ;
    const modeLabels = {
      festival: "FESTIVAL",
      genre: GENRE_MAP[game.genreId]?.short.toUpperCase() || "GÉNERO",
      daily: "RETO DIARIO",
      duel: duel ? `TURNO: ${duel.names[game.duelPlayerIdx]}` : "DUELO"
    };

    $("hud-mode").textContent = modeLabels[game.mode] || "JUEGO";
    $("hud-round").textContent = game.maxRounds ? `${game.round} / ${game.maxRounds}` : `RONDA ${game.round}`;
    $("hud-lives").textContent = game.lives !== null ? "❤️".repeat(Math.max(0, game.lives)) + "🖤".repeat(Math.max(0, 3 - game.lives)) : "";
    $("hud-combo").textContent = `x${Math.min(4, 1 + Math.floor(game.streak / 2))}`;
    $("hud-score").textContent = String(game.score);

    $("q-type-badge").textContent = q.typeLabel;
    $("q-genre-badge").textContent = `${GENRE_MAP[q.genreId].icon} ${GENRE_MAP[q.genreId].short}`;
    $("q-text").textContent = q.question;

    if (q.subtext) {
      $("q-subtext").textContent = q.subtext;
      $("q-subtext").classList.remove("hidden");
    } else {
      $("q-subtext").classList.add("hidden");
    }

    const audioStage = $("audio-stage");
    if (q.audioKind) {
      audioStage.classList.remove("hidden");
      $("vinyl-icon").textContent = q.audioKind === "riff" ? "🎸" : "💿";
      triggerQuestionAudio(q);
    } else {
      audioStage.classList.add("hidden");
    }

    const letters = ["A", "B", "C", "D"];
    const optsEl = $("options-list");
    optsEl.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="opt-key">${letters[idx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      optsEl.appendChild(btn);
    });

    $("feedback-box").classList.add("hidden");
    $("feedback-tab").classList.add("hidden");
    startRoundTimer();
  }

  function triggerQuestionAudio(q) {
    if (q.audioKind === "riff" && q.riff) {
      playSynthRiff(q.riff);
    } else if (q.audioKind === "vinyl" && q.song) {
      playVinylPreview(q.song);
    }
  }

  function startRoundTimer() {
    const fill = $("timer-fill");
    const startMs = Date.now();
    const totalMs = ROUND_SECONDS * 1000;
    fill.style.width = "100%";

    roundTimer = setInterval(() => {
      const elapsed = Date.now() - startMs;
      const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
      fill.style.width = `${pct}%`;
      if (elapsed >= totalMs) {
        clearInterval(roundTimer);
        if (!game.answered) handleAnswer(-1);
      }
    }, 80);
  }

  function handleAnswer(selectedIdx) {
    if (game.answered) return;
    game.answered = true;
    clearInterval(roundTimer);
    stopAllAudio();

    const q = game.currentQ;
    const isCorrect = selectedIdx === q.correctIndex;
    const buttons = $("options-list").querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add("correct");
      else if (idx === selectedIdx) btn.classList.add("wrong");
    });

    if (game.mode !== "duel") {
      state.totalAnswered++;
      if (!state.mastery[q.genreId]) state.mastery[q.genreId] = { correct: 0, total: 0 };
      state.mastery[q.genreId].total++;
      if (isCorrect) {
        state.totalCorrect++;
        state.mastery[q.genreId].correct++;
      }
    }

    if (isCorrect) {
      game.correct++;
      game.streak++;
      game.bestSessionStreak = Math.max(game.bestSessionStreak, game.streak);
      const mult = Math.min(4, 1 + Math.floor((game.streak - 1) / 2));
      const pts = 100 * mult;
      game.score += pts;

      if (game.mode !== "duel" && game.streak > state.bestStreak) {
        state.bestStreak = game.streak;
      }
      playSfx(true);
    } else {
      game.streak = 0;
      if (game.lives !== null) game.lives--;
      playSfx(false);
    }

    if (game.mode === "daily") {
      game.dailyEmojis.push(isCorrect ? (q.audioKind ? "🎸" : "🟩") : "🟥");
    }

    $("hud-score").textContent = String(game.score);
    $("hud-combo").textContent = `x${Math.min(4, 1 + Math.floor(game.streak / 2))}`;
    if (game.lives !== null) {
      $("hud-lives").textContent = "❤️".repeat(Math.max(0, game.lives)) + "🖤".repeat(Math.max(0, 3 - game.lives));
    }
    $("header-streak").textContent = String(state.bestStreak);

    const fb = $("feedback-box");
    fb.classList.remove("hidden", "ok", "bad");
    fb.classList.add(isCorrect ? "ok" : "bad");
    $("feedback-title").textContent = selectedIdx === -1
      ? "⏱️ ¡TIEMPO AGOTADO!"
      : isCorrect
        ? "🤘 ¡CLAVADO!"
        : "💥 ¡CASI! FALLASTE";
    $("feedback-detail").textContent = q.detail;

    if (q.tab) {
      $("feedback-tab").textContent = q.tab;
      $("feedback-tab").classList.remove("hidden");
    } else {
      $("feedback-tab").classList.add("hidden");
    }

    const willEnd = (game.lives !== null && game.lives <= 0) || (game.maxRounds !== null && game.round >= game.maxRounds);
    $("btn-next-round").textContent = game.mode === "duel"
      ? "VOLVER AL MARCADOR →"
      : willEnd
        ? "VER RESULTADOS 🏆"
        : "SIGUIENTE RONDA →";

    saveState();
  }

  function finishSession() {
    stopAllAudio();
    clearInterval(roundTimer);

    if (game.mode === "duel" && duel) {
      duel.scores[game.duelPlayerIdx] += game.score;
      duel.turnsPlayed++;
      $("game-arena").classList.add("hidden");
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      $("view-duelo").classList.add("active");
      advanceDuel();
      return;
    }

    state.gamesPlayed++;
    if (game.mode === "festival" && game.score > state.festivalBest) {
      state.festivalBest = game.score;
    }

    const resShare = $("res-daily-share");
    resShare.classList.add("hidden");

    if (game.mode === "daily") {
      const today = todayKey();
      const yesterday = new Date(Date.now() - 86400000);
      const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
      const newStreak = state.daily.lastDate === yKey ? state.daily.streak + 1 : 1;
      const gridText = buildDailyShareText(today, game.correct, game.maxRounds, game.score, game.dailyEmojis);
      state.daily = {
        lastDate: today,
        streak: newStreak,
        lastResult: {
          score: game.score,
          correct: game.correct,
          total: game.maxRounds,
          grid: gridText
        }
      };
      $("res-emoji-grid").textContent = gridText;
      resShare.classList.remove("hidden");
    }

    saveState();

    $("game-arena").classList.add("hidden");
    $("game-results").classList.remove("hidden");

    const pct = game.round ? Math.round((game.correct / game.round) * 100) : 0;
    $("res-badge").textContent = game.mode === "daily" ? "📅 RETO DIARIO COMPLETADO" : "🔥 CONCIERTO TERMINADO";
    $("res-title").textContent = pct >= 80 ? "🤘 ¡LEYENDA DEL METAL!" : pct >= 50 ? "⚡ ¡BUEN DIRECTO!" : "🎸 ¡A SEGUIR ENSAYANDO!";
    $("res-subtitle").textContent = `Has clavado el ${pct}% de las rondas. Tu Mapa de ADN Rockero se ha actualizado.`;
    $("res-score").textContent = String(game.score);
    $("res-accuracy").textContent = `${game.correct} / ${game.round}`;
    $("res-streak").textContent = String(game.bestSessionStreak);
  }

  /* ==================== 9. RETO DIARIO ==================== */

  function buildDailyShareText(dateStr, correct, total, score, emojis) {
    const row1 = emojis.slice(0, 5).join("");
    const row2 = emojis.slice(5, 10).join("");
    return `🤘 DISTORSIÓN · Reto Diario (${dateStr})\n${row1}\n${row2}\n🎯 ${correct}/${total} · ⚡ ${score} pts`;
  }

  function renderDailyView() {
    const today = todayKey();
    const formatted = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
    $("daily-date-label").textContent = formatted;

    if (state.daily.lastDate === today && state.daily.lastResult) {
      $("daily-pending-box").classList.add("hidden");
      $("daily-done-box").classList.remove("hidden");
      $("daily-done-score").textContent = String(state.daily.lastResult.score);
      $("daily-done-acc").textContent = `${state.daily.lastResult.correct}/${state.daily.lastResult.total}`;
      $("daily-done-streak").textContent = String(state.daily.streak);
      $("daily-done-grid").textContent = state.daily.lastResult.grid;
    } else {
      $("daily-pending-box").classList.remove("hidden");
      $("daily-done-box").classList.add("hidden");
    }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("📋 ¡Copiado! Pégalo en WhatsApp");
    } catch {
      showToast("No se pudo copiar automáticamente");
    }
  }

  /* ==================== 10. MODO DUELO (PASA EL MÓVIL) ==================== */

  function startDuel() {
    const p1 = $("duel-p1-name").value.trim() || "Jugador 1";
    const p2 = $("duel-p2-name").value.trim() || "Jugador 2";
    const roundsPerPlayer = parseInt($("duel-rounds-select").value, 10) || 3;

    duel = {
      names: [p1, p2],
      scores: [0, 0],
      totalTurns: roundsPerPlayer * 2,
      turnsPlayed: 0
    };

    $("duel-setup").classList.add("hidden");
    $("duel-winner").classList.add("hidden");
    $("duel-turn").classList.remove("hidden");
    advanceDuel();
  }

  function advanceDuel() {
    if (!duel) return;

    if (duel.turnsPlayed >= duel.totalTurns) {
      $("duel-turn").classList.add("hidden");
      $("duel-winner").classList.remove("hidden");
      $("duel-end-p1-name").textContent = duel.names[0];
      $("duel-end-p1-score").textContent = String(duel.scores[0]);
      $("duel-end-p2-name").textContent = duel.names[1];
      $("duel-end-p2-score").textContent = String(duel.scores[1]);

      if (duel.scores[0] > duel.scores[1]) {
        $("duel-winner-title").textContent = `🏆 ¡GANA ${duel.names[0].toUpperCase()}!`;
        $("duel-winner-sub").textContent = "Se lleva el escenario por demolición sonora.";
      } else if (duel.scores[1] > duel.scores[0]) {
        $("duel-winner-title").textContent = `🏆 ¡GANA ${duel.names[1].toUpperCase()}!`;
        $("duel-winner-sub").textContent = "Dominio absoluto del amplificador.";
      } else {
        $("duel-winner-title").textContent = "⚡ ¡EMPATE TÉCNICO!";
        $("duel-winner-sub").textContent = "Toca revancha para desempatar.";
      }
      return;
    }

    const activePlayer = duel.turnsPlayed % 2;
    const chooser = 1 - activePlayer;
    const roundNum = Math.floor(duel.turnsPlayed / 2) + 1;

    $("duel-sb-p1-name").textContent = duel.names[0];
    $("duel-sb-p1-score").textContent = String(duel.scores[0]);
    $("duel-sb-p2-name").textContent = duel.names[1];
    $("duel-sb-p2-score").textContent = String(duel.scores[1]);
    $("duel-round-badge").textContent = `RONDA ${roundNum} · TURNO DE ${duel.names[activePlayer].toUpperCase()}`;
    $("duel-turn-title").textContent = `${duel.names[chooser]}, elige el subgénero trampa`;
    $("duel-turn-desc").textContent = `Elige qué estilo tendrá que responder ${duel.names[activePlayer]} y pásale el móvil.`;

    const picker = $("duel-genre-picker");
    picker.innerHTML = "";
    GENRES.forEach((g) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "duel-genre-btn";
      btn.textContent = `${g.icon} ${g.short}`;
      btn.addEventListener("click", () => {
        startSession({
          mode: "duel",
          genreId: g.id,
          maxRounds: 1,
          lives: null,
          duelPlayerIdx: activePlayer
        });
      });
      picker.appendChild(btn);
    });
  }

  /* ==================== 11. MAPA DE ADN ROCKERO Y MENÚ ==================== */

  function getGenrePct(id) {
    const m = state.mastery[id] || { correct: 0, total: 0 };
    return m.total ? Math.round((m.correct / m.total) * 100) : 0;
  }

  function renderGenreGrid() {
    const grid = $("genre-grid");
    grid.innerHTML = "";
    GENRES.forEach((g) => {
      const pct = getGenrePct(g.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "genre-card";
      btn.innerHTML = `
        <span class="genre-ico">${g.icon}</span>
        <span class="genre-name">${escapeHtml(g.short)}</span>
        <span class="genre-mastery num">${pct}% dominio</span>
      `;
      btn.addEventListener("click", () => {
        startSession({ mode: "genre", genreId: g.id, maxRounds: 8, lives: null });
      });
      grid.appendChild(btn);
    });
  }

  function renderAdnView() {
    const globalAcc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const ranks = [
      { min: 0,  name: "CURIOSO" },
      { min: 15, name: "MELÓMANO" },
      { min: 40, name: "COLECCIONISTA" },
      { min: 80, name: "ENCICLOPEDIA" },
      { min: 150, name: "LEYENDA DEL METAL" }
    ];
    let rank = ranks[0].name;
    ranks.forEach((r) => {
      if (state.totalCorrect >= r.min) rank = r.name;
    });

    let topGenre = null;
    let topScore = -1;
    GENRES.forEach((g) => {
      const m = state.mastery[g.id] || { correct: 0, total: 0 };
      if (m.total > 0 && m.correct > topScore) {
        topScore = m.correct;
        topGenre = g;
      }
    });

    $("adn-rank-name").textContent = rank;
    $("adn-title-text").textContent = topGenre ? `${topGenre.icon} ${topGenre.title} (${topGenre.short})` : "Juega tu primera partida para revelar tu ADN";
    $("adn-global-pct").textContent = `${globalAcc}%`;
    $("adn-games").textContent = String(state.gamesPlayed);
    $("adn-acc").textContent = `${globalAcc}%`;
    $("adn-best-streak").textContent = String(state.bestStreak);

    const bars = $("adn-bars");
    bars.innerHTML = "";
    GENRES.forEach((g) => {
      const m = state.mastery[g.id] || { correct: 0, total: 0 };
      const pct = m.total ? Math.round((m.correct / m.total) * 100) : 0;
      const item = document.createElement("div");
      item.className = "adn-bar-item";
      item.innerHTML = `
        <div class="adn-bar-head">
          <span>${g.icon} ${escapeHtml(g.name)}</span>
          <span class="num">${pct}% (${m.correct}/${m.total})</span>
        </div>
        <div class="adn-track"><div class="adn-fill" style="width:${pct}%"></div></div>
      `;
      bars.appendChild(item);
    });
  }

  /* ==================== 12. AJUSTES, TEMA Y BACKUP ==================== */

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    $("btn-theme").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("btn-reload").addEventListener("click", () => {
      const u = new URL(window.location.href);
      u.searchParams.set("r", String(Date.now()));
      window.location.replace(u.toString());
    });

    $("btn-theme").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    $("btn-settings").addEventListener("click", () => {
      $("select-audio-mode").value = state.audioMode;
      $("modal-ajustes").classList.remove("hidden");
    });

    $("btn-close-settings").addEventListener("click", () => {
      $("modal-ajustes").classList.add("hidden");
    });

    $("modal-ajustes").addEventListener("click", (e) => {
      if (e.target === $("modal-ajustes")) $("modal-ajustes").classList.add("hidden");
    });

    $("btn-start-festival").addEventListener("click", () => {
      startSession({ mode: "festival", genreId: null, maxRounds: null, lives: 3 });
    });

    $("btn-replay-audio").addEventListener("click", () => {
      ensureAudioCtx();
      if (game && game.currentQ) triggerQuestionAudio(game.currentQ);
    });

    $("btn-next-round").addEventListener("click", () => nextRound());

    $("btn-quit-game").addEventListener("click", () => {
      stopAllAudio();
      clearInterval(roundTimer);
      if (game && game.mode === "duel") {
        switchView("duelo");
      } else {
        showPlayMenu();
      }
    });

    $("btn-play-again").addEventListener("click", () => {
      if (!game) return showPlayMenu();
      if (game.mode === "festival") startSession({ mode: "festival", genreId: null, maxRounds: null, lives: 3 });
      else if (game.mode === "genre") startSession({ mode: "genre", genreId: game.genreId, maxRounds: 8, lives: null });
      else showPlayMenu();
    });

    $("btn-back-menu").addEventListener("click", () => showPlayMenu());

    $("btn-start-daily").addEventListener("click", () => {
      const rng = createRng(dateSeed(todayKey()));
      startSession({ mode: "daily", genreId: null, maxRounds: 10, lives: null, rng });
    });

    $("btn-copy-daily").addEventListener("click", () => {
      if (state.daily.lastResult) copyText(state.daily.lastResult.grid);
    });

    $("btn-copy-daily-res").addEventListener("click", () => {
      copyText($("res-emoji-grid").textContent);
    });

    $("btn-start-duel").addEventListener("click", () => startDuel());
    $("btn-duel-cancel").addEventListener("click", () => {
      duel = null;
      $("duel-turn").classList.add("hidden");
      $("duel-setup").classList.remove("hidden");
    });
    $("btn-duel-rematch").addEventListener("click", () => {
      $("duel-winner").classList.add("hidden");
      $("duel-setup").classList.remove("hidden");
    });

    $("btn-share-adn").addEventListener("click", () => {
      const top = [...GENRES]
        .map((g) => ({ g, pct: getGenrePct(g.id) }))
        .sort((a, b) => b.pct - a.pct)
        .slice(0, 3)
        .map((x) => `${x.g.icon} ${x.g.short}: ${x.pct}%`)
        .join("\n");
      const text = `🧬 Mi ADN en DISTORSIÓN (${APP_VERSION})\n🏆 Rango: ${$("adn-rank-name").textContent}\n${top}\n🔥 Mejor racha: ${state.bestStreak}`;
      copyText(text);
    });

    $("select-audio-mode").addEventListener("change", (e) => {
      state.audioMode = e.target.value;
      saveState();
      showPlayMenu();
      showToast(state.audioMode === "hybrid" ? "🔊 Modo Híbrido activado" : "🔌 Modo Solo Offline activado");
    });

    $("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `distorsion-backup-${todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("💾 Copia de seguridad descargada");
    });

    $("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || typeof imported !== "object" || !imported.mastery) throw new Error();
          state = { ...createDefaultState(), ...imported };
          saveState();
          showPlayMenu();
          renderGenreGrid();
          renderAdnView();
          renderDailyView();
          showToast("✅ Backup restaurado correctamente");
        } catch {
          showToast("❌ Archivo JSON no válido");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    $("btn-run-clean").addEventListener("click", () => {
      if ($("input-clean-confirm").value.trim() !== "LIMPIAR") {
        showToast("Escribe LIMPIAR en mayúsculas para confirmar");
        return;
      }
      if ($("chk-clean-adn").checked) {
        const def = createDefaultState();
        state.mastery = def.mastery;
        state.gamesPlayed = 0;
        state.totalCorrect = 0;
        state.totalAnswered = 0;
        state.bestStreak = 0;
      }
      if ($("chk-clean-daily").checked) {
        state.daily = { lastDate: "", streak: 0, lastResult: null };
      }
      if ($("chk-clean-records").checked) {
        state.festivalBest = 0;
      }
      saveState();
      $("input-clean-confirm").value = "";
      $("chk-clean-adn").checked = false;
      $("chk-clean-daily").checked = false;
      $("chk-clean-records").checked = false;
      showPlayMenu();
      renderGenreGrid();
      renderAdnView();
      renderDailyView();
      showToast("🧹 Limpieza completada");
    });
  }

  /* ==================== 13. ARRANQUE ==================== */

  async function init() {
    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(savedTheme);
    bindEvents();
    showPlayMenu();
    renderGenreGrid();
    renderDailyView();
    renderAdnView();

    await loadExternalCatalog();
    showPlayMenu();
  }

  document.addEventListener("DOMContentLoaded", init);
})();