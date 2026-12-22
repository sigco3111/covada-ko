'use strict';
const TYPES={fiera:{n:'Fiera',c:'#b08868',d:'#7c5848'},fuego:{n:'Fuego',c:'#e87038',d:'#a83c30'},agua:{n:'Agua',c:'#4890d0',d:'#2c5c98'},hoja:{n:'Hoja',c:'#68a848',d:'#407040'},rayo:{n:'Rayo',c:'#e0b030',d:'#a07020'},roca:{n:'Roca',c:'#a89070',d:'#705c50'},viento:{n:'Viento',c:'#78b0c8',d:'#487890'},hierro:{n:'Hierro',c:'#8890a8',d:'#545c78'},sombra:{n:'Sombra',c:'#685080',d:'#403054'},conjuro:{n:'Conjuro',c:'#d06898',d:'#90406c'}};
const CHART={fuego:{hoja:2,hierro:2,agua:.5,roca:.5,fuego:.5},agua:{fuego:2,roca:2,agua:.5,hoja:.5},hoja:{agua:2,roca:2,fuego:.5,viento:.5,hierro:.5,hoja:.5},rayo:{agua:2,viento:2,hierro:2,hoja:.5,rayo:.5,roca:.5},roca:{fuego:2,viento:2,rayo:2,hierro:.5,hoja:.5},viento:{hoja:2,sombra:2,roca:.5,hierro:.5,rayo:.5},hierro:{roca:2,conjuro:2,fuego:.5,agua:.5,hierro:.5},sombra:{conjuro:2,rayo:2,fiera:.5,sombra:.5},conjuro:{fiera:2,sombra:2,hierro:.5,fuego:.5},fiera:{hoja:2,sombra:2,roca:.5,hierro:.5}};
const eff=(t,ts)=>ts.reduce((m,x)=>m*((CHART[t]||{})[x]??1),1);
const STN=['Vida','Fuerza','Aguante','Ingenio','Temple','Brío'];
// caracteres: [nombre, sube, baja]
const NATN='Llano Bravo Terco Pillo Fiero Audaz Sereno Macizo Travieso Pachorro Vivaz Inquieto Noble Risueño Ligero Hondo Manso Astuto Discreto Soñador Tierno Zen Arisco Cauto Raro'.split(' ');
const NAT=NATN.map((n,i)=>({n,up:1+(i/5|0),dn:1+i%5}));
const ABIL={
 pezuna:['Pezuña firme','No le bajan el Aguante.'],vendaval:['Vendaval','Más Brío si está sano.'],sombrero:['Pies de gato','Esquiva mejor de noche.'],coraje:['Coraje','Con poca vida, sus golpes de su tipo pegan más.'],
 pincho:['Pinchos','Quien lo toca se hace daño.'],charco:['Charquero','Se cura un poco cada turno por la mañana.'],chispa:['Chispero','Quien lo toca puede acalambrarse.'],fiesta:['Alma de fiesta','No se duerme.'],
 petalo:['Pétalos','Cura sus males al retirarse.'],traca:['Traca','Quien lo toca puede quemarse.'],eco:['Oído fino','No le bajan la puntería.'],gema:['Piel de gema','Los golpes críticos no le afectan.'],
 jabali:['Embestida','No sufre retroceso.'],vigia:['Vigía','Nadie huye de él.'],salitre:['Salitre','El fuego le sube la Fuerza.'],risco:['Risco','Aguanta con 1 si estaba entero.'],hollin:['Hollín','No puede quemarse.'],
 corriente:['Corriente','Los ataques de agua lo curan.'],trencadis:['Trencadís','Recibe menos de lo que más le duele.'],vapor:['Vapor','El agua le sube el Temple.'],acopio:['Acopio','Recupera vida al acabar el combate.'],
 telon:['Telón','Entra bajando la Fuerza del rival.'],motor:['Motor','Gana Brío cada turno.'],zumbido:['Zumbido','Sus golpes flojos pegan más.'],padre:['Padre río','Sus ataques de agua no fallan.'],sierra:['Sierra de oro','Nada le baja las características.']};
