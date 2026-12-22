'use strict';
const TYPES={fiera:{n:'야수',c:'#b08868',d:'#7c5848'},fuego:{n:'불',c:'#e87038',d:'#a83c30'},agua:{n:'물',c:'#4890d0',d:'#2c5c98'},hoja:{n:'잎',c:'#68a848',d:'#407040'},rayo:{n:'번개',c:'#e0b030',d:'#a07020'},roca:{n:'바위',c:'#a89070',d:'#705c50'},viento:{n:'바람',c:'#78b0c8',d:'#487890'},hierro:{n:'강철',c:'#8890a8',d:'#545c78'},sombra:{n:'그림자',c:'#685080',d:'#403054'},conjuro:{n:'주문',c:'#d06898',d:'#90406c'}};
const CHART={fuego:{hoja:2,hierro:2,agua:.5,roca:.5,fuego:.5},agua:{fuego:2,roca:2,agua:.5,hoja:.5},hoja:{agua:2,roca:2,fuego:.5,viento:.5,hierro:.5,hoja:.5},rayo:{agua:2,viento:2,hierro:2,hoja:.5,rayo:.5,roca:.5},roca:{fuego:2,viento:2,rayo:2,hierro:.5,hoja:.5},viento:{hoja:2,sombra:2,roca:.5,hierro:.5,rayo:.5},hierro:{roca:2,conjuro:2,fuego:.5,agua:.5,hierro:.5},sombra:{conjuro:2,rayo:2,fiera:.5,sombra:.5},conjuro:{fiera:2,sombra:2,hierro:.5,fuego:.5},fiera:{hoja:2,sombra:2,roca:.5,hierro:.5}};
const eff=(t,ts)=>ts.reduce((m,x)=>m*((CHART[t]||{})[x]??1),1);
const STN=['체력','힘','방어','재주','정신','민첩'];
// caracteres: [nombre, sube, baja]
const NATN='평범 용감 고집 말썽 사나움 대담 침착 듬직 장난 느긋 발랄 조급 고결 명랑 경쾌 진중 온순 영리 신중 몽상 다정 평온 까칠 조심 별남'.split(' ');
const NAT=NATN.map((n,i)=>({n,up:1+(i/5|0),dn:1+i%5}));
const ABIL={
 pezuna:['굳센 발굽','방어력이 떨어지지 않아요.'],vendaval:['질풍','상태가 좋으면 민첩성이 올라요.'],sombrero:['고양이 발걸음','밤에 더 잘 피할 수 있어요.'],coraje:['용기','체력이 낮으면 자기 속성의 공격이 강해져요.'],
 pincho:['가시','건드린 상대가 피해를 입어요.'],charco:['물웅덩이','아침에는 턴마다 체력을 조금 회복해요.'],chispa:['불꽃 튀기','건드린 상대가 마비될 수 있어요.'],fiesta:['축제 기질','잠들지 않아요.'],
 petalo:['꽃잎','물러날 때 상태 이상이 나아요.'],traca:['폭죽 연발','건드린 상대가 화상을 입을 수 있어요.'],eco:['밝은 귀','명중률이 떨어지지 않아요.'],gema:['보석 피부','공격이 급소에 맞지 않아요.'],
 jabali:['돌격','반동 피해를 입지 않아요.'],vigia:['파수꾼','상대는 도망칠 수 없어요.'],salitre:['초석','불 공격을 받으면 힘이 올라요.'],risco:['바위 절벽','체력이 가득하면 큰 공격도 체력 1을 남기고 버텨요.'],hollin:['그을음','화상을 입지 않아요.'],
 corriente:['물살','물 공격을 받으면 체력을 회복해요.'],trencadis:['조각 모자이크','상성상 강한 공격의 피해가 줄어요.'],vapor:['수증기','물 공격을 받으면 정신력이 올라요.'],acopio:['비축','대결이 끝나면 체력을 회복해요.'],
 telon:['장막','나오면서 상대의 힘을 낮춰요.'],motor:['엔진','턴마다 민첩성이 올라요.'],zumbido:['윙윙 소리','약한 공격이 더 강해져요.'],padre:['강의 아버지','물 공격이 빗나가지 않아요.'],sierra:['황금 톱','능력치가 떨어지지 않아요.']};
