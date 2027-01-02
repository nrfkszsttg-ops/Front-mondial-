(root=>{let M,V,P,W;const lie=()=>{M||(M=root.Monde,{VIL:V,PAYS:P,W}=M)},plat=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g," "),CAT=`fremm|Frégate FREMM|FR IT|dest|.8|1|1|45||fremm
fdi|Frégate FDI|FR|dest|.75|1|1|40||fdi
t26|Frégate Type 26|GB|dest|1.1|1|1|55|1|
burke|Destroyer Arleigh Burke|US|dest|2|1|1|60|1|burke
f110|Frégate F110|ES|dest|.8|1|1|45||
mogami|Frégate Mogami|JP|freg|.5|1|1|38||
meko|Frégate MEKO A-200|DE|freg|.45|1|1|38||
t31|Frégate Type 31|GB|freg|.35|1|1|38||
daegu|Frégate Daegu|KR|freg|.33|1|1|32||
ppa|Frégate PPA|IT|freg|.5|1|1|38||
t054|Frégate Type 054A|CN|freg|.35|1|1|30||
grig|Frégate Amiral Grigorovitch|RU|freg|.45|1|1|45||
gowind|Corvette Gowind|FR|corv|.35|1|1|30||
ada|Corvette Ada|TR|corv|.27|1|1|28||
sigma|Corvette Sigma|NL|corv|.28|1|1|30||
pom|Patrouilleur hauturier|FR|pat|.05|1|1|18||pom
brf|Pétrolier ravitailleur|FR IT|log|.4|1|1|36||brf
mistral|Porte-hélicoptères Mistral|FR|pha|.55|1|1|50||mistral
scorpene|Sous-marin Scorpène|FR|sub|.5|1|1|50||
t212|Sous-marin Type 212CD|DE|sub|.8|1|1|55||
kss|Sous-marin KSS-III|KR|sub|.75|1|1|50||
kilo|Sous-marin Kilo|RU|sub|.35|1|1|42||kilo
rafale|Rafale|FR|av|.11|1.18|12|24||rafale
typhoon|Eurofighter|GB DE IT ES|av|.11|1.12|12|26||typhoon
f35|F-35A|US|av|.1|1.35|12|32|1|f35
f16|F-16V|US|av|.065|1.05|12|22||f16
f15|F-15EX|US|av|.1|1.15|12|26||f15
gripen|Gripen E|SE|av|.08|1.08|12|22||gripen
fa50|FA-50|KR|av|.04|.88|12|15||
kf21|KF-21|KR|av|.08|1.14|12|26||
su35|Su-35|RU|av|.07|1.12|12|28||su35
j10|J-10C|CN|av|.05|1.05|12|18||j10
jf17|JF-17|PK CN|av|.03|.94|12|15||
tejas|Tejas|IN|av|.04|.98|12|22||tejas
leo|Leopard 2A8|DE|char|.026|1.15|24|20||leopard2
k2|K2 Black Panther|KR|char|.018|1.12|24|14||
abr|M1A2 Abrams|US|char|.02|1.12|24|20||abrams
t90|T-90M|RU|char|.006|.95|24|18||t90
cv90|CV90|SE|mec|.011|1.1|30|18||
griffon|Griffon|FR|mec|.0025|1|40|12||griffon
k21|Blindé K21|KR|mec|.005|1|40|12||
caesar|CAESAR|FR|art|.007|1.15|12|14||caesar
k9|K9 Thunder|KR|art|.006|1.1|18|10||
himars|HIMARS|US|art|.007|1.2|8|18||himars
pzh|PzH 2000|DE|art|.016|1.15|8|20||
sampt|SAMP/T|FR IT|dca|.5|30|1|28||sampt
patriot|Patriot|US|dca|.9|42|1|34||patriot
iris|IRIS-T SLM|DE|dca|.15|14|1|22||
nasams|NASAMS|NO US|dca|.13|12|1|20||
cheon|Cheongung II|KR|dca|.27|24|1|20||
barak|Barak 8|IL IN|dca|.3|24|1|22||
s400|S-400|RU|dca|.55|36|1|30||s400
hq9|HQ-9|CN|dca|.3|24|1|20||
scalp|Missiles SCALP|FR GB|mis|.0011|1|20|14||
tomahawk|Missiles Tomahawk|US|mis|.0022|1.4|20|20|1|tomahawk
brahmos|Missiles BrahMos|IN|mis|.003|1.5|20|18||
taurus|Missiles Taurus|DE SE|mis|.001|1.1|20|14||
tb2|Bayraktar TB2|TR|dr|.005|1|6|8||tb2
reaper|MQ-9 Reaper|US|dr|.028|3|4|20||reaper
heron|Heron TP|IL|dr|.02|2.5|4|16||heron
wing|Wing Loong II|CN|dr|.004|1|6|8||wingloong
fpv|Drones FPV (500)|UA|fpv|.0003|500|2|4||quad
obus|Obus de 155 mm (10 000)|FR DE US KR IT ES CZ ZA|mun|.035|60|2|8||
xhk416|Fusils HK416 (1 000)|DE|inf|.003|1.06|12|6||
xm4|Carabines M4A1 (1 000)|US|inf|.0018|1.03|12|5||
xak12|Fusils AK-12 (1 000)|RU|inf|.001|1.01|12|5||
xak203|Fusils AK-203 (1 000)|IN RU|inf|.001|1|12|5||
xqbz|Fusils QBZ-191 (1 000)|CN|inf|.0012|1.02|12|5||
xscar|Fusils SCAR (1 000)|BE|inf|.003|1.05|12|6||
xk2c|Fusils K2C1 (1 000)|KR|inf|.0012|1|12|5||
xminimi|Mitrailleuses Minimi et MAG (500)|BE|inf|.004|1.06|12|6||
xm2|Mitrailleuses M2 12,7 (200)|US BE|inf|.004|1.05|12|6||
xjav|Missiles antichars Javelin (100)|US|inf|.025|1.25|8|10|1|
xmmp|Missiles antichars Akeron MP (100)|FR|inf|.022|1.22|8|10||
xspike|Missiles antichars Spike (100)|IL DE|inf|.02|1.22|8|10||
xnlaw|Lance-roquettes NLAW (300)|GB SE|inf|.012|1.15|8|8||
xat4|Lance-roquettes AT4 (500)|SE US|inf|.002|1.07|12|6||
xrpg|Lance-roquettes RPG-7 (500)|RU CN BG RO|inf|.0008|1.02|12|4||
xkornet|Missiles antichars Kornet (100)|RU|inf|.006|1.15|8|8||
xstug|Missiles antichars Stugna-P (100)|UA|inf|.004|1.12|8|8||
xstinger|Missiles Stinger (100)|US DE|dca|.012|3|4|10|1|
xmistral3|Missiles Mistral 3 (100)|FR|dca|.03|4|4|12||
xstarstreak|Missiles Starstreak (100)|GB|dca|.015|3|4|12||
xigla|Missiles Igla-S (100)|RU|dca|.008|2.5|4|8||
xpiorun|Missiles Piorun (100)|PL|dca|.01|3|4|10||
xgepard|Canons antiaériens Gepard|DE|dca|.005|2|6|10||
xpantsir|Pantsir-S1|RU|dca|.015|5|4|14||
xtor|Tor-M2|RU|dca|.025|7|2|16||
xbuk|Buk-M3|RU|dca|.1|14|1|20||
xthaad|THAAD|US|dca|1.2|40|1|40|1|
xarrow|Arrow 3|IL|dca|.8|36|1|36|1|
xdavid|Fronde de David|IL|dca|.4|30|1|30|1|
xdome|Dôme de fer|IL|dca|.1|16|1|24|1|
xlsam|L-SAM|KR|dca|.5|28|1|30|1|
xcrotale|Crotale NG|FR|dca|.04|7|2|16||
xcamm|Sky Sabre (CAMM)|GB IT PL|dca|.15|14|1|22||
xs350|S-350 Vityaz|RU|dca|.2|20|1|26||
xs500|S-500|RU|dca|1.2|45|1|40|2|
xhisar|Hisar et Siper|TR|dca|.2|18|1|22||
xlecl|Leclerc XLR|FR|char|.018|1.12|24|20|2|
xchal|Challenger 3|GB|char|.015|1.12|24|20|2|
xariete|Ariete|IT|char|.008|.95|24|18|2|
xmerk|Merkava Mk4 Barak|IL|char|.015|1.16|24|20|1|
xt72|T-72B3|RU|char|.003|.88|36|12||
xt14|T-14 Armata|RU|char|.012|1.08|12|30|2|
x99a|Type 99A|CN|char|.01|1.05|24|18|2|
xvt4|VT-4|CN|char|.006|.98|24|16||
xtype10|Type 10|JP|char|.015|1.08|24|20|2|
xaltay|Altay|TR|char|.014|1.06|24|20||
xoplot|T-84 Oplot|UA|char|.006|.98|12|20||
xarjun|Arjun Mk1A|IN|char|.009|.98|12|20||
xtwardy|PT-91 Twardy|PL|char|.004|.88|24|14||
xbrad|M2 Bradley|US|mec|.006|1.1|30|16||
xstryker|Stryker|US|mec|.005|1.02|40|14||
xpuma|Puma|DE|mec|.018|1.2|20|22||
xlynx|Lynx KF41|DE IT|mec|.012|1.14|30|20||
xboxer|Boxer|DE GB NL|mec|.007|1.06|40|16||
xajax|Ajax|GB|mec|.01|1.06|20|22||
xjaguar|Jaguar EBRC|FR|mec|.008|1.08|30|18||
xvbci|VBCI|FR|mec|.005|1.04|40|14||
xserval|Serval|FR|mec|.0012|.95|60|10||
xbmp3|BMP-3|RU|mec|.003|.95|40|12||
xbtr|BTR-82A|RU|mec|.0012|.85|60|8||
xzbd|ZBD-04A|CN|mec|.003|.96|40|12||
xpatria|Patria AMV|FI PL|mec|.004|1|40|12||
xrosomak|Borsuk|PL|mec|.006|1.05|30|16||
xbush|Bushmaster|AU|mec|.001|.93|60|10||
xmrap|Véhicules MRAP|US ZA TR|mec|.0008|.9|60|6||
xapache|Apache AH-64E|US|hel|.05|1.35|12|28|1|
xtigre|Tigre EC665|FR DE ES|hel|.045|1.18|12|28||
xw129|T129 ATAK|TR|hel|.03|1.08|12|24||
xmang|AW129 et AW249|IT|hel|.035|1.1|12|26||
xka52|Ka-52|RU|hel|.025|1.1|12|24||
xmi28|Mi-28NM|RU|hel|.022|1.08|12|24||
xz10|Z-10ME|CN PK|hel|.02|1.03|12|22||
xlch|LCH Prachand|IN|hel|.02|1|12|22||
xh60|UH-60M Black Hawk|US|hel|.025|1.1|18|20||
xnh90|NH90|FR DE IT NL|hel|.04|1.1|12|28||
xh145|H145M|DE FR|hel|.012|1.02|12|18||
xmi17|Mi-17|RU|hel|.012|.95|18|12||
xchin|CH-47F Chinook|US|hel|.04|1.12|12|26||
xm109|M109A7 Paladin|US|art|.008|1.1|18|14||
xm777|Obusiers M777|US GB|art|.004|1|18|8||
xarch|Archer|SE|art|.006|1.14|12|14||
xkrab|AHS Krab|PL|art|.006|1.08|18|12||
xzuz|Zuzana 2|SK|art|.005|1.06|12|12||
xmsta|2S19 Msta-S|RU|art|.003|.95|24|10||
xcoal|2S35 Koalitsia|RU|art|.007|1.15|12|24|2|
xplz|PLZ-05 et SH-15|CN|art|.004|1|18|12||
xatmos|ATMOS 2000|IL|art|.004|1.08|18|12||
xfirtina|T-155 Fırtına|TR|art|.005|1.02|18|12||
xatags|ATAGS|IN|art|.004|1.02|18|14||
xtype99|Obusier Type 99|JP|art|.009|1.08|12|18|2|
xmlrs|M270 MLRS|US GB|art|.012|1.2|8|18||
xchunmoo|K239 Chunmoo|KR|art|.008|1.18|8|16||
xpuls|PULS|IL|art|.008|1.18|8|16||
xtos|TOS-1A|RU|art|.006|1.12|8|14|1|
xgrad|BM-21 Grad|RU BG RO|art|.001|.82|24|6||
xtorn|Tornado-S|RU|art|.01|1.14|8|16||
xphl|PHL-16|CN|art|.008|1.12|8|16||
xmortier|Mortiers de 120 mm (100)|FR IL ES|art|.02|1.05|8|8||
xrafm|Rafale Marine|FR|av|.12|1.18|12|28||
xm2000|Mirage 2000-9|FR|av|.04|1|12|16||
xfa18|F/A-18E Super Hornet|US|av|.07|1.07|12|22||
xf35b|F-35B|US|av|.115|1.34|12|34|1|
xf22|F-22 Raptor|US|av|.18|1.45|6|40|2|
xb2|Bombardier B-2 Spirit|US|av|.7|1.6|2|60|2|
xb52|Bombardier B-52H|US|av|.1|1.1|4|30|2|
xb1|Bombardier B-1B|US|av|.28|1.2|4|36|2|
xa10|A-10C|US|av|.03|.95|12|14||
xtucano|A-29 Super Tucano|BR|av|.015|.75|12|12||
xsu30|Su-30SM2|RU|av|.05|1.05|12|22||
xsu34|Su-34|RU|av|.05|1.07|12|22||
xsu57|Su-57E|RU|av|.1|1.28|8|36|1|
xsu75|MiG-35|RU|av|.045|1.02|12|20||
xsu25|Su-25SM|RU|av|.015|.85|12|12||
xtu160|Bombardier Tu-160M|RU|av|.25|1.2|4|44|2|
xtu95|Bombardier Tu-95MS|RU|av|.1|1|4|30|2|
xj20|J-20|CN|av|.11|1.3|12|34|2|
xj35|J-35A|CN|av|.07|1.22|12|32|1|
xj16|J-16|CN|av|.07|1.12|12|26|2|
xh6|Bombardier H-6K|CN|av|.08|1|4|30|2|
xf2|Mitsubishi F-2|JP|av|.1|1.08|12|26|2|
xm346|M-346FA|IT|av|.03|.84|12|14||
xl39|L-39NG|CZ|av|.015|.72|12|10||
xhurjet|Hürjet|TR|av|.035|.9|12|16||
xkaan|KAAN|TR|av|.1|1.24|8|36|1|
xa50|AWACS E-7 Wedgetail|US|av|.5|1.5|2|40|1|
xgcdg|Porte-avions Charles de Gaulle|FR|pa|4|1|1|60|2|
xford|Porte-avions classe Ford|US|pa|12|1|1|60|2|
xqe|Porte-avions Queen Elizabeth|GB|pa|4|1|1|60|2|
xfuj|Porte-avions Fujian|CN|pa|7|1|1|60|2|
xsuffren|Sous-marin nucléaire Suffren|FR|sub|1.7|1|1|60|2|
xvirg|Sous-marin nucléaire Virginia|US|sub|3.4|1|1|60|2|
xastute|Sous-marin nucléaire Astute|GB|sub|1.9|1|1|60|2|
xyasen|Sous-marin nucléaire Iassen|RU|sub|2|1|1|60|2|
x093|Sous-marin nucléaire Type 093B|CN|sub|1.6|1|1|60|2|
xdols|Sous-marin Dolphin 2|DE|sub|.6|1|1|50|1|
xsori|Sous-marin Sōryū|JP|sub|.6|1|1|55||
xs80|Sous-marin S-80|ES|sub|.9|1|1|55||
x039|Sous-marin Type 039A|CN|sub|.35|1|1|40||
x055|Destroyer Type 055|CN|dest|1|1|1|55|2|
x052|Destroyer Type 052D|CN|dest|.7|1|1|45||
xgorsh|Frégate Amiral Gorchkov|RU|dest|.6|1|1|55|2|
xt45|Destroyer Type 45|GB|dest|1.3|1|1|55|2|
xmaya|Destroyer Maya|JP|dest|1.5|1|1|55|2|
xkdx|Destroyer Sejong|KR|dest|1.2|1|1|55|2|
xkolk|Destroyer Kolkata|IN|dest|.9|1|1|55|2|
xconst|Frégate Constellation|US|freg|1|1|1|48||
xfdn|Frégate F126|DE|dest|1.4|1|1|55||
xist|Frégate Istif|TR|freg|.4|1|1|34||
xatacms|Missiles ATACMS|US|mis|.0017|1.3|20|16|1|
xjassm|Missiles JASSM-ER|US|mis|.0015|1.4|20|20|1|
xharpoon|Missiles Harpoon|US|mis|.0015|1.1|20|14||
xexocet|Missiles Exocet|FR|mis|.0015|1.1|20|12||
xmdcn|Missiles de croisière navals MdCN|FR|mis|.0028|1.4|20|20|2|
xsscalp|Missiles Storm Shadow|GB FR|mis|.002|1.25|20|16|1|
xnsm|Missiles NSM et JSM|NO|mis|.002|1.2|20|16||
xrbs|Missiles RBS 15|SE|mis|.0018|1.1|20|14||
xlora|Missiles LORA|IL|mis|.002|1.2|20|16|1|
xiske|Missiles Iskander-E|RU|mis|.003|1.35|20|18|1|
xkalibr|Missiles Kalibr|RU|mis|.002|1.25|20|16|1|
xkinjal|Missiles hypersoniques Kinjal|RU|mis|.01|1.8|10|26|2|
xzircon|Missiles hypersoniques Zircon|RU|mis|.01|1.8|10|28|2|
xdf17|Missiles hypersoniques DF-17|CN|mis|.012|1.8|10|28|2|
xm20|Missiles balistiques M20|CN|mis|.002|1.1|20|16||
xfattah|Missiles Fateh-110|IR|mis|.0008|.9|20|10||
xhyun|Missiles Hyunmoo|KR|mis|.002|1.2|20|18|1|
xtayfun|Missiles Tayfun|TR|mis|.0015|1.1|20|16||
xkn23|Missiles KN-23|KP|mis|.001|.9|20|10||
xtb3|Bayraktar TB3|TR|dr|.008|1.2|6|10||
xakinci|Bayraktar Akıncı|TR|dr|.02|2.2|4|14||
xskyg|MQ-9B SkyGuardian|US|dr|.03|3|4|22|1|
xpatroller|Drones Patroller|FR|dr|.015|1.5|4|16||
xeuro|Drones Hermes 900|IL|dr|.012|1.8|4|14||
xch5|CH-5|CN|dr|.006|1.3|6|10||
xmohajer|Mohajer-6|IR|dr|.002|.8|6|6||
xswitch|Munitions rôdeuses Switchblade (500)|US|fpv|.0004|550|2|8|1|
xlancet|Munitions rôdeuses Lancet (500)|RU|fpv|.0003|550|2|6||
xharop|Munitions rôdeuses Harop (100)|IL|fpv|.0008|300|2|8||
xshahed|Drones Shahed-136 (500)|IR RU|fpv|.0004|500|2|6||
xwarmate|Munitions rôdeuses Warmate (500)|PL|fpv|.0003|500|2|6||
x152|Obus de 152 mm (10 000)|RU KP BY BG RS|mun|.012|60|2|6||
xgmlrs|Roquettes guidées GMLRS (600)|US|mun|.1|80|1|12|1|
xcart|Munitions d'infanterie (10 millions)|FR BE US CZ BR KR TR|mun|.006|40|4|5||
xaasm|Bombes guidées AASM (200)|FR|mun|.05|50|2|12||
xjdam|Bombes guidées JDAM (500)|US|mun|.03|70|2|10||
n0|Missile nucléaire AGM-86B ALCM (2500 km)|US|mis|.15|1|4|60|1|~AGM-86B ALCM~a~2500~N
n1|Missile nucléaire Trident II D5 (12000 km)|US GB|mis|.15|1|4|60|1|~Trident II D5~s~12000~N
n2|Missile nucléaire Minuteman III (13000 km)|US|mis|.15|1|4|60|1|~Minuteman III~i~13000~N
n3|Missile nucléaire Boulava (8300 km)|RU|mis|.15|1|4|60|1|~Boulava~s~8300~N
n4|Missile nucléaire Iars (10500 km)|RU|mis|.15|1|4|60|1|~Iars~i~10500~N
n5|Missile nucléaire R-36M2 Voïevoda (16000 km)|RU|mis|.15|1|4|60|1|~R-36M2 Voïevoda~i~16000~N
n6|Missile nucléaire ASMPA-R (500 km)|FR|mis|.15|1|4|60|1|~ASMPA-R~a~500~N
n7|Missile nucléaire M51 (8000 km)|FR|mis|.15|1|4|60|1|~M51~s~8000~N
n8|Missile nucléaire JL-2 (9000 km)|CN|mis|.15|1|4|60|1|~JL-2~s~9000~N
n9|Missile nucléaire DF-31 (11700 km)|CN|mis|.15|1|4|60|1|~DF-31~i~11700~N
n10|Missile nucléaire DF-41 (15000 km)|CN|mis|.15|1|4|60|1|~DF-41~i~15000~N
n11|Missile nucléaire Agni-I (1200 km)|IN|mis|.15|1|4|60|1|~Agni-I~b~1200~N
n12|Missile nucléaire Agni-II (3500 km)|IN|mis|.15|1|4|60|1|~Agni-II~b~3500~N
n13|Missile nucléaire Agni-III (5000 km)|IN|mis|.15|1|4|60|1|~Agni-III~b~5000~N
n14|Missile nucléaire Agni-V (8000 km)|IN|mis|.15|1|4|60|1|~Agni-V~i~8000~N
n15|Missile nucléaire Ghauri (1500 km)|PK|mis|.15|1|4|60|1|~Ghauri~b~1500~N
n16|Missile nucléaire Shaheen-2 (2000 km)|PK|mis|.15|1|4|60|1|~Shaheen-2~b~2000~N
n17|Missile nucléaire Hwasong-16B (5500 km)|KP|mis|.15|1|4|60|1|~Hwasong-16B~h~5500~N
n18|Missile nucléaire Hwasong-18 (15000 km)|KP|mis|.15|1|4|60|1|~Hwasong-18~i~15000~N
n19|Missile nucléaire Jéricho II (3500 km)|IL|mis|.15|1|4|60|1|~Jéricho II~b~3500~N
n20|Missile nucléaire Jéricho III (6500 km)|IL|mis|.15|1|4|60|1|~Jéricho III~b~6500~N
z0|AH-1F Cobra|US JP KR TR PK|hel|.008|.88|12|12||
z1|Mi-35M|RU|hel|.024|1.02|12|18||
z2|AS332 Super Puma|FR|hel|.018|.98|12|18||
z3|AW149|IT GB|hel|.025|1.08|12|22||
z4|Bell 412|US|hel|.008|.92|18|12||
z5|UH-72A Lakota|US|hel|.009|.95|18|12||
z6|HH-60W Jolly Green II|US|hel|.04|1.1|8|24|1|
z7|MH-53E Sea Dragon|US|hel|.05|1|6|24|1|
z8|S-70i Black Hawk|PL US|hel|.018|1.05|12|20||
z9|Sea King|GB|hel|.01|.85|12|12||
z10|Lynx AH9|GB|hel|.012|.92|12|12||
z11|Ka-31|RU|hel|.025|1.05|6|24|2|
z12|Ka-62|RU|hel|.015|.98|12|20||
z13|Z-8L|CN|hel|.02|.95|12|18||
z14|Z-11|CN|hel|.006|.85|18|12||
z15|F-4E Phantom II|US|av|.015|.72|12|12||
z16|F-5E Tiger II|US|av|.008|.65|12|10||
z17|F-16C Block 50|US|av|.045|.98|12|18||
z18|F-15C Eagle|US|av|.05|1.02|12|18||
z19|Tornado IDS|GB DE IT|av|.03|.9|12|16||
z20|Mirage F1|FR|av|.012|.72|12|12||
z21|Alpha Jet|FR DE|av|.008|.55|12|10||
z22|Hawk 200|GB|av|.015|.68|12|12||
z23|Gripen C|SE|av|.045|.98|12|18||
z24|Kfir C12|IL|av|.018|.76|12|12||
z25|F-CK-1 Ching-kuo|TW|av|.03|.92|12|20|2|
z26|AMX International|IT BR|av|.015|.72|12|12||
z27|L-159 ALCA|CZ|av|.015|.72|12|10||
z28|MiG-21 Bison|RU IN|av|.008|.6|12|10||
z29|MiG-23ML|RU|av|.01|.65|12|10||
z30|Su-22M4|RU PL|av|.01|.65|12|10||
z31|J-7G|CN|av|.008|.6|12|10||
z32|J-8F|CN|av|.015|.75|12|12||
z33|Kowsar|IR|av|.008|.65|12|16||
z34|Transport A400M|FR DE ES GB|av|.18|.3|4|24||
z35|Transport C-130J|US|av|.09|.3|6|20||
z36|Transport C-17|US|av|.3|.3|4|30|1|
z37|Transport Il-76|RU|av|.08|.3|4|20||
z38|Transport Y-20|CN|av|.15|.3|4|28|1|
z39|Transport KC-390|BR|av|.1|.3|4|22||
z40|Transport C-2|JP|av|.17|.3|4|26||
w0|Missile ATACMS (300 km)|US TW GR PL RO|mis|.002|1.2|20|18||~ATACMS~b~300
w1|Missile JASSM-ER (1000 km)|US PL NL|mis|.0015|1.2|20|18|1|~JASSM-ER~a~1000
w2|Missile Tomahawk (2500 km)|US GB JP AU|mis|.002|1.2|20|18|1|~Tomahawk~c~2500
w3|Missile PrSM (500 km)|US|mis|.002|1.2|20|18||~PrSM~b~500
w4|Missile Iskander-M (500 km)|RU|mis|.002|1.2|20|18||~Iskander-M~b~500
w5|Missile Kh-101 (2800 km)|RU|mis|.0015|1.2|20|18|1|~Kh-101~a~2800
w6|Missile Kalibr (2500 km)|RU|mis|.002|1.2|20|18|1|~Kalibr~c~2500
w7|Missile Kinjal (2000 km)|RU|mis|.01|1.2|20|18|1|~Kinjal~h~2000
w8|Missile Orechnik (5470 km)|RU|mis|.002|1.2|20|18|1|~Orechnik~b~5470
w9|Missile Geran-2 (2000 km)|RU|mis|.0001|1.2|20|18|1|~Geran-2~d~2000
w10|Missile Kh-22 (600 km)|RU|mis|.0015|1.2|20|18||~Kh-22~a~600
w11|Missile Oniks (600 km)|RU|mis|.002|1.2|20|18||~Oniks~c~600
w12|Missile SCALP-EG (550 km)|FR GR QA EG|mis|.0015|1.2|20|18||~SCALP-EG~a~550
w13|Missile MdCN (1400 km)|FR|mis|.002|1.2|20|18|1|~MdCN~c~1400
w14|Missile Storm Shadow (550 km)|GB UA IT SA|mis|.0015|1.2|20|18||~Storm Shadow~a~550
w15|Missile DF-15 (600 km)|CN|mis|.002|1.2|20|18||~DF-15~b~600
w16|Missile DF-16 (1000 km)|CN|mis|.002|1.2|20|18|1|~DF-16~b~1000
w17|Missile CJ-10 (1800 km)|CN|mis|.002|1.2|20|18|1|~CJ-10~c~1800
w18|Missile DF-17 (2500 km)|CN|mis|.01|1.2|20|18|1|~DF-17~h~2500
w19|Missile DF-21 (2150 km)|CN SA|mis|.002|1.2|20|18|1|~DF-21~b~2150
w20|Missile DF-26 (4000 km)|CN|mis|.002|1.2|20|18|1|~DF-26~b~4000
w21|Missile Prithvi-II (350 km)|IN|mis|.002|1.2|20|18||~Prithvi-II~b~350
w22|Missile BrahMos (500 km)|IN|mis|.002|1.2|20|18||~BrahMos~c~500
w23|Missile Ghaznavi (290 km)|PK|mis|.002|1.2|20|18||~Ghaznavi~b~290
w24|Missile Babur (700 km)|PK|mis|.002|1.2|20|18||~Babur~c~700
w25|Missile Shaheen-1 (900 km)|PK|mis|.002|1.2|20|18||~Shaheen-1~b~900
w26|Missile KN-23 (450 km)|KP|mis|.002|1.2|20|18||~KN-23~b~450
w27|Missile KN-25 (380 km)|KP|mis|.002|1.2|20|18||~KN-25~b~380
w28|Missile Hwasong-6 (500 km)|KP|mis|.002|1.2|20|18||~Hwasong-6~b~500
w29|Missile Hwasong-7 (1500 km)|KP|mis|.002|1.2|20|18|1|~Hwasong-7~b~1500
w30|Missile Hwasal-2 (2000 km)|KP|mis|.002|1.2|20|18|1|~Hwasal-2~c~2000
w31|Missile LORA (280 km)|IL AZ|mis|.002|1.2|20|18||~LORA~b~280
w32|Missile Delilah (300 km)|IL|mis|.0015|1.2|20|18||~Delilah~a~300
w33|Missile Fateh-110 (300 km)|IR|mis|.002|1.2|20|18||~Fateh-110~b~300
w34|Missile Zolfaghar (700 km)|IR|mis|.002|1.2|20|18||~Zolfaghar~b~700
w35|Missile Shahab-3 (1300 km)|IR|mis|.002|1.2|20|18|1|~Shahab-3~b~1300
w36|Missile Sejjil (2000 km)|IR|mis|.002|1.2|20|18|1|~Sejjil~b~2000
w37|Missile Soumar (2500 km)|IR|mis|.002|1.2|20|18|1|~Soumar~c~2500
w38|Missile Shahed-136 (2500 km)|IR X2|mis|.0001|1.2|20|18|1|~Shahed-136~d~2500
w39|Missile Fateh-313 (500 km)|IR|mis|.002|1.2|20|18||~Fateh-313~b~500
w40|Missile Qiam-1 (800 km)|IR|mis|.002|1.2|20|18||~Qiam-1~b~800
w41|Missile Emad (1700 km)|IR|mis|.002|1.2|20|18|1|~Emad~b~1700
w42|Missile Khorramshahr (2000 km)|IR|mis|.002|1.2|20|18|1|~Khorramshahr~b~2000
w43|Missile Fattah-1 (1400 km)|IR|mis|.01|1.2|20|18|1|~Fattah-1~h~1400
w44|Missile Paveh (1650 km)|IR|mis|.002|1.2|20|18|1|~Paveh~c~1650
w45|Missile Neptune (300 km)|UA|mis|.002|1.2|20|18||~Neptune~c~300
w46|Missile Sapsan (500 km)|UA|mis|.002|1.2|20|18||~Sapsan~b~500
w47|Missile Palianytsia (650 km)|UA|mis|.002|1.2|20|18||~Palianytsia~c~650
w48|Missile FP-5 Flamingo (3000 km)|UA|mis|.002|1.2|20|18|1|~FP-5 Flamingo~c~3000
w49|Missile Hyunmoo-2B (800 km)|KR|mis|.002|1.2|20|18||~Hyunmoo-2B~b~800
w50|Missile Taurus KEPD 350 (500 km)|KR DE ES|mis|.0015|1.2|20|18||~Taurus KEPD 350~a~500
w51|Missile Hyunmoo-3C (1500 km)|KR|mis|.002|1.2|20|18|1|~Hyunmoo-3C~c~1500
w52|Missile Bora (280 km)|TR|mis|.002|1.2|20|18||~Bora~b~280
w53|Missile SOM (250 km)|TR|mis|.0015|1.2|20|18||~SOM~a~250
w54|Missile Tayfun Block 4 (800 km)|TR|mis|.01|1.2|20|18||~Tayfun Block 4~h~800
w55|Missile Type 12 modernisé (1000 km)|JP|mis|.002|1.2|20|18|1|~Type 12 modernisé~c~1000
w56|Missile Hsiung Feng IIE (600 km)|TW|mis|.002|1.2|20|18||~Hsiung Feng IIE~c~600
w57|Missile JASSM (370 km)|FI AU|mis|.0015|1.2|20|18||~JASSM~a~370
w58|Missile Black Shaheen (290 km)|AE|mis|.0015|1.2|20|18||~Black Shaheen~a~290
w59|Missile BP-12A (280 km)|QA|mis|.002|1.2|20|18||~BP-12A~b~280
w60|Missile Scud (300 km)|EG VN|mis|.002|1.2|20|18||~Scud~b~300
w61|Missile Iskander-E (280 km)|DZ AM|mis|.002|1.2|20|18||~Iskander-E~b~280
w62|Missile Iskander (500 km)|BY|mis|.002|1.2|20|18||~Iskander~b~500
w63|Missile Totchka-U (120 km)|KZ|mis|.002|1.2|20|18||~Totchka-U~b~120
w64|Missile Khan (280 km)|ID|mis|.002|1.2|20|18||~Khan~b~280
w65|Missile Burkan (1000 km)|X2|mis|.002|1.2|20|18|1|~Burkan~b~1000
w66|Missile Quds (1350 km)|X2|mis|.002|1.2|20|18|1|~Quds~c~1350
y0|AH-1Z Viper|US|hel|.035|1.15|12|24||
y1|AH-64D Apache Longbow|US GB IL NL JP|hel|.04|1.22|12|22||
y2|Mi-24/35 Hind|RU PL CZ|hel|.018|.95|12|14||
y3|Mi-8AMTSh|RU|hel|.012|.95|18|12||
y4|Mi-26 Halo|RU|hel|.03|1|6|20||
y5|Ka-27 Helix|RU|hel|.02|1|8|16||
y6|CH-53K King Stallion|US|hel|.09|1.15|6|30|1|
y7|MH-60R Seahawk|US|hel|.045|1.18|12|28|1|
y8|V-22 Osprey|US|hel|.085|1.18|8|34|1|
y9|UH-1Y Venom|US|hel|.025|1.05|12|20||
y10|MH-6 Little Bird|US|hel|.01|1.02|12|16|2|
y11|H225M Caracal|FR|hel|.035|1.12|12|28||
y12|H160M Guépard|FR|hel|.022|1.12|12|30||
y13|Gazelle|FR|hel|.004|.75|12|10||
y14|AS565 Panther|FR|hel|.018|1|12|18||
y15|AW101 Merlin|IT GB|hel|.06|1.15|8|30||
y16|AW159 Wildcat|GB IT|hel|.03|1.1|8|24||
y17|AW139M|IT|hel|.018|1.02|12|18||
y18|Z-19|CN|hel|.012|.98|12|18||
y19|Z-20|CN|hel|.022|1.08|12|22||
y20|Z-18|CN|hel|.035|1|8|22||
y21|T625 Gökbey|TR|hel|.016|1.02|12|20||
y22|T929 Atak-2|TR|hel|.035|1.12|12|28|1|
y23|HAL Dhruv|IN|hel|.012|1|12|18||
y24|KUH-1 Surion|KR|hel|.02|1.03|12|20||
y25|Rooivalk|ZA|hel|.03|1.02|6|26||
y26|F-15E Strike Eagle|US|av|.095|1.14|12|26||
y27|F/A-18F Super Hornet|US|av|.075|1.08|12|22||
y28|EA-18G Growler|US|av|.09|1.15|6|30|1|
y29|F-35C|US|av|.12|1.34|12|34|1|
y30|AV-8B Harrier II|US IT ES|av|.025|.85|12|14||
y31|AC-130J Ghostrider|US|av|.16|1.1|4|30|2|
y32|F/A-18C Hornet|US FI|av|.03|.93|12|16||
y33|Mirage 2000-5|FR|av|.035|.95|12|14||
y34|Su-24M|RU|av|.018|.85|12|12||
y35|Su-27SM|RU|av|.035|.98|12|16||
y36|MiG-29M|RU|av|.03|.95|12|16||
y37|MiG-31BM|RU|av|.055|1.05|8|22||
y38|Yak-130|RU|av|.018|.75|12|12||
y39|Bombardier Tu-22M3|RU|av|.1|1.05|6|26|2|
y40|J-11B|CN|av|.045|1|12|18||
y41|J-15|CN|av|.07|1.06|12|26|2|
y42|JH-7A|CN|av|.025|.88|12|16||
y43|F-15J|JP|av|.07|1.05|12|22|2|
y44|T-50 Golden Eagle|KR|av|.03|.82|12|14||
y45|AWACS E-3 Sentry|US FR GB|av|.35|1.45|2|36|1|
y46|E-2D Hawkeye|US|av|.25|1.35|3|34|1|
y47|GlobalEye|SE|av|.3|1.35|2|34||
y48|A-50U|RU|av|.3|1.3|2|36|2|
y49|KJ-500|CN|av|.25|1.3|2|30|2|
y50|Ravitailleur A330 MRTT|FR ES GB|av|.22|1.1|4|30||
y51|Ravitailleur KC-46A|US|av|.2|1.08|4|32|1|
y52|Patrouilleur maritime P-8A|US|av|.22|1.15|4|32|1|
y53|Patrouilleur maritime Atlantique 2|FR|av|.08|.9|4|20||
y54|Patrouilleur maritime P-1|JP|av|.18|1.05|4|30||`.split(`
`).map(l=>{const[id2,n,v,t,px,q,lot,j,s,ph]=l.split("|");return{id:id2,n,v:v.split(" "),t,px:+px,q:+q,lot:+lot,j:+j,s:!!s,nx:s==="2",ph:ph&&ph[0]==="~"?"":ph,mi:ph&&ph[0]==="~"?(p=>[p[1],p[2],+p[3],p[4]||"C"])(ph.split("~")):null}}),IT=Object.fromEntries(CAT.map(i=>[i.id,i])),pl=(i,q)=>q<2?i.n:i.n.replace(/^(Frégate|Destroyer|Corvette|Sous-marin|Patrouilleur|Blindé)/,"$1s").replace(/^Pétrolier ravitailleur/,"Pétroliers ravitailleurs").replace(/hauturier$/,"hauturiers"),bas=s=>/^(Fr|De|Co|So|Pa[^t]|Patrou|Bl|Pé|Po|Mi|Dr|Ob)/.test(s)?s[0].toLowerCase()+s.slice(1):s,qn=(i,q)=>`${q} ${bas(pl(i,q))}`,FAM={nav:["Navires","pa dest freg corv pat pha log"],sub:["Sous-marins","sub"],av:["Avions","av"],ter:["Terre","char mec art"],dca:["Défense aérienne","dca"],mis:["Missiles","mis"],dr:["Drones","dr fpv"],mun:["Munitions","mun"],inf:["Infanterie","inf"],hel:["Hélicoptères","hel"]},OUEST="US FR GB DE IT ES SE NO NL BE KR JP IL PL FI CA AU CH CZ SK DK AT PT GR".split(" "),EMB="RU BY KP IR SY CU VE CN MM".split(" "),EBLOC="RU CN IR KP BY".split(" "),OTAN="US FR GB DE IT ES NO NL BE PL CA DK PT GR CZ SK FI SE EE LV LT RO BG HR SI HU AL LU IS ME MK JP KR AU TW UA".split(" "),embargo=(s,b)=>{const v=P[s].code,c=P[b].code;return OUEST.includes(v)&&EMB.includes(c)?"Embargo : ce pays ne vend pas d’armes au tien.":EBLOC.includes(v)&&OTAN.includes(c)?"Il n’arme pas l’Occident et ses alliés.":""},NAV="pa dest freg corv pat pha log sub".split(" "),estN=i=>NAV.includes(i.t),id=c=>(lie(),M.parCode[c]),EST="RU BY IR KP".split(" "),cote=(G,a)=>{lie();const p=(G.n[a].inf||[]).find(q=>q.t==="portm"&&q.m&&M.infOk(G,q)),v=p||V.filter(v2=>v2.m&&G.vo[v2.i]===a).sort((x,y)=>y.pop-x.pop)[0];return v&&v.m?{m:v.m,i:p?p.v:v.i,n:p?p.nom:v.n}:null};function accord(G,s,i,vite,q=1){lie();const me=G.me,r=M.rel(G,me,s),al=M.camp(me,s),n=G.n[s];if(!s||!n.vie)return{m:"Ce pays n’existe plus."};if(s===me){if(estN(i)&&!cote(G,me))return{m:"Il te faut un port."};return vite?{m:"Ton industrie ne fait que du neuf."}:{ok:1,k:.8,j:i.j}}if(i.nx)return{m:"Jamais vendu à l’étranger."};const em=!al&&embargo(s,me);if(em)return{m:em};if(M.guerre(me,s))return{m:"En guerre avec toi."};const l=M.ennemis(me).find(e=>M.camp(e,s));if(l)return{m:`Allié de ton ennemi (${P[l].nom}).`};if(i.s&&!al&&r<70)return{m:"Matériel sensible, réservé à ses alliés."};if(!al&&r<5)return{m:`Relations trop froides (${r}, il en faut 5).`};if(estN(i)&&!cote(G,me))return{m:"Il te faut un port."};if(vite){const st=stock(G,s,i);if(st<q)return{m:st?`Il ne peut en céder que ${st}.`:"Rien à céder tout de suite."};if(M.enGuerre(s)&&r<60)return{m:"En guerre, il garde son matériel."}}return{ok:1,k:(al?.95:r>50?1:1.12)*(vite?estN(i)?.6:1.25:1),j:vite?4:i.j}}function stock(G,s,i){const n=G.n[s];if(estN(i)){const t=G.fl.filter(f=>f.n===s&&!f.ga&&(i.t==="sub"?f.sm&&!f.snle:f.c[i.t])).reduce((a,f)=>a+(f.c[i.t]||0),0);return Math.min(2,Math.max(0,Math.floor(t/4)))}return i.t==="av"?Math.floor(n.avi*.12):i.t==="dca"?n.dca>i.q*3?1:0:i.t==="mis"?Math.floor(n.mis*.3/i.q):i.t==="mun"?Math.floor(n.mun*.25/i.q):i.t==="dr"?Math.floor((n.dr||0)*.3/i.q):i.t==="fpv"?Math.floor((n.fpv||0)*.3/i.q):Math.floor(n.veh*.2)}const prix=(G,s,i,q,vite)=>{const a=accord(G,s,i,vite,q);return Math.max(.3,i.px*20*q*(a.k||1))},vendeurs=(G,i,vite,q)=>(lie(),i.v.map(id).filter(s=>s).map(s=>({s,a:accord(G,s,i,vite,q),p:prix(G,s,i,q||i.lot,vite)})).sort((x,y)=>!!y.a.ok-!!x.a.ok||x.p-y.p));function achete(G,iid,s,q,vite){lie();const i=IT[iid],n=G.n[G.me];if(!i)return"Matériel inconnu.";q=Math.max(1,Math.min(60,Math.round(q))),estN(i)&&(q=Math.min(4,q));const a=accord(G,s,i,vite,q);if(!a.ok)return`${P[s].nom} refuse. ${a.m}`;const c=prix(G,s,i,q,vite);if(n.or<c)return`Il faut ${c.toFixed(1).replace(".",",")} Md, tu as ${Math.floor(n.or)} Md.`;if((G.liv||[]).filter(l=>l.n===G.me).length>=12)return"Douze commandes au maximum en même temps.";n.or-=c,s!==G.me&&(G.n[s].or+=c);const L={id:G.id++,n:G.me,de:s,it:i.id,q,t0:G.t,t1:G.t+a.j*24,vite:vite?1:0,p:c,noms:[]};if(vite){const x=G.n[s];if(estN(i))for(let k=0;k<q;k++){const f=G.fl.filter(f2=>f2.n===s&&!f2.ga&&(i.t==="sub"?f2.sm&&!f2.snle:f2.c[i.t])).sort((p,z)=>z.s-p.s)[0];if(!f)break;f.c[i.t]--,f.c[i.t]||delete f.c[i.t],f.s--;const nv=f.nv&&f.nv[i.t];nv&&nv.length&&(L.noms.push(M.nomN(nv.pop())),nv.length||delete f.nv[i.t]),f.s<=0&&G.fl.splice(G.fl.indexOf(f),1),M.syncNav(G,s)}else i.t==="av"?x.avi-=q:/dca|mis|mun|dr|fpv/.test(i.t)?x[i.t]=Math.max(0,x[i.t]-q*i.q):x.veh=Math.max(0,x.veh-q)}if((G.liv=G.liv||[]).push(L),s!==G.me&&M.bouge(G,G.me,s,Math.min(8,2+c/15)),s!==G.me&&EST.includes(P[s].code)){const us=id("US");us!==G.me&&M.camp(us,G.me)&&(M.bouge(G,us,G.me,-14),M.note(G,"mal",`Washington critique ton achat d’armes (${P[s].nom}).`))}return""}const NEUFS={FR:{dest:["Amiral Louzeau","Amiral Castex","Amiral Nomy","Amiral Cabanier"],sub:["Rubis","Casabianca"]}};function nomNavire(G,i,a){const l=NEUFS[P[a].code]?.[i.t]||[],pris=x=>G.fl.some(f=>M.nomN(f.nom)===x||Object.values(f.nv||{}).flat().some(n=>M.nomN(n)===x)),l0=l.find(x=>!pris(x));if(l0)return l0;const b=i.n.replace(/^(Frégate|Corvette|Destroyer|Sous-marin|Patrouilleur|Porte-hélicoptères|Pétrolier) /,"");for(let k=1;;k++){const x=`${b[0].toUpperCase()+b.slice(1)} n° ${k}`;if(!pris(x))return x}}function navireA(G,a,i,nom,de){const h=cote(G,a),d=de&&cote(G,de);if(!h)return null;const o=d?d.m:h.m;let f;if(i.t==="sub"&&a===G.me){if(f=M.creeSM(G,nom,h.m.slice(),0),!f)return null;f.x=o[0],f.y=o[1]}else f={...M.officier(G,a),id:G.id++,n:a,nom,nv:{[i.t]:[nom]},c:{[i.t]:1},hm:h.m.slice(),pv:h.i,x:o[0],y:o[1],path:[],mis:"man",obj:0,deg:0,cap:0,s:1,s0:1,viv:100},i.t==="sub"&&(f.sm=1),G.fl.push(f);if(d){const p=M.cheminMer(f.x,f.y,h.m[0],h.m[1]);p&&p.length?(f.path=p.slice(),f.mis="man",f.mi="Convoyage"):(f.x=h.m[0],f.y=h.m[1])}return M.syncNav(G,a),f}function equipe(G,a,t,q,ql){const L=G.u.filter(u=>u.n===a&&u.t===t).sort((x,y)=>(x.eq||0)-(y.eq||0));if(!L.length)return G.n[a].veh+=q,"";const k=Math.min(L.length,Math.max(1,Math.round(q/24)));for(const u of L.slice(0,k))u.eq=(u.eq||0)+q/k*ql,u.eq0=Math.max(u.eq0||0,u.eq),u.m=Math.min(100,u.m+5);return L[0].nom}function escadron(G,a,nom,n,q,base){const v=base||V.filter(v2=>G.vo[v2.i]===a).sort((x2,y)=>y.pop-x2.pop)[0],e=G.n[a];if(e.avi+=n,a!==G.me||!e.esc)return null;const w={...M.officier(G,a),id:G.id++,nom:`Escadron de ${nom}`,v:v.i,n,mod:nom,q,mis:"man",occ:[{n,t:G.t+24}]},x=e.esc.find(x2=>x2.nom===w.nom&&!x2.vo&&x2.n+n<=48);if(x)return x.n+=n,x;e.esc.push(w);const d=(e.inf||[]).filter(b=>b.t==="airm"&&M.infOk(G,b))[0];return d&&M.baserInf?.(G,w.id,d.id),w}function livre(G,L){const n=G.n[L.n];if(!n.vie)return;if(L.pk){recoit(G,L);return}if(L.exp){const i2=IT[L.it];if(G.n[L.de].or+=L.p2,M.bouge(G,L.de,L.n,6),estN(i2))for(let k=0;k<L.q;k++)navireA(G,L.n,i2,`${i2.n.split(" ").pop()} n° ${k+1}`,L.de);else i2.t==="hel"?equipe(G,L.n,"mec",L.q,i2.q):i2.t==="av"?n.avi+=L.q:/dca|mis|mun|dr|fpv/.test(i2.t)?n[i2.t]=(n[i2.t]||0)+L.q*i2.q:equipe(G,L.n,i2.t,L.q,i2.q);L.de===G.me&&M.note(G,"bon",`Contrat rempli (${P[L.n].nom}) : ${qn(i2,L.q)}, ${L.p2.toFixed(1).replace(".",",")} Md reçus.`);return}const i=IT[L.it];L.n===G.me&&((G.ach||(G.ach={}))[i.id]=(G.ach[i.id]||0)+L.q);const de=P[L.de].nom,h=V.filter(v=>G.vo[v.i]===L.n).sort((a,b)=>b.cap-a.cap)[0];if(estN(i))for(let k=0;k<L.q;k++){const f=navireA(G,L.n,i,L.noms[k]||nomNavire(G,i,L.n),G.n[L.de].vie?L.de:0);f&&M.note(G,"bon",`${f.nom}, ${bas(i.n)}, appareille (${de}) vers ${cote(G,L.n).n}.`,{x:f.x,y:f.y})}else{let s="";if(i.t==="av"){const w=escadron(G,L.n,i.n,L.q,i.q);s=w?`${w.nom} opérationnel demain`:""}else if(i.t==="dca")n.dca+=L.q*i.q,s=`défense aérienne +${L.q*i.q}`;else if(i.t==="mis")i.mi?M.ajouteMissile(G,L.n,i.mi,L.q*i.q):n.mis+=L.q*i.q,s=`stock de missiles +${Math.round(L.q*i.q)}`;else if(i.t==="mun")n.mun+=L.q*i.q,s=`munitions +${L.q*i.q}`;else if(i.t==="dr"||i.t==="fpv")n[i.t]+=L.q*i.q,s=`drones +${L.q*i.q}`;else{const t_=i.t==="hel"?"mec":i.t,bs=G.u.filter(u=>u.n===L.n&&u.t===t_).sort((x,y)=>(x.eq||0)-(y.eq||0)),u=equipe(G,L.n,t_,L.q,i.q);if(u){const k_=Math.min(bs.length,Math.max(1,Math.round(L.q*i.q/24)));bs.slice(0,k_).forEach((b_,j)=>{if(b_.mat){const a_=Math.floor(L.q/k_)+(j<L.q%k_?1:0);a_&&(b_.mat={...b_.mat,[i.n]:(b_.mat[i.n]||0)+a_})}})}s=u?`${u} rééquipée`:"ajouté au stock de véhicules"}M.note(G,"bon",`Livraison (${de}) : ${qn(i,L.q)}, ${s}.`,h?{v:h.i}:null)}}const PIECES={veh:["Blindés et chars",10,.12],mun:["Munitions",20,.035],dca:["Défense aérienne",5,.3],mis:["Missiles",5,.06],dr:["Drones armés",1,.25],fpv:["Drones FPV",50,4e-4*20]},MODELES={urg:["Soutien d’urgence",{mun:60,fpv:50,dca:5}],ter:["Pack terrestre",{veh:30,mun:40}],air:["Pack aérien",{av:12,dca:10,mis:5}],ciel:["Bouclier du ciel",{dca:20,mun:20}],nav:["Pack naval",{nav:1,mis:5}],form:["Formation",{form:1,mun:20}]},escLib=G=>(G.n[G.me].esc||[]).filter(w=>!w.f&&!w.vo&&w.n>2).sort((a,b)=>a.q-b.q),navLib=(G,pk)=>{lie();const T=pk?.nt&&pk.nt.split(" "),v=f=>f.c.cmt?2:f.c.log?1:0;return G.fl.filter(f=>(!pk?.fl||pk.fl.includes(f.id))&&(!T||T.some(k=>f.c[k]))&&f.n===G.me&&f.s===1&&!f.sm&&!f.ga&&!f.cargo&&!f.cl&&M.auPort(G,f)&&!(f.ch>G.t)).sort((a,b)=>v(a)-v(b)||M.pf(G,a)-M.pf(G,b))},dispo=(G,k)=>k==="av"?escLib(G).reduce((s,w)=>s+w.n,0):k==="nav"?navLib(G).length:k==="form"?1:Math.floor(G.n[G.me][k]||0);function valeur(G,pk){let s=0;for(const k in PIECES)s+=(pk[k]||0)*PIECES[k][2];let r=pk.av||0;for(const w of pk.e?escLib(G).filter(w2=>w2.id===pk.e):escLib(G)){const x=Math.min(r,w.n);s+=x*1.3*w.q,r-=x}for(const f of navLib(G,pk).slice(0,pk.nav||0))s+=4+M.pf(G,f)*2.6;return pk.form&&(s+=3),s}function envoie(G,b,pk,vente){lie();const n=G.n[G.me],x=G.n[b];if(!b||!x?.vie||b===G.me)return"Choisis un pays.";if(P[b].fac)return"Un État ne livre pas officiellement d’armes à un groupe armé.";if(M.guerre(G.me,b))return"Tu es en guerre contre ce pays.";const al=M.ennemis(b).find(e=>M.camp(e,G.me));if(al)return`Impossible : ce pays combat ton allié, ${P[al].nom}.`;let any=0;for(const k of[...Object.keys(PIECES),"av","nav","form"])if(pk[k]>0&&(any=1,pk[k]>dispo(G,k)))return`Stock insuffisant : ${k==="av"?"avions":k==="nav"?"navires à quai":PIECES[k][0].toLowerCase()} (${dispo(G,k)}).`;if(!any)return"Le pack est vide.";if(pk.nav&&!cote(G,b))return"Ce pays n’a pas de port.";if(pk.nav&&navLib(G,pk).length<pk.nav)return"Pas assez de navires de ce type à quai.";const val=valeur(G,pk);if(vente){if(M.rel(G,G.me,b)<0&&!M.camp(G.me,b))return"Il refuse : vos relations sont trop froides.";if(x.or<val)return`Il ne peut pas payer : ${val.toFixed(1).replace(".",",")} Md demandés, il a ${Math.max(0,Math.floor(x.or))} Md. Fais-en un don.`;x.or-=val,n.or+=val}const L={id:G.id++,n:b,de:G.me,pk:{},t0:G.t,val,vente:vente?1:0,av:[],q:0};for(const k in PIECES)pk[k]>0&&(n[k]-=pk[k],L.pk[k]=pk[k]);pk.form&&(L.pk.form=1);let r=pk.av||0;for(const w of pk.e?escLib(G).filter(w2=>w2.id===pk.e):escLib(G)){if(r<=0)break;const q=Math.min(r,w.n);w.n-=q,n.avi-=q,r-=q;const a=L.av.find(a2=>a2[0]===(w.mod||"avions"));a?a[1]+=q:L.av.push([w.mod||"avions",q,w.q])}n.esc=(n.esc||[]).filter(w=>w.n>0),L.nv=[];for(const f of navLib(G,pk).slice(0,pk.nav||0)){L.nv.push(f.nom);const h=cote(G,b),p=M.cheminMer(f.x,f.y,h.m[0],h.m[1]);f.n=b,f.hm=h.m.slice(),f.pv=h.i,f.path=p?p.slice():[],f.mis="cot",f.mi="",p||(f.x=h.m[0],f.y=h.m[1])}L.nv.length&&(M.syncNav(G,G.me),M.syncNav(G,b)),L.t1=G.t+30+M.km(M.capitale[G.me],M.capitale[b])/60,(G.liv=G.liv||[]).push(L),M.bouge(G,G.me,b,vente?6:Math.max(5,Math.min(40,6+val/(M.revBase(P[b])+.4)*5)));for(const e of M.ennemis(b))G.n[e].vie&&!P[e].fac&&(M.bouge(G,G.me,e,-Math.max(4,Math.min(22,4+val*.5))),M.note(G,"mal",`${P[e].nom} condamne ton aide militaire (${P[b].nom}).`));return{val,j:(L.t1-G.t)/24,L}}function recoit(G,L){const n=G.n[L.n],p=L.pk,us=G.u.filter(u=>u.n===L.n);for(const k in PIECES)p[k]&&(n[k]=(n[k]||0)+p[k]);if(p.mun)for(const u of us)u.a=Math.min(100,u.a+p.mun*6/(us.length||1));if(p.veh)for(const u of us.filter(u2=>/char|mec|art/.test(u2.t)).sort((a,b)=>a.p/a.pm-b.p/b.pm).slice(0,Math.ceil(p.veh/10)))u.p=Math.min(u.pm,u.p+u.pm*.12),u.eq!=null&&(u.eq=Math.min(u.eq0*1.3||200,u.eq+10));for(const[m,q,ql]of L.av||[])n.avi+=q;if(p.form){n.q=Math.min(1.45,n.q+.03);for(const u of us)u.m=Math.min(100,u.m+6)}for(const u of us)u.m=Math.min(100,u.m+Math.min(6,L.val/6));const v=M.capitale[L.n];M.note(G,"bon",`${P[L.n].nom} a reçu ton aide : ${detail(L)}.`,{v:v.i})}const detail=L=>{const o=[];for(const k in PIECES)L.pk[k]&&o.push(`${L.pk[k]} ${PIECES[k][0].toLowerCase()}`);for(const[m,q]of L.av||[])o.push(`${q} ${m}`);return L.nv?.length&&o.push(L.nv.join(", ")),L.pk.form&&o.push("formation"),o.join(", ")};function heure(G){if(lie(),!G.liv)return;const p_=l=>G.t>=l.t1||l.form||l.att!=null,F=G.liv.filter(p_);if(F.length){G.liv=G.liv.filter(l=>!p_(l));for(const l of F)livre(G,l)}}const besoin=(b,i)=>{const p=P[b];return!p.reel||p.pib<15?!1:i.t==="sub"?p.nav>25&&p.pib>80:estN(i)?p.nav>(i.t==="pat"?3:15):i.t==="av"?p.avi>12:i.t==="char"?p.char>30:i.t==="dca"?p.pib>60&&p.avi>5:p.can>5||p.char>5};function jour(G){if(lie(),G.camp||G.t<72)return;const me=G.me,mc=P[me].code,al=M.alea(G);if(!(G.q.some(q=>q.k==="exp"||q.k==="dem")||G.t<(G.expT||0))){if(al<.07){const C=CAT.filter(i2=>!i2.nx&&i2.v.includes(mc));if(!C.length)return;const i=C[M.alea(G)*C.length|0],L=[];for(let b2=1;b2<M.L;b2++)b2!==me&&G.n[b2].vie&&!P[b2].fac&&!i.v.includes(P[b2].code)&&!embargo(me,b2)&&!M.guerre(me,b2)&&M.rel(G,me,b2)>8&&besoin(b2,i)&&(!estN(i)||cote(G,b2))&&G.n[b2].or>i.px*20*i.lot*1.1&&!M.ennemis(b2).some(e=>M.camp(e,me))&&L.push(b2);if(!L.length)return;const b=L[M.alea(G)*L.length|0],q=Math.max(1,Math.round(i.lot*(estN(i)?1:.5+M.alea(G))));G.expT=G.t+288,G.q.push({k:"exp",o:b,it:i.id,n:q,p:i.px*20*q*(.95+.3*M.alea(G)),f:G.t+96})}else if(al>.95){const L=[];for(let b2=1;b2<M.L;b2++)b2!==me&&G.n[b2].vie&&!P[b2].fac&&M.enGuerre(b2)&&M.rel(G,me,b2)>25&&!M.ennemis(b2).some(e=>M.camp(e,me))&&L.push(b2);if(!L.length)return;const b=L[M.alea(G)*L.length|0],pk={},n=G.n[me];if(n.mun>120&&(pk.mun=40),n.veh>60&&(pk.veh=20),n.dca>40&&M.alea(G)<.6&&(pk.dca=5),!Object.keys(pk).length)return;G.expT=G.t+360,G.q.push({k:"dem",o:b,pk,f:G.t+96})}}}function repond(G,q,r){if(lie(),q.k==="exp"){if(!r)return M.bouge(G,G.me,q.o,-3),!0;const i=IT[q.it],x=G.n[q.o];return x.or-=q.p,G.n[G.me].or+=q.p/2,(G.liv=G.liv||[]).push({id:G.id++,n:q.o,de:G.me,it:q.it,q:q.n,exp:1,p2:q.p/2,t0:G.t,t1:G.t+i.j*24}),M.bouge(G,G.me,q.o,8),M.note(G,"bon",`Contrat signé (${P[q.o].nom}) : ${qn(i,q.n)}.`),!0}if(q.k==="dem"){if(!r)return M.bouge(G,G.me,q.o,-6),!0;const e=envoie(G,q.o,q.pk,0);return typeof e=="string"&&M.note(G,"mal",e),!0}return!1}const ALIAS={"etats unis":"US",amerique:"US",americain:"US",usa:"US",angleterre:"GB","royaume uni":"GB",britannique:"GB",anglais:"GB","coree du sud":"KR",coreen:"KR",allemand:"DE",italien:"IT",russe:"RU",chinois:"CN",ukrainien:"UA",polonais:"PL",grec:"GR",japonais:"JP",turc:"TR",espagnol:"ES",suedois:"SE",israelien:"IL",indien:"IN",emirats:"AE"};function pays(G,t){lie();const p=" "+plat(t).replace(/[-,.]/g," ")+" ";let b=0,l=0;for(const k in ALIAS)p.includes(" "+k)&&(b=id(ALIAS[k]),l=k.length);for(let a=1;a<M.L;a++)if(a!==G.me&&!P[a].fac&&G.n[a].vie){const n=plat(P[a].nom).replace(/-/g," ");n.length>l&&n.length>3&&p.includes(` ${n} `)&&(b=a,l=n.length)}return b}const MO={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,dix:10,douze:12,quinze:15,vingt:20,trente:30,cinquante:50,cent:100},nbA=(p,re)=>{const m=p.match(new RegExp(`(\\d+|${Object.keys(MO).join("|")})\\s+(?:\\w+\\s+){0,1}?(?:${re})`));return m?+m[1]||MO[m[1]]:0},GEN=[[/sous marin/,"sub"],[/corvette/,"corv"],[/patrouilleur/,"pat"],[/ravitailleur|petrolier/,"log"],[/porte helico/,"pha"],[/fregate|destroyer|navire|bateau/,"dest freg"],[/porte avion/,"pa"],[/avion|chasseur/,"av"],[/helicoptere/,"hel"],[/fusil|mitrailleuse|antichar|lance roquette/,"inf"],[/char/,"char"],[/blinde/,"mec"],[/artillerie|canon/,"art"],[/defense aerienne|dca|antiaerien|anti aerien|antimissile/,"dca"],[/missile/,"mis"],[/fpv/,"fpv"],[/drone/,"dr"],[/munition|obus/,"mun"]],mots=i=>plat(i.n).replace(/[-(),.]/g," ").split(" ").filter(m=>(m.length>4||m.length>2&&/[a-z]/.test(m)&&/\d/.test(m))&&!/^(fusils|mitrailleuses|helicopteres|helicoptere|lance|roquettes|munitions|bombes|guidees|bombardier|obusier|obusiers|mortiers|vehicules|antichars|canons|antiaeriens|rodeuses|nucleaire|avions|hypersoniques|balistiques|croisiere|navals|infanterie|millions|fregate|corvette|destroyer|marin|missiles|blinde|drones|patrouilleur|helicopteres|petrolier|ravitailleur|classe|porte|amiral|hauturier|obus)$/.test(m)),reco=p=>{const c=p.replace(/[^a-z0-9]/g,"");return CAT.filter(i=>!/^(x.*|leo|abr|ada|obus|fpv|heron|wing|iris|burke|kss|pom|brf|t31|grig)$/.test(i.id)&&(/\d/.test(i.id)?c:p).includes(i.id)||mots(i).some(m=>p.includes(m)))};function commande(G,t,o={}){lie();const p=plat(t).replace(/-/g," "),b=o.pays||pays(G,t),vite=/(vite|urgence|urgent|rapide|occasion|tout de suite|stock)/.test(p);let L=reco(p);if(!L.length){const g=GEN.find(g2=>g2[0].test(p));g&&(L=CAT.filter(i=>g[1].split(" ").includes(i.t)))}if(!L.length)return null;if(b&&(L=L.filter(i=>i.v.includes(P[b].code))),!L.length)return[0,`${P[b].nom} ne vend pas ce matériel.`];const n=o.nombre||nbA(p,"fregates?|destroyers?|sous marins?|corvettes?|patrouilleurs?|navires?|bateaux?|avions?|chasseurs?|chars?|blindes?|batteries?|missiles?|drones?|canons?|"+L.flatMap(i=>[i.id,i.id.replace(/^([a-z]+)(\d)/,"$1 $2"),...mots(i)]).join("|"));let best=null;for(const i of L)for(const v of vendeurs(G,i,vite,n||i.lot))(!b||v.s===b)&&(!best||!!v.a.ok>!!best.v.a.ok||!!v.a.ok==!!best.v.a.ok&&v.p/(n||i.lot)<best.v.p/(n||best.i.lot))&&(best={i,v});if(!best)return[0,"Personne ne vend ce matériel."];const q=n||best.i.lot,m=achete(G,best.i.id,best.v.s,q,vite);return m?[0,m]:[1,`Commande passée (${P[best.v.s].nom}) : ${qn(best.i,q)}, ${G.liv[G.liv.length-1].p.toFixed(1).replace(".",",")} Md, livraison dans ${best.v.a.j} jours.`]}function contenu(G,p){const pk={},A=(k,re,d)=>{new RegExp(re).test(p)&&(pk[k]=nbA(p,re)||d)};if(A("av","avions?|rafale|mirage|chasseurs?",6),A("nav","fregates?|navires?|bateaux?|patrouilleurs?",1),pk.nav&&(pk.nt=/fregate/.test(p)?"dest freg corv":/patrouill/.test(p)?"pat":""),A("veh","chars?|blindes?|vehicules?",20),A("mun","munitions?|obus",40),A("dca","defense aerienne|dca|antiaerien",10),A("mis","missiles?",5),/fpv/.test(p)?A("fpv","fpv|drones?",50):A("dr","drones?",1),/formation|formateurs|instructeurs/.test(p)&&(pk.form=1),pk.av){const w=escLib(G).find(w2=>plat(w2.mod||"").split(/[ -]/).some(x=>x.length>4&&p.includes(x))&&w2.n>=pk.av);w&&(pk.e=w.id)}if(!Object.keys(pk).length&&/pack|materiel|armes|aide militaire/.test(p)){for(const[k,r]of[["ter",/terre/],["air",/aerien/],["nav",/naval/],["ciel",/ciel|bouclier/]])if(r.test(p))return{...MODELES[k][1]};return{...MODELES.urg[1]}}return pk}function pack(G,t,b,vente,pk){if(b=b||pays(G,t),!b)return[0,"Dis-moi à quel pays."];pk=pk&&Object.keys(pk).length?pk:contenu(G,plat(t).replace(/-/g," "));for(const k in PIECES)pk[k]&&(pk[k]=Math.min(pk[k],dispo(G,k)));const r=envoie(G,b,pk,vente);return typeof r=="string"?[0,r]:[1,`${vente?"Vendu":"Envoyé"} (${P[b].nom}) : ${detail(r.L)}. Arrivée dans ${Math.max(1,Math.round(r.j))} jours${vente?`, ${r.val.toFixed(1).replace(".",",")} Md encaissés`:""}.`]}function parle(G,t){const p=plat(t).replace(/-/g," ").trim();if(!(GEN.some(g=>g[0].test(p))||reco(p).length>0||/pack|armes|materiel|aide militaire|vehicule|mirage|formateurs/.test(p))||/usine|chantier|construi|\?$/.test(p))return null;if(/^(achete|commande|procure|acquiers|prends commande|je veux acheter|il faut acheter)/.test(p))return commande(G,t);const b=pays(G,t);if(!b)return null;const n=plat(P[b].nom).replace(/-/g," "),A=new RegExp(`(a l |a la |au |aux |a )${n}`).test(p);return/^(donne|offre|livre|vends|cede|fournis|prepare un pack|cree un pack|fais un pack|envoie un pack|envoie du materiel|envoie des armes)/.test(p)||/^(envoie|expedie)/.test(p)&&A&&!/(brigade|division|troupe|soldat|en patrouille|au dessus|survol)/.test(p)?pack(G,t,b,/^vends/.test(p)):null}root.Armes={qn,CAT,IT,FAM,PIECES,MODELES,EC:20,estN,accord,prix,vendeurs,achete,envoie,valeur,dispo,escLib,navLib,detail,stock,heure,jour,repond,parle,commande,pack,pays,cote}})(typeof window<"u"?window:globalThis);