// movimientos: nombre,tipo,clase(f físico,i ingenio,e estado),potencia,precisión,pp,efecto
const MV={};`empujon|Empujón|fiera|f|40|100|35
aranazo|Arañazo|fiera|f|45|100|30
mordisco|Mordisco|fiera|f|60|100|20|flinch:20
cabezazo|Cabezazo|fiera|f|75|95|15|flinch:20
embate|Embate|fiera|f|95|95|10|recoil:25
estampida|Estampida|fiera|f|120|85|5|recoil:33
placaje2|Doblete|fiera|f|30|95|20|multi
quicio|Visto y no visto|fiera|f|40|100|25|prio
grunido|Gruñido|fiera|e|0|100|30|foe:1:-1
mirada|Mirada fija|fiera|e|0|100|30|foe:2:-1
brio|Coger carrerilla|fiera|e|0|0|20|self:5:2
furia|Furia de fiesta|fiera|e|0|0|20|self:1:2
arrullo|Nana|conjuro|e|0|65|15|st:slp
siesta|Siesta|fiera|e|0|0|8|heal:50
ascua|Pavesa|fuego|i|40|100|25|sec:brn:10
petardo|Petardo|fuego|f|60|100|20|sec:brn:10
llama|Llamarada|fuego|i|85|95|12|sec:brn:15
traca|Traca final|fuego|i|115|85|5|sec:brn:20
brasa|Rescoldo|fuego|e|0|85|15|st:brn
chorro|Chorro|agua|i|40|100|25
salpicon|Salpicón|agua|f|60|100|20
riada|Riada|agua|i|85|95|12
crecida|Crecida|agua|i|115|85|5
aqua|Zambullida|agua|f|85|95|12
rocio|Rocío|agua|e|0|0|10|heal:50
hojita|Hoja cortante|hoja|f|45|100|25|crit
savia|Sorbo de savia|hoja|i|50|100|15|drain
espina|Espinazo|hoja|f|80|95|15|crit
floracion|Floración|hoja|i|90|95|10
polen|Polen dulzón|hoja|e|0|75|20|st:slp
ortiga|Ortiga|hoja|e|0|90|20|st:psn
calambre|Calambre|rayo|i|40|100|25|sec:par:10
farola|Farolazo|rayo|i|80|95|12|sec:par:15
tormenta|Tormenta seca|rayo|i|110|80|5|sec:par:20
corriente|Cortocircuito|rayo|e|0|85|15|st:par
pedrada|Pedrada|roca|f|50|95|20
derrumbe|Derrumbe|roca|f|80|90|12|flinch:20
aguja|Aguja de piedra|roca|f|100|85|6|crit
gemazo|Destello de gema|roca|i|80|95|12
costra|Costra|roca|e|0|0|20|self:2:2
rafaga|Ráfaga|viento|i|40|100|25
alazo|Alazo|viento|f|60|100|25
picado|Picado|viento|f|85|95|12
tramontana|Tramontana|viento|i|110|85|5
plumon|Plumón|viento|e|0|0|10|heal:50
chapazo|Chapazo|hierro|f|50|100|25
martillo|Martillo|hierro|f|85|90|12
prensa|Prensa|hierro|f|105|85|6|foe2:2:-1
pulido|Pulido|hierro|e|0|0|20|self:5:2
susto|Susto|sombra|f|40|100|25|flinch:20
zarpa|Zarpa nocturna|sombra|f|70|100|15|crit
penumbra|Penumbra|sombra|i|80|100|12|sec2:4:-1
pacto|Mal pacto|sombra|i|110|90|5|recoil:20
hollin|Hollín|sombra|e|0|90|20|st:psn
chupon|Chupón|sombra|f|60|100|15|drain
hechizo|Hechizo|conjuro|i|45|100|25
gigante|Paso de gigante|conjuro|f|80|95|12
encanto|Encanto|conjuro|e|0|100|20|foe:1:-2
rondalla|Rondalla|conjuro|i|85|100|10
aplec|Gran aplec|conjuro|i|110|85|5
alba|Rosada|conjuro|e|0|0|8|alba
lobo|Padre de aguas|agua|i|120|95|5
serrada|Serrada|roca|f|125|95|5|crit
pelea|Forcejeo|fiera|f|45|0|1|recoil:25`.split('\n').forEach(l=>{const[id,n,t,c,p,a,pp,e]=l.split('|');MV[id]={id,n,t,c,p:+p,a:+a,pp:+pp,e:e?e.split(':'):null};});
// familias: tipos | dones | grupo de huevo | %hembras (-1 sin sexo) | captura | aprendizaje | especies
// especie: id:Nombre:nivel de evolución:características:texto del Bestiari
const SPEC={},ORDER=[];
`fiera|pezuna|camp|50|190|1 empujon 1 grunido 6 pedrada 11 cabezazo 17 costra 23 derrumbe 29 embate 36 siesta 42 estampida|bouet:Bouet:20:62,58,55,30,42,33:Escarba donde nadie ha perdido nada. En Bellvitge dicen que uno encontró así una ermita.|bellbou:Bellbou::105,105,92,45,72,46:Su cencerro se oye desde el último piso de los bloques. Nadie se cuela delante de él.
viento|vendaval,eco|vol|50|200|1 empujon 1 mirada 5 rafaga 10 quicio 16 alazo 22 brio 28 picado 36 plumon 43 tramontana|falcil:Falcil:18:40,50,34,42,36,72:Duerme volando. Si se posa en el suelo pide ayuda con mucha educación.|falcimbra:Falcimbra::66,86,58,68,58,118:Rodea los bloques al atardecer, chillando. Ningún vecino le ha ganado una carrera.
sombra|sombrero,vigia|camp|50|150|1 aranazo 1 mirada 6 susto 12 mordisco 18 hollin 24 zarpa 31 encanto 38 penumbra 45 pacto|miolet:Miolet:24:44,55,38,48,42,68:Siempre es el primero en cruzar. No sabe por qué todo el mundo se alegra tanto.|gatdiable:Gatdiable::68,95,62,85,68,106:Cruzó un puente que no debía y volvió con cuernos. No piensa devolverlos.
viento,hoja|eco,fiesta|vol|50|190|1 empujon 1 grunido 5 hojita 11 rafaga 17 encanto 23 alazo 29 espina 36 plumon 42 picado|cotorrell:Cotorrell:19:46,48,40,46,42,56:Llegó de lejos y ahora la palmera es suya. Repite lo último que oye, y siempre es feo.|xerrocot:Xerrocot::76,88,66,80,68,90:Construye nidos con portal, escalera y patio de luces. Cobra la comunidad en ramitas.
roca,hierro|pezuna,motor|camp|50|180|1 aranazo 1 mirada 6 pedrada 12 chapazo 18 costra 24 derrumbe 31 martillo 38 pulido 45 prensa|talpo:Talpó:22:52,58,62,28,38,30:Abre túneles entre estaciones. Se enfada si alguien no deja salir antes de entrar.|talpmetro:Talpmetro::88,108,105,42,66,58:Su hocico de broca perfora hasta la roca del litoral. Llega puntual, casi siempre.
fiera,agua|charco,coraje|vol|50|180|1 empujon 1 grunido 5 chorro 10 placaje2 16 salpicon 22 furia 28 cabezazo 35 aqua 43 estampida|potablau:Potablau:20:54,56,44,38,40,48:Tiene las patas azules de pisar la marisma y está orgullosísimo de ellas.|gallardia:Gallardia::88,102,74,56,66,84:Canta al alba con tanto empaque que los aviones esperan a que acabe para despegar.
hoja|pincho|camp|50|170|1 empujon 1 mirada 6 hojita 11 ortiga 17 savia 23 costra 29 espina 36 siesta 43 floracion|carxofi:Carxofí:21:50,46,64,44,52,30:Se hace una bola y lo confunden con la cosecha. Ha viajado en más de una furgoneta.|carxofarra:Carxofarra::84,80,112,76,88,42:Su corazón es tiernísimo, pero hay que quitar muchas hojas para llegar a él.
agua,viento|eco,vendaval|vol|50|140|1 chorro 1 mirada 7 rafaga 13 salpicon 19 brio 25 alazo 32 riada 39 plumon 46 tramontana|bernatell:Bernatell:23:46,44,42,56,48,56:Se queda quieto en la laguna y cree que nadie lo ve. Todo el mundo lo ve.|martinell:Martinell::76,72,66,102,80,94:Vigila la Ricarda desde antes de que hubiera pistas. Conoce cada pez por su nombre.
agua|charco,fiesta|aigua|50|190|1 chorro 1 grunido 6 empujon 11 arrullo 17 salpicon 23 rocio 29 riada 36 encanto 43 crecida|reinet:Reinet:20:52,42,42,52,48,50:Canta desafinado las noches de humedad, o sea, todas las noches.|granotassa:Granotassa::98,72,78,92,82,58:Dirige el coro de la laguna con una corona de flores de junco que nadie le ha discutido.
agua,rayo|chispa,corriente|aigua|50|130|1 chorro 1 mirada 7 calambre 13 corriente 19 mordisco 26 farola 33 riada 40 brio 47 tormenta|anguli:Angulí:26:46,48,42,58,44,60:Remontó un canal buscando el mar y acabó en una acequia. No le va mal.|anguitro:Anguitró::78,78,68,108,72,94:Cuando se enfada, se va la luz en tres barrios. Las acequias aún le cuentan sus secretos.
rayo,viento|chispa,zumbido|insec|50|170|1 rafaga 1 mirada 6 calambre 12 quicio 18 corriente 24 alazo 30 farola 37 brio 45 tormenta|espiadim:Espiadim:22:38,40,36,58,42,70:Enciende la cola para leer de noche. Le gustan los prospectos.|libellux:Libel·lux::64,66,60,106,72,112:Los puentes del río no necesitan farolas las noches en que ella vuela.
conjuro|fiesta,telon|folk|50|140|1 empujon 1 hechizo 7 encanto 13 cabezazo 19 furia 25 gigante 32 rondalla 39 siesta 46 aplec|capgrosset:Capgrosset:27:60,52,48,54,52,40:Baila en todas las fiestas mayores. El resto del año, ensaya.|gegantot:Gegantot::108,96,82,92,86,46:Pesa mucho y gira aún más. Los machos llevan vara; las hembras, trenza y la última palabra.
hoja,conjuro|petalo,coraje|camp|75|90|1 aranazo 1 encanto 7 hojita 13 hechizo 20 polen 26 savia 33 rondalla 40 alba 47 floracion|poncelleta:Poncelleta:28:48,46,44,60,56,54:En su cola crece un capullo distinto cada año. Se sonroja si lo hueles sin permiso.|rosadria:Rosadria::76,72,68,112,96,88:Los rosalistas de Sant Feliu ponen su nombre a las rosas que no se dejan cortar.
fuego|traca,hollin|folk|50|45|1 empujon 1 ascua 7 mirada 13 petardo 20 furia 27 llama 34 cabezazo 41 encanto 49 traca|espurnet:Espurnet:18:48,54,44,60,44,56:Bajo el faldón se le ven los pies. Finge que no.|fogairell:Fogairell:36:66,76,60,82,62,74:Baila bajo las chispas sin quemarse. Quien baila con él, tampoco, si lleva algodón.|dracorrefoc:Dracorrefoc::90,108,82,116,84,92:Lleva una plaza entera detrás. Cuando se le acaba la pólvora saluda y pide agua.
sombra,viento|sombrero,eco|vol|50|190|1 rafaga 1 susto 7 chupon 13 mirada 19 alazo 25 hollin 31 penumbra 38 picado 45 pacto|ratpeny:Ratpeny:24:44,46,38,46,42,62:Hace figura de escudo de armas cuando cree que lo miran.|vesperdal:Vesperdal::76,84,64,82,70,110:Sale de las cuevas justo cuando el sol toca la sierra. Se pone el sol por él, dice.
roca,conjuro|gema|rept|50|100|1 aranazo 1 hechizo 7 pedrada 13 costra 19 gemazo 25 mordisco 32 rondalla 39 pulido 46 aguja|sargantina:Sargantina:27:44,48,56,58,52,52:Le crece variscita en el lomo. Ya la buscaban hace seis mil años; ya se escondía.|variscada:Variscada::72,80,94,104,86,70:Los collares más antiguos de Gavà se hicieron con las gemas que ella quiso regalar.
fiera|jabali,coraje|camp|50|180|1 empujon 1 grunido 6 mordisco 12 cabezazo 18 furia 24 pedrada 30 embate 37 siesta 44 estampida|porcell:Porcell:23:56,58,46,26,38,46:Baja de Collserola a revisar los contenedores. Separa mejor que muchos vecinos.|senglarot:Senglarot::96,114,84,40,64,72:Los corredores de la Carretera de les Aigües le ceden el paso. Es lo prudente.
viento,conjuro|vigia,eco|vol|50|120|1 rafaga 1 mirada 7 hechizo 13 arrullo 19 alazo 26 rondalla 33 plumon 40 penumbra 47 tramontana|mussolet:Mussolet:25:50,42,46,58,56,44:Te mira como si supiera lo que hiciste. Lo sabe.|olibauba:Olibauba::82,68,72,100,104,78:Vive en los campanarios. Si llama tres veces, no pasa nada: es que tiene hambre.
roca,fuego|salitre|miner|-1|110|1 pedrada 1 mirada 7 ascua 13 costra 20 petardo 26 derrumbe 33 llama 40 martillo 47 aguja|salnitret:Salnitret:28:50,54,66,44,42,26:En su cueva se picó salitre para hacer pólvora. Por eso no soporta las cerillas.|estalagmot:Estalagmot::86,104,116,72,64,34:Creció una uña por siglo hasta que se aburrió y echó a andar.
roca,fiera|risco,pezuna|camp|50|120|1 cabezazo 1 mirada 7 pedrada 14 quicio 20 costra 26 derrumbe 33 embate 40 brio 47 aguja|cabridell:Cabridell:29:52,60,54,32,44,58:Encuentra el camino más difícil y luego mira hacia abajo, extrañado de verte allí.|cabrasserra:Cabrasserra::84,112,88,48,72,92:Sus cuernos llevan un anillo por cada aguja de Montserrat que ha coronado.
fuego,hierro|hollin|miner|-1|110|1 ascua 1 susto 7 hollin 13 chapazo 20 petardo 26 pulido 33 llama 40 prensa 48 traca|sutget:Sutget:30:52,46,58,56,50,34:Nació de la última humareda de la térmica. Tose por nostalgia.|tresxemen:Tresxemén::92,84,108,104,82,38:Sus tres torres ya no echan humo, pero nadie en la playa imagina el horizonte sin ellas.
agua,fiera|corriente,coraje|aigua|50|100|1 empujon 1 chorro 7 quicio 13 salpicon 19 furia 25 mordisco 31 aqua 38 rocio 46 estampida|lludrigo:Lludrigó:26:50,56,44,44,42,64:Volvió al Besòs cuando el agua se aclaró. Se trajo su piedra favorita.|riudriga:Riudriga::82,106,72,66,68,104:Que ella viva en un río es la mejor noticia que puede dar ese río.
roca,conjuro|trencadis|rept|50|90|1 empujon 1 hechizo 7 costra 13 pedrada 19 rocio 26 gemazo 33 gigante 40 siesta 47 aplec|trencadit:Trencadit:28:56,44,72,50,58,22:Se rompió el caparazón de pequeña y lo arregló con platos de colores.|tortumosa:Tortumosa::96,74,122,86,96,30:Edifica sobre sí misma y nunca acaba. Dice que su cliente no tiene prisa.
agua,fuego|vapor|insec|50|130|1 chorro 1 grunido 7 ascua 13 rocio 20 salpicon 27 llama 34 costra 41 riada 48 traca|caragoli:Caragolí:27:58,40,60,54,52,18:Lleva agua caliente en la concha. En invierno todos quieren ser sus amigos.|termacol:Termacol::98,62,96,100,88,28:Vive en unas termas de dos mil años. Exige silencio y toalla.
hoja,fiera|acopio,zumbido|camp|50|180|1 aranazo 1 brio 6 hojita 12 quicio 18 placaje2 24 mordisco 30 espina 37 furia 44 embate|pinyarol:Pinyarol:22:44,54,42,38,40,66:Entierra piñones y olvida dónde. Medio Collserola es culpa suya.|pinassarg:Pinassarg::74,104,72,56,64,106:Su cola es una piña que solo se abre con el calor o con un buen enfado.
sombra,conjuro|telon|insec|50|80|1 susto 1 hechizo 7 encanto 14 polen 20 penumbra 27 brio 34 rondalla 41 chupon 48 aplec|telonet:Telonet:28:46,40,50,58,56,50:Se envuelve en un telón de terciopelo. Saluda aunque nadie aplauda.|passionera:Passionera::74,60,74,112,100,92:Cada primavera representa la misma obra y cada primavera hace llorar a la platea.
hierro|motor|miner|-1|120|1 chapazo 1 mirada 7 pulido 13 empujon 19 calambre 25 martillo 32 embate 39 costra 46 prensa|motorall:Motorall:26:50,58,64,38,42,48:Arranca a la tercera. Huele a plástico nuevo y a verano.|seiscrabat:Seiscrabat::80,106,100,56,64,88:Lleva a una familia entera, la nevera y el loro. Subiendo la Rabassada pide un descanso.
fiera,sombra|zumbido|insec|50|200|1 chupon 1 grunido 7 quicio 14 hollin 21 zarpa 28 brio 36 mordisco 44 penumbra|mostigre:Mostigre::58,78,48,52,48,108:Solo pican las hembras, más gordas y con peor fama. El macho lleva plumero y se disculpa.
agua,conjuro|padre|llegenda|-1|12|1 chorro 1 mordisco 30 riada 36 rondalla 42 aqua 50 lobo 58 plumon|llobregant:Llobregant::100,95,90,120,100,105:El lobo que da nombre al río. Donde pisa, brota agua; donde aúlla, crece.
roca,conjuro|sierra|llegenda|-1|8|1 pedrada 1 hechizo 40 derrumbe 45 rondalla 50 aguja 55 serrada 60 aplec|montserrada:Montserrada::115,120,130,90,115,40:Unos ángeles la serraron con una sierra de oro. No le dolió: le hicieron cosquillas.`.split('\n').forEach((l,fi)=>{
 const[t,ab,eg,fem,cat,mv,...sp]=l.split('|');const mvs=mv.split(' '),L=[];for(let i=0;i<mvs.length;i+=2)L.push([+mvs[i],mvs[i+1]]);const ids=sp.map(s=>s.split(':')[0]);
 sp.forEach((s,i)=>{const[id,n,ev,st,...dx]=s.split(':');ORDER.push(id);SPEC[id]={id,n,t:t.split(','),ab:ab.split(','),eg,fem:+fem,cat:i?Math.max(30,cat>>1):+cat,learn:L,st:st.split(',').map(Number),evo:ev?{lv:+ev,to:ids[i+1]}:null,dex:dx.join(':'),base:ids[0],stage:i,num:ORDER.length,leg:eg==='llegenda'};});});
