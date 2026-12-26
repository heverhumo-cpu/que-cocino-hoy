const pexels = (id, slug, credit, source) => ({
 url: "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + "/" + slug + ".jpeg?auto=compress&dpr=1&h=750&w=1260",
 credit, source, license: "Pexels License — uso gratuito."
});
export const recipePhotos = {
 "arroz-pollo": pexels("21821575","free-photo-of-chicken-with-rice-served-on-plate","Andres Alaniz","https://www.pexels.com/photo/chicken-with-rice-served-on-plate-21821575/"),
 "pasta-tomate": pexels("18315986","free-photo-of-pasta-with-tomato-sauce-on-a-plate","Oss Leos","https://www.pexels.com/photo/pasta-with-tomato-sauce-on-a-plate-18315986/"),
 "tortilla-patata": pexels("20416752","free-photo-of-spanish-omelette-on-a-plate","Agustina Tolosa","https://www.pexels.com/photo/spanish-omelette-on-a-plate-20416752/"),
 "lentejas": pexels("29850843","free-photo-of-warm-and-hearty-lentil-soup-in-terra-cotta-bowl","Snappr","https://www.pexels.com/photo/warm-and-hearty-lentil-soup-in-terra-cotta-bowl-29850843/"),
 "pancakes-avena": {url:"https://images.pexels.com/photos/9428259/pexels-photo-9428259.jpeg?auto=compress&dpr=1&h=750&w=1260",credit:"Micheile Henderson",source:"https://www.pexels.com/photo/pancakes-with-bananas-on-top-9428259/",license:"Pexels License — uso gratuito."},
 "bandeja-paisa": pexels("37024910","free-photo-of-traditional-colombian-bandeja-paisa-with-grilled-meat","Christian Bolaños","https://www.pexels.com/photo/traditional-colombian-bandeja-paisa-with-grilled-meat-37024910/"),
 "salmon-horno": pexels("34624944","free-photo-of-baked-salmon-with-onions-and-potatoes-in-oven","Ayşe Nur","https://www.pexels.com/photo/baked-salmon-with-onions-and-potatoes-in-oven-34624944/"),
 "sopa-verduras": pexels("33626558","free-photo-of-delicious-vegetable-soup-with-fresh-herbs","DΛVΞ GΛRCIΛ","https://www.pexels.com/photo/delicious-vegetable-soup-with-fresh-herbs-33626558/"),
 "pollo-guisado-patatas": pexels("35156472","free-photo-of-delicious-chicken-stew-with-potatoes-and-herbs","Muhammad Khawar Nazir","https://www.pexels.com/photo/delicious-chicken-stew-with-potatoes-and-herbs-35156472/"),
 "arepas-maiz": pexels("37025263","free-photo-of-traditional-colombian-arepas-with-cheese","Christian Bolaños","https://www.pexels.com/photo/traditional-colombian-arepas-with-cheese-37025263/"),
 "minestrone": {url:"https://cdn.pixabay.com/photo/2023/05/27/13/49/soup-8021564_1280.jpg",credit:"MichWich",source:"https://pixabay.com/photos/soup-vegetable-soup-minestrone-8021564/",license:"Pixabay Content License — uso gratuito."},
 "lasana-carne": {url:"https://images.pexels.com/photos/4079520/pexels-photo-4079520.jpeg?auto=compress&dpr=1&h=750&w=1260",credit:"Anna Guerrero",source:"https://www.pexels.com/photo/lasagna-on-white-ceramic-plate-4079520/",license:"Pexels License — uso gratuito."},
 "fried-rice": {url:"https://images.pexels.com/photos/4940832/pexels-photo-4940832.jpeg?auto=compress&dpr=1&h=750&w=1260",credit:"Luis Kuthe",source:"https://www.pexels.com/photo/fried-rice-on-the-plate-4940832/",license:"Pexels License — uso gratuito."},
 "asado-empanadas": {url:"https://images.pexels.com/photos/37025258/pexels-photo-37025258/free-photo-of-colombian-empanadas-traditional-snack.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=750&w=1260",credit:"Christian Bolaños",source:"https://www.pexels.com/photo/colombian-empanadas-traditional-snack-37025258/",license:"Pexels License — uso gratuito."},
 "pierogi-carne": {url:"https://images.unsplash.com/photo-1788603377815-fd9f7ed95fd7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=1400",credit:"Zoshua Colah",source:"https://unsplash.com/photos/pierogi-with-caramelized-onions-and-dill-9zgj7soTsFg",license:"Unsplash License"}
};