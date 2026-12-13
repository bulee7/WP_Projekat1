# Web programiranje - Projekat 1: Web stranica IPI Akademija Tuzla sa interaktivnim modulima unutar Student Fun Zone dijela stranice

Ovaj repozitorij sadrži kompletan projekat iz predmeta „Web programiranje“ čiji je cilj izrada moderne, pregledne i responzivne web stranice za Internacionalnu poslovno-informacionu akademiju Tuzla. 
Projekat je realizovan korištenjem HTML5, CSS3 i čistog JavaScripta u notepad-u ili notepad++. Također je implementirno i povezivanje sa Firebase Realtime bazom podataka za čuvanje stanja u interaktivnim modulima. 
Dizajn je modifikovan prema mom ličnom izboru palete boja, ali koja ne odstupa prevoše od trenutnog vizuelnog identitetom akademije.

## Struktura projekta i implementirane funkcionalnosti

Web stranica se sastoji od početne stranice i nekoliko povezanih podstranica koje pokrivaju sve akademske i studentske potrebe. 
Na početnoj stranici implementirani su fiksno zaglavlje sa logotipom, glavna navigacija koja sadrži padajući meni za Student Fun Zone, automatski slajder sa partnerskim institucijama, sekcije o misiji i viziji akademije, vijesti i podnožje sa kontakt informacijama. 
Pored početne stranice, kreirane su stranica sa popisom kurseva, stranica sa rasporedom kurseva i kontakt stranica sa interaktivnom formom.

Poseban fokus projekta je na sekciji Student Fun Zone, u kojoj su razvijeni interaktivni alati za studente. Kroz padajući meni korisnik bez ponovnog učitavanja cijele stranice otvara željene module unutar radnog okvira. 
Implementirani alati uključuju interaktivni Bingo sa automatskom provjerom pobjede i izvozom u PDF, Kviz znanja iz HTML-a sa trenutnom provjerom tačnosti i bodovanjem kao i Whiteboard tablu za crtanje sa markerom, gumicom i izvozom crteža. 
Također su integrisani Vision Board za organizaciju ciljeva, Kanban Board za praćenje zadataka, te interaktivni Akvarijum.

U modulu Akvarijum implementirana je simulacija podvodnog svijeta sa deset različitih morskih vrsta raspoređenih po zonama dubine i tri vrste podvodnih ukrasa. 
Korisnik može dodavati ribe i ukrase, prevlačiti ih mišem po akvarijumu uz provjeru prirodne zone staništa, mijenjati boju vode, hraniti ribe i održavati dovoljnu količinu zraka za ribe. 
Stanje akvarijuma se automatski čuva lokalno u pregledniku, a dodatno je omogućeno snimanje i učitavanje stanja iz Firebase Realtime baze podataka, slanje pregleda putem e-maila kao i izvoz trenutnog prikaza akvarijuma u PNG i PDF format bez potrebe za lokalnim serverom.

## Setup i pokretanje projekta

Za pokretanje projekta nije potrebna instalacija dodatnih servera poput XAMPP-a niti posebnih radnih okvira. 
Potrebno je preuzeti ili klonirati cijeli repozitorij na računar i zadržati postojeću strukturu foldera. 
Projekat se pokreće direktnim otvaranjem datoteke index.html u bilo kojem web pregledniku kao što su Google Chrome, Microsoft Edge ili Mozilla Firefox. 
Za puni rad Firebase baze podataka i vanjskih biblioteka za generisanje PDF dokumenata potrebna je internet konekcija.

## Način korištenja projekta/stranice

Kretanje kroz stranicu obavlja se putem gornjeg navigacijskog menija koji vodi na početnu stranicu, popis kurseva, raspored nastave, Student Fun Zone i kontakt formu. 
Prelaskom miša ili klikom na stavku Student Fun Zone otvara se lista svih njegovih dostupmih modula. U svakom alatu nalaze se jasno označena dugmad za upravljanje sadržajem, brisanje unosa, čuvanje podataka i preuzimanje rezultata u PNG ili PDF formatu. 
U Akvarijumu se ribe i ukrasi dodaju putem padajućih listi, premještaju prevlačenjem miša, a uklanjaju duplim lijevim klikom ili desnim klikom miša.

## Izvori resursa korištenih u projektu

Za izradu vizuelnog dijela projekta, u akvarijum dijelu korištene su slike riba i podvodnih ukrasa preuzete sa besplatnih servisa Pixabay i Flaticon. 
Ideja za glavnu stranicu i podstranice uzeta je i iskorištena sa zvanične stranice IPI akademije,edx stranice,KFC BiH kao i smashing conf stranice, a detaljnij opisi i linkovi o preuzetim idejama i slikama biti će napisani u zvaničnoj pdf dokumentaciji projekta.  
Za generisanje PDF dokumenata u pregledniku korištene su otvorene JavaScript biblioteke jsPDF i html2pdf.js putem CDN servisa.
Za pohranu podataka za akavrijum dio korišten Google Firebase Realtime Database. 
Institutionalni tekstovi i osnovne informacije o studijskim programima preuzeti su sa zvanične web stranice IPI Akademije Tuzla i iz materijala sa vježbi za stranicu IPI.

## Student : Kerim Bukvić
## Profesor : mr.Selena Kurtić, dipl.ing.el.
## Predmet : Web programiranje
## Zadatak : Projekat 1
                                                                