const STARTERS=ORDER.filter(i=>SPEC[i].stage===0&&!SPEC[i].leg);
const ITEMS={
 mocador:{n:'Pañuelo',p:200,k:'cap',m:1,d:'Se ofrece a una bestia salvaje. Si acepta el nudo, es de tu colla.'},
 mocadorv:{n:'Pañuelo de fiesta',p:600,k:'cap',m:1.6,d:'De algodón bueno. Convence más.'},
 mocadors:{n:'Pañuelo de seda',p:1200,k:'cap',m:2.2,d:'Ninguna bestia le hace ascos.'},
 mocadorl:{n:'Pañuelo de luna',p:900,k:'cap',m:1,night:3,d:'Muy eficaz en el crepúsculo y de noche.'},
 herbes:{n:'Hierbas de Sant Ponç',p:250,k:'heal',hp:30,d:'Recupera 30 de vida.'},
 mel:{n:'Miel de romero',p:700,k:'heal',hp:80,d:'Recupera 80 de vida.'},
 ratafia:{n:'Ratafía sin alcohol',p:1400,k:'heal',hp:999,d:'Recupera toda la vida.'},
 til:{n:'Tila',p:300,k:'cure',d:'Cura quemaduras, calambres, veneno y sueño.'},
 escudella:{n:'Escudella',p:1500,k:'rev',d:'Reanima con la mitad de la vida.'},
 esprai:{n:'Citronela',p:350,k:'rep',d:'Las bestias flojas no se acercan durante 150 pasos.'},
 carquinyoli:{n:'Carquiñoli',p:0,k:'lvl',d:'Sube un nivel. Cuidado con los dientes.'},
 tmet:{n:'Tarjeta de metro',p:0,k:'key',d:'La línea roja une L’Hospitalet con el Besòs.'},
 barca:{n:'Barca del delta',p:0,k:'key',d:'Permite cruzar el agua.'},
 llum:{n:'Farol de Mansuet',p:0,k:'key',d:'Ilumina las cuevas del Salnitre.'},
 mapa:{n:'Mapa del Llobregat',p:0,k:'key',d:'La comarca entera, doblada mal.'}};