// movimientos: nombre,tipo,clase(f físico,i ingenio,e estado),potencia,precisión,pp,efecto
const MV={};`empujon|밀치기|fiera|f|40|100|35
aranazo|할퀴기|fiera|f|45|100|30
mordisco|물기|fiera|f|60|100|20|flinch:20
cabezazo|박치기|fiera|f|75|95|15|flinch:20
embate|돌진|fiera|f|95|95|10|recoil:25
estampida|맹돌진|fiera|f|120|85|5|recoil:33
placaje2|두 번 치기|fiera|f|30|95|20|multi
quicio|기습|fiera|f|40|100|25|prio
grunido|으르렁|fiera|e|0|100|30|foe:1:-1
mirada|노려보기|fiera|e|0|100|30|foe:2:-1
brio|도움닫기|fiera|e|0|0|20|self:5:2
furia|축제의 분노|fiera|e|0|0|20|self:1:2
arrullo|자장가|conjuro|e|0|65|15|st:slp
siesta|낮잠|fiera|e|0|0|8|heal:50
ascua|불씨|fuego|i|40|100|25|sec:brn:10
petardo|폭죽|fuego|f|60|100|20|sec:brn:10
llama|불꽃 세례|fuego|i|85|95|12|sec:brn:15
traca|마지막 폭죽|fuego|i|115|85|5|sec:brn:20
brasa|잔불|fuego|e|0|85|15|st:brn
chorro|물줄기|agua|i|40|100|25
salpicon|물보라|agua|f|60|100|20
riada|급류|agua|i|85|95|12
crecida|범람|agua|i|115|85|5
aqua|다이빙|agua|f|85|95|12
rocio|이슬|agua|e|0|0|10|heal:50
hojita|날잎|hoja|f|45|100|25|crit
savia|수액 한 모금|hoja|i|50|100|15|drain
espina|가시 찌르기|hoja|f|80|95|15|crit
floracion|개화|hoja|i|90|95|10
polen|달콤한 꽃가루|hoja|e|0|75|20|st:slp
ortiga|쐐기풀|hoja|e|0|90|20|st:psn
calambre|전기 충격|rayo|i|40|100|25|sec:par:10
farola|번쩍임|rayo|i|80|95|12|sec:par:15
tormenta|마른뇌우|rayo|i|110|80|5|sec:par:20
corriente|합선|rayo|e|0|85|15|st:par
pedrada|돌팔매|roca|f|50|95|20
derrumbe|낙석|roca|f|80|90|12|flinch:20
aguja|돌바늘|roca|f|100|85|6|crit
gemazo|보석 섬광|roca|i|80|95|12
costra|바위 껍질|roca|e|0|0|20|self:2:2
rafaga|돌풍|viento|i|40|100|25
alazo|날갯짓|viento|f|60|100|25
picado|급강하|viento|f|85|95|12
tramontana|북풍|viento|i|110|85|5
plumon|솜깃|viento|e|0|0|10|heal:50
chapazo|철판 치기|hierro|f|50|100|25
martillo|망치|hierro|f|85|90|12
prensa|압착|hierro|f|105|85|6|foe2:2:-1
pulido|연마|hierro|e|0|0|20|self:5:2
susto|깜짝 놀라기|sombra|f|40|100|25|flinch:20
zarpa|밤의 발톱|sombra|f|70|100|15|crit
penumbra|어스름|sombra|i|80|100|12|sec2:4:-1
pacto|나쁜 계약|sombra|i|110|90|5|recoil:20
hollin|그을음|sombra|e|0|90|20|st:psn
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
`fiera|pezuna|camp|50|190|1 empujon 1 grunido 6 pedrada 11 cabezazo 17 costra 23 derrumbe 29 embate 36 siesta 42 estampida|bouet:Bouet:20:62,58,55,30,42,33:아무도 물건을 잃어버리지 않은 곳을 파요. 베이비체에서는 이 녀석이 그렇게 예배당을 찾아냈대요.|bellbou:Bellbou::105,105,92,45,72,46:높은 아파트 꼭대기 층에서도 이 녀석의 방울 소리가 들려요. 아무도 앞에 끼어들지 못해요.
viento|vendaval,eco|vol|50|200|1 empujon 1 mirada 5 rafaga 10 quicio 16 alazo 22 brio 28 picado 36 plumon 43 tramontana|falcil:Falcil:18:40,50,34,42,36,72:날면서 잠을 자요. 땅에 내려앉으면 아주 공손하게 도와 달라고 해요.|falcimbra:Falcimbra::66,86,58,68,58,118:해 질 무렵 울음소리를 내며 아파트를 돌아요. 달리기에서 이 녀석을 이긴 주민은 없어요.
sombra|sombrero,vigia|camp|50|150|1 aranazo 1 mirada 6 susto 12 mordisco 18 hollin 24 zarpa 31 encanto 38 penumbra 45 pacto|miolet:Miolet:24:44,55,38,48,42,68:언제나 가장 먼저 다리를 건너요. 다들 왜 그렇게 기뻐하는지는 몰라요.|gatdiable:Gatdiable::68,95,62,85,68,106:건너면 안 되는 다리를 건넜다가 뿔이 달려 돌아왔어요. 돌려줄 생각은 없대요.
viento,hoja|eco,fiesta|vol|50|190|1 empujon 1 grunido 5 hojita 11 rafaga 17 encanto 23 alazo 29 espina 36 plumon 42 picado|cotorrell:Cotorrell:19:46,48,40,46,42,56:먼 곳에서 와 야자나무를 차지했어요. 마지막으로 들은 말을 따라 하는데 늘 나쁜 말이에요.|xerrocot:Xerrocot::76,88,66,80,68,90:현관, 계단, 안뜰까지 있는 둥지를 지어요. 관리비는 잔가지로 받아요.
roca,hierro|pezuna,motor|camp|50|180|1 aranazo 1 mirada 6 pedrada 12 chapazo 18 costra 24 derrumbe 31 martillo 38 pulido 45 prensa|talpo:Talpó:22:52,58,62,28,38,30:역과 역 사이에 굴을 파요. 내리는 사람보다 먼저 타려 하면 화를 내요.|talpmetro:Talpmetro::88,108,105,42,66,58:드릴처럼 생긴 주둥이로 해안의 바위까지 뚫어요. 거의 언제나 시간을 지켜요.
fiera,agua|charco,coraje|vol|50|180|1 empujon 1 grunido 5 chorro 10 placaje2 16 salpicon 22 furia 28 cabezazo 35 aqua 43 estampida|potablau:Potablau:20:54,56,44,38,40,48:습지를 걷다 파래진 발을 아주 자랑스러워해요.|gallardia:Gallardia::88,102,74,56,66,84:새벽마다 힘차게 노래해요. 비행기도 노래가 끝날 때까지 이륙하지 않아요.
hoja|pincho|camp|50|170|1 empujon 1 mirada 6 hojita 11 ortiga 17 savia 23 costra 29 espina 36 siesta 43 floracion|carxofi:Carxofí:21:50,46,64,44,52,30:몸을 동그랗게 말면 채소로 오해받아요. 배달차를 여러 번 얻어 탔어요.|carxofarra:Carxofarra::84,80,112,76,88,42:마음은 아주 여리지만, 마음까지 닿으려면 잎을 많이 벗겨야 해요.
agua,viento|eco,vendaval|vol|50|140|1 chorro 1 mirada 7 rafaga 13 salpicon 19 brio 25 alazo 32 riada 39 plumon 46 tramontana|bernatell:Bernatell:23:46,44,42,56,48,56:못에서 가만히 서서 아무도 자길 못 본다고 생각해요. 사실은 다 보여요.|martinell:Martinell::76,72,66,102,80,94:활주로가 생기기 전부터 리카르다를 지켜 왔어요. 물고기 이름을 하나하나 알아요.
agua|charco,fiesta|aigua|50|190|1 chorro 1 grunido 6 empujon 11 arrullo 17 salpicon 23 rocio 29 riada 36 encanto 43 crecida|reinet:Reinet:20:52,42,42,52,48,50:습한 밤이면 음정이 틀린 노래를 불러요. 그러니까 매일 밤이죠.|granotassa:Granotassa::98,72,78,92,82,58:골풀 꽃으로 만든 왕관을 쓰고 못의 합창단을 이끌어요. 반대하는 야수는 없어요.
agua,rayo|chispa,corriente|aigua|50|130|1 chorro 1 mirada 7 calambre 13 corriente 19 mordisco 26 farola 33 riada 40 brio 47 tormenta|anguli:Angulí:26:46,48,42,58,44,60:바다를 찾아 수로를 거슬러 가다가 관개 도랑에 도착했어요. 썩 괜찮게 지내요.|anguitro:Anguitró::78,78,68,108,72,94:화를 내면 동네 세 곳에 전기가 끊겨요. 도랑들은 지금도 비밀을 털어놓아요.
rayo,viento|chispa,zumbido|insec|50|170|1 rafaga 1 mirada 6 calambre 12 quicio 18 corriente 24 alazo 30 farola 37 brio 45 tormenta|espiadim:Espiadim:22:38,40,36,58,42,70:밤에는 꼬리에 불을 켜고 글을 읽어요. 제품 설명서를 좋아해요.|libellux:Libel·lux::64,66,60,106,72,112:이 야수가 날아다니는 밤에는 강의 다리에 가로등이 필요 없어요.
conjuro|fiesta,telon|folk|50|140|1 empujon 1 hechizo 7 encanto 13 cabezazo 19 furia 25 gigante 32 rondalla 39 siesta 46 aplec|capgrosset:Capgrosset:27:60,52,48,54,52,40:큰 축제마다 춤을 춰요. 축제가 없는 날엔 연습하고요.|gegantot:Gegantot::108,96,82,92,86,46:몸은 무거워도 빙글빙글 잘 돌아요. 수컷은 지팡이를 들고, 암컷은 머리를 땋고 마지막 말을 해요.
hoja,conjuro|petalo,coraje|camp|75|90|1 aranazo 1 encanto 7 hojita 13 hechizo 20 polen 26 savia 33 rondalla 40 alba 47 floracion|poncelleta:Poncelleta:28:48,46,44,60,56,54:해마다 꼬리에서 다른 꽃봉오리가 자라요. 허락도 없이 냄새를 맡으면 얼굴을 붉혀요.|rosadria:Rosadria::76,72,68,112,96,88:산트 펠리우의 장미 재배자들은 꺾이지 않는 장미에 이 야수의 이름을 붙여요.
fuego|traca,hollin|folk|50|45|1 empujon 1 ascua 7 mirada 13 petardo 20 furia 27 llama 34 cabezazo 41 encanto 49 traca|espurnet:Espurnet:18:48,54,44,60,44,56:치맛자락 아래로 발이 보여요. 본인은 안 보이는 척해요.|fogairell:Fogairell:36:66,76,60,82,62,74:불꽃 아래서 춤을 춰도 화상을 입지 않아요. 옆에서 면옷을 입고 춤추면 당신도 괜찮아요.|dracorrefoc:Dracorrefoc::90,108,82,116,84,92:온 광장의 관객을 몰고 다녀요. 불꽃을 다 쓰면 인사하고 물을 달라고 해요.
sombra,viento|sombrero,eco|vol|50|190|1 rafaga 1 susto 7 chupon 13 mirada 19 alazo 25 hollin 31 penumbra 38 picado 45 pacto|ratpeny:Ratpeny:24:44,46,38,46,42,62:누가 보는 것 같으면 방패 문장에 그려진 모습처럼 자세를 잡아요.|vesperdal:Vesperdal::76,84,64,82,70,110:해가 산맥에 닿자마자 동굴을 나와요. 자기를 위해 해가 진다고 해요.
roca,conjuro|gema|rept|50|100|1 aranazo 1 hechizo 7 pedrada 13 costra 19 gemazo 25 mordisco 32 rondalla 39 pulido 46 aguja|sargantina:Sargantina:27:44,48,56,58,52,52:등에서 바리사이트가 자라요. 6천 년 전에도 사람들이 찾았고, 그때도 잘 숨었어요.|variscada:Variscada::72,80,94,104,86,70:가바의 가장 오래된 목걸이는 이 야수가 선물한 보석으로 만들었어요.
fiera|jabali,coraje|camp|50|180|1 empujon 1 grunido 6 mordisco 12 cabezazo 18 furia 24 pedrada 30 embate 37 siesta 44 estampida|porcell:Porcell:23:56,58,46,26,38,46:콜세롤라에서 내려와 쓰레기통을 살펴봐요. 분리수거는 웬만한 주민보다 잘해요.|senglarot:Senglarot::96,114,84,40,64,72:카레테라 데 레스 아이궤스의 달리기 선수들은 이 녀석에게 길을 내줘요. 현명한 선택이죠.
viento,conjuro|vigia,eco|vol|50|120|1 rafaga 1 mirada 7 hechizo 13 arrullo 19 alazo 26 rondalla 33 plumon 40 penumbra 47 tramontana|mussolet:Mussolet:25:50,42,46,58,56,44:당신이 무슨 짓을 했는지 안다는 듯 쳐다봐요. 실제로 알아요.|olibauba:Olibauba::82,68,72,100,104,78:종탑에 살아요. 세 번 소리를 내도 별일 아니에요. 배고프다는 뜻이죠.
roca,fuego|salitre|miner|-1|110|1 pedrada 1 mirada 7 ascua 13 costra 20 petardo 26 derrumbe 33 llama 40 martillo 47 aguja|salnitret:Salnitret:28:50,54,66,44,42,26:옛날에 이 동굴에서 초석을 캐서 화약을 만들었어요. 그래서 성냥을 싫어해요.|estalagmot:Estalagmot::86,104,116,72,64,34:백 년에 손톱 하나만큼 자랐어요. 결국 지겨워져서 걸어 다니기 시작했죠.
roca,fiera|risco,pezuna|camp|50|120|1 cabezazo 1 mirada 7 pedrada 14 quicio 20 costra 26 derrumbe 33 embate 40 brio 47 aguja|cabridell:Cabridell:29:52,60,54,32,44,58:가장 어려운 길을 찾아 올라가요. 그러고는 당신이 아직 아래 있는 게 의아하다는 듯 쳐다봐요.|cabrasserra:Cabrasserra::84,112,88,48,72,92:올라 본 몬세라트의 봉우리마다 뿔에 고리가 하나씩 생겼어요.
fuego,hierro|hollin|miner|-1|110|1 ascua 1 susto 7 hollin 13 chapazo 20 petardo 26 pulido 33 llama 40 prensa 48 traca|sutget:Sutget:30:52,46,58,56,50,34:화력 발전소의 마지막 연기에서 태어났어요. 그리울 때마다 기침해요.|tresxemen:Tresxemén::92,84,108,104,82,38:세 탑에서는 이제 연기가 나지 않아요. 그래도 해변 사람들은 탑 없는 수평선을 상상하지 못해요.
agua,fiera|corriente,coraje|aigua|50|100|1 empujon 1 chorro 7 quicio 13 salpicon 19 furia 25 mordisco 31 aqua 38 rocio 46 estampida|lludrigo:Lludrigó:26:50,56,44,44,42,64:물이 맑아지자 베소스로 돌아왔어요. 가장 좋아하는 돌도 가져왔어요.|riudriga:Riudriga::82,106,72,66,68,104:이 야수가 사는 강이라면 그보다 반가운 소식은 없어요.
roca,conjuro|trencadis|rept|50|90|1 empujon 1 hechizo 7 costra 13 pedrada 19 rocio 26 gemazo 33 gigante 40 siesta 47 aplec|trencadit:Trencadit:28:56,44,72,50,58,22:어릴 때 등딱지가 깨져서 알록달록한 접시 조각으로 고쳤어요.|tortumosa:Tortumosa::96,74,122,86,96,30:자기 등에 건물을 짓고 있는데 도무지 끝날 줄 몰라요. 의뢰인이 급하지 않대요.
agua,fuego|vapor|insec|50|130|1 chorro 1 grunido 7 ascua 13 rocio 20 salpicon 27 llama 34 costra 41 riada 48 traca|caragoli:Caragolí:27:58,40,60,54,52,18:등껍질에 뜨거운 물을 담아 다녀요. 겨울이면 다들 친구가 되고 싶어 해요.|termacol:Termacol::98,62,96,100,88,28:이천 년 된 목욕탕에 살아요. 조용히 하고 수건을 가져와야 한대요.
hoja,fiera|acopio,zumbido|camp|50|180|1 aranazo 1 brio 6 hojita 12 quicio 18 placaje2 24 mordisco 30 espina 37 furia 44 embate|pinyarol:Pinyarol:22:44,54,42,38,40,66:잣을 묻어 두고 어디였는지 잊어요. 콜세롤라 숲의 절반이 이 녀석 때문이죠.|pinassarg:Pinassarg::74,104,72,56,64,106:꼬리의 솔방울은 더울 때나 크게 화가 날 때만 열려요.
sombra,conjuro|telon|insec|50|80|1 susto 1 hechizo 7 encanto 14 polen 20 penumbra 27 brio 34 rondalla 41 chupon 48 aplec|telonet:Telonet:28:46,40,50,58,56,50:벨벳 커튼을 두르고 다녀요. 아무도 박수를 치지 않아도 인사해요.|passionera:Passionera::74,60,74,112,100,92:해마다 봄에 같은 연극을 해요. 그런데도 매번 객석을 울려요.
hierro|motor|miner|-1|120|1 chapazo 1 mirada 7 pulido 13 empujon 19 calambre 25 martillo 32 embate 39 costra 46 prensa|motorall:Motorall:26:50,58,64,38,42,48:세 번째 시도에 시동이 걸려요. 새 플라스틱 냄새와 여름 냄새가 나요.|seiscrabat:Seiscrabat::80,106,100,56,64,88:온 가족과 냉장고, 앵무새까지 태워요. 라 라바사다 오르막에서는 좀 쉬자고 해요.
fiera,sombra|zumbido|insec|50|200|1 chupon 1 grunido 7 quicio 14 hollin 21 zarpa 28 brio 36 mordisco 44 penumbra|mostigre:Mostigre::58,78,48,52,48,108:덩치가 더 크고 평판도 나쁜 암컷만 물어요. 수컷은 먼지떨이를 들고 와 사과해요.
agua,conjuro|padre|llegenda|-1|12|1 chorro 1 mordisco 30 riada 36 rondalla 42 aqua 50 lobo 58 plumon|llobregant:Llobregant::100,95,90,120,100,105:강에 이름을 준 늑대예요. 발을 디디면 물이 솟고, 울부짖으면 물이 불어나요.
roca,conjuro|sierra|llegenda|-1|8|1 pedrada 1 hechizo 40 derrumbe 45 rondalla 50 aguja 55 serrada 60 aplec|montserrada:Montserrada::115,120,130,90,115,40:천사들이 황금 톱으로 몸을 잘랐대요. 아프진 않았어요. 간지러웠을 뿐이죠.`.split('\n').forEach((l,fi)=>{
 const[t,ab,eg,fem,cat,mv,...sp]=l.split('|');const mvs=mv.split(' '),L=[];for(let i=0;i<mvs.length;i+=2)L.push([+mvs[i],mvs[i+1]]);const ids=sp.map(s=>s.split(':')[0]);
 sp.forEach((s,i)=>{const[id,n,ev,st,...dx]=s.split(':');ORDER.push(id);SPEC[id]={id,n,t:t.split(','),ab:ab.split(','),eg,fem:+fem,cat:i?Math.max(30,cat>>1):+cat,learn:L,st:st.split(',').map(Number),evo:ev?{lv:+ev,to:ids[i+1]}:null,dex:dx.join(':'),base:ids[0],stage:i,num:ORDER.length,leg:eg==='llegenda'};});});
const STARTERS=ORDER.filter(i=>SPEC[i].stage===0&&!SPEC[i].leg);
const ITEMS={
 mocador:{n:'손수건',p:200,k:'cap',m:1,d:'야생 야수에게 건네요. 매듭을 받아들이면 동료가 돼요.'},
 mocadorv:{n:'축제 손수건',p:600,k:'cap',m:1.6,d:'좋은 면으로 만들어 야수의 마음을 더 잘 얻어요.'},
 mocadors:{n:'비단 손수건',p:1200,k:'cap',m:2.2,d:'야수들이 거절하기 힘든 손수건이에요.'},
 mocadorl:{n:'달빛 손수건',p:900,k:'cap',m:1,night:3,d:'해가 질 때와 밤에 효과가 좋아요.'},
 herbes:{n:'산트 폰스 약초',p:250,k:'heal',hp:30,d:'체력을 30 회복해요.'},
 mel:{n:'로즈메리 꿀',p:700,k:'heal',hp:80,d:'체력을 80 회복해요.'},
 ratafia:{n:'무알코올 라타피아',p:1400,k:'heal',hp:999,d:'체력을 모두 회복해요.'},
 til:{n:'보리수 차',p:300,k:'cure',d:'화상, 마비, 독, 잠듦 상태를 없애요.'},
 escudella:{n:'에스쿠데야',p:1500,k:'rev',d:'쓰러진 야수를 최대 체력의 절반으로 일으켜요.'},
 esprai:{n:'시트로넬라',p:350,k:'rep',d:'150걸음 동안 약한 야수가 접근하지 않아요.'},
 carquinyoli:{n:'카르키뇰리',p:0,k:'lvl',d:'레벨이 1 올라요. 이가 상하지 않게 조심해요.'},
 tmet:{n:'지하철 카드',p:0,k:'key',d:'빨간 노선은 로스피탈레트와 베소스를 이어요.'},
 barca:{n:'삼각주 나룻배',p:0,k:'key',d:'물을 건널 수 있어요.'},
 llum:{n:'만수에트의 등불',p:0,k:'key',d:'살니트레 동굴을 밝혀요.'},
 mapa:{n:'요브레가트 지도',p:0,k:'key',d:'지역 전체가 담긴, 아무렇게나 접은 지도예요.'}};
const FERM=['운하의 브로치','룸바의 브로치','날개의 브로치','바리사이트 브로치','의원의 브로치','장미의 브로치','다리의 브로치','장막의 브로치'];
// momentos del día
const MOM=[{n:'아침',id:'m',from:6},{n:'낮',id:'d',from:11},{n:'해질녘',id:'c',from:18},{n:'밤',id:'n',from:21}];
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
const mname=m=>m.nick||(m.egg?'알':SPEC[m.id].n);
