// Los cuadros famosos que Artie pinta a su manera (imágenes en obras/). Si la parada tiene cuadros propios, salen antes.
const OBRAS=[{"id": "noche", "t": "La noche estrellada", "a": "Vincent van Gogh", "y": "1889", "c": "El cuadro original está en un museo de Nueva York.", "l": ["f-nueva_york"], "w": 820, "h": 547},
{"id": "delaware", "t": "Washington cruzando el Delaware", "a": "Emanuel Leutze", "y": "1851", "c": "El original mide más de seis metros de ancho. Está en Nueva York.", "l": ["f-nueva_york", "f-washington", "f-filadelfia"], "w": 820, "h": 461},
{"id": "domingo", "t": "Tarde de domingo en la isla de la Grande Jatte", "a": "Georges Seurat", "y": "1884-1886", "c": "Está hecho con miles de puntitos de color. El original está en Chicago.", "l": ["f-chicago"], "w": 820, "h": 461},
{"id": "gioconda", "t": "La Gioconda", "a": "Leonardo da Vinci", "y": "hacia 1503", "c": "Fíjate bien en el original: apenas se le ven cejas.", "l": [], "w": 615, "h": 820},
{"id": "ola", "t": "La gran ola de Kanagawa", "a": "Katsushika Hokusai", "y": "hacia 1831", "c": "No es un cuadro, sino una estampa. Al fondo se ve el monte Fuji, en Japón.", "l": [], "w": 820, "h": 461},
{"id": "girasoles", "t": "Los girasoles", "a": "Vincent van Gogh", "y": "1888", "c": "Pintó varios ramos para decorar la habitación de su amigo Paul Gauguin.", "l": ["f-filadelfia"], "w": 615, "h": 820},
{"id": "grito", "t": "El grito", "a": "Edvard Munch", "y": "1893", "c": "Munch, que era noruego, hizo varias versiones de esta obra.", "l": [], "w": 615, "h": 820},
{"id": "perla", "t": "La joven de la perla", "a": "Johannes Vermeer", "y": "hacia 1665", "c": "Nadie sabe con seguridad quién era la joven.", "l": [], "w": 615, "h": 820},
{"id": "nenufares", "t": "Los nenúfares", "a": "Claude Monet", "y": "1897-1926", "c": "Monet pintó unas 250 veces los nenúfares del estanque de su jardín.", "l": [], "w": 820, "h": 461},
{"id": "beso", "t": "El beso", "a": "Gustav Klimt", "y": "1907-1908", "c": "Klimt usó láminas de oro de verdad en el original.", "l": [], "w": 615, "h": 820},
{"id": "mondrian", "t": "Composición en rojo, amarillo y azul", "a": "Piet Mondrian", "y": "hacia 1930", "c": "Le bastaban líneas rectas y muy pocos colores.", "l": [], "w": 820, "h": 820},
{"id": "verano", "t": "El verano", "a": "Giuseppe Arcimboldo", "y": "1563", "c": "Arcimboldo hacía retratos con frutas, verduras y flores.", "l": [], "w": 710, "h": 820},
{"id": "arles", "t": "El dormitorio en Arlés", "a": "Vincent van Gogh", "y": "1888", "c": "Hizo tres versiones de su habitación. Una está en Chicago.", "l": ["f-chicago"], "w": 820, "h": 461},
{"id": "circulos", "t": "Al estilo de Kandinsky", "a": "Homenaje a Vasili Kandinsky", "y": "siglo XX", "c": "Kandinsky fue uno de los primeros pintores abstractos y le encantaba la música.", "l": [], "w": 820, "h": 615},
{"id": "bailarinas", "t": "Bailarinas azules", "a": "Edgar Degas", "y": "hacia 1897", "c": "Degas dibujó y pintó bailarinas cientos de veces.", "l": [], "w": 820, "h": 820}];
const obraDe=id=>OBRAS.find(o=>o.id===id);
// tenidas: ids que ya están en el álbum. Devuelve un id, o null cuando ya las tiene todas
function eligeObra(tenidas,parada){const q=OBRAS.filter(o=>!tenidas.includes(o.id)),l=q.filter(o=>o.l.includes(parada)),r=l.length?l:q;return r.length?r[Math.floor(Math.random()*r.length)].id:null}
