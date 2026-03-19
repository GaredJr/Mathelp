(() => {
  const tex = String.raw;
  const rule = (label, formula, plainText, explanation) => ({
    label,
    tex: formula,
    plainText,
    explanation,
  });
  const step = (text, formula, plainText, note) => ({
    text,
    tex: formula,
    plainText,
    note,
  });

  const geoCommands = [
    {
      id: "root",
      names: ["Nullpunkt", "Root"],
      syntaxTex: tex`\mathrm{Root}(f)`,
      plainSyntax: "Root(f)",
      purpose: "Finner nullpunktene til funksjonen f. Dette er kommandoen du bruker når oppgaven spør om x-verdiene der grafen skjærer x-aksen.",
      example: "Root(x^2 - 5x + 6)",
      notes: [
        "I noen norske oppsett vises kommandoen som Nullpunkt, men engelsk Root fungerer ofte også.",
        "Hvis du allerede har tegnet grafen, kan du også bruke verktøyet for nullpunkt direkte i grafikkfeltet.",
      ],
      tags: ["nullpunkt", "x-akse", "graf", "R1"],
    },
    {
      id: "intersect",
      names: ["Skjæring", "Intersect"],
      syntaxTex: tex`\mathrm{Intersect}(g,h)`,
      plainSyntax: "Intersect(g, h)",
      purpose: "Finner skjæringspunkter mellom to grafer eller andre objekter. Brukes når oppgaven spør hvor to uttrykk er like store.",
      example: "Intersect(f, g)",
      notes: [
        "Du kan enten skrive kommandoen eller klikke på to objekter i grafikkfeltet.",
        "Skjæringspunktet gir både x- og y-koordinat.",
      ],
      tags: ["skjæring", "likhet", "graf", "punkt"],
    },
    {
      id: "derivative",
      names: ["Derivert", "Derivative"],
      syntaxTex: tex`\mathrm{Derivative}(f)`,
      plainSyntax: "Derivative(f)",
      purpose: "Gir den deriverte funksjonen. Nyttig når du vil kontrollere en håndderivasjon eller undersøke vekst og ekstremalpunkter.",
      example: "Derivative(x^3 - 3x + 1)",
      notes: [
        "Bruk gjerne CAS-visningen hvis du vil se uttrykket skrevet ut algebraisk.",
        "Kommandoen gir funksjonen f', ikke bare en tallverdi.",
      ],
      tags: ["derivert", "vekst", "tangent", "CAS"],
    },
    {
      id: "tangent",
      names: ["Tangent", "Tangent"],
      syntaxTex: tex`\mathrm{Tangent}(a,f)`,
      plainSyntax: "Tangent(a, f)",
      purpose: "Lager tangenten til funksjonen f i x = a. Bra når oppgaven spør etter tangentlikning eller stigningstall i et punkt.",
      example: "Tangent(2, f)",
      notes: [
        "Du kan også bruke et punkt på grafen i stedet for x-verdien i noen visninger.",
        "Kontroller at du har valgt riktig graf hvis flere er tegnet samtidig.",
      ],
      tags: ["tangent", "stigningstall", "linje", "derivasjon"],
    },
    {
      id: "extremum",
      names: ["Ekstremalpunkt", "Extremum"],
      syntaxTex: tex`\mathrm{Extremum}(f)`,
      plainSyntax: "Extremum(f)",
      purpose: "Finner topp- og bunnpunkter for funksjonen f. Dette er nyttig når du skal kontrollere fortegn til den deriverte eller lese av maksimum/minimum.",
      example: "Extremum(x^3 - 3x)",
      notes: [
        "GeoGebra kan gi flere ekstremalpunkter dersom funksjonen har flere vendepunkter.",
        "Les alltid av både koordinatene og om punktet er topp- eller bunnpunkt.",
      ],
      tags: ["ekstremalpunkt", "maksimum", "minimum", "grafanalyse"],
    },
    {
      id: "solve",
      names: ["Løs", "Solve"],
      syntaxTex: tex`\mathrm{Solve}(\text{likning},x)`,
      plainSyntax: "Solve(expression = 0, x)",
      purpose: "Løser en likning symbolsk i CAS når det er mulig. Dette er nyttig når du vil ha eksakte svar og ikke bare desimaltall.",
      example: "Solve(x^2 - 5x + 6 = 0, x)",
      notes: [
        "Hvis CAS ikke finner et eksakt uttrykk, kan du bytte til NSolve for numerisk løsning.",
        "Pass på å skrive med likhetstegn når du løser likninger.",
      ],
      tags: ["likning", "CAS", "eksakt", "symbolsk"],
    },
    {
      id: "nsolve",
      names: ["NLøs", "NSolve"],
      syntaxTex: tex`\mathrm{NSolve}(\text{likning},x)`,
      plainSyntax: "NSolve(expression = 0, x)",
      purpose: "Løser en likning numerisk. Bruk denne når du trenger et desimaltall eller når Solve ikke gir et pent eksakt svar.",
      example: "NSolve(e^x = 5, x)",
      notes: [
        "Numeriske svar bør tolkes og eventuelt avrundes slik oppgaven ber om.",
        "NSolve er ofte raskt når du vil kontrollere et nullpunkt eller en skjæring numerisk.",
      ],
      tags: ["numerisk", "likning", "desimaltall", "CAS"],
    },
    {
      id: "distance",
      names: ["Avstand", "Distance"],
      syntaxTex: tex`\mathrm{Distance}(A,B)`,
      plainSyntax: "Distance(A, B)",
      purpose: "Regner avstanden mellom to punkter, eller mellom andre geometriske objekter. Bra som kontroll av avstandsformelen.",
      example: "Distance(A, B)",
      notes: [
        "Når oppgaven krever eksakt svar, bør du fortsatt kunne skrive avstanden som et rotuttrykk for hånd.",
        "GeoGebra kan også gi numeriske tilnærminger dersom objektene ikke ligger pent til.",
      ],
      tags: ["avstand", "geometri", "koordinater", "lengde"],
    },
    {
      id: "point",
      names: ["Punkt", "Point"],
      syntaxTex: tex`\mathrm{Point}((x,y))`,
      plainSyntax: "Point((x, y))",
      purpose: "Lager et punkt i koordinatsystemet. Nyttig for geometrioppgaver der du vil visualisere punkter før du bruker Distance eller Line.",
      example: "Point((1, 2))",
      notes: [
        "Du kan også skrive bare (1, 2) i inntastingsfeltet for å lage punktet direkte.",
        "Punkter kan navngis automatisk som A, B, C og brukes videre i andre kommandoer.",
      ],
      tags: ["punkt", "koordinatsystem", "visualisering", "geometri"],
    },
    {
      id: "line",
      names: ["Linje", "Line"],
      syntaxTex: tex`\mathrm{Line}(A,B)`,
      plainSyntax: "Line(A, B)",
      purpose: "Lager linjen gjennom to punkter. Brukes når du vil tegne en linje, kontrollere stigning eller visualisere et linjestykke.",
      example: "Line(A, B)",
      notes: [
        "Kommandoen er spesielt nyttig når du først lager to punkter og deretter vil se figuren tydelig.",
        "For et linjestykke kan du bruke Segment hvis du bare vil ha delen mellom punktene.",
      ],
      tags: ["linje", "punkter", "stigning", "geometri"],
    },
  ];

  const tabs = [
    {
      id: "start",
      title: "Start",
      keywords: ["oversikt", "del 2", "offline", "hurtigstart"],
      shortcutTabs: [
        "potenser-roetter",
        "derivasjon",
        "grenseverdier-fortegn",
        "geogebra",
        "problemtyper",
      ],
      intro:
        "Bruk denne fanen som inngang når du sitter fast. Finn tema med fanene, søk på symbol eller ord, og slå på TeX-visning når du vil se nøyaktig hvordan formlene skrives.",
      sections: [
        {
          id: "kom-i-gang",
          title: "Slik bruker du heftet under eksamen",
          summary:
            "Tanken er at du raskt skal finne riktig regel, følge samme arbeidsmåte hver gang og stoppe når uttrykket faktisk er ferdig.",
          keywords: ["bruk", "søk", "arbeidsflyt"],
          checklist: [
            "Start med søk eller velg tema-fanen som passer best til oppgaven.",
            "Les huskeregelen før du regner, så du velger riktig metode med en gang.",
            "Følg steg-for-steg-listen og sammenlign med eksempelet i samme seksjon.",
            "Sjekk Vanlige feil og Når er uttrykket ferdig før du går videre.",
            "Bruk GeoGebra- eller Python-snarveier bare når oppgaven åpner for det eller du trenger kontroll.",
          ],
          pitfalls: [
            "Å hoppe rett til kalkulator eller GeoGebra uten å vite hva du faktisk vil undersøke.",
            "Å fortsette å omskrive et uttrykk etter at det allerede er ferdig forenklet.",
          ],
          relatedTabs: [
            "potenser-roetter",
            "algebraisk-forenkling",
            "problemtyper",
          ],
        },
        {
          id: "lynregler",
          title: "Kjappe huskeregler",
          summary:
            "Dette er de mest brukte R1-reglene i dette heftet. Hvis du kjenner igjen oppgaven med en gang, kan du ofte starte her.",
          keywords: ["huskeregler", "oversikt", "formler"],
          rules: [
            rule(
              "Rot som potens",
              tex`\sqrt{x}=x^{1/2}`,
              "sqrt(x)=x^(1/2)",
              "Kvadratroten kan skrives som en potens med eksponent 1/2."
            ),
            rule(
              "Negativ eksponent",
              tex`x^{-1/2}=\frac{1}{\sqrt{x}}`,
              "x^(-1/2)=1/sqrt(x)",
              "Negativ eksponent betyr reciprok, ikke at uttrykket blir negativt."
            ),
            rule(
              "Derivert av naturlig logaritme",
              tex`\frac{d}{dx}\ln(x)=\frac{1}{x}`,
              "d/dx ln(x)=1/x",
              "Gjelder for positive x."
            ),
            rule(
              "Derivert av e^x",
              tex`\frac{d}{dx}e^x=e^x`,
              "d/dx e^x=e^x",
              "Dette er grunnen til at e^x er ekstra praktisk i derivasjon."
            ),
            rule(
              "Derivert av a^x",
              tex`\frac{d}{dx}a^x=a^x\ln(a)`,
              "d/dx a^x = a^x ln(a)",
              "Her dukker faktoren ln(a) opp, i motsetning til for e^x."
            ),
            rule(
              "Avstandsformelen",
              tex`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`,
              "d=sqrt((x2-x1)^2 + (y2-y1)^2)",
              "Brukes på punkt i koordinatsystemet."
            ),
          ],
          relatedTabs: [
            "derivasjon",
            "logaritmer-eksponentialuttrykk",
            "geometri-koordinatsystem",
          ],
        },
        {
          id: "eksamensgrep",
          title: "Når du står fast",
          summary:
            "Disse kontrollspørsmålene redder mange oppgaver fordi de tvinger deg til å velge riktig type tenkning før du regner.",
          keywords: ["strategi", "kontroll", "oppgavelosing"],
          checklist: [
            "Spør først: Skal jeg omskrive, forenkle, derivere, finne grenseverdi eller lese av noe?",
            "Hvis det er et rotuttrykk, sjekk om oppgaven egentlig vil ha potensform eller eksponentialform.",
            "Hvis nevner går mot 0 i en grenseverdi, sjekk fortegnet fra venstre og høyre før du konkluderer.",
            "Hvis du ser 0/0, betyr det at du må omskrive videre, ofte ved faktorisering eller forkorting.",
            "Hvis du bruker digitalt hjelpemiddel, skriv først ned hva du forventer at svaret skal fortelle deg.",
          ],
          pitfalls: [
            "Å tro at 0/0 betyr at svaret er 0.",
            "Å tro at +∞ og -∞ er den samme tosidige grenseverdien.",
            "Å blande sammen negativ eksponent med minus foran hele brøken.",
          ],
          relatedTabs: [
            "grenseverdier-fortegn",
            "nullpunkter-python",
            "geogebra",
          ],
        },
      ],
    },
    {
      id: "potenser-roetter",
      title: "Potenser og røtter",
      keywords: ["sqrt", "rot", "potens", "eksponentialform"],
      intro:
        "Her finner du omskriving mellom røtter og potenser, regler for negative eksponenter og hvordan du avgjør om et rotuttrykk kan forenkles videre.",
      sections: [
        {
          id: "rot-til-potens",
          title: "Skrive kvadratrøtter som potenser og eksponentialform",
          summary:
            "Bruk denne når du skal bytte mellom rottegn, brøkeksponent og eksponentialform med ln.",
          keywords: ["sqrt", "potens", "eksponentialform", "ln"],
          rules: [
            rule(
              "Kvadratrot som potens",
              tex`\sqrt{x}=x^{1/2}`,
              "sqrt(x)=x^(1/2)",
              "Kvadratrot og potens med eksponent 1/2 er to skrivemåter for samme uttrykk."
            ),
            rule(
              "Potens som eksponentialform",
              tex`x^{1/2}=e^{\frac{1}{2}\ln(x)}`,
              "x^(1/2)=e^(1/2 ln(x))",
              "Dette krever x > 0 fordi ln(x) bare er definert for positive x."
            ),
            rule(
              "Generell rotregel",
              tex`\sqrt[n]{x^m}=x^{m/n}`,
              "root_n(x^m)=x^(m/n)",
              "Bruk dette når du vil gjøre rotuttrykk enklere å derivere eller sammenligne."
            ),
          ],
          checklist: [
            "Skriv først roten som en brøkeksponent.",
            "Hvis oppgaven ber om eksponentialform, bruk regelen x^r = e^{r ln(x)}.",
            "Sjekk om domenet må være positivt fordi ln(x) er med.",
          ],
          examples: [
            {
              prompt: "Skriv om \\(\\sqrt{x}\\) først som potens og deretter som eksponentialform.",
              steps: [
                step(
                  "Bytt ut rottegnet med en brøkeksponent.",
                  tex`\sqrt{x}=x^{1/2}`,
                  "sqrt(x)=x^(1/2)"
                ),
                step(
                  "Bruk så eksponentialregelen for positive x.",
                  tex`x^{1/2}=e^{\frac{1}{2}\ln(x)}`,
                  "x^(1/2)=e^(1/2 ln(x))",
                  "Her må x være større enn 0."
                ),
              ],
              answerTex: tex`\sqrt{x}=x^{1/2}=e^{\frac{1}{2}\ln(x)}`,
              answerText: "sqrt(x)=x^(1/2)=e^(1/2 ln(x))",
              explanation:
                "Første likhet er en vanlig potensregel. Andre likhet bruker at potenser kan skrives med e og ln når grunnlaget er positivt.",
              commonMistake:
                "Å skrive e^{ln(x)/2} uten å nevne at dette bare gir mening for x > 0.",
            },
          ],
          pitfalls: [
            "Å tro at x^(1/2) og x/2 er det samme.",
            "Å glemme at ln(x) krever x > 0 i eksponentialformen.",
          ],
          doneCriteria: [
            "Uttrykket står i den formen oppgaven spør om: rot, potens eller eksponentialform.",
            "Du har ikke endret verdien, bare skrivemåten.",
          ],
          relatedTabs: ["logaritmer-eksponentialuttrykk", "problemtyper"],
        },
        {
          id: "negative-eksponenter",
          title: "Regneregler for negative eksponenter",
          summary:
            "Negative eksponenter betyr at potensen flyttes under brøkstreken. Det handler om reciprok, ikke om fortegn alene.",
          keywords: ["negativ eksponent", "reciprok", "brøk"],
          rules: [
            rule(
              "Negativ heltallseksponent",
              tex`x^{-n}=\frac{1}{x^n}`,
              "x^(-n)=1/x^n",
              "Du bytter plassering ved å ta reciprok."
            ),
            rule(
              "Negativ brøkeksponent",
              tex`x^{-1/2}=\frac{1}{\sqrt{x}}`,
              "x^(-1/2)=1/sqrt(x)",
              "Kombiner regelen for negativ eksponent med kvadratrotregelen."
            ),
            rule(
              "Flytte fra nevner til teller",
              tex`\frac{1}{x^{-2}}=x^2`,
              "1/(x^(-2))=x^2",
              "Når et uttrykk med negativ eksponent står i nevneren, blir eksponenten positiv i telleren."
            ),
          ],
          checklist: [
            "Se etter potenser med minus i eksponenten.",
            "Bestem om du skal flytte uttrykket over eller under brøkstreken.",
            "Sjekk deretter om oppgaven vil ha svaret uten negative eksponenter.",
          ],
          examples: [
            {
              prompt: "Skriv om \\(\\frac{3x^{-2}}{y^{-1}}\\) uten negative eksponenter.",
              steps: [
                step(
                  "Skriv hver negativ eksponent som reciprok.",
                  tex`\frac{3x^{-2}}{y^{-1}}=\frac{3\cdot \frac{1}{x^2}}{\frac{1}{y}}`,
                  "(3x^(-2))/(y^(-1)) = (3*(1/x^2))/(1/y)"
                ),
                step(
                  "Å dele på \\(\\frac{1}{y}\\) er det samme som å gange med \\(y\\).",
                  tex`\frac{3\cdot \frac{1}{x^2}}{\frac{1}{y}}=\frac{3}{x^2}\cdot y`,
                  "(3/x^2)/(1/y) = (3/x^2)*y"
                ),
              ],
              answerTex: tex`\frac{3y}{x^2}`,
              answerText: "3y/x^2",
              explanation:
                "Når du fjerner negative eksponenter, flytter du bare faktorene. Verdien av uttrykket endrer seg ikke.",
              commonMistake:
                "Å tro at x^(-2) betyr -x^2. Det er feil. x^(-2) betyr 1/x^2.",
            },
          ],
          pitfalls: [
            "x^{-1/2} er ikke det samme som -x^{1/2}.",
            "Et minus i nevneren gir negativ verdi på hele brøken, mens negativ eksponent bare flytter faktoren.",
          ],
          doneCriteria: [
            "Ingen negative eksponenter står igjen dersom oppgaven ber om det.",
            "Fortegn og plassering over eller under brøkstreken er riktig.",
          ],
          relatedTabs: ["algebraisk-forenkling", "problemtyper"],
        },
        {
          id: "forenkle-rotuttrykk",
          title: "Forenkle rotuttrykk riktig",
          summary:
            "Her avgjør du om et rotuttrykk kan trekkes ut av en kvadratrot, eller om uttrykket allerede er så enkelt som mulig.",
          keywords: ["forenkle rot", "sqrt26", "kvadratfaktor"],
          rules: [
            rule(
              "Trekk ut kvadratfaktor",
              tex`\sqrt{a^2b}=a\sqrt{b}`,
              "sqrt(a^2 b)=a sqrt(b)",
              "Gjelder når a ≥ 0. Se etter perfekte kvadrater inni roten."
            ),
            rule(
              "Produkt under rot",
              tex`\sqrt{ab}=\sqrt{a}\sqrt{b}`,
              "sqrt(ab)=sqrt(a)sqrt(b)",
              "Dette er nyttig når du vil splitte et tall i en kvadratfaktor og resten."
            ),
          ],
          checklist: [
            "Faktoriser tallet under roten.",
            "Let etter en kvadratfaktor som 4, 9, 16, 25, 36 og så videre.",
            "Hvis ingen slik faktor finnes, er rotuttrykket ferdig forenklet.",
          ],
          examples: [
            {
              prompt: "Forenkle \\(\\sqrt{72}\\), og avgjør om \\(\\sqrt{26}\\) kan forenkles videre.",
              steps: [
                step(
                  "Skriv 72 som 36 · 2 fordi 36 er et perfekt kvadrat.",
                  tex`\sqrt{72}=\sqrt{36\cdot 2}`,
                  "sqrt(72)=sqrt(36*2)"
                ),
                step(
                  "Trekk ut kvadratroten av 36.",
                  tex`\sqrt{36\cdot 2}=6\sqrt{2}`,
                  "sqrt(36*2)=6sqrt(2)"
                ),
                step(
                  "For 26 får du bare faktorene 2 og 13, og ingen av dem er et perfekt kvadrat.",
                  tex`\sqrt{26}\text{ kan ikke forenkles videre}`,
                  "sqrt(26) cannot be simplified further"
                ),
              ],
              answerTex: tex`\sqrt{72}=6\sqrt{2},\qquad \sqrt{26}\text{ kan ikke forenkles videre}`,
              answerText: "sqrt(72)=6sqrt(2), sqrt(26) cannot be simplified further",
              explanation:
                "Et rotuttrykk er ferdig forenklet når tallet under roten ikke inneholder kvadratfaktorer større enn 1.",
              commonMistake:
                "Å splitte opp sqrt(26) til sqrt(2)sqrt(13) og tro at det er enklere. Det er bare en annen skrivemåte.",
            },
          ],
          pitfalls: [
            "Å tro at alle kvadratrøtter kan forenkles.",
            "Å glemme at målet er færrest mulig faktorer under roten.",
          ],
          doneCriteria: [
            "Det ligger ikke igjen noen kvadratfaktor større enn 1 under roten.",
            "Uttrykket utenfor roten er så enkelt som mulig.",
          ],
          relatedTabs: ["geometri-koordinatsystem"],
        },
      ],
    },
    {
      id: "algebraisk-forenkling",
      title: "Algebraisk forenkling",
      keywords: ["forenkle", "brøk", "minus", "ledd"],
      intro:
        "Denne fanen handler om å rydde algebraiske uttrykk uten å gjøre dem feil enklere. Her er det spesielt viktig å vite når ulike ledd faktisk kan slås sammen.",
      sections: [
        {
          id: "samle-ledd",
          title: "Forenkling av algebraiske uttrykk",
          summary:
            "Like ledd kan samles. Ulike typer ledd må bare skrives penere, ikke blandes sammen.",
          keywords: ["like ledd", "x^2", "x^(-1/2)"],
          rules: [
            rule(
              "Skriv om negativ brøkeksponent",
              tex`x^{-1/2}=\frac{1}{\sqrt{x}}`,
              "x^(-1/2)=1/sqrt(x)",
              "Dette gjør uttrykket lettere å lese."
            ),
            rule(
              "Ulike ledd kan ikke samles",
              tex`x^2+\frac{1}{2\sqrt{x}}\text{ kan ikke slås sammen}`,
              "x^2 + 1/(2sqrt(x)) cannot be combined",
              "Et andragradledd og et rotledd er ikke like ledd."
            ),
          ],
          checklist: [
            "Skriv om negative eksponenter dersom oppgaven ber om et ryddig uttrykk.",
            "Sjekk om leddene har samme variabeldel og samme eksponent før du samler dem.",
            "Hvis de ikke er like, lar du dem stå hver for seg.",
          ],
          examples: [
            {
              prompt: "Forenkle \\(x^2+\\frac{1}{2}x^{-1/2}\\) så langt som mulig.",
              steps: [
                step(
                  "Skriv om leddet med negativ eksponent.",
                  tex`x^2+\frac{1}{2}x^{-1/2}=x^2+\frac{1}{2}\cdot \frac{1}{\sqrt{x}}`,
                  "x^2 + (1/2)x^(-1/2) = x^2 + (1/2)*(1/sqrt(x))"
                ),
                step(
                  "Forenkle produktet i det andre leddet.",
                  tex`x^2+\frac{1}{2}\cdot \frac{1}{\sqrt{x}}=x^2+\frac{1}{2\sqrt{x}}`,
                  "x^2 + (1/2)*(1/sqrt(x)) = x^2 + 1/(2sqrt(x))"
                ),
              ],
              answerTex: tex`x^2+\frac{1}{2\sqrt{x}}`,
              answerText: "x^2 + 1/(2sqrt(x))",
              explanation:
                "Uttrykket blir ryddigere uten negative eksponenter, men de to leddene er ikke like og kan derfor ikke slås sammen.",
              commonMistake:
                "Å skrive x^2 + 1/(2sqrt(x)) som ett samlet brudd eller som x^(3/2).",
            },
          ],
          pitfalls: [
            "Å slå sammen ledd som ser like ut, men som har ulik eksponent.",
            "Å glemme at uttrykket med sqrt(x) krever x > 0 hvis du arbeider i reelle tall.",
          ],
          doneCriteria: [
            "Uttrykket er ryddig og uten unødige negative eksponenter.",
            "Ingen ulike ledd er blitt slått sammen feil.",
          ],
          relatedTabs: ["potenser-roetter"],
        },
        {
          id: "minus-i-broker",
          title: "Brøker med negative tegn",
          summary:
            "Minus kan stå i telleren, nevneren eller foran hele brøken. To negative tegn gir positiv verdi.",
          keywords: ["minus", "brøk", "fortegn"],
          rules: [
            rule(
              "Minus i telleren",
              tex`\frac{-a}{b}=-\frac{a}{b}`,
              "(-a)/b = -(a/b)",
              "Minuset kan flyttes foran brøken."
            ),
            rule(
              "Minus i nevneren",
              tex`\frac{a}{-b}=-\frac{a}{b}`,
              "a/(-b)=-(a/b)",
              "Et minus i nevneren gjør hele brøken negativ."
            ),
            rule(
              "Dobbelt minus",
              tex`\frac{-a}{-b}=\frac{a}{b}`,
              "(-a)/(-b)=a/b",
              "To negative tegn opphever hverandre."
            ),
          ],
          checklist: [
            "Finn ut hvor minusene står i uttrykket.",
            "Flytt gjerne minuset foran hele brøken for å få oversikt.",
            "Forkort bare etter at fortegnet er avklart.",
          ],
          examples: [
            {
              prompt: "Forenkle \\(\\frac{-2a+2}{-4}\\).",
              steps: [
                step(
                  "Gange teller og nevner med -1 gjør brøken enklere å lese.",
                  tex`\frac{-2a+2}{-4}=\frac{2a-2}{4}`,
                  "(-2a+2)/(-4) = (2a-2)/4"
                ),
                step(
                  "Faktoriser telleren og forkort med 2.",
                  tex`\frac{2a-2}{4}=\frac{2(a-1)}{4}=\frac{a-1}{2}`,
                  "(2a-2)/4 = 2(a-1)/4 = (a-1)/2"
                ),
              ],
              answerTex: tex`\frac{a-1}{2}`,
              answerText: "(a-1)/2",
              explanation:
                "Det viktigste først er å rydde fortegnet. Deretter kan du forkorte trygt.",
              commonMistake:
                "Å fjerne bare ett av minusene og ende opp med -(a-1)/2.",
            },
          ],
          pitfalls: [
            "Å forkorte før du har kontroll på fortegnet.",
            "Å tro at minus i nevneren betyr det samme som negativ eksponent.",
          ],
          doneCriteria: [
            "Nevneren er positiv hvis det er mulig å få den positiv.",
            "Eventuelle felles faktorer er forkortet.",
          ],
          relatedTabs: ["problemtyper"],
        },
        {
          id: "ferdig-forenklet",
          title: "Når er et uttrykk faktisk ferdig forenklet?",
          summary:
            "Mange mister poeng ved å stoppe for tidlig eller ved å omskrive videre uten å gjøre uttrykket enklere. Her er sjekklisten du skal bruke.",
          keywords: ["ferdig", "kontroll", "forenklet"],
          rules: [
            rule(
              "Forkorting",
              tex`\frac{ab}{ac}=\frac{b}{c}`,
              "(ab)/(ac)=b/c",
              "Dette gjelder når a ≠ 0. Felles faktorer kan forkortes."
            ),
          ],
          checklist: [
            "Se etter felles faktor i teller og nevner.",
            "Sjekk om negative eksponenter bør fjernes.",
            "Sjekk om en kvadratrot kan forenkles videre.",
            "Sørg for at du ikke har endret til en mer tungvint skrivemåte uten grunn.",
          ],
          examples: [
            {
              prompt: "Er \\(\\frac{a-1}{2}\\) et ferdig forenklet svar?",
              steps: [
                "Telleren og nevneren har ingen felles faktor som kan forkortes.",
                "Nevneren er positiv og uttrykket er kortere enn alternativer som 0.5a - 0.5.",
              ],
              answerTex: tex`\frac{a-1}{2}\text{ er ferdig forenklet}`,
              answerText: "(a-1)/2 is simplified",
              explanation:
                "Dette er en ren og standard algebraisk skrivemåte. Du bør vanligvis stoppe her.",
              commonMistake:
                "Å bytte til desimaler uten at oppgaven ber om det.",
            },
          ],
          pitfalls: [
            "Å tro at flere omskrivinger alltid gir bedre svar.",
            "Å bytte til desimaler og dermed miste eksakt form.",
          ],
          doneCriteria: [
            "Ingen åpenbare forkortinger eller forenklinger gjenstår.",
            "Svaret står i en standard og lettlest form.",
          ],
          relatedTabs: ["potenser-roetter", "geometri-koordinatsystem"],
        },
      ],
    },
    {
      id: "derivasjon",
      title: "Derivasjon",
      keywords: ["derivasjon", "produktregel", "kvotientregel", "e^x", "ln"],
      intro:
        "Her finner du grunnregler for derivasjon i R1, samt steg-for-steg-eksempler på produktregel, kvotientregel og smart omskriving.",
      sections: [
        {
          id: "grunnregler-derivasjon",
          title: "Derivere polynomer, røtter, ln og eksponentialuttrykk",
          summary:
            "Dette er basen. Før du bruker produktregel eller kvotientregel, må du kjenne igjen de vanlige byggesteinene.",
          keywords: ["polynom", "sqrt(x)", "ln(x)", "e^x", "a^x"],
          rules: [
            rule(
              "Potensregelen",
              tex`\frac{d}{dx}x^n=nx^{n-1}`,
              "d/dx x^n = n x^(n-1)",
              "Bruk denne på polynomer og på røtter som er skrevet som potenser."
            ),
            rule(
              "Derivert av kvadratrot",
              tex`\frac{d}{dx}\sqrt{x}=\frac{1}{2\sqrt{x}}`,
              "d/dx sqrt(x)=1/(2sqrt(x))",
              "Du kan finne dette ved å skrive sqrt(x) som x^(1/2)."
            ),
            rule(
              "Derivert av ln(x)",
              tex`\frac{d}{dx}\ln(x)=\frac{1}{x}`,
              "d/dx ln(x)=1/x",
              "Gjelder for x > 0."
            ),
            rule(
              "Derivert av e^x",
              tex`\frac{d}{dx}e^x=e^x`,
              "d/dx e^x=e^x",
              "e^x er sin egen derivert."
            ),
            rule(
              "Derivert av a^x",
              tex`\frac{d}{dx}a^x=a^x\ln(a)`,
              "d/dx a^x = a^x ln(a)",
              "Forskjellen fra e^x er faktoren ln(a)."
            ),
          ],
          checklist: [
            "Se om funksjonen kan deles opp i standardledd som hver kan deriveres direkte.",
            "Skriv gjerne sqrt(x) om til x^(1/2) hvis du vil bruke potensregelen.",
            "Kontroller til slutt om du kan skrive svaret i en penere form.",
          ],
          examples: [
            {
              prompt: "Deriver \\(f(x)=3x^4-2x^2+\\sqrt{x}+\\ln(x)+e^x\\).",
              steps: [
                step(
                  "Deriver hvert ledd for seg.",
                  tex`f'(x)=12x^3-4x+\frac{1}{2\sqrt{x}}+\frac{1}{x}+e^x`,
                  "f'(x)=12x^3-4x+1/(2sqrt(x))+1/x+e^x"
                ),
              ],
              answerTex: tex`f'(x)=12x^3-4x+\frac{1}{2\sqrt{x}}+\frac{1}{x}+e^x`,
              answerText: "f'(x)=12x^3-4x+1/(2sqrt(x))+1/x+e^x",
              explanation:
                "Polynomledd følger potensregelen. De tre siste leddene bruker sine egne standardregler.",
              commonMistake:
                "Å derivere a^x som om det var x^a, eller å glemme at sqrt(x) gir en brøk i svaret.",
            },
          ],
          pitfalls: [
            "Å blande sammen derivert av e^x og derivert av a^x.",
            "Å skrive derivert av ln(x) som ln'(x)=ln(x-1) eller lignende.",
          ],
          doneCriteria: [
            "Hvert ledd er derivert med riktig regel.",
            "Svaret er skrevet uten unødige parenteser og med ryddige brøker.",
          ],
          relatedGeoGebra: ["derivative"],
          relatedTabs: ["logaritmer-eksponentialuttrykk"],
        },
        {
          id: "produktregel",
          title: "Derivere produkter med produktregelen",
          summary:
            "Når to funksjoner ganges sammen, må begge bidra i den deriverte. Produktregelen er et av de vanligste stedene å glemme et ledd.",
          keywords: ["produktregelen", "uv", "gange"],
          rules: [
            rule(
              "Produktregelen",
              tex`(uv)'=u'v+uv'`,
              "(uv)' = u'v + uv'",
              "Deriver den første og behold den andre, så omvendt."
            ),
          ],
          checklist: [
            "Velg hva som er u og hva som er v.",
            "Deriver u og v hver for seg først.",
            "Sett inn i formelen u'v + uv'.",
            "Faktoriser gjerne hvis begge ledd har en felles faktor.",
          ],
          examples: [
            {
              prompt: "Deriver \\((x^2+1)e^x\\).",
              steps: [
                step(
                  "Velg \\(u=x^2+1\\) og \\(v=e^x\\). Da er \\(u'=2x\\) og \\(v'=e^x\\).",
                  tex`u=x^2+1,\quad v=e^x,\quad u'=2x,\quad v'=e^x`,
                  "u=x^2+1, v=e^x, u'=2x, v'=e^x"
                ),
                step(
                  "Bruk produktregelen.",
                  tex`(x^2+1)e^x\,'=2xe^x+(x^2+1)e^x`,
                  "((x^2+1)e^x)' = 2xe^x + (x^2+1)e^x"
                ),
                step(
                  "Faktoriser ut \\(e^x\\).",
                  tex`2xe^x+(x^2+1)e^x=(x^2+2x+1)e^x`,
                  "2xe^x + (x^2+1)e^x = (x^2+2x+1)e^x"
                ),
              ],
              answerTex: tex`(x^2+2x+1)e^x`,
              answerText: "(x^2+2x+1)e^x",
              explanation:
                "Produktregelen lager to ledd. Til slutt er det naturlig å samle dem ved å faktorisere ut e^x.",
              commonMistake:
                "Å bare derivere det ene leddet, for eksempel å skrive 2xe^x.",
            },
          ],
          pitfalls: [
            "Å glemme ett av de to leddene i produktregelen.",
            "Å prøve å bruke produktregelen på en sum i stedet for et produkt.",
          ],
          doneCriteria: [
            "Begge bidragene u'v og uv' er med.",
            "Eventuell felles faktor er trukket ut hvis det gjør svaret penere.",
          ],
          relatedGeoGebra: ["derivative", "tangent"],
        },
        {
          id: "kvotient-og-omskriving",
          title: "Brøker, kvotientregelen og smart omskriving",
          summary:
            "Noen brøker kan deriveres direkte med kvotientregelen, men ofte blir regningen enklere hvis du skriver om med negativ eksponent først.",
          keywords: ["kvotientregelen", "e^(-x)", "brøk"],
          rules: [
            rule(
              "Kvotientregelen",
              tex`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}`,
              "(u/v)'=(u'v-uv')/v^2",
              "Bruk denne når u og v begge avhenger av x."
            ),
            rule(
              "Skriv om e i nevneren",
              tex`\frac{u}{e^x}=ue^{-x}`,
              "u/e^x = u e^(-x)",
              "Dette gir ofte en enklere produktregel i stedet for kvotientregel."
            ),
          ],
          checklist: [
            "Se først om nevneren er en enkel potens av e som kan flyttes opp som e^(-x).",
            "Hvis omskrivingen gir et produkt, bruk produktregelen.",
            "Hvis ikke, bruk kvotientregelen direkte.",
          ],
          examples: [
            {
              prompt: "Deriver \\(\\frac{2x-3}{e^x}\\) ved å skrive om uttrykket først.",
              steps: [
                step(
                  "Skriv brøken som et produkt.",
                  tex`\frac{2x-3}{e^x}=(2x-3)e^{-x}`,
                  "(2x-3)/e^x = (2x-3)e^(-x)"
                ),
                step(
                  "Bruk produktregelen med \\(u=2x-3\\) og \\(v=e^{-x}\\).",
                  tex`\frac{d}{dx}\big((2x-3)e^{-x}\big)=2e^{-x}+(2x-3)(-e^{-x})`,
                  "d/dx[(2x-3)e^(-x)] = 2e^(-x) + (2x-3)(-e^(-x))"
                ),
                step(
                  "Samle leddene.",
                  tex`2e^{-x}-(2x-3)e^{-x}=(5-2x)e^{-x}`,
                  "2e^(-x) - (2x-3)e^(-x) = (5-2x)e^(-x)"
                ),
              ],
              answerTex: tex`(5-2x)e^{-x}=\frac{5-2x}{e^x}`,
              answerText: "(5-2x)e^(-x) = (5-2x)/e^x",
              explanation:
                "Omskrivingen gjør at du slipper kvotientregelen. Svaret kan stå både med e^(-x) og med e^x i nevneren.",
              commonMistake:
                "Å derivere e^{-x} som bare e^{-x} og glemme minustegnet fra kjerneregel.",
            },
          ],
          pitfalls: [
            "Å glemme minus i derivert av e^{-x}.",
            "Å bruke kvotientregelen feil med minus i telleren.",
          ],
          doneCriteria: [
            "Du har valgt den korteste metoden som virker.",
            "Sluttsvaret er ryddig og matematisk ekvivalent med utgangspunktet.",
          ],
          relatedGeoGebra: ["derivative", "tangent"],
          relatedTabs: ["problemtyper"],
        },
      ],
    },
    {
      id: "logaritmer-eksponentialuttrykk",
      title: "Logaritmer og eksponentialuttrykk",
      keywords: ["ln", "logaritme", "eksponentialform", "e"],
      intro:
        "Denne fanen forklarer hva ln(x) betyr, hvordan logaritmereglene brukes, og hvorfor eksponentialuttrykk er så tett knyttet til derivasjon.",
      sections: [
        {
          id: "hva-er-ln",
          title: "Forstå \\(\\ln(x)\\)",
          summary:
            "Naturlig logaritme forteller hvilken eksponent på e som gir x. Derfor henger ln(x) og e^x sammen som omvendte funksjoner.",
          keywords: ["ln(x)", "e", "naturlig logaritme"],
          rules: [
            rule(
              "Omvendte funksjoner",
              tex`e^{\ln(x)}=x`,
              "e^(ln(x)) = x",
              "Dette gjelder for x > 0."
            ),
            rule(
              "Logaritme av en e-potens",
              tex`\ln(e^a)=a`,
              "ln(e^a)=a",
              "ln og e opphever hverandre."
            ),
            rule(
              "Logaritme av 1",
              tex`\ln(1)=0`,
              "ln(1)=0",
              "Fordi e^0 = 1."
            ),
          ],
          checklist: [
            "Sjekk først om uttrykket kan skrives som en e-potens.",
            "Bruk så at ln(e^a)=a.",
            "Husk alltid domenet x > 0 for ln(x).",
          ],
          examples: [
            {
              prompt: "Regn ut \\(\\ln\\left(\\frac{1}{\\sqrt{e}}\\right)\\).",
              steps: [
                step(
                  "Skriv først nevneren som en potens av e.",
                  tex`\frac{1}{\sqrt{e}}=\frac{1}{e^{1/2}}=e^{-1/2}`,
                  "1/sqrt(e) = 1/e^(1/2) = e^(-1/2)"
                ),
                step(
                  "Bruk regelen \\(\\ln(e^a)=a\\).",
                  tex`\ln\left(e^{-1/2}\right)=-\frac{1}{2}`,
                  "ln(e^(-1/2)) = -1/2"
                ),
              ],
              answerTex: tex`\ln\left(\frac{1}{\sqrt{e}}\right)=-\frac{1}{2}`,
              answerText: "ln(1/sqrt(e)) = -1/2",
              explanation:
                "Så snart du kjenner igjen uttrykket som en e-potens, blir oppgaven en ren omskriving.",
              commonMistake:
                "Å tro at ln(1/sqrt(e)) blir 1/ln(sqrt(e)). Det er ikke en logaritmeregel.",
            },
          ],
          pitfalls: [
            "Å bruke ln på null eller negative tall i reelle tall.",
            "Å glemme at ln og e opphever hverandre i riktig rekkefølge.",
          ],
          doneCriteria: [
            "Uttrykket er skrevet uten ln av sammensatte ting hvis det kan forenkles.",
            "Eventuell e-potens er redusert korrekt.",
          ],
          relatedTabs: ["potenser-roetter", "derivasjon"],
        },
        {
          id: "log-regler",
          title: "Regneregler for logaritmer",
          summary:
            "Disse reglene brukes når du skal splitte opp eller samle logaritmer. De gjelder bare for positive argumenter.",
          keywords: ["produktregel log", "kvotientregel log", "potensregel log"],
          rules: [
            rule(
              "Produktregel",
              tex`\ln(ab)=\ln(a)+\ln(b)`,
              "ln(ab)=ln(a)+ln(b)",
              "Gjelder når a > 0 og b > 0."
            ),
            rule(
              "Kvotientregel",
              tex`\ln\left(\frac{a}{b}\right)=\ln(a)-\ln(b)`,
              "ln(a/b)=ln(a)-ln(b)",
              "Gjelder når a > 0 og b > 0."
            ),
            rule(
              "Potensregel",
              tex`\ln(a^r)=r\ln(a)`,
              "ln(a^r)=r ln(a)",
              "Gjelder når a > 0."
            ),
          ],
          checklist: [
            "Sjekk at alt inni ln er positivt.",
            "Avgjør om du vil splitte opp eller samle uttrykket.",
            "Bruk reglene én omforming om gangen for å unngå fortegnsfeil.",
          ],
          examples: [
            {
              prompt: "Forenkle \\(\\ln\\left(\\frac{e^3}{\\sqrt{e}}\\right)\\).",
              steps: [
                step(
                  "Bruk kvotientregelen.",
                  tex`\ln\left(\frac{e^3}{\sqrt{e}}\right)=\ln(e^3)-\ln(\sqrt{e})`,
                  "ln(e^3/sqrt(e)) = ln(e^3) - ln(sqrt(e))"
                ),
                step(
                  "Skriv \\(\\sqrt{e}=e^{1/2}\\).",
                  tex`\ln(e^3)-\ln(\sqrt{e})=3-\frac{1}{2}`,
                  "ln(e^3)-ln(e^(1/2)) = 3 - 1/2"
                ),
              ],
              answerTex: tex`\frac{5}{2}`,
              answerText: "5/2",
              explanation:
                "Logaritmereglene er spesielt kraftige når argumentene er potenser av e.",
              commonMistake:
                "Å skrive ln(a+b)=ln(a)+ln(b). Det finnes ingen slik regel.",
            },
          ],
          pitfalls: [
            "Å bruke produktregelen på summer.",
            "Å glemme at kvotientregelen gir minus, ikke pluss.",
          ],
          doneCriteria: [
            "Uttrykket er så enkelt som mulig uten ln av en enkel e-potens.",
            "Alle fortegn er kontrollert.",
          ],
        },
        {
          id: "eksponentialformer",
          title: "Forskjellen på \\(e^x\\) og \\(a^x\\)",
          summary:
            "Begge er eksponentialfunksjoner, men bare e^x er sin egen derivert. For a^x dukker ln(a) opp.",
          keywords: ["e^x", "a^x", "derivert", "ln(a)"],
          rules: [
            rule(
              "Omskriving til e-form",
              tex`a^x=e^{x\ln(a)}`,
              "a^x = e^(x ln(a))",
              "Dette er forklaringen på hvorfor ln(a) kommer med i den deriverte."
            ),
            rule(
              "Derivert av a^x",
              tex`\frac{d}{dx}a^x=a^x\ln(a)`,
              "d/dx a^x = a^x ln(a)",
              "Hvis a = e, blir ln(a)=1, og da får du bare e^x."
            ),
          ],
          checklist: [
            "Hvis grunnlaget er e, bruk standardregelen direkte.",
            "Hvis grunnlaget er et annet positivt tall, forvent en ln(a)-faktor i den deriverte.",
            "Skriv om til e-form hvis du vil se hvorfor regelen virker.",
          ],
          examples: [
            {
              prompt: "Sammenlign derivert av \\(e^x\\) og \\(2^x\\).",
              steps: [
                step(
                  "For \\(e^x\\) får du samme funksjon tilbake.",
                  tex`\frac{d}{dx}e^x=e^x`,
                  "d/dx e^x = e^x"
                ),
                step(
                  "For \\(2^x\\) får du en ekstra faktor \\(\\ln(2)\\).",
                  tex`\frac{d}{dx}2^x=2^x\ln(2)`,
                  "d/dx 2^x = 2^x ln(2)"
                ),
              ],
              answerTex: tex`\frac{d}{dx}e^x=e^x,\qquad \frac{d}{dx}2^x=2^x\ln(2)`,
              answerText: "d/dx e^x = e^x, d/dx 2^x = 2^x ln(2)",
              explanation:
                "Forskjellen kommer av at e er det ene tallet som gjør ln(a)=1.",
              commonMistake:
                "Å skrive at alle eksponentialfunksjoner er sine egne deriverte.",
            },
          ],
          pitfalls: [
            "Å glemme ln(a)-faktoren når grunnlaget ikke er e.",
          ],
          doneCriteria: [
            "Du ser tydelig om grunnlaget er e eller et annet tall.",
            "Svaret matcher riktig derivert regel.",
          ],
          relatedTabs: ["derivasjon"],
        },
      ],
    },
    {
      id: "grenseverdier-fortegn",
      title: "Grenseverdier og fortegn",
      keywords: ["grenseverdi", "ensidig", "fortegn", "0/0"],
      intro:
        "Her trener du på å avgjøre om en grenseverdi finnes, skille mellom +∞, -∞ og ikke definert, og bruke fortegn og faktorisering riktig.",
      sections: [
        {
          id: "eksisterer-grense",
          title: "Undersøke om en grenseverdi eksisterer",
          summary:
            "En tosidig grenseverdi finnes bare når venstre- og høyregrensen oppfører seg likt. Hvis sidene peker i ulike retninger, finnes ikke den tosidige grensen.",
          keywords: ["venstregrense", "hoyregrense", "ensidig"],
          rules: [
            rule(
              "Krav for tosidig grenseverdi",
              tex`\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)`,
              "left limit = right limit",
              "Begge ensidige grenser må gi samme resultat."
            ),
            rule(
              "Ulik oppførsel betyr ingen tosidig grense",
              tex`\lim_{x\to a^-}f(x)\neq \lim_{x\to a^+}f(x)\Rightarrow \lim_{x\to a}f(x)\text{ finnes ikke}`,
              "different one-sided limits => no two-sided limit",
              "Dette gjelder både ved vanlige tall og ved +∞ og -∞."
            ),
          ],
          checklist: [
            "Undersøk først hva som skjer når x nærmer seg fra venstre.",
            "Undersøk deretter hva som skjer når x nærmer seg fra høyre.",
            "Sammenlign resultatene før du skriver konklusjon.",
          ],
          examples: [
            {
              prompt: "Avgjør om \\(\\lim_{x\\to 1}\\frac{1}{x-1}\\) finnes.",
              steps: [
                step(
                  "Når \\(x\\to 1^-\\), er \\(x-1\\) negativt og veldig lite.",
                  tex`\lim_{x\to 1^-}\frac{1}{x-1}=-\infty`,
                  "left limit of 1/(x-1) at 1 is -infinity"
                ),
                step(
                  "Når \\(x\\to 1^+\\), er \\(x-1\\) positivt og veldig lite.",
                  tex`\lim_{x\to 1^+}\frac{1}{x-1}=+\infty`,
                  "right limit of 1/(x-1) at 1 is +infinity"
                ),
              ],
              answerTex: tex`\lim_{x\to 1}\frac{1}{x-1}\text{ finnes ikke}`,
              answerText: "The two-sided limit does not exist",
              explanation:
                "Venstre og høyre side går i hver sin retning. Derfor finnes ikke den tosidige grenseverdien.",
              commonMistake:
                "Å skrive at grenseverdien er 0 fordi både store positive og store negative tall 'jevner seg ut'.",
            },
          ],
          pitfalls: [
            "Å blande sammen at grenseverdien går mot uendelig med at den 'finnes som et tall'.",
            "Å hoppe over ensidige grenser i oppgaver med brøker og null i nevner.",
          ],
          doneCriteria: [
            "Du har vurdert både venstre og høyre side.",
            "Konklusjonen sier tydelig om grenseverdien er et tall, +∞, -∞ eller ikke finnes.",
          ],
          relatedTabs: ["problemtyper"],
        },
        {
          id: "nevner-mot-null",
          title: "Brøkuttrykk når nevneren går mot 0",
          summary:
            "Når nevneren går mot 0, må du først sjekke om telleren også går mot 0. Hvis ikke, avgjør fortegnet hvordan uttrykket blåser opp.",
          keywords: ["nevner 0", "fortegn", "uendelig"],
          rules: [
            rule(
              "Ikke-null over null",
              tex`\frac{\text{ikke-null}}{\text{svært lite tall}}`,
              "nonzero / tiny number",
              "Da blir svaret veldig stort i absoluttverdi. Fortegnet avgjøres av telleren og nevneren."
            ),
            rule(
              "Kvadrat i nevner",
              tex`(x-a)^2>0\text{ for }x\neq a`,
              "(x-a)^2 > 0 for x != a",
              "Da får begge sider samme fortegn i nevneren."
            ),
          ],
          checklist: [
            "Sjekk først om telleren går mot et tall forskjellig fra 0.",
            "Undersøk deretter fortegnet i nevneren nær punktet.",
            "Hvis nevneren er en kvadratisk faktor, blir fortegnet ofte likt på begge sider.",
          ],
          examples: [
            {
              prompt: "Finn \\(\\lim_{x\\to 2}\\frac{x+1}{(x-2)^2}\\).",
              steps: [
                step(
                  "Telleren går mot 3.",
                  tex`x+1\to 3`,
                  "x+1 -> 3"
                ),
                step(
                  "Nevneren går mot 0, men er positiv på begge sider fordi det er et kvadrat.",
                  tex`(x-2)^2\to 0^+`,
                  "(x-2)^2 -> 0+"
                ),
                step(
                  "Positivt tall delt på et veldig lite positivt tall går mot +∞.",
                  tex`\lim_{x\to 2}\frac{x+1}{(x-2)^2}=+\infty`,
                  "limit = +infinity"
                ),
              ],
              answerTex: tex`\lim_{x\to 2}\frac{x+1}{(x-2)^2}=+\infty`,
              answerText: "limit = +infinity",
              explanation:
                "Her finnes det ikke noe fortegnsskifte mellom venstre og høyre side fordi nevneren er kvadrert.",
              commonMistake:
                "Å skrive at grenseverdien ikke finnes bare fordi nevneren går mot 0.",
            },
          ],
          pitfalls: [
            "Å tro at alle uttrykk med nevner mot 0 gir 0/0.",
            "Å ignorere fortegn når nevneren er lineær.",
          ],
          doneCriteria: [
            "Du har skilt mellom tilfellene ikke-null/0 og 0/0.",
            "Fortegn og ensidige grenser er undersøkt når det trengs.",
          ],
        },
        {
          id: "parameter-og-faktorisering",
          title: "0/0, faktorisering og parameterbestemmelse",
          summary:
            "Når du får 0/0, betyr det at uttrykket må omskrives videre. Dette er ofte stedet der du faktoriserer eller finner en parameter som gjør forkorting mulig.",
          keywords: ["0/0", "faktorisering", "parameter a"],
          rules: [
            rule(
              "Ubestemt form",
              tex`\frac{0}{0}`,
              "0/0",
              "0/0 er ikke et svar. Det er et signal om at du må arbeide videre med uttrykket."
            ),
            rule(
              "Faktorisering før grenseverdi",
              tex`\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}`,
              "(x^2-9)/(x-3) = ((x-3)(x+3))/(x-3)",
              "Når samme faktor står i teller og nevner, kan du forkorte før du setter inn grensepunktet."
            ),
          ],
          checklist: [
            "Sett inn grensepunktet og se om du får 0/0.",
            "Hvis ja, faktoriser eller omskriv uttrykket.",
            "Hvis oppgaven har en parameter, velg parameteren slik at telleren også blir 0 i punktet.",
          ],
          examples: [
            {
              prompt: "Finn \\(a\\) slik at \\(\\lim_{x\\to 2}\\frac{x^2-ax+a-2}{x-2}\\) finnes som et endelig tall.",
              steps: [
                step(
                  "For en endelig grenseverdi må telleren også bli 0 når \\(x=2\\).",
                  tex`2^2-2a+a-2=0`,
                  "4 - 2a + a - 2 = 0"
                ),
                step(
                  "Løs likningen for a.",
                  tex`2-a=0 \Rightarrow a=2`,
                  "2 - a = 0 => a = 2"
                ),
                step(
                  "Sett inn \\(a=2\\) og forkort.",
                  tex`\frac{x^2-2x}{x-2}=\frac{x(x-2)}{x-2}=x`,
                  "(x^2 - 2x)/(x-2) = x(x-2)/(x-2) = x"
                ),
              ],
              answerTex: tex`a=2,\qquad \lim_{x\to 2}\frac{x^2-2x}{x-2}=2`,
              answerText: "a=2 and the limit is 2",
              explanation:
                "Hvis telleren ikke blir 0, vil du få et ikke-null tall over 0 og dermed ingen endelig grenseverdi.",
              commonMistake:
                "Å tro at 0/0 betyr at du kan sette grenseverdien til 0 direkte.",
            },
          ],
          pitfalls: [
            "Å glemme å kontrollere parameteren ved selve grensepunktet.",
            "Å forkorte faktorer som egentlig bare er ledd i en sum.",
          ],
          doneCriteria: [
            "Du har forklart hvorfor 0/0 krever omskriving.",
            "Eventuell parameter er valgt slik at forkorting faktisk blir mulig.",
          ],
          relatedTabs: ["problemtyper"],
        },
      ],
    },
    {
      id: "nullpunkter-python",
      title: "Nullpunkter, numeriske metoder og Python",
      keywords: ["halveringsmetoden", "python", "nullpunkt", "bisection"],
      intro:
        "Denne fanen hjelper deg med numerisk nullpunktsfinnning, spesielt halveringsmetoden, og med å tolke Python-program som gjør samme jobb.",
      sections: [
        {
          id: "halveringsmetoden",
          title: "Forstå halveringsmetoden",
          summary:
            "Halveringsmetoden brukes når du vet at en kontinuerlig funksjon skifter fortegn i et intervall. Da ligger minst ett nullpunkt inni intervallet.",
          keywords: ["bisection", "fortegnsskifte", "intervall"],
          rules: [
            rule(
              "Fortegnsskifte",
              tex`f(a)\cdot f(b)<0`,
              "f(a)*f(b) < 0",
              "For en kontinuerlig funksjon betyr dette at det ligger minst ett nullpunkt mellom a og b."
            ),
            rule(
              "Midtpunkt",
              tex`m=\frac{a+b}{2}`,
              "m=(a+b)/2",
              "Halveringsmetoden deler intervallet i to for hver runde."
            ),
          ],
          checklist: [
            "Start med et intervall [a, b] der f(a) og f(b) har ulikt fortegn.",
            "Regn ut midtpunktet m = (a+b)/2.",
            "Se om fortegnsskiftet ligger i [a, m] eller i [m, b].",
            "Behold halvintervallet som fortsatt inneholder nullpunktet.",
          ],
          examples: [
            {
              prompt: "Bruk halveringsmetoden på \\(f(x)=x^2-2\\) med startintervall \\([1,2]\\).",
              steps: [
                step(
                  "Sjekk fortegn i endepunktene.",
                  tex`f(1)=-1,\qquad f(2)=2`,
                  "f(1)=-1, f(2)=2"
                ),
                step(
                  "Første midtpunkt er \\(m=1.5\\), og \\(f(1.5)=0.25\\). Nullpunktet ligger derfor i \\([1,1.5]\\).",
                  tex`m=\frac{1+2}{2}=1.5`,
                  "m=(1+2)/2 = 1.5"
                ),
                step(
                  "Neste midtpunkt er \\(1.25\\), og der er funksjonsverdien negativ. Da flyttes venstre endepunkt opp til 1.25 i neste runde.",
                  tex`m=\frac{1+1.5}{2}=1.25`,
                  "m=(1+1.5)/2 = 1.25"
                ),
              ],
              answerTex: tex`\sqrt{2}\in [1.25,1.5]`,
              answerText: "sqrt(2) is in [1.25, 1.5]",
              explanation:
                "Hver runde halverer intervallet. Etter få runder får du en god numerisk tilnærming til nullpunktet.",
              commonMistake:
                "Å oppdatere feil endepunkt fordi du ikke sjekket fortegnsskiftet nøye.",
            },
          ],
          pitfalls: [
            "Å bruke metoden uten at funksjonen skifter fortegn i startintervallet.",
            "Å glemme at metoden forutsetter en kontinuerlig funksjon i intervallet.",
          ],
          doneCriteria: [
            "Du vet hvilket halvintervall som fortsatt inneholder nullpunktet.",
            "Du kan forklare hvorfor intervallet blir smalere for hver runde.",
          ],
          relatedGeoGebra: ["root", "nsolve"],
        },
        {
          id: "tolke-python",
          title: "Tolk et Python-program som finner nullpunkt",
          summary:
            "Her trener du på å lese koden linje for linje, skjønne hvorfor intervallet flyttes, og finne verdien programmet faktisk skriver ut.",
          keywords: ["python", "for-lokke", "print", "halveringsmetoden"],
          rules: [
            rule(
              "Midtpunkt i kode",
              tex`m=\frac{a+b}{2}`,
              "m=(a+b)/2",
              "Dette er alltid den nye testverdien i halveringsmetoden."
            ),
            rule(
              "Velg halvintervall",
              tex`f(a)\cdot f(m)\leq 0`,
              "f(a)*f(m) <= 0",
              "Da ligger nullpunktet i venstre halvdel eller midtpunktet er selv et nullpunkt."
            ),
          ],
          examples: [
            {
              prompt: "Hvilken verdi skriver programmet ut etter tre runder?",
              steps: [
                "Først blir m = 1.5.",
                "Deretter blir m = 1.25 fordi intervallet snevres inn til [1, 1.5].",
                "Til slutt blir m = 1.375 fordi intervallet snevres inn til [1.25, 1.5].",
              ],
              answerTex: tex`m=1.375`,
              answerText: "1.375",
              explanation:
                "Programmet skriver ut siste beregnede midtpunkt, ikke nødvendigvis selve nullpunktet.",
              commonMistake:
                "Å lese av det oppdaterte intervallet i stedet for selve variabelen som printes.",
            },
          ],
          pythonExamples: [
            {
              title: "Eksempelprogram",
              summary: "Denne koden utfører tre runder av halveringsmetoden for funksjonen x^2 - 2.",
              code: [
                "def f(x):",
                "    return x**2 - 2",
                "",
                "a = 1",
                "b = 2",
                "",
                "for _ in range(3):",
                "    m = (a + b) / 2",
                "    if f(a) * f(m) <= 0:",
                "        b = m",
                "    else:",
                "        a = m",
                "",
                "print(m)",
              ].join("\n"),
              lineByLine: [
                "Funksjonen f(x) returnerer x^2 - 2.",
                "Variablene a og b starter med intervallet [1, 2].",
                "Løkken kjører tre ganger.",
                "Hver gang regnes midtpunktet m ut.",
                "Hvis f(a) og f(m) har ulikt fortegn eller ett av dem er 0, flyttes b til m.",
                "Ellers flyttes a til m.",
                "Til slutt skrives siste midtpunkt ut.",
              ],
              output: "1.375",
            },
          ],
          pitfalls: [
            "Å tro at print(m) viser endepunktet a eller b.",
            "Å glemme at if-setningen velger intervall ut fra fortegn, ikke ut fra hvilken verdi som er størst.",
          ],
          doneCriteria: [
            "Du kan forklare hver linje i koden med egne ord.",
            "Du kan regne ut hva programmet skriver ut uten å kjøre det.",
          ],
          relatedGeoGebra: ["root", "nsolve"],
          relatedTabs: ["problemtyper"],
        },
      ],
    },
    {
      id: "geometri-koordinatsystem",
      title: "Geometri i koordinatsystem",
      keywords: ["avstand", "linjestykke", "koordinatsystem", "sqrt26"],
      intro:
        "Her finner du avstandsformelen, steg-for-steg-regning med punktkoordinater og hvordan du vurderer om rotuttrykket til slutt kan forenkles videre.",
      sections: [
        {
          id: "avstandsformelen",
          title: "Finne lengden av et linjestykke",
          summary:
            "Avstandsformelen kommer fra Pythagoras. Du bruker forskjellen i x-retning og y-retning som kateter i en rettvinklet trekant.",
          keywords: ["avstand", "linjestykke", "punkter"],
          rules: [
            rule(
              "Avstandsformelen",
              tex`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`,
              "d=sqrt((x2-x1)^2+(y2-y1)^2)",
              "Denne gir avstanden mellom punktene (x1, y1) og (x2, y2)."
            ),
          ],
          checklist: [
            "Sett opp forskjellen i x-koordinat og y-koordinat.",
            "Kvadrer begge forskjellene.",
            "Legg sammen og ta kvadratroten til slutt.",
          ],
          examples: [
            {
              prompt: "Finn avstanden mellom \\(A(-1,1)\\) og \\(B(2,5)\\).",
              steps: [
                step(
                  "Regn ut forskjellene i koordinatene.",
                  tex`x_2-x_1=2-(-1)=3,\qquad y_2-y_1=5-1=4`,
                  "x2-x1 = 3, y2-y1 = 4"
                ),
                step(
                  "Sett inn i avstandsformelen.",
                  tex`d=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}`,
                  "d=sqrt(3^2+4^2)=sqrt(25)"
                ),
              ],
              answerTex: tex`d=5`,
              answerText: "d=5",
              explanation:
                "Her får du en kjent 3-4-5-trekant, så avstanden blir et helt tall.",
              commonMistake:
                "Å glemme parentes rundt negative koordinater, for eksempel å skrive 2-1 i stedet for 2-(-1).",
            },
          ],
          pitfalls: [
            "Å legge sammen koordinatene i stedet for forskjellene.",
            "Å glemme å kvadrere begge leddene før du tar roten.",
          ],
          doneCriteria: [
            "Avstanden står som et eksakt tall eller et riktig forenklet rotuttrykk.",
            "Mellomregningen viser tydelig hvordan forskjellene i koordinatene ble brukt.",
          ],
          relatedGeoGebra: ["point", "line", "distance"],
        },
        {
          id: "rotforenkling-geometri",
          title: "Når kan et avstandssvar forenkles videre?",
          summary:
            "I geometri får du ofte svar som kvadratrøtter. Noen kan forenkles, andre ikke. Dette må du kunne begrunne.",
          keywords: ["sqrt26", "forenkle", "rotuttrykk"],
          rules: [
            rule(
              "Perfekt kvadrat under roten",
              tex`\sqrt{50}=\sqrt{25\cdot 2}=5\sqrt{2}`,
              "sqrt(50)=sqrt(25*2)=5sqrt(2)",
              "Trekk ut kvadratfaktoren når den finnes."
            ),
          ],
          checklist: [
            "Faktoriser tallet under roten.",
            "Se om noen av faktorene er et perfekt kvadrat større enn 1.",
            "Hvis ikke, lar du rotuttrykket stå.",
          ],
          examples: [
            {
              prompt: "Forklar hvorfor \\(\\sqrt{26}\\) ikke kan forenkles videre.",
              steps: [
                "Tallet 26 faktoriseres som 2 · 13.",
                "Verken 2 eller 13 er perfekte kvadrater.",
                "Det finnes derfor ingen kvadratfaktor større enn 1 å trekke ut.",
              ],
              answerTex: tex`\sqrt{26}\text{ er ferdig forenklet}`,
              answerText: "sqrt(26) is already simplified",
              explanation:
                "Dette er akkurat samme sjekk som du bruker i andre rotuttrykk, men her dukker det ofte opp som sluttsteg i en geometrioppgave.",
              commonMistake:
                "Å tro at alle rotuttrykk må bli til et tall uten rottegn.",
            },
          ],
          pitfalls: [
            "Å splitte roten i to faktorer uten at det gjør svaret enklere.",
          ],
          doneCriteria: [
            "Du kan forklare hvorfor uttrykket er ferdig, ikke bare påstå det.",
          ],
          relatedTabs: ["potenser-roetter"],
        },
      ],
    },
    {
      id: "geogebra",
      title: "GeoGebra",
      keywords: [
        "geogebra",
        "kommandoer",
        "root",
        "nullpunkt",
        "derivative",
        "solve",
      ],
      intro:
        "GeoGebra-fanen er organisert etter hva du prøver å gjøre i en oppgave. Hver kommando viser både norsk forklaring og kommandoform som fungerer i praksis.",
      sections: [
        {
          id: "geogebra-nullpunkter",
          title: "Nullpunkter og skjæringspunkter",
          summary:
            "Bruk disse kommandoene når du vil finne hvor grafen skjærer aksen, eller hvor to grafer møtes.",
          keywords: ["nullpunkt", "skjæring", "graf"],
          checklist: [
            "Tegn først grafene eller skriv funksjonene i inntastingsfeltet.",
            "Bruk Root når du vil ha nullpunkter til én funksjon.",
            "Bruk Intersect når du vil ha skjæringspunkt mellom to objekter.",
          ],
          geoCommands: ["root", "intersect"],
          pitfalls: [
            "Å bruke Root når oppgaven egentlig spør om skjæring mellom to ulike grafer.",
            "Å lese av bare x-koordinaten når oppgaven spør etter hele skjæringspunktet.",
          ],
          relatedTabs: ["grenseverdier-fortegn", "nullpunkter-python"],
        },
        {
          id: "geogebra-derivert",
          title: "Derivert, tangent og ekstremalpunkt",
          summary:
            "Disse kommandoene hjelper deg med grafanalyse og kontroll av håndregning i derivasjon.",
          keywords: ["derivert", "tangent", "ekstremalpunkt"],
          checklist: [
            "Bruk Derivative når du vil se eller kontrollere den deriverte funksjonen.",
            "Bruk Tangent når du trenger tangentlinjen i et bestemt punkt eller ved en bestemt x-verdi.",
            "Bruk Extremum når du vil finne topp- eller bunnpunkter på grafen.",
          ],
          geoCommands: ["derivative", "tangent", "extremum"],
          pitfalls: [
            "Å ta tangent til feil graf når flere grafer er synlige samtidig.",
            "Å bruke GeoGebra som svart boks uten å vite hva punktet eller funksjonen betyr matematisk.",
          ],
          relatedTabs: ["derivasjon"],
        },
        {
          id: "geogebra-likninger",
          title: "Likninger og numeriske svar i CAS",
          summary:
            "Når du trenger eksakte eller numeriske løsninger i CAS, er det disse kommandoene som vanligvis er mest nyttige i R1.",
          keywords: ["solve", "nsolve", "CAS"],
          checklist: [
            "Bruk Solve når du håper på et eksakt svar.",
            "Bruk NSolve når du vil ha numerisk tilnærming eller Solve ikke gir noe pent uttrykk.",
            "Skriv alltid selve likningen, ikke bare venstresiden.",
          ],
          geoCommands: ["solve", "nsolve"],
          pitfalls: [
            "Å skrive uttrykket uten likhetstegn i Solve.",
            "Å glemme å tolke numeriske svar og avrunding slik oppgaven ber om.",
          ],
          relatedTabs: ["nullpunkter-python", "problemtyper"],
        },
        {
          id: "geogebra-geometri",
          title: "Geometri og avstand i koordinatsystem",
          summary:
            "Når du vil bygge en figur raskt og kontrollere lengder eller linjer, er disse kommandoene mest direkte.",
          keywords: ["punkt", "linje", "avstand"],
          checklist: [
            "Lag punktene først.",
            "Bruk Line hvis du trenger linjen mellom punktene eller vil se retningen.",
            "Bruk Distance for å kontrollere lengden mellom punktene.",
          ],
          geoCommands: ["point", "line", "distance"],
          pitfalls: [
            "Å lese av et desimaltall når oppgaven ønsker eksakt rotuttrykk i håndregningen.",
          ],
          relatedTabs: ["geometri-koordinatsystem"],
        },
      ],
    },
    {
      id: "problemtyper",
      title: "Problemtyper",
      keywords: ["oppskrift", "vanlige oppgaver", "steg for steg"],
      intro:
        "Denne fanen samler typiske oppgavetyper fra del 2. Bruk den når du vet hva du prøver å gjøre, men ikke husker rekkefølgen på stegene.",
      sections: [
        {
          id: "problemtype-sqrt",
          title: "Skriv om \\(\\sqrt{x}\\) til potens og eksponentialform",
          summary:
            "Dette er standardoppskriften når oppgaven ber om omskriving og ikke om utregning.",
          keywords: ["sqrt", "potens", "eksponentialform"],
          checklist: [
            "Bytt først sqrt(x) til x^(1/2).",
            "Hvis oppgaven vil ha eksponentialform, bruk x^r = e^(r ln(x)).",
            "Husk å nevne at x > 0 hvis ln(x) brukes.",
          ],
          examples: [
            {
              prompt: "Standardformel",
              steps: [
                step(
                  "Første omskriving.",
                  tex`\sqrt{x}=x^{1/2}`,
                  "sqrt(x)=x^(1/2)"
                ),
                step(
                  "Andre omskriving for positive x.",
                  tex`x^{1/2}=e^{\frac{1}{2}\ln(x)}`,
                  "x^(1/2)=e^(1/2 ln(x))"
                ),
              ],
              answerTex: tex`\sqrt{x}=x^{1/2}=e^{\frac{1}{2}\ln(x)}`,
              answerText: "sqrt(x)=x^(1/2)=e^(1/2 ln(x))",
              explanation:
                "To korte trinn er nok. Du skal ikke gjøre mer med uttrykket enn oppgaven ber om.",
              commonMistake:
                "Å hoppe direkte til eksponentialform uten å se mellomsteget x^(1/2).",
            },
          ],
          relatedTabs: ["potenser-roetter", "logaritmer-eksponentialuttrykk"],
        },
        {
          id: "problemtype-minusbrok",
          title: "Forenkle en brøk med mange minus",
          summary:
            "Når du ser flere minus i samme brøk, lønner det seg å rydde fortegnet først og forkorte etterpå.",
          keywords: ["minus", "brøk", "fortegn"],
          checklist: [
            "Flytt helst minus foran hele brøken eller fjern dobbelt minus med en gang.",
            "Faktoriser telleren hvis det gjør forkorting enklere.",
            "Avslutt med positiv nevner hvis mulig.",
          ],
          examples: [
            {
              prompt: "Eksempel med \\(\\frac{-2a+2}{-4}\\)",
              steps: [
                step(
                  "Fjern dobbelt minus.",
                  tex`\frac{-2a+2}{-4}=\frac{2a-2}{4}`,
                  "(-2a+2)/(-4)=(2a-2)/4"
                ),
                step(
                  "Faktoriser og forkort.",
                  tex`\frac{2a-2}{4}=\frac{2(a-1)}{4}=\frac{a-1}{2}`,
                  "(2a-2)/4 = 2(a-1)/4 = (a-1)/2"
                ),
              ],
              answerTex: tex`\frac{a-1}{2}`,
              answerText: "(a-1)/2",
              explanation:
                "Hvis du rydder fortegnet først, blir resten av oppgaven mye tryggere.",
              commonMistake:
                "Å fjerne ett minus og glemme det andre.",
            },
          ],
          relatedTabs: ["algebraisk-forenkling"],
        },
        {
          id: "problemtype-derivere-brok",
          title: "Deriver \\(\\frac{2x-3}{e^x}\\)",
          summary:
            "Dette er en typisk oppgave der omskriving ofte er raskere enn ren kvotientregel.",
          keywords: ["deriver", "e^x", "kvotientregel"],
          checklist: [
            "Skriv om 1/e^x til e^(-x).",
            "Bruk produktregelen på (2x-3)e^(-x).",
            "Husk minus i derivert av e^(-x).",
          ],
          examples: [
            {
              prompt: "Oppskrift",
              steps: [
                step(
                  "Omskriv brøken.",
                  tex`\frac{2x-3}{e^x}=(2x-3)e^{-x}`,
                  "(2x-3)/e^x=(2x-3)e^(-x)"
                ),
                step(
                  "Deriver produktet.",
                  tex`\frac{d}{dx}\big((2x-3)e^{-x}\big)=2e^{-x}-(2x-3)e^{-x}`,
                  "derivative = 2e^(-x) - (2x-3)e^(-x)"
                ),
              ],
              answerTex: tex`(5-2x)e^{-x}`,
              answerText: "(5-2x)e^(-x)",
              explanation:
                "Dette er samme svar som \\((5-2x)/e^x\\), bare skrevet på en annen måte.",
              commonMistake:
                "Å glemme at derivert av e^(-x) gir en ekstra faktor -1.",
            },
          ],
          relatedTabs: ["derivasjon"],
        },
        {
          id: "problemtype-grense",
          title: "Avgjør om en grenseverdi finnes",
          summary:
            "Denne oppskriften passer særlig godt når du har en brøk og nevneren går mot 0.",
          keywords: ["grenseverdi", "venstre", "høyre", "fortegn"],
          checklist: [
            "Sett inn grensepunktet og se om du får ikke-null/0 eller 0/0.",
            "Hvis nevneren går mot 0, sjekk fortegn fra venstre og høyre.",
            "Konkluder tydelig: tallverdi, +∞, -∞ eller finnes ikke.",
          ],
          examples: [
            {
              prompt: "Eksempel med \\(\\frac{1}{x-1}\\)",
              steps: [
                "Fra venstre er nevneren negativ og liten, så verdien går mot -∞.",
                "Fra høyre er nevneren positiv og liten, så verdien går mot +∞.",
              ],
              answerTex: tex`\lim_{x\to 1}\frac{1}{x-1}\text{ finnes ikke}`,
              answerText: "The two-sided limit does not exist",
              explanation:
                "Ulike ensidige grenser betyr at den tosidige ikke finnes.",
              commonMistake:
                "Å bare se på én side av punktet.",
            },
          ],
          relatedTabs: ["grenseverdier-fortegn"],
        },
        {
          id: "problemtype-parameter",
          title: "Finn parameter \\(a\\) slik at grenseverdien eksisterer",
          summary:
            "Her må du vanligvis sørge for at telleren også blir 0 i grensepunktet, slik at uttrykket kan forkortes.",
          keywords: ["parameter", "a", "0/0"],
          checklist: [
            "Sett inn grensepunktet i telleren.",
            "Krev at telleren blir 0.",
            "Løs for parameteren og kontroller med forkorting etterpå.",
          ],
          examples: [
            {
              prompt: "Standardidé",
              steps: [
                step(
                  "Krev 0 i telleren ved x = 2.",
                  tex`4-2a+a-2=0`,
                  "4 - 2a + a - 2 = 0"
                ),
                step(
                  "Løs og test videre.",
                  tex`a=2`,
                  "a=2"
                ),
              ],
              answerTex: tex`a=2`,
              answerText: "a=2",
              explanation:
                "Når parameteren er riktig valgt, blir uttrykket forkortbart og grenseverdien kan finnes.",
              commonMistake:
                "Å velge a uten å sjekke hva telleren faktisk blir i grensepunktet.",
            },
          ],
          relatedTabs: ["grenseverdier-fortegn"],
        },
        {
          id: "problemtype-python",
          title: "Tolk hvilket tall Python-programmet skriver ut",
          summary:
            "I slike oppgaver holder det sjelden å vite hva koden gjør generelt. Du må følge løkken og finne den konkrete verdien som printes.",
          keywords: ["python", "print", "for-lokke", "halveringsmetoden"],
          checklist: [
            "Skriv ned startverdiene for a og b.",
            "Regn ut m i hver runde.",
            "Oppdater riktig endepunkt etter if-testen.",
            "Se til slutt hvilken variabel som faktisk printes.",
          ],
          examples: [
            {
              prompt: "Kjernen i oppgaven",
              steps: [
                "Etter tre runder i eksempelkoden er midtpunktene 1.5, 1.25 og 1.375.",
                "Programmet printer m, altså det siste midtpunktet.",
              ],
              answerTex: tex`1.375`,
              answerText: "1.375",
              explanation:
                "Denne typen oppgave tester både kodelesing og forståelse av halveringsmetoden.",
              commonMistake:
                "Å oppgi intervallet i stedet for verdien til variabelen m.",
            },
          ],
          relatedTabs: ["nullpunkter-python"],
        },
        {
          id: "problemtype-geogebra",
          title: "Velg riktig GeoGebra-kommando",
          summary:
            "Velg kommando etter hva oppgaven spør om, ikke etter hva som ligger nærmest i verktøylinjen.",
          keywords: ["geogebra", "kommando", "root", "intersect"],
          checklist: [
            "Spør om du trenger nullpunkt, skjæring, derivert, tangent, løsning eller avstand.",
            "Velg kommando som matcher akkurat det.",
            "Tolkningsjobben må du fortsatt gjøre selv etter at GeoGebra gir et svar.",
          ],
          examples: [
            {
              prompt: "Tre raske valg",
              steps: [
                "Nullpunkt til én funksjon: bruk Root.",
                "Skjæring mellom to grafer: bruk Intersect.",
                "Eksakt eller numerisk løsning i CAS: bruk Solve eller NSolve.",
              ],
              answerTex: tex`\mathrm{Root},\ \mathrm{Intersect},\ \mathrm{Solve},\ \mathrm{NSolve}`,
              answerText: "Root, Intersect, Solve, NSolve",
              explanation:
                "Når du velger riktig kommando først, sparer du mye tid under eksamen.",
              commonMistake:
                "Å bruke Root når oppgaven egentlig handler om skjæring mellom to funksjoner.",
            },
          ],
          relatedTabs: ["geogebra"],
          relatedGeoGebra: ["root", "intersect", "solve", "nsolve"],
        },
      ],
    },
  ];

  window.MATHELP_DATA = {
    title: "Mathelp R1 Del 2",
    geoCommands,
    tabs,
  };
})();