const FERM=['Fermall del Canal','Fermall de la Rumba','Fermall del Ala','Fermall de Variscita','Fermall del Conseller','Fermall de la Rosa','Fermall del Puente','Fermall del Telón'];
// momentos del día
const MOM=[{n:'Mañana',id:'m',from:6},{n:'Día',id:'d',from:11},{n:'Crepúsculo',id:'c',from:18},{n:'Noche',id:'n',from:21}];
const moment=t=>{const h=(t/60)%24;return h>=21||h<6?3:h>=18?2:h>=11?1:0;};
// encuentros: zona -> lista "id:peso(m/d/c/n):min-max"
const ENC={
 riu:'falcil:30,20,40,0:3-5|cotorrell:25,35,10,0:3-5|bouet:25,30,10,5:3-5|reinet:15,5,20,45:3-5|miolet:0,0,15,35:4-5|espiadim:5,10,5,15:4-6',
 besos:'lludrigo:10,10,14,8:8-11|falcil:25,20,20,0:8-10|talpo:20,20,15,20:8-11|sutget:8,10,14,18:9-12|capgrosset:12,18,8,2:9-12|mostigre:5,5,20,30:8-11|espurnet:1,1,4,4:10-12|miolet:0,0,10,20:8-10',
 delta:'potablau:35,25,5,0:12-15|bernatell:20,20,20,5:12-15|carxofi:25,30,15,10:12-15|reinet:10,5,20,30:12-15|mostigre:5,5,25,30:12-15|anguli:5,5,10,15:13-16|espiadim:0,10,5,20:13-15',
 garraf:'sargantina:12,25,12,2:16-19|cabridell:12,10,8,0:16-19|carxofi:20,20,10,5:16-18|cotorrell:20,20,10,0:16-19|mussolet:0,0,15,30:16-19|porcell:10,5,25,30:16-19|motorall:10,15,10,5:17-19',
 mina:'sargantina:25,25,25,25:17-20|ratpeny:35,35,35,35:16-19|talpo:35,35,35,35:16-20|salnitret:5,5,5,5:18-20',
 santboi:'caragoli:22,10,12,10:20-23|bouet:20,25,10,5:20-22|carxofi:15,20,10,5:20-23|porcell:10,5,20,25:20-23|poncelleta:6,8,4,0:21-23|reinet:10,5,15,20:20-23|mussolet:0,0,15,25:20-23',
 colonia:'trencadit:14,18,12,6:22-25|capgrosset:15,20,10,0:22-25|pinyarol:25,25,10,0:22-25|telonet:0,0,16,16:22-25|cotorrell:20,20,10,0:22-24|miolet:0,0,15,25:22-25',
 collserola:'pinyarol:30,30,12,0:25-29|porcell:18,8,25,30:25-29|poncelleta:10,12,8,0:25-28|mussolet:0,0,18,30:26-29|falcimbra:18,14,18,0:26-29|ratpeny:0,0,14,22:25-28|senglarot:3,2,8,10:28-30',
 pont:'gatdiable:0,0,8,14:31-34|motorall:22,28,14,10:30-33|anguli:14,12,14,18:30-33|martinell:16,16,12,0:31-33|ratpeny:0,0,22,28:30-33|lludrigo:16,12,14,10:30-33|sutget:10,12,10,14:30-33',
 passio:'telonet:8,8,26,26:33-36|cabridell:26,26,14,4:33-36|senglarot:14,10,18,20:33-36|olibauba:0,0,12,20:34-36|pinassarg:20,20,8,0:33-36|fogairell:1,2,5,4:36-37',
 salnitre:'salnitret:30,30,30,30:36-39|vesperdal:25,25,25,25:36-39|estalagmot:10,10,10,10:38-41|variscada:8,8,8,8:37-40|talpmetro:18,18,18,18:36-39',
 montserrat:'cabridell:25,25,18,8:40-42|cabrasserra:14,14,10,3:42-45|falcimbra:18,14,18,0:40-44|olibauba:0,0,16,28:41-44|vesperdal:0,0,20,26:41-44|rosadria:5,6,3,0:42-44|pinassarg:16,18,8,0:41-44'};
for(const k in ENC)ENC[k]=ENC[k].split('|').map(s=>{const[id,w,l]=s.split(':');return{id,w:w.split(',').map(Number),l:l.split('-').map(Number)};});
// ── criatura
function makeMon(id,lv,o={}){const s=SPEC[id],m={id,lv,exp:lv**3,iv:[0,0,0,0,0,0].map(()=>rnd(32)),ev:[0,0,0,0,0,0],nat:rnd(25),sex:s.fem<0?'':rnd(100)<s.fem?'f':'m',ab:pick(s.ab),shiny:rnd(400)===0,moves:[],hp:0,st:'',nick:'',vin:70,...o};
 if(!m.moves.length)m.moves=s.learn.filter(l=>l[0]<=lv).slice(-4).map(l=>({id:l[1],pp:MV[l[1]].pp}));m.hp=stat(m,0);return m;}
function stat(m,i){const s=SPEC[m.id];const b=Math.floor((2*s.st[i]+m.iv[i]+(m.ev[i]>>2))*m.lv/100);if(!i)return b+m.lv+10;const n=NAT[m.nat];return Math.floor((b+5)*(n.up!==n.dn?(n.up===i?1.1:n.dn===i?.9:1):1));}
const mname=m=>m.nick||(m.egg?'Huevo':SPEC[m.id].n);
