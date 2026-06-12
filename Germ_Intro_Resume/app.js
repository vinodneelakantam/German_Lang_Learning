const introLines = [
  {
    de: "Guten Tag und vielen Dank fuer die Gelegenheit zum Gespraech.",
    en: "Good day, and thank you for the opportunity to speak today."
  },
  {
    de: "Mein Name ist Vinod Kumar Neelakantam.",
    en: "My name is Vinod Kumar Neelakantam."
  },
  {
    de: "Ich bin Embedded Platform Integration Engineer mit ueber zwoelf Jahren Automotive-Erfahrung.",
    en: "I am an embedded platform integration engineer with more than twelve years of automotive experience."
  },
  {
    de: "Mein Fokus liegt auf ADAS, ECU-Integration, Build-Systemen und Releases.",
    en: "My focus is ADAS, ECU integration, build systems, and releases."
  },
  {
    de: "Ich arbeite mit Entwicklung, Test, Architektur und Management zusammen.",
    en: "I work with development, test, architecture, and management."
  },
  {
    de: "Ich bringe technische Themen so voran, dass daraus ein klarer Ablauf wird.",
    en: "I move technical topics forward so they become a clear process."
  },
  {
    de: "Ich kenne moderne CI-CD-Pipelines mit Jenkins, Docker, Kubernetes und Artifactory sehr gut.",
    en: "I know modern CI-CD pipelines with Jenkins, Docker, Kubernetes, and Artifactory very well."
  },
  {
    de: "Ich habe auch Erfahrung mit Bricks-Evo, Yocto, AOSP und Zephyr in komplexen Plattformen.",
    en: "I also have experience with Bricks-Evo, Yocto, AOSP, and Zephyr in complex platforms."
  },
  {
    de: "Ich achte auf Varianten, Nachvollziehbarkeit, sichere Auslieferung und stabile Releases.",
    en: "I focus on variants, traceability, secure delivery, and stable releases."
  },
  {
    de: "Bei Aumovio und Continental habe ich grosse Plattformen integriert und die Lieferfaehigkeit verbessert.",
    en: "At Aumovio and Continental, I integrated large platforms and improved delivery capability."
  },
  {
    de: "Ich habe fuer verschiedene Produktvarianten stabile Builds und saubere Release-Pfade geliefert.",
    en: "I delivered stable builds and clean release paths for multiple product variants."
  },
  {
    de: "Ich analysiere Build-Probleme schnell, priorisiere Risiken und mache Ursachen klar sichtbar.",
    en: "I analyze build problems quickly, prioritize risks, and make root causes clear."
  },
  {
    de: "Ich nutze HIL und SIL fuer fruehe Validierung und weniger spaete Integrationsueberraschungen.",
    en: "I use HIL and SIL for early validation and fewer late integration surprises."
  },
  {
    de: "Ich unterstuetze Teams auch mit L2 und L3 Support, wenn Stabilitaet und Tempo zusammenkommen muessen.",
    en: "I also support teams with L2 and L3 support when stability and speed need to come together."
  },
  {
    de: "Fuer mich sind Qualitaet, Stabilitaet und klare Prozesse entscheidend.",
    en: "For me, quality, stability, and clear processes are essential."
  },
  {
    de: "Ich arbeite strukturiert, ruhig und mit klarer Verantwortung fuer Ergebnisse.",
    en: "I work in a structured, calm way with clear responsibility for outcomes."
  },
  {
    de: "Ich habe gute Erfahrung mit ASPICE SWE.5, Automotive-Standards und Release-Readiness.",
    en: "I have good experience with ASPICE SWE.5, automotive standards, and release readiness."
  },
  {
    de: "Ich kenne auch OTA, Cybersecurity und sichere Auslieferung als echte Produktanforderungen.",
    en: "I also know OTA, cybersecurity, and secure delivery as real product requirements."
  },
  {
    de: "Technisch arbeite ich mit C, C plus plus, Python und Shell.",
    en: "Technically, I work with C, C plus plus, Python, and shell."
  },
  {
    de: "Ich kommuniziere klar mit Entwicklung, Test und Management und halte Prioritaeten sauber.",
    en: "I communicate clearly with development, test, and management and keep priorities clear."
  },
  {
    de: "Mein Ziel ist robuste Software, schnelle Integration und planbare Releases.",
    en: "My goal is robust software, fast integration, and predictable releases."
  },
  {
    de: "Ich freue mich, meine Erfahrung in ein Team einzubringen, das technisch stark arbeitet.",
    en: "I am happy to bring my experience into a technically strong team."
  },
  {
    de: "Vielen Dank. Ich beantworte jetzt gerne Ihre Fragen.",
    en: "Thank you very much. I am happy to answer your questions now."
  }
];

const shortIntro = "Guten Tag, ich bin Vinod Kumar Neelakantam. Ich bin Embedded Platform Integration Engineer mit ueber zwoelf Jahren Automotive-Erfahrung und Fokus auf ADAS, Build-Systeme, CI-CD und Release-Verantwortung. Mein Schwerpunkt ist es, technische Komplexitaet in stabile, sichere und planbare Lieferung zu ueberfuehren. Ich arbeite an der Schnittstelle von Entwicklung, Test, Architektur und Management.";

const companyAnswers = {
  Wayve: [
    {
      questionDe: "Warum möchten Sie bei Wayve arbeiten?",
      answerDe: "Ich möchte bei Wayve arbeiten, weil ich den Fokus auf skalierbare AV-Software und schnelle, datengetriebene Iteration sehr spannend finde. Meine Erfahrung in ADAS-Integration, CI-CD und robusten Embedded-Plattformen passt sehr gut zu dieser Arbeitsweise.",
      answerEn: "I want to work at Wayve because I find the focus on scalable AV software and fast data-driven iteration very exciting. My ADAS integration, CI-CD, and robust embedded platform experience fits this way of working very well."
    },
    {
      questionDe: "Was reizt Sie an Wayves Entwicklungsansatz?",
      answerDe: "Mich reizt besonders die schnelle Lernkultur mit klarer Messbarkeit. Ich kann dazu beitragen, indem ich Integrationszyklen stabil und reproduzierbar mache, damit neue Softwareversionen zuverlässig validiert werden.",
      answerEn: "I am especially attracted by the fast learning culture with clear measurability. I can contribute by making integration cycles stable and reproducible so new software versions are validated reliably."
    },
    {
      questionDe: "Wie würden Sie in den ersten 90 Tagen Mehrwert schaffen?",
      answerDe: "In den ersten 90 Tagen würde ich Build- und Testengpässe transparent machen, Quick Wins in CI-CD umsetzen und einen klaren Integrations-Backlog mit messbaren Zielen etablieren.",
      answerEn: "In the first 90 days, I would make build and test bottlenecks transparent, implement CI-CD quick wins, and establish a clear integration backlog with measurable goals."
    },
    {
      questionDe: "Wie gehen Sie mit instabilen Nightly-Builds um?",
      answerDe: "Ich arbeite mit klaren Ownership-Regeln, automatischer Fehlerklassifizierung und Priorisierung nach Impact. Danach stabilisiere ich schrittweise die kritischen Pfade mit Smoke- und Regression-Gates.",
      answerEn: "I work with clear ownership rules, automated failure classification, and impact-based prioritization. Then I stabilize critical paths step by step with smoke and regression gates."
    },
    {
      questionDe: "Wie passen Ihre Erfahrungen zu autonomen Fahrplattformen?",
      answerDe: "Ich bringe starke Erfahrung in ADAS-Integration, ECU-Variantenmanagement und CI-Orchestrierung mit. Diese Bausteine sind zentral, um komplexe autonome Fahrsoftware schnell und sicher zu liefern.",
      answerEn: "I bring strong experience in ADAS integration, ECU variant management, and CI orchestration. These building blocks are central for delivering complex autonomous driving software quickly and safely."
    },
    {
      questionDe: "Wie stellen Sie Qualität unter hohem Release-Druck sicher?",
      answerDe: "Ich setze auf klare Qualitäts-Gates, risikobasierte Testauswahl und frühzeitige Validierung in SIL-HIL-Ketten. So bleibt die Geschwindigkeit hoch, ohne die Stabilität zu gefährden.",
      answerEn: "I rely on clear quality gates, risk-based test selection, and early validation in SIL-HIL chains. This keeps speed high without compromising stability."
    },
    {
      questionDe: "Wie lösen Sie Konflikte zwischen Entwicklung und Integration?",
      answerDe: "Ich mache Zielkonflikte transparent, bringe Fakten aus Build- und Testmetriken ein und führe kurze, entscheidungsorientierte Abstimmungen durch. Das schafft Vertrauen und reduziert Reibung.",
      answerEn: "I make goal conflicts transparent, bring in facts from build and test metrics, and run short decision-oriented syncs. That builds trust and reduces friction."
    },
    {
      questionDe: "Welche Rolle spielt Automatisierung in Ihrer Arbeit?",
      answerDe: "Automatisierung ist für mich der Hebel für Skalierung. Ich automatisiere wiederkehrende Integrations- und Release-Schritte, damit Teams mehr Zeit für technische Problemlösung haben.",
      answerEn: "Automation is the lever for scaling in my work. I automate repetitive integration and release steps so teams can focus on technical problem-solving."
    },
    {
      questionDe: "Wie priorisieren Sie technische Schulden in CI-CD?",
      answerDe: "Ich priorisiere nach Ausfallrisiko, Build-Zeitkosten und Einfluss auf Entwicklerproduktivität. Danach plane ich kontinuierliche Verbesserungen pro Sprint statt großer einmaliger Umbauten.",
      answerEn: "I prioritize by outage risk, build-time cost, and impact on developer productivity. Then I plan continuous improvements per sprint instead of big one-off rewrites."
    },
    {
      questionDe: "Warum sollten wir gerade Sie für diese Rolle wählen?",
      answerDe: "Ich verbinde tiefe Embedded-Erfahrung mit pragmatischer DevOps-Umsetzung. Dadurch kann ich Plattformen nicht nur integrieren, sondern auch dauerhaft schneller und stabiler lieferbar machen.",
      answerEn: "I combine deep embedded experience with pragmatic DevOps execution. This allows me not only to integrate platforms, but to make delivery sustainably faster and more stable."
    }
  ],
  Mobileye: [
    {
      questionDe: "Warum interessieren Sie sich für Mobileye?",
      answerDe: "Mobileye steht für industrielle Exzellenz in Fahrerassistenz und Serienreife. Ich kann meine Erfahrung in Build- und Integrationsprozessen einbringen, um stabile Releases und hohe Qualitätsstandards in komplexen ECU-Landschaften sicherzustellen.",
      answerEn: "Mobileye stands for industrial excellence in driver assistance and production readiness. I can contribute my build and integration experience to ensure stable releases and high quality standards in complex ECU landscapes."
    },
    {
      questionDe: "Wie gehen Sie mit sicherheitskritischer Software um?",
      answerDe: "Ich arbeite strukturiert mit Nachvollziehbarkeit, klaren Freigabekriterien und standardkonformer Dokumentation. Besonders bei sicherheitskritischen Komponenten stelle ich reproduzierbare Verifikation sicher.",
      answerEn: "I work in a structured way with traceability, clear release criteria, and standards-compliant documentation. Especially for safety-critical components, I ensure reproducible verification."
    },
    {
      questionDe: "Wie würden Sie Integrationsrisiken in einem Serienprogramm senken?",
      answerDe: "Ich würde frühe Integrationspunkte definieren, Schnittstellen kontinuierlich testen und Risiken über klare Ampelmetriken transparent machen. So lassen sich kritische Themen früh abfangen.",
      answerEn: "I would define early integration points, test interfaces continuously, and make risks transparent through clear traffic-light metrics. This catches critical issues early."
    },
    {
      questionDe: "Was ist Ihr Ansatz bei ECU-Variantenmanagement?",
      answerDe: "Ich nutze saubere Konfigurationsmodelle, automatische Validierung pro Variante und klare Abhängigkeitsregeln. Dadurch bleiben Build-Ergebnisse konsistent über mehrere Produktlinien hinweg.",
      answerEn: "I use clean configuration models, automated validation per variant, and clear dependency rules. This keeps build outputs consistent across multiple product lines."
    },
    {
      questionDe: "Wie gehen Sie bei Root-Cause-Analysen vor?",
      answerDe: "Ich starte datenbasiert mit Logs, Reproduktionspfaden und Hypothesentests. Danach begrenze ich den Fehlerbereich systematisch bis zur Ursache und etabliere dauerhafte Gegenmaßnahmen.",
      answerEn: "I start data-driven with logs, reproduction paths, and hypothesis testing. Then I systematically narrow down the fault domain to root cause and define lasting corrective actions."
    },
    {
      questionDe: "Welche Bedeutung hat ASPICE für Ihre Rolle?",
      answerDe: "ASPICE ist für mich kein Dokumentationsaufwand, sondern ein Qualitätsrahmen. Es hilft, Integrationsarbeit planbar, auditierbar und teamübergreifend anschlussfähig zu machen.",
      answerEn: "For me, ASPICE is not documentation overhead but a quality framework. It helps make integration work plannable, auditable, and scalable across teams."
    },
    {
      questionDe: "Wie sichern Sie Release-Stabilität vor SOP-Meilensteinen?",
      answerDe: "Ich nutze Release-Readiness-Checks mit klaren Entry-Exit-Kriterien, Defect-Burn-Down und Fokus auf regressionskritische Funktionen. So sinkt das Risiko kurz vor dem Meilenstein.",
      answerEn: "I use release-readiness checks with clear entry-exit criteria, defect burn-down, and focus on regression-critical functions. This reduces risk near milestones."
    },
    {
      questionDe: "Wie arbeiten Sie mit global verteilten Teams?",
      answerDe: "Ich arbeite mit transparenter Kommunikation, klaren Schnittstellen und kurzen Abstimmungszyklen. Gemeinsame Dashboards sorgen dafür, dass alle auf derselben Datenbasis entscheiden.",
      answerEn: "I work with transparent communication, clear interfaces, and short coordination cycles. Shared dashboards ensure everyone makes decisions from the same data baseline."
    },
    {
      questionDe: "Wie verbessern Sie die Build-Performance?",
      answerDe: "Ich analysiere Pipeline-Flaschenhälse, erhöhe Parallelisierung und optimiere Caching-Strategien. Zusätzlich eliminiere ich unnötige Abhängigkeiten und redundante Testläufe.",
      answerEn: "I analyze pipeline bottlenecks, increase parallelization, and optimize caching strategies. I also eliminate unnecessary dependencies and redundant test runs."
    },
    {
      questionDe: "Was motiviert Sie in ADAS-Projekten langfristig?",
      answerDe: "Mich motiviert, wenn technische Exzellenz direkt zu sichereren und zuverlässigeren Fahrfunktionen führt. Genau diese Verbindung aus Tiefe und Wirkung treibt mich an.",
      answerEn: "I am motivated when technical excellence directly leads to safer and more reliable driving functions. This connection between depth and impact drives me."
    }
  ],
  "Aumovio-Continental": [
    {
      questionDe: "Warum möchten Sie in unserem ADAS-Team arbeiten?",
      answerDe: "Ich arbeite gerne in Teams, die technische Tiefe mit klaren Abläufen verbinden. Genau dort kann ich Mehrwert liefern: ADAS-Integration, Variantensteuerung, Automatisierung und stabile Releases unter ASPICE- und Sicherheitsanforderungen.",
      answerEn: "I like working in teams that combine technical depth with clear processes. This is exactly where I add value: ADAS integration, variant control, automation, and stable releases under ASPICE and safety requirements."
    },
    {
      questionDe: "Wie würden Sie unsere CI-CD-Landschaft weiterentwickeln?",
      answerDe: "Ich würde zuerst Transparenz ueber Pipeline-Kosten, Engpaesse und Ausfaelle schaffen. Danach wuerde ich die kritischsten Stufen stabilisieren und die Abläufe so ordnen, dass Teams schnell Nutzen sehen.",
      answerEn: "I would first create transparency on pipeline cost, bottlenecks, and failures. Then I would stabilize the critical stages and organize the flow so teams see value quickly."
    },
    {
      questionDe: "Wie sichern Sie eine saubere Übergabe an Validierungsteams?",
      answerDe: "Ich definiere klare Integrationsartefakte, standardisierte Release-Notizen und reproduzierbare Build-Kontexte. Damit koennen Validierungsteams ohne Rueckfragen starten und frueh solide Entscheidungen treffen.",
      answerEn: "I define clear integration artifacts, standardized release notes, and reproducible build contexts. This lets validation teams start without questions and make solid decisions early."
    },
    {
      questionDe: "Welche Erfahrungen bringen Sie mit Bricks-Evo ein?",
      answerDe: "Ich habe Bricks-Evo in komplexen ADAS-Programmen produktiv eingesetzt, inklusive Abhaengigkeitsmanagement, Variantensteuerung und CI-Integration. Dadurch konnte ich Integrationsrisiken frueh sichtbar machen und die Einarbeitungszeit deutlich verkuerzen.",
      answerEn: "I have used Bricks-Evo productively in complex ADAS programs, including dependency management, variant control, and CI integration. That helped me surface integration risks early and shorten ramp-up time significantly."
    },
    {
      questionDe: "Wie gehen Sie mit eskalierenden Integrationsproblemen um?",
      answerDe: "Ich priorisiere nach Einfluss auf den Kunden, stelle ein klares Task-Board auf und fuehre taeglich kurze Lageabgleiche durch. Parallel sichere ich kritische Punkte mit Fallback-Plänen ab.",
      answerEn: "I prioritize by customer impact, set up a clear task board, and run short daily syncs. In parallel, I secure critical points with fallback plans."
    },
    {
      questionDe: "Wie unterstützen Sie Entwicklerproduktivität?",
      answerDe: "Ich reduziere Wartezeiten durch schnellere Build-Feedback-Zyklen, bessere Fehlermeldungen und wiederverwendbare Automatisierung. Das senkt Reibung und erhoeht die Fokuszeit im Team.",
      answerEn: "I reduce waiting time through faster build feedback loops, better error diagnostics, and reusable automation. This lowers friction and increases team focus time."
    },
    {
      questionDe: "Wie stellen Sie Cybersecurity-konforme Auslieferung sicher?",
      answerDe: "Ich integriere Signatur-, Packaging- und Freigabeschritte fest in die Pipeline und nutze nachvollziehbare Audit-Trails. So bleibt Security Teil des Standardflusses.",
      answerEn: "I integrate signing, packaging, and release steps directly into the pipeline and use traceable audit trails. This keeps security part of the standard flow."
    },
    {
      questionDe: "Was ist Ihr Ansatz für HIL-SIL-Einbindung?",
      answerDe: "Ich binde HIL-SIL früh über stabile Smoke-Szenarien ein und erweitere schrittweise die Testtiefe. Dadurch werden Integrationsfehler früher sichtbar und günstiger zu beheben.",
      answerEn: "I integrate HIL-SIL early via stable smoke scenarios and gradually increase test depth. This makes integration defects visible earlier and cheaper to fix."
    },
    {
      questionDe: "Wie managen Sie Abhängigkeiten über mehrere Teams hinweg?",
      answerDe: "Ich arbeite mit einer klaren Dependency-Map, Versionierungsregeln und festen Sync-Terminen für kritische Änderungen. So verhindern wir späte Überraschungen im Integrationsfenster.",
      answerEn: "I work with a clear dependency map, versioning rules, and fixed sync points for critical changes. This prevents late surprises in the integration window."
    },
    {
      questionDe: "Wie definieren Sie Erfolg in dieser Rolle?",
      answerDe: "Erfolg bedeutet für mich: stabile Integrationsraten, sinkende Build-Fehlerquote, kürzere Lead-Time und transparente Release-Reife. Diese Kennzahlen zeigen echten Teamfortschritt.",
      answerEn: "Success for me means stable integration throughput, lower build failure rates, shorter lead time, and transparent release readiness. These metrics show real team progress."
    }
  ],
  "Generic-Automotive": [
    {
      questionDe: "Was macht Sie zu einem starken Kandidaten für diese Rolle?",
      answerDe: "Ich verbinde tiefe Embedded-Erfahrung mit skalierbarer DevOps-Praxis. Dadurch kann ich nicht nur Software integrieren, sondern auch den Delivery-Fluss stabiler, schneller und fuer Stakeholder transparenter machen.",
      answerEn: "I combine deep embedded experience with scalable DevOps practice. This lets me not only integrate software, but also make the delivery flow more stable, faster, and more transparent for stakeholders."
    },
    {
      questionDe: "Wie priorisieren Sie bei konkurrierenden Anforderungen?",
      answerDe: "Ich priorisiere nach Sicherheitsrisiko, Kundeneinfluss und Meilensteinrelevanz. Diese Kriterien kommuniziere ich offen, damit Entscheidungen nachvollziehbar bleiben.",
      answerEn: "I prioritize by safety risk, customer impact, and milestone relevance. I communicate these criteria openly so decisions remain transparent."
    },
    {
      questionDe: "Wie würden ehemalige Kollegen Ihren Arbeitsstil beschreiben?",
      answerDe: "Ehemalige Kollegen beschreiben mich als strukturiert, zuverlässig und lösungsorientiert. Ich halte Zusagen ein und bleibe auch unter Zeitdruck ruhig und fokussiert.",
      answerEn: "Former colleagues describe me as structured, reliable, and solution-oriented. I keep commitments and remain calm and focused under time pressure."
    },
    {
      questionDe: "Wie gehen Sie mit Fehlern um?",
      answerDe: "Ich behandle Fehler als Lernquelle: schnell transparent machen, Ursache sauber analysieren und nachhaltige Prävention umsetzen. So verbessert sich das System kontinuierlich.",
      answerEn: "I treat errors as a learning source: make them transparent quickly, analyze root cause thoroughly, and implement sustainable prevention. This continuously improves the system."
    },
    {
      questionDe: "Wie bleiben Sie technisch auf dem neuesten Stand?",
      answerDe: "Ich lerne kontinuierlich über Projekterfahrungen, gezielte Fachartikel und Austausch mit Experten. Wichtig ist mir, Neues in konkrete Verbesserungen im Alltag zu übersetzen.",
      answerEn: "I continuously learn through project experience, focused technical reading, and expert exchange. What matters most is translating new knowledge into concrete daily improvements."
    },
    {
      questionDe: "Wie kommunizieren Sie komplexe technische Themen mit Nicht-Technikern?",
      answerDe: "Ich nutze einfache Sprache, klare Bilder und fokussiere auf Auswirkungen statt auf Details. So können auch nicht-technische Stakeholder fundierte Entscheidungen treffen.",
      answerEn: "I use simple language, clear visual framing, and focus on impact instead of low-level details. This helps non-technical stakeholders make informed decisions."
    },
    {
      questionDe: "Was sind Ihre wichtigsten Stärken?",
      answerDe: "Meine wichtigsten Stärken sind systematisches Denken, End-to-End-Verantwortung und konsequente Umsetzung. Ich kombiniere technische Tiefe mit pragmatischem Delivery-Fokus.",
      answerEn: "My key strengths are systematic thinking, end-to-end ownership, and consistent execution. I combine technical depth with pragmatic delivery focus."
    },
    {
      questionDe: "An welchem Projekterfolg sind Sie besonders stolz?",
      answerDe: "Ich bin besonders stolz auf Projekte, in denen wir Build-Stabilität deutlich erhöht und Release-Zeiten spürbar reduziert haben. Der größte Erfolg war dabei die nachhaltige Teamwirkung.",
      answerEn: "I am especially proud of projects where we significantly improved build stability and reduced release times. The biggest success was the sustainable team impact."
    },
    {
      questionDe: "Wie gehen Sie mit engem Zeitplan vor Kundenterminen um?",
      answerDe: "Ich fokussiere auf kritische Pfade, sichere Kernfunktionen zuerst ab und halte Risiken transparent. Dadurch bleiben Lieferzusagen realistisch und trotzdem ambitioniert.",
      answerEn: "I focus on critical paths, secure core functions first, and keep risks transparent. This keeps delivery commitments realistic yet ambitious."
    },
    {
      questionDe: "Wo sehen Sie sich in den nächsten drei Jahren?",
      answerDe: "In den nächsten drei Jahren sehe ich mich in einer Rolle mit größerer technischer Verantwortung für Integrationsstrategie und Plattformstabilität, mit klarem Beitrag zur Teamentwicklung.",
      answerEn: "In the next three years, I see myself in a role with greater technical responsibility for integration strategy and platform stability, with clear contribution to team growth."
    }
  ]
};

const experienceChapters = [
  {
    role: "Embedded Platform Integration - Aumovio (Continental)",
    period: "Sep 2021 - Present",
    lines: [
      {
        de: "In dieser Rolle verantworte ich ADAS Plattform Integration mit Blick auf Lieferfaehigkeit und technische Klarheit.",
        en: "In this role, I own ADAS platform integration with a focus on delivery capability and technical clarity."
      },
      {
        de: "Ich nutze Bricks-Evo fuer Build und Dependency Management als zentrale Integrationsbasis.",
        en: "I use Bricks-Evo for build and dependency management as the central integration base."
      },
      {
        de: "Ich stelle stabile Multi-Variant Builds fuer unterschiedliche ECU Produkte sicher.",
        en: "I ensure stable multi-variant builds for different ECU products."
      },
      {
        de: "Ich entwickle Python Tools fuer Build und Release Automatisierung.",
        en: "I develop Python tools for build and release automation."
      },
      {
        de: "Ich sichere CI-CD mit Jenkins, Docker, Kubernetes und Artifactory auf Plattformebene ab.",
        en: "I secure CI-CD at platform level with Jenkins, Docker, Kubernetes, and Artifactory."
      },
      {
        de: "Ich arbeite mit Yocto, AOSP und Zephyr in der Plattform Integration und im Build Design.",
        en: "I work with Yocto, AOSP, and Zephyr in platform integration and build design."
      },
      {
        de: "Ich stelle OTA-ready Packaging mit Signierung und sicheren Prozessen sicher.",
        en: "I ensure OTA-ready packaging with signing and secure processes."
      },
      {
        de: "Ich verbessere Pipeline Performance und reduziere Build Zeit messbar.",
        en: "I improve pipeline performance and reduce build time measurably."
      }
    ]
  },
  {
    role: "Solution Integrator (ADAS) - Aumovio (Continental)",
    period: "Sep 2021",
    lines: [
      {
        de: "Ich habe Software Releases teamuebergreifend koordiniert und priorisierte Themen sauber gesteuert.",
        en: "I coordinated software releases across teams and managed priorities cleanly."
      },
      {
        de: "Ich habe CI-CD Pipelines mit Jenkins, CMake und Artifactory stabil betrieben und weiterentwickelt.",
        en: "I maintained and evolved CI-CD pipelines with Jenkins, CMake, and Artifactory."
      },
      {
        de: "Ich habe ASPICE SWE.5 Integrationsprozesse praxisnah umgesetzt und dokumentiert.",
        en: "I implemented ASPICE SWE.5 integration processes in a practical and documented way."
      },
      {
        de: "Ich habe Smoke und Regression Tests automatisiert, um fruehe Risiken sichtbar zu machen.",
        en: "I automated smoke and regression tests to surface early risks."
      },
      {
        de: "Ich habe HIL und SIL Umgebungen für frühe Validierung aufgebaut.",
        en: "I set up HIL and SIL environments for early validation."
      },
      {
        de: "Ich habe mit Lauterbach, CANoe und ODIS Fehler analysiert und die Ursache strukturiert eingegrenzt.",
        en: "I analyzed issues with Lauterbach, CANoe, and ODIS and narrowed root causes systematically."
      },
      {
        de: "Ich habe CAN, Ethernet, SPI, I2C und UART Protokolle validiert und Schnittstellenrisiken abgesichert.",
        en: "I validated CAN, Ethernet, SPI, I2C, and UART protocols and protected interface risks."
      },
      {
        de: "Ich habe ADAS Integration fuer Volkswagen und Audi unterstuetzt und technische Abhaengigkeiten sauber gemanagt.",
        en: "I supported ADAS integration for Volkswagen and Audi and managed technical dependencies cleanly."
      }
    ]
  },
  {
    role: "Software Integrator (ADAS) - SMR Automotive",
    period: "Jul 2017 - Aug 2019",
    lines: [
      {
        de: "Ich habe CI-CD Pipelines für Camera Mirror Systeme verbessert.",
        en: "I improved CI-CD pipelines for camera mirror systems."
      },
      {
        de: "Ich habe ASPICE-konforme Test- und Integrationsstrategien definiert.",
        en: "I defined ASPICE-compliant test and integration strategies."
      },
      {
        de: "Ich habe VectorCAST und PRQA in CI integriert.",
        en: "I integrated VectorCAST and PRQA into CI."
      },
      {
        de: "Ich habe Integrations- und Testdokumentation klar aufgebaut.",
        en: "I created clear integration and test documentation."
      },
      {
        de: "Ich habe Smoke, Regression und Timing Tests geplant und ausgeführt.",
        en: "I planned and executed smoke, regression, and timing tests."
      },
      {
        de: "Ich habe als Integration Manager bei ASPICE Audits unterstützt.",
        en: "I supported ASPICE audits as an integration manager."
      },
      {
        de: "Ich habe GAP Analysen gemacht und Prozesse verbessert.",
        en: "I performed gap analysis and improved processes."
      }
    ]
  },
  {
    role: "Release Candidate Engineer - Synopsys",
    period: "Aug 2016 - Jul 2017",
    lines: [
      {
        de: "Ich habe Release Kandidaten für ARC Produkte intensiv geprüft.",
        en: "I thoroughly verified release candidates for ARC products."
      },
      {
        de: "Ich habe Hardware, Software und Betriebssystem Komponenten validiert.",
        en: "I validated hardware, software, and operating system components."
      },
      {
        de: "Ich habe Multimedia Anwendungen und FPGA Boards getestet.",
        en: "I tested multimedia applications and FPGA boards."
      },
      {
        de: "Ich habe Interoperabilität geprüft und Produktabhängigkeiten abgesichert.",
        en: "I checked interoperability and secured product dependencies."
      }
    ]
  },
  {
    role: "Software Integrator (Radar) - Infosys",
    period: "Mar 2014 - Aug 2016",
    lines: [
      {
        de: "Ich habe mit APTIV und Caterpillar in Integrationsprojekten gearbeitet.",
        en: "I worked with APTIV and Caterpillar in integration projects."
      },
      {
        de: "Ich habe UDS Fault Management für Hyundai-Kia SRR3 unterstützt.",
        en: "I supported UDS fault management for Hyundai-Kia SRR3."
      },
      {
        de: "Ich habe UDS Stack erfolgreich mit Radar Applikation integriert.",
        en: "I successfully integrated the UDS stack with the radar application."
      },
      {
        de: "Damit wurde die Radar Funktion im Fahrzeugnetz verbessert.",
        en: "This improved radar functionality in the vehicle network."
      }
    ]
  },
  {
    role: "Software Integrator (EMS) - Bosch",
    period: "Jun 2012 - Aug 2013",
    lines: [
      {
        de: "Ich habe Unit- und Integrationstests für Engine Management gemacht.",
        en: "I performed unit and integration tests for engine management."
      },
      {
        de: "Ich habe Boundary Function Tests und Ressourcenmessung durchgeführt.",
        en: "I conducted boundary function tests and resource measurements."
      },
      {
        de: "Ich habe Real-Time Messdaten analysiert und Optimierung unterstützt.",
        en: "I analyzed real-time measurement data and supported optimization."
      },
      {
        de: "Ich habe Smoke Tests auf ETAS LAB Car automatisiert.",
        en: "I automated smoke tests on the ETAS lab car."
      },
      {
        de: "Ich war auch ASPICE Quality Coordinator im Team.",
        en: "I also served as ASPICE quality coordinator in the team."
      }
    ]
  }
];

const scriptList = document.getElementById("scriptList");
const playAllBtn = document.getElementById("playAllBtn");
const pauseResumeBtn = document.getElementById("pauseResumeBtn");
const stopBtn = document.getElementById("stopBtn");
const playbackStatus = document.getElementById("playbackStatus");
const speedRange = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");
const helperModeToggle = document.getElementById("helperModeToggle");
const helperPauseRange = document.getElementById("helperPauseRange");
const helperPauseValue = document.getElementById("helperPauseValue");
const copyBtn = document.getElementById("copyBtn");
const linePicker = document.getElementById("linePicker");
const recordBtn = document.getElementById("recordBtn");
const recordDownloadBtn = document.getElementById("recordDownloadBtn");
const recordingMeta = document.getElementById("recordingMeta");
const listenBtn = document.getElementById("listenBtn");
const targetLine = document.getElementById("targetLine");
const spokenLine = document.getElementById("spokenLine");
const scoreLabel = document.getElementById("score");
const browserNote = document.getElementById("browserNote");
const companyPicker = document.getElementById("companyPicker");
const questionPicker = document.getElementById("questionPicker");
const questionDe = document.getElementById("questionDe");
const answerDe = document.getElementById("answerDe");
const answerEn = document.getElementById("answerEn");
const playCompanyAnswerBtn = document.getElementById("playCompanyAnswerBtn");
const copyCompanyAnswerBtn = document.getElementById("copyCompanyAnswerBtn");
const experienceRolePicker = document.getElementById("experienceRolePicker");
const experienceLinePicker = document.getElementById("experienceLinePicker");
const expRoleMeta = document.getElementById("expRoleMeta");
const expLineDe = document.getElementById("expLineDe");
const expLineEn = document.getElementById("expLineEn");
const playExperienceLineBtn = document.getElementById("playExperienceLineBtn");
const playExperienceRoleBtn = document.getElementById("playExperienceRoleBtn");
const copyExperienceRoleBtn = document.getElementById("copyExperienceRoleBtn");
const introHintBtn = document.getElementById("introHintBtn");
const introHintPanel = document.getElementById("introHintPanel");
const introHintContent = document.getElementById("introHintContent");
const introHintMeta = document.getElementById("introHintMeta");
const companyHintBtn = document.getElementById("companyHintBtn");
const companyHintPanel = document.getElementById("companyHintPanel");
const companyHintContent = document.getElementById("companyHintContent");
const companyHintMeta = document.getElementById("companyHintMeta");
const experienceHintBtn = document.getElementById("experienceHintBtn");
const experienceHintPanel = document.getElementById("experienceHintPanel");
const experienceHintContent = document.getElementById("experienceHintContent");
const experienceHintMeta = document.getElementById("experienceHintMeta");
const shortIntroNode = document.getElementById("shortIntro");
const playShortBtn = document.getElementById("playShortBtn");

const wordMeaningHints = {
  ich: "I",
  guten: "good (inflected form, as in greeting)",
  gut: "good",
  tag: "day; in greeting: hello/good day",
  vielen: "many (inflected form)",
  viel: "much / many",
  dank: "thanks / gratitude",
  mein: "my",
  meine: "my",
  meinen: "my (accusative/masculine or verb form in other contexts)",
  meiner: "my (genitive/dative form)",
  meinem: "my (dative form)",
  einen: "a (masculine accusative)",
  eine: "a (feminine)",
  ein: "a / one",
  der: "the (masculine article)",
  das: "the (neuter article)",
  den: "the (accusative masculine / dative plural)",
  dem: "the (dative masculine/neuter)",
  des: "the (genitive)",
  mit: "with (takes dative case)",
  fur: "for",
  zu: "to",
  vom: "from the (contraction of 'von dem')",
  im: "in the (contraction of 'in dem')",
  am: "at the (contraction of 'an dem')",
  zur: "to the (contraction of 'zu der')",
  die: "the (feminine singular / plural article)",
  gelegenheit: "opportunity",
  zum: "for/to the (contraction of 'zu dem')",
  gesprach: "conversation / interview",
  gespraech: "conversation / interview",
  bei: "at/with",
  von: "from / of",
  auf: "on / onto",
  aus: "from / out of",
  nach: "after / to",
  vor: "before / in front of",
  uber: "over / about",
  unter: "under",
  ohne: "without",
  als: "as / than",
  in: "in",
  und: "and",
  oder: "or",
  auch: "also",
  sehr: "very",
  mehr: "more",
  weniger: "less",
  nur: "only",
  nicht: "not",
  noch: "still / yet",
  jetzt: "now",
  dann: "then",
  damit: "so that / with that",
  diese: "this / these",
  dieser: "this (masculine)",
  dieses: "this (neuter)",
  alle: "all",
  alles: "everything",
  kein: "no / not a",
  keine: "no / not any",
  habe: "have",
  habeich: "I have",
  arbeite: "I work",
  arbeiteich: "I work",
  bin: "am",
  ist: "is",
  sind: "are",
  mochte: "would like",
  kann: "can",
  konnen: "can",
  nutze: "I use",
  kenne: "I know",
  unterstutze: "I support",
  integriere: "I integrate",
  release: "release",
  build: "build",
  qualitaet: "quality",
  stabilitat: "stability",
  prozesse: "processes",
  team: "team",
  teams: "teams",
  fragen: "questions",
  erfahrung: "experience",
  releasezeit: "release time",
  plattformen: "platforms",
  produktvarianten: "product variants",
  schnell: "fast",
  sicher: "secure/safe",
  stabil: "stable",
  plattform: "platform"
};

const verbMeaningHints = {
  sein: "to be",
  haben: "to have",
  arbeiten: "to work",
  kommen: "to come",
  nutzen: "to use",
  kennen: "to know / be familiar with",
  integrieren: "to integrate",
  liefern: "to deliver",
  analysieren: "to analyze",
  finden: "to find",
  unterstutzen: "to support",
  kommunizieren: "to communicate",
  antworten: "to answer",
  mochten: "would like",
  konnen: "can / be able to",
  beitragen: "to contribute",
  machen: "to make / do",
  validieren: "to validate",
  stabilisieren: "to stabilize",
  bringen: "to bring",
  setzen: "to place / apply",
  bleiben: "to remain / stay",
  gefahrden: "to endanger",
  losen: "to solve",
  fuhren: "to lead / conduct",
  schaffen: "to create / achieve",
  automatisieren: "to automate",
  priorisieren: "to prioritize",
  verbinden: "to connect / combine",
  einbringen: "to contribute / bring in",
  stellen: "to provide / ensure",
  senken: "to reduce",
  definieren: "to define",
  testen: "to test",
  lassen: "to let / allow",
  planen: "to plan",
  beschreiben: "to describe",
  halten: "to keep / hold",
  behandeln: "to treat / handle",
  verbessern: "to improve",
  lernen: "to learn",
  fokussieren: "to focus",
  treffen: "to make / meet",
  kombinieren: "to combine",
  erhohen: "to increase",
  reduzieren: "to reduce",
  entwickeln: "to develop",
  erstellen: "to create",
  pflegen: "to maintain",
  umsetzen: "to implement",
  aufbauen: "to build / set up",
  koordinieren: "to coordinate",
  prufen: "to check / verify",
  absichern: "to secure",
  durchfuhren: "to carry out",
  managen: "to manage",
  erweitern: "to expand",
  verhindern: "to prevent",
  bedeuten: "to mean",
  zeigen: "to show",
  motivieren: "to motivate",
  treiben: "to drive / push",
  starten: "to start",
  etablieren: "to establish",
  sinken: "to fall / decrease",
  sorgen: "to ensure / care",
  entscheiden: "to decide",
  verkurzen: "to shorten",
  reduzieren: "to reduce",
  steigern: "to increase",
  arbeitenlassen: "to let work"
};

const verbSimilarWords = {
  sein: ["sich befinden", "existieren", "vorliegen"],
  haben: ["besitzen", "verfugen uber", "mitbringen"],
  arbeiten: ["tatig sein", "wirken", "mitarbeiten"],
  kommen: ["stammen", "ankommen", "hinkommen"],
  nutzen: ["verwenden", "einsetzen", "gebrauchen"],
  kennen: ["vertraut sein mit", "wissen", "beherrschen"],
  integrieren: ["einbinden", "zusammenfuhren", "verbinden"],
  liefern: ["bereitstellen", "ausliefern", "abgeben"],
  analysieren: ["untersuchen", "auswerten", "bewerten"],
  finden: ["entdecken", "ermitteln", "lokalisieren"],
  unterstutzen: ["helfen", "fordern", "begleiten"],
  kommunizieren: ["besprechen", "vermitteln", "abstimmen"],
  antworten: ["reagieren", "erwidern", "beantworten"],
  mochten: ["gern wollen", "beabsichtigen", "anstreben"],
  konnen: ["imstande sein", "beherrschen", "vermogen"],
  beitragen: ["helfen", "unterstutzen", "mitwirken"],
  machen: ["tun", "erstellen", "realisieren"],
  validieren: ["prufen", "bestatigen", "verifizieren"],
  stabilisieren: ["festigen", "beruhigen", "absichern"],
  bringen: ["liefern", "einbringen", "mitbringen"],
  setzen: ["anwenden", "platzieren", "einsetzen"],
  bleiben: ["verharren", "fortbestehen", "anhalten"],
  gefahrden: ["riskieren", "bedrohen", "beeintrachtigen"],
  losen: ["beheben", "klaren", "auflosen"],
  fuhren: ["leiten", "steuern", "durchfuhren"],
  schaffen: ["erreichen", "bewerkstelligen", "erzielen"],
  automatisieren: ["vereinfachen", "standardisieren", "skripten"],
  priorisieren: ["gewichten", "ordnen", "einstufen"],
  verbinden: ["kombinieren", "verknupfen", "zusammenbringen"],
  einbringen: ["beisteuern", "mitbringen", "beitragen"],
  stellen: ["platzieren", "sichern", "bereitstellen"],
  senken: ["reduzieren", "verringern", "minimieren"],
  definieren: ["festlegen", "bestimmen", "beschreiben"],
  testen: ["prufen", "validieren", "ausprobieren"],
  lassen: ["ermoglichen", "zulassen", "bewirken"],
  planen: ["vorbereiten", "organisieren", "konzipieren"],
  beschreiben: ["schildern", "erklaren", "darstellen"],
  halten: ["bewahren", "einhalten", "sichern"],
  behandeln: ["bearbeiten", "adressieren", "handhaben"],
  verbessern: ["optimieren", "steigern", "verfeinern"],
  lernen: ["aufnehmen", "verstehen", "sich aneignen"],
  fokussieren: ["konzentrieren", "ausrichten", "betonen"],
  treffen: ["fassen", "entscheiden", "begegnen"],
  kombinieren: ["verbinden", "zusammenfuhren", "mischen"],
  erhohen: ["steigern", "anheben", "verbessern"],
  reduzieren: ["senken", "verringern", "abbauen"],
  entwickeln: ["aufbauen", "gestalten", "erarbeiten"],
  erstellen: ["anlegen", "erzeugen", "ausarbeiten"],
  pflegen: ["warten", "betreuen", "aktualisieren"],
  umsetzen: ["implementieren", "realisieren", "ausfuhren"],
  aufbauen: ["errichten", "einrichten", "entwickeln"],
  koordinieren: ["abstimmen", "steuern", "organisieren"],
  prufen: ["testen", "kontrollieren", "bewerten"],
  absichern: ["schutzen", "stabilisieren", "verifizieren"],
  durchfuhren: ["ausfuhren", "umsetzen", "realisieren"],
  managen: ["steuern", "leiten", "verwalten"],
  erweitern: ["ausbauen", "erganzen", "vertiefen"],
  verhindern: ["vermeiden", "unterbinden", "stoppen"],
  bedeuten: ["heiBen", "meinen", "darstellen"],
  zeigen: ["darstellen", "belegen", "verdeutlichen"],
  motivieren: ["anspornen", "begeistern", "antreiben"],
  treiben: ["antreiben", "bewegen", "fordern"],
  starten: ["beginnen", "anfangen", "einleiten"],
  etablieren: ["einfuhren", "verankern", "aufbauen"],
  sinken: ["fallen", "abnehmen", "zuruckgehen"],
  sorgen: ["gewahrleisten", "sichern", "kummern"],
  entscheiden: ["wahlen", "bestimmen", "festlegen"],
  verkurzen: ["abkurzen", "reduzieren", "straffen"]
};

const verbConjugations = {
  sein: { ich: "bin", du: "bist", erSieEs: "ist", wir: "sind", ihr: "seid", sieSie: "sind" },
  haben: { ich: "habe", du: "hast", erSieEs: "hat", wir: "haben", ihr: "habt", sieSie: "haben" },
  arbeiten: { ich: "arbeite", du: "arbeitest", erSieEs: "arbeitet", wir: "arbeiten", ihr: "arbeitet", sieSie: "arbeiten" },
  kommen: { ich: "komme", du: "kommst", erSieEs: "kommt", wir: "kommen", ihr: "kommt", sieSie: "kommen" },
  nutzen: { ich: "nutze", du: "nutzt", erSieEs: "nutzt", wir: "nutzen", ihr: "nutzt", sieSie: "nutzen" },
  kennen: { ich: "kenne", du: "kennst", erSieEs: "kennt", wir: "kennen", ihr: "kennt", sieSie: "kennen" },
  integrieren: { ich: "integriere", du: "integrierst", erSieEs: "integriert", wir: "integrieren", ihr: "integriert", sieSie: "integrieren" },
  liefern: { ich: "liefere", du: "lieferst", erSieEs: "liefert", wir: "liefern", ihr: "liefert", sieSie: "liefern" },
  analysieren: { ich: "analysiere", du: "analysierst", erSieEs: "analysiert", wir: "analysieren", ihr: "analysiert", sieSie: "analysieren" },
  finden: { ich: "finde", du: "findest", erSieEs: "findet", wir: "finden", ihr: "findet", sieSie: "finden" },
  unterstutzen: { ich: "unterstutze", du: "unterstutzt", erSieEs: "unterstutzt", wir: "unterstutzen", ihr: "unterstutzt", sieSie: "unterstutzen" },
  kommunizieren: { ich: "kommuniziere", du: "kommunizierst", erSieEs: "kommuniziert", wir: "kommunizieren", ihr: "kommuniziert", sieSie: "kommunizieren" },
  antworten: { ich: "antworte", du: "antwortest", erSieEs: "antwortet", wir: "antworten", ihr: "antwortet", sieSie: "antworten" },
  mochten: { ich: "mochte", du: "mochtest", erSieEs: "mochte", wir: "mochten", ihr: "mochtet", sieSie: "mochten" },
  konnen: { ich: "kann", du: "kannst", erSieEs: "kann", wir: "konnen", ihr: "konnt", sieSie: "konnen" },
  beitragen: { ich: "trage bei", du: "tragst bei", erSieEs: "tragt bei", wir: "tragen bei", ihr: "tragt bei", sieSie: "tragen bei" },
  machen: { ich: "mache", du: "machst", erSieEs: "macht", wir: "machen", ihr: "macht", sieSie: "machen" },
  validieren: { ich: "validiere", du: "validierst", erSieEs: "validiert", wir: "validieren", ihr: "validiert", sieSie: "validieren" },
  stabilisieren: { ich: "stabilisiere", du: "stabilisierst", erSieEs: "stabilisiert", wir: "stabilisieren", ihr: "stabilisiert", sieSie: "stabilisieren" },
  bringen: { ich: "bringe", du: "bringst", erSieEs: "bringt", wir: "bringen", ihr: "bringt", sieSie: "bringen" },
  setzen: { ich: "setze", du: "setzt", erSieEs: "setzt", wir: "setzen", ihr: "setzt", sieSie: "setzen" },
  bleiben: { ich: "bleibe", du: "bleibst", erSieEs: "bleibt", wir: "bleiben", ihr: "bleibt", sieSie: "bleiben" },
  gefahrden: { ich: "gefahrde", du: "gefahrdest", erSieEs: "gefahrdet", wir: "gefahrden", ihr: "gefahrdet", sieSie: "gefahrden" },
  losen: { ich: "loese", du: "loest", erSieEs: "loest", wir: "losen", ihr: "loest", sieSie: "losen" },
  fuhren: { ich: "fuhre", du: "fuhrst", erSieEs: "fuhrt", wir: "fuhren", ihr: "fuhrt", sieSie: "fuhren" },
  schaffen: { ich: "schaffe", du: "schaffst", erSieEs: "schafft", wir: "schaffen", ihr: "schafft", sieSie: "schaffen" },
  automatisieren: { ich: "automatisiere", du: "automatisierst", erSieEs: "automatisiert", wir: "automatisieren", ihr: "automatisiert", sieSie: "automatisieren" },
  priorisieren: { ich: "priorisiere", du: "priorisierst", erSieEs: "priorisiert", wir: "priorisieren", ihr: "priorisiert", sieSie: "priorisieren" },
  verbinden: { ich: "verbinde", du: "verbindest", erSieEs: "verbindet", wir: "verbinden", ihr: "verbindet", sieSie: "verbinden" },
  einbringen: { ich: "bringe ein", du: "bringst ein", erSieEs: "bringt ein", wir: "bringen ein", ihr: "bringt ein", sieSie: "bringen ein" },
  stellen: { ich: "stelle", du: "stellst", erSieEs: "stellt", wir: "stellen", ihr: "stellt", sieSie: "stellen" },
  senken: { ich: "senke", du: "senkst", erSieEs: "senkt", wir: "senken", ihr: "senkt", sieSie: "senken" },
  definieren: { ich: "definiere", du: "definierst", erSieEs: "definiert", wir: "definieren", ihr: "definiert", sieSie: "definieren" },
  testen: { ich: "teste", du: "testest", erSieEs: "testet", wir: "testen", ihr: "testet", sieSie: "testen" },
  lassen: { ich: "lasse", du: "lasst", erSieEs: "lasst", wir: "lassen", ihr: "lasst", sieSie: "lassen" },
  planen: { ich: "plane", du: "planst", erSieEs: "plant", wir: "planen", ihr: "plant", sieSie: "planen" },
  beschreiben: { ich: "beschreibe", du: "beschreibst", erSieEs: "beschreibt", wir: "beschreiben", ihr: "beschreibt", sieSie: "beschreiben" },
  halten: { ich: "halte", du: "haeltst", erSieEs: "haelt", wir: "halten", ihr: "haltet", sieSie: "halten" },
  behandeln: { ich: "behandle", du: "behandelst", erSieEs: "behandelt", wir: "behandeln", ihr: "behandelt", sieSie: "behandeln" },
  verbessern: { ich: "verbessere", du: "verbesserst", erSieEs: "verbessert", wir: "verbessern", ihr: "verbessert", sieSie: "verbessern" },
  lernen: { ich: "lerne", du: "lernst", erSieEs: "lernt", wir: "lernen", ihr: "lernt", sieSie: "lernen" },
  fokussieren: { ich: "fokussiere", du: "fokussierst", erSieEs: "fokussiert", wir: "fokussieren", ihr: "fokussiert", sieSie: "fokussieren" },
  treffen: { ich: "treffe", du: "triffst", erSieEs: "trifft", wir: "treffen", ihr: "trefft", sieSie: "treffen" },
  kombinieren: { ich: "kombiniere", du: "kombinierst", erSieEs: "kombiniert", wir: "kombinieren", ihr: "kombiniert", sieSie: "kombinieren" },
  erhohen: { ich: "erhohe", du: "erhohst", erSieEs: "erhoht", wir: "erhohen", ihr: "erhoht", sieSie: "erhohen" },
  reduzieren: { ich: "reduziere", du: "reduzierst", erSieEs: "reduziert", wir: "reduzieren", ihr: "reduziert", sieSie: "reduzieren" },
  entwickeln: { ich: "entwickle", du: "entwickelst", erSieEs: "entwickelt", wir: "entwickeln", ihr: "entwickelt", sieSie: "entwickeln" },
  erstellen: { ich: "erstelle", du: "erstellst", erSieEs: "erstellt", wir: "erstellen", ihr: "erstellt", sieSie: "erstellen" },
  pflegen: { ich: "pflege", du: "pflegst", erSieEs: "pflegt", wir: "pflegen", ihr: "pflegt", sieSie: "pflegen" },
  umsetzen: { ich: "setze um", du: "setzt um", erSieEs: "setzt um", wir: "setzen um", ihr: "setzt um", sieSie: "setzen um" },
  aufbauen: { ich: "baue auf", du: "baust auf", erSieEs: "baut auf", wir: "bauen auf", ihr: "baut auf", sieSie: "bauen auf" },
  koordinieren: { ich: "koordiniere", du: "koordinierst", erSieEs: "koordiniert", wir: "koordinieren", ihr: "koordiniert", sieSie: "koordinieren" },
  prufen: { ich: "prufe", du: "prufst", erSieEs: "pruft", wir: "prufen", ihr: "pruft", sieSie: "prufen" },
  absichern: { ich: "sichere ab", du: "sicherst ab", erSieEs: "sichert ab", wir: "sichern ab", ihr: "sichert ab", sieSie: "sichern ab" },
  durchfuhren: { ich: "fuhre durch", du: "fuhrst durch", erSieEs: "fuhrt durch", wir: "fuhren durch", ihr: "fuhrt durch", sieSie: "fuhren durch" },
  managen: { ich: "manage", du: "managst", erSieEs: "managt", wir: "managen", ihr: "managt", sieSie: "managen" },
  erweitern: { ich: "erweitere", du: "erweiterst", erSieEs: "erweitert", wir: "erweitern", ihr: "erweitert", sieSie: "erweitern" },
  verhindern: { ich: "verhindere", du: "verhinderst", erSieEs: "verhindert", wir: "verhindern", ihr: "verhindert", sieSie: "verhindern" },
  bedeuten: { ich: "bedeute", du: "bedeutest", erSieEs: "bedeutet", wir: "bedeuten", ihr: "bedeutet", sieSie: "bedeuten" },
  zeigen: { ich: "zeige", du: "zeigst", erSieEs: "zeigt", wir: "zeigen", ihr: "zeigt", sieSie: "zeigen" },
  motivieren: { ich: "motiviere", du: "motivierst", erSieEs: "motiviert", wir: "motivieren", ihr: "motiviert", sieSie: "motivieren" },
  treiben: { ich: "treibe", du: "treibst", erSieEs: "treibt", wir: "treiben", ihr: "treibt", sieSie: "treiben" },
  starten: { ich: "starte", du: "startest", erSieEs: "startet", wir: "starten", ihr: "startet", sieSie: "starten" },
  etablieren: { ich: "etabliere", du: "etablierst", erSieEs: "etabliert", wir: "etablieren", ihr: "etabliert", sieSie: "etablieren" },
  sinken: { ich: "sinke", du: "sinkst", erSieEs: "sinkt", wir: "sinken", ihr: "sinkt", sieSie: "sinken" },
  sorgen: { ich: "sorge", du: "sorgst", erSieEs: "sorgt", wir: "sorgen", ihr: "sorgt", sieSie: "sorgen" },
  entscheiden: { ich: "entscheide", du: "entscheidest", erSieEs: "entscheidet", wir: "entscheiden", ihr: "entscheidet", sieSie: "entscheiden" },
  verkurzen: { ich: "verkurze", du: "verkurzt", erSieEs: "verkurzt", wir: "verkurzen", ihr: "verkurzt", sieSie: "verkurzen" }
};

const verbFormsIndex = Object.entries(verbConjugations).reduce((index, [lemma, forms]) => {
  index[lemma] = lemma;
  Object.values(forms).forEach((form) => {
    index[normalizeText(form)] = lemma;
  });
  return index;
}, {});

let voices = [];
let speakingIndex = -1;
let isPaused = false;
let speechRecognition = null;
let playSession = 0;
let queuedAction = null;
let mediaRecorder = null;
let recorderChunks = [];
let recorderStream = null;
let recorderStopTimer = null;
let recordingStartTime = 0;
let helperPauseTimer = null;
let recognitionActive = false;
let introHintIndex = 0;

const commonFunctionWords = new Set([
  "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer",
  "und", "oder", "aber", "auch", "nicht", "nur", "noch", "schon", "sehr", "mehr", "weniger",
  "zu", "zum", "zur", "im", "am", "vom", "von", "in", "an", "auf", "aus", "bei", "nach", "vor", "uber", "unter",
  "als", "mit", "fur", "durch", "ohne", "ich", "du", "er", "sie", "es", "wir", "ihr", "man", "mich", "mir",
  "mein", "meine", "meinen", "meinem", "meiner", "kein", "keine", "diese", "dieser", "dieses", "alle", "alles"
]);

function simplifyGermanKey(token) {
  return String(token || "")
    .replace(/ae/g, "a")
    .replace(/oe/g, "o")
    .replace(/ue/g, "u")
    .replace(/ss/g, "s");
}

function lookupWithVariants(map, key) {
  if (!key) return null;
  if (Object.prototype.hasOwnProperty.call(map, key)) return map[key];
  const simplified = simplifyGermanKey(key);
  if (simplified !== key && Object.prototype.hasOwnProperty.call(map, simplified)) return map[simplified];
  return null;
}

function lookupVerbLemma(form) {
  if (!form) return null;
  return verbFormsIndex[form] || verbFormsIndex[simplifyGermanKey(form)] || null;
}

function makeSentenceContextHint(englishMeaning) {
  const text = String(englishMeaning || "").replace(/\s+/g, " ").trim();
  if (!text) return "Resume-context term; see sentence meaning above.";
  return `Context in this sentence (EN): ${text}`;
}

function addContextTerms(index, germanText, englishMeaning) {
  const contextHint = makeSentenceContextHint(englishMeaning);
  const words = sentenceWords(germanText);
  words.forEach(({ normalized }) => {
    if (!normalized || normalized.length <= 2 || commonFunctionWords.has(normalized)) return;
    if (!index[normalized]) index[normalized] = contextHint;
  });
}

function buildResumeContextIndex() {
  const index = {};

  introLines.forEach((line) => addContextTerms(index, line.de, line.en));

  Object.values(companyAnswers).forEach((entries) => {
    entries.forEach((entry) => {
      addContextTerms(index, entry.questionDe, entry.questionDe);
      addContextTerms(index, entry.answerDe, entry.answerEn);
    });
  });

  experienceChapters.forEach((chapter) => {
    chapter.lines.forEach((line) => addContextTerms(index, line.de, line.en));
  });

  addContextTerms(index, shortIntro, "Short intro summary sentence.");

  return index;
}

const resumeContextIndex = buildResumeContextIndex();

function inferVerbLemma(token) {
  if (!token || commonFunctionWords.has(token)) return null;

  const normalized = token.replace(/[^a-z0-9]/g, "");
  if (!normalized || normalized.length < 3) return null;

  const direct = lookupVerbLemma(normalized);
  if (direct) return direct;

  const candidates = [normalized];
  if (normalized.endsWith("e")) {
    candidates.push(`${normalized}n`);
    candidates.push(`${normalized}en`);
  }
  if (normalized.endsWith("st")) candidates.push(`${normalized.slice(0, -2)}en`);
  if (normalized.endsWith("t")) candidates.push(`${normalized.slice(0, -1)}en`);

  const uniqueCandidates = [...new Set(candidates.map((entry) => simplifyGermanKey(entry)))];
  return uniqueCandidates.find((candidate) => Boolean(lookupWithVariants(verbMeaningHints, candidate) || verbConjugations[candidate])) || null;
}

function inferFallbackVerbCandidate(tokens) {
  const candidates = tokens
    .filter((token) => token && token.length >= 4)
    .filter((token) => !commonFunctionWords.has(token))
    // Avoid terms that are already mapped as nouns/adjectives/greeting words.
    .filter((token) => !lookupWithVariants(wordMeaningHints, token))
    .filter((token) => /(st|t|en|e)$/.test(token));

  if (!candidates.length) return null;

  candidates.sort((a, b) => {
    const rank = (value) => {
      if (value.endsWith("st")) return 0;
      if (value.endsWith("t")) return 1;
      if (value.endsWith("en")) return 2;
      return 3;
    };
    return rank(a) - rank(b);
  });

  const token = candidates[0];
  let lemma = token;
  if (token.endsWith("st")) lemma = `${token.slice(0, -2)}en`;
  else if (token.endsWith("t")) lemma = `${token.slice(0, -1)}en`;
  else if (token.endsWith("e")) lemma = `${token}n`;

  return { token, lemma };
}

function inferRegularConjugation(lemma) {
  if (!lemma || !/(en|ern|eln)$/.test(lemma)) return null;
  if (verbConjugations[lemma]) return verbConjugations[lemma];

  const irregular = new Set(["sein", "haben", "werden", "koennen", "konnen", "moegen", "mochten", "wissen", "nehmen", "geben", "sprechen", "sehen", "fahren"]);
  if (irregular.has(lemma)) return null;

  const stem = lemma.replace(/(en|ern|eln)$/, "");
  if (!stem) return null;

  const stemEndsWithDT = /[dt]$/.test(stem);
  const stemEndsWithSibilant = /[szx]$/.test(stem);

  return {
    ich: `${stem}e`,
    du: stemEndsWithDT ? `${stem}est` : (stemEndsWithSibilant ? `${stem}t` : `${stem}st`),
    erSieEs: stemEndsWithDT ? `${stem}et` : `${stem}t`,
    wir: lemma,
    ihr: stemEndsWithDT ? `${stem}et` : `${stem}t`,
    sieSie: lemma
  };
}

function isGermanVoice(voice) {
  const voiceName = String((voice && voice.name) || "");
  const voiceLang = String((voice && voice.lang) || "").toLowerCase();
  return voiceLang.startsWith("de") || /german|deutsch/i.test(voiceName);
}

function isLikelyMaleVoice(voice) {
  const voiceName = String((voice && voice.name) || "");
  return /(male|mann|hans|thomas|daniel|markus|stefan|matthias|christian|oliver|viktor|wolfgang)/i.test(voiceName);
}

function isLikelyFemaleVoice(voice) {
  const voiceName = String((voice && voice.name) || "");
  return /(female|frau|anna|petra|sandra|sarah|julia|maria|clara|eva|katrin|sabine)/i.test(voiceName);
}

function helperModeEnabled() {
  return Boolean(helperModeToggle && helperModeToggle.checked);
}

function getHelperPauseMs() {
  if (!helperPauseRange) return 700;
  return Number.parseInt(helperPauseRange.value, 10);
}

function renderScript() {
  if (!scriptList) return;

  introLines.forEach((line, index) => {
    const item = document.createElement("li");
    item.className = "script-item";
    item.id = `line-${index}`;
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `Select intro line ${index + 1} for hints`);

    const row = document.createElement("div");
    row.className = "script-row";

    const textWrap = document.createElement("div");
    const german = document.createElement("div");
    german.className = "script-german";
    german.textContent = line.de;

    const english = document.createElement("div");
    english.className = "script-english";
    english.textContent = line.en;

    const inlinePlay = document.createElement("button");
    inlinePlay.className = "inline-play";
    inlinePlay.textContent = "Play";
    inlinePlay.addEventListener("click", () => {
      stopSpeech();
      speakLine(index);
    });

    textWrap.appendChild(german);
    textWrap.appendChild(english);
    row.appendChild(textWrap);
    row.appendChild(inlinePlay);
    item.appendChild(row);
    item.addEventListener("click", () => {
      updateIntroHints(index);
      playbackStatus.textContent = `Selected line ${index + 1} for learner hints.`;
    });
    item.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      updateIntroHints(index);
      playbackStatus.textContent = `Selected line ${index + 1} for learner hints.`;
    });
    scriptList.appendChild(item);

    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `Line ${index + 1}`;
    if (linePicker) linePicker.appendChild(option);
  });
}

function getSpeechRate() {
  if (!speedRange) return helperModeEnabled() ? 0.82 : 0.95;
  if (helperModeEnabled()) {
    return Math.min(0.82, Number.parseFloat(speedRange.value));
  }
  return Number.parseFloat(speedRange.value);
}

function updateActiveLine(index) {
  document.querySelectorAll(".script-item").forEach((node) => node.classList.remove("active"));
  if (index >= 0) {
    const active = document.getElementById(`line-${index}`);
    if (active) {
      active.classList.add("active");
      active.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function pickGermanVoice() {
  const pool = voices.filter((voice) => isGermanVoice(voice));

  if (!pool.length) return null;

  let best = null;
  let bestScore = -1e9;
  pool.forEach((voice) => {
    let score = 0;

    if (voice.default) score += 3;
    if (String(voice.lang || "").toLowerCase() === "de-de") score += 5;
    if (isLikelyMaleVoice(voice)) score += 12;

    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  });

  return best || null;
}

function pickRoleplayVoices() {
  const pool = voices.filter((voice) => isGermanVoice(voice));
  const candidateVoice = pickGermanVoice();

  if (!pool.length) {
    return { interviewer: null, candidate: null };
  }

  const interviewerPool = pool.filter((voice) => !candidateVoice || voice.name !== candidateVoice.name);
  const interviewerVoice = interviewerPool.find((voice) => isLikelyFemaleVoice(voice))
    || interviewerPool[0]
    || pool.find((voice) => isLikelyFemaleVoice(voice))
    || pool[0]
    || candidateVoice;

  return {
    interviewer: interviewerVoice || candidateVoice,
    candidate: candidateVoice || interviewerVoice
  };
}

function speakText(text, onEnd, options = {}) {
  if (!window.speechSynthesis) {
    playbackStatus.textContent = "Speech synthesis is not supported in this browser.";
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = Number.isFinite(options.rate) ? options.rate : getSpeechRate();
  const voice = options.voice || pickGermanVoice();
  if (!voice) {
    playbackStatus.textContent = "No German voice found on this browser/OS. Install a German voice pack (de-DE) and reload.";
    playSession += 1;
    isPaused = false;
    updateActiveLine(-1);
    return;
  }
  utterance.voice = voice;
  utterance.onend = onEnd;
  utterance.onerror = onEnd;
  window.speechSynthesis.speak(utterance);
}

function splitForPronunciationPractice(text) {
  const sentences = text
    .split(/(?<=[.!?;,])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  const chunks = [];
  sentences.forEach((sentence) => {
    const words = sentence.split(/\s+/).filter(Boolean);
    if (words.length <= 5) {
      chunks.push(sentence);
      return;
    }

    for (let i = 0; i < words.length; i += 5) {
      chunks.push(words.slice(i, i + 5).join(" "));
    }
  });

  return chunks.length ? chunks : [text];
}

function speakWithCurrentMode(text, sessionId, onEnd) {
  if (sessionId !== playSession) {
    return;
  }

  if (!helperModeEnabled()) {
    speakText(text, () => {
      if (sessionId !== playSession) return;
      onEnd();
    });
    return;
  }

  const chunks = splitForPronunciationPractice(text);
  const pauseMs = getHelperPauseMs();

  const speakChunk = (index) => {
    if (sessionId !== playSession) {
      return;
    }
    if (index >= chunks.length) {
      onEnd();
      return;
    }

    speakText(chunks[index], () => {
      if (sessionId !== playSession) return;
      queuedAction = () => speakChunk(index + 1);
      helperPauseTimer = window.setTimeout(() => {
        const nextAction = queuedAction;
        queuedAction = null;
        if (nextAction && !isPaused) nextAction();
      }, pauseMs);
    });
  };

  speakChunk(0);
}

function speakWithVoiceCurrentMode(text, sessionId, voice, onEnd) {
  if (sessionId !== playSession) {
    return;
  }

  const voiceRate = Math.max(0.55, Math.min(1.0, getSpeechRate()));

  if (!helperModeEnabled()) {
    speakText(text, () => {
      if (sessionId !== playSession) return;
      onEnd();
    }, { voice, rate: voiceRate });
    return;
  }

  const chunks = splitForPronunciationPractice(text);
  const pauseMs = getHelperPauseMs();

  const speakChunk = (index) => {
    if (sessionId !== playSession) return;
    if (index >= chunks.length) {
      onEnd();
      return;
    }

    speakText(chunks[index], () => {
      if (sessionId !== playSession) return;
      queuedAction = () => speakChunk(index + 1);
      helperPauseTimer = window.setTimeout(() => {
        const nextAction = queuedAction;
        queuedAction = null;
        if (nextAction && !isPaused) nextAction();
      }, pauseMs);
    }, { voice, rate: voiceRate });
  };

  speakChunk(0);
}

function playCompanyRoleplay(entry, sessionId, onEnd) {
  if (!entry || sessionId !== playSession) return;

  const roleplayVoices = pickRoleplayVoices();
  const interviewerVoice = roleplayVoices.interviewer;
  const candidateVoice = roleplayVoices.candidate;
  const turnPauseMs = helperModeEnabled() ? Math.max(700, getHelperPauseMs() + 200) : 900;

  const pauseThen = (nextStep) => {
    queuedAction = nextStep;
    helperPauseTimer = window.setTimeout(() => {
      const action = queuedAction;
      queuedAction = null;
      if (action && !isPaused && sessionId === playSession) action();
    }, turnPauseMs);
  };

  playbackStatus.textContent = "Role-play: interviewer asks question...";
  speakWithVoiceCurrentMode(entry.questionDe, sessionId, interviewerVoice, () => {
    if (sessionId !== playSession) return;
    pauseThen(() => {
      if (sessionId !== playSession) return;
      playbackStatus.textContent = "Role-play: your answer...";
      speakWithVoiceCurrentMode(entry.answerDe, sessionId, candidateVoice, () => {
        if (sessionId !== playSession) return;
        playbackStatus.textContent = "Role-play complete.";
        if (onEnd) onEnd();
      });
    });
  });
}

function speakLine(index) {
  speakingIndex = index;
  updateIntroHints(index);
  updateActiveLine(index);
  playbackStatus.textContent = `Playing line ${index + 1}...`;
  const currentSession = playSession;
  speakWithCurrentMode(introLines[index].de, currentSession, () => {
    playbackStatus.textContent = "Ready.";
    updateActiveLine(-1);
  });
}

function playAllFrom(index, sessionId) {
  if (sessionId !== playSession) {
    return;
  }

  if (index >= introLines.length) {
    speakingIndex = -1;
    updateActiveLine(-1);
    playbackStatus.textContent = "Completed full intro.";
    return;
  }

  speakingIndex = index;
  introHintIndex = index;
  updateIntroHints(index);
  if (linePicker) linePicker.value = String(index);
  updateActiveLine(index);
  playbackStatus.textContent = `Playing line ${index + 1}/${introLines.length}...`;

  speakWithCurrentMode(introLines[index].de, sessionId, () => {
    if (isPaused || sessionId !== playSession) return;
    playAllFrom(index + 1, sessionId);
  });
}

function stopSpeech() {
  playSession += 1;
  isPaused = false;
  if (helperPauseTimer) {
    window.clearTimeout(helperPauseTimer);
    helperPauseTimer = null;
  }
  queuedAction = null;
  speakingIndex = -1;
  updateActiveLine(-1);
  window.speechSynthesis.cancel();
  if (pauseResumeBtn) pauseResumeBtn.textContent = "Pause";
  playbackStatus.textContent = "Stopped.";
}

function loadVoices() {
  voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];

  const hasGermanVoice = voices.some((voice) => isGermanVoice(voice));
  if (!hasGermanVoice) {
    playbackStatus.textContent = "No German voice found on this browser/OS.";
  }
}

function normalizeText(text) {
  const lowered = text.toLowerCase();
  const germanNormalized = lowered
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");

  return germanNormalized
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collapseSpelledLetters(text) {
  // Convert sequences like "m i t" into "mit" to improve German recognition matching.
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const compact = [];
  let letterRun = [];

  const flushRun = () => {
    if (letterRun.length >= 2) {
      compact.push(letterRun.join(""));
    } else if (letterRun.length === 1) {
      compact.push(letterRun[0]);
    }
    letterRun = [];
  };

  words.forEach((w) => {
    const cleaned = w.replace(/[^a-zA-ZäöüÄÖÜß]/g, "");
    if (cleaned.length === 1) {
      letterRun.push(cleaned);
      return;
    }
    flushRun();
    compact.push(w);
  });

  flushRun();
  return compact.join(" ");
}

function similarityScore(source, spoken) {
  const a = new Set(normalizeText(source).split(" ").filter(Boolean));
  const b = new Set(normalizeText(spoken).split(" ").filter(Boolean));

  if (!a.size || !b.size) return 0;

  let intersection = 0;
  a.forEach((token) => {
    if (b.has(token)) intersection += 1;
  });

  return Math.round((intersection / Math.max(a.size, b.size)) * 100);
}

function tokenizeGerman(text) {
  return normalizeText(String(text || "")).split(" ").filter(Boolean);
}

function sentenceWords(text) {
  const words = String(text || "").match(/[A-Za-zÄÖÜäöüß]+/g) || [];
  return words.map((word) => ({
    raw: word,
    normalized: normalizeText(word)
  }));
}

function resolveWordHint(rawWord, normalizedWord, englishMeaning) {
  if (!normalizedWord) return null;

  const directWordMeaning = lookupWithVariants(wordMeaningHints, normalizedWord);
  if (directWordMeaning) {
    return {
      meaning: directWordMeaning,
      reasonTag: "exact_lexicon_match",
      confidence: "high"
    };
  }

  const directVerbMeaning = lookupWithVariants(verbMeaningHints, normalizedWord);
  if (directVerbMeaning) {
    return {
      meaning: directVerbMeaning,
      reasonTag: "exact_lexicon_match",
      confidence: "high"
    };
  }

  const lemmaFromVerbForm = lookupVerbLemma(normalizedWord);
  const lemmaMeaning = lemmaFromVerbForm ? lookupWithVariants(verbMeaningHints, lemmaFromVerbForm) : null;
  if (lemmaFromVerbForm && lemmaMeaning) {
    return {
      meaning: `${lemmaMeaning} (verb form of ${lemmaFromVerbForm})`,
      reasonTag: "inferred_lemma",
      confidence: "medium"
    };
  }

  // Try inflection stripping for common German endings.
  const suffixes = ["ern", "eln", "en", "est", "er", "em", "es", "st", "e", "n", "s", "t"];
  for (const suffix of suffixes) {
    if (normalizedWord.length <= suffix.length + 2) continue;
    if (!normalizedWord.endsWith(suffix)) continue;
    const base = normalizedWord.slice(0, -suffix.length);
    const baseWordMeaning = lookupWithVariants(wordMeaningHints, base);
    if (baseWordMeaning) {
      return {
        meaning: `${baseWordMeaning} (base form: ${base})`,
        reasonTag: "normalized_variant_match",
        confidence: "medium"
      };
    }
    const baseVerbMeaning = lookupWithVariants(verbMeaningHints, base);
    if (baseVerbMeaning) {
      return {
        meaning: `${baseVerbMeaning} (base verb: ${base})`,
        reasonTag: "normalized_variant_match",
        confidence: "medium"
      };
    }
    const baseLemma = lookupVerbLemma(base);
    const baseLemmaMeaning = baseLemma ? lookupWithVariants(verbMeaningHints, baseLemma) : null;
    if (baseLemmaMeaning) {
      return {
        meaning: `${baseLemmaMeaning} (base verb: ${baseLemma})`,
        reasonTag: "inferred_lemma",
        confidence: "medium"
      };
    }
  }

  // Handle compounds/hyphen words by joining known parts.
  const parts = normalizeText(rawWord).split(/[-/]/).map((part) => part.trim()).filter(Boolean);
  if (parts.length > 1) {
    const partMeanings = parts.map((part) => lookupWithVariants(wordMeaningHints, part) || lookupWithVariants(verbMeaningHints, part)).filter(Boolean);
    if (partMeanings.length) {
      return {
        meaning: `Compound meaning: ${partMeanings.join(" + ")}`,
        reasonTag: "normalized_variant_match",
        confidence: "medium"
      };
    }
  }

  if (commonFunctionWords.has(normalizedWord) || normalizedWord.length <= 2) return null;
  if (resumeContextIndex[normalizedWord]) {
    return {
      meaning: resumeContextIndex[normalizedWord],
      reasonTag: "context_fallback",
      confidence: "medium"
    };
  }
  return {
    meaning: makeSentenceContextHint(englishMeaning),
    reasonTag: "context_fallback",
    confidence: "low"
  };
}

function resolveWordMeaning(rawWord, normalizedWord, englishMeaning) {
  const resolved = resolveWordHint(rawWord, normalizedWord, englishMeaning);
  return resolved ? resolved.meaning : null;
}

function extractFullSentenceCoverage(text, englishMeaning) {
  const words = sentenceWords(text);
  return words.map((word) => {
    const hint = resolveWordHint(word.raw, word.normalized, englishMeaning);
    if (!hint) return null;
    return {
      word: word.raw,
      normalized: word.normalized,
      meaning: hint.meaning
    };
  }).filter(Boolean);
}

function extractMeaningHints(tokens, englishMeaning) {
  const rows = [];
  const seen = new Set();
  tokens.forEach((token) => {
    const key = token.replace(/[^a-z0-9]/g, "");
    const hint = resolveWordHint(token, key, englishMeaning);
    if (!key || seen.has(key) || !hint) return;
    if (hint.reasonTag === "context_fallback") return;
    seen.add(key);
    rows.push({
      token,
      meaning: hint.meaning
    });
  });
  return rows;
}

function extractVerbHints(tokens) {
  const found = [];
  const seen = new Set();
  const normalizedSentence = tokens.join(" ");

  const addVerb = (token, lemma, reasonTag, confidence) => {
    if (!lemma || seen.has(lemma)) return;
    seen.add(lemma);
    found.push({
      token,
      lemma,
      meaning: lookupWithVariants(verbMeaningHints, lemma) || "Verb detected from sentence context.",
      similarWords: verbSimilarWords[lemma] || []
    });
  };

  tokens.forEach((token) => {
    const key = token.replace(/[^a-z0-9]/g, "");
    const lemma = inferVerbLemma(token) || inferVerbLemma(key);
    if (!lemma) return;
    const normalizedToken = token.replace(/[^a-z0-9]/g, "");
    const isDirectLemma = normalizedToken === lemma;
    addVerb(token, lemma, isDirectLemma ? "exact_lexicon_match" : "inferred_lemma", isDirectLemma ? "high" : "medium");
  });

  Object.entries(verbConjugations).forEach(([lemma, forms]) => {
    if (seen.has(lemma)) return;
    const allForms = [lemma, ...Object.values(forms).map((form) => normalizeText(form))];
    const matchedForm = allForms.find((form) => normalizedSentence.includes(form));
    if (matchedForm) addVerb(matchedForm, lemma, "normalized_variant_match", "medium");
  });

  if (!found.length) {
    const fallback = inferFallbackVerbCandidate(tokens);
    if (fallback) addVerb(fallback.token, fallback.lemma, "context_fallback", "low");
  }

  return found;
}

function buildGrammarHints(tokens) {
  const hints = [];
  if (tokens.includes("ich")) hints.push("Sentence uses first-person singular (ich-form). Keep verbs in ich conjugation.");
  if (tokens.includes("guten") && tokens.includes("tag") && tokens.includes("dank")) {
    hints.push("This is a polite greeting/thanks formula and can be grammatically complete without an explicit finite verb.");
  }
  if (tokens.includes("mit")) hints.push("mit takes dative case. Example: mit dem Team, mit der Plattform.");
  if (tokens.includes("fur")) hints.push("fur takes accusative case. Example: fur verschiedene Produktvarianten.");
  if (tokens.includes("und")) hints.push("und links equal elements, often joining tools, skills, or actions.");
  if (!hints.length) hints.push("Focus on word order: verb usually appears in position 2 in main statements.");
  return hints;
}

function renderVerbOverview(verbs) {
  if (!verbs.length) {
    return `
      <div class="hint-block">
        <h3>Verbs In This Sentence</h3>
        <p class="hint-inline">No explicit finite verb identified. This line appears to be a nominal phrase (common in greetings and titles).</p>
      </div>
    `;
  }

  return `
    <div class="hint-block">
      <h3>Verbs In This Sentence</h3>
      <ul class="hint-list">${verbs.map((verb) => `
        <li>
          <strong>${verb.token}</strong> → <strong>${verb.lemma}</strong>: ${verb.meaning}
          ${verb.similarWords.length ? `<div class="similar-words"><span class="similar-label">Similar:</span>${verb.similarWords.map((word) => `<span class="similar-chip">${word}</span>`).join("")}</div>` : ""}
        </li>
      `).join("")}</ul>
    </div>
  `;
}

function renderSentenceCoverage(coverageRows) {
  if (!coverageRows.length) {
    return `
      <div class="hint-block">
        <h3>Full Sentence Coverage</h3>
        <p class="hint-inline">Major words are already covered by sentence and verb hints.</p>
      </div>
    `;
  }
  return `
    <div class="hint-block">
      <h3>Full Sentence Coverage</h3>
      <ul class="hint-list">${coverageRows.map((row) => `<li><strong>${row.word}</strong>: ${row.meaning}</li>`).join("")}</ul>
    </div>
  `;
}

function dedupeCoverageRows(coverageRows, meaningRows) {
  if (!coverageRows.length) return coverageRows;
  const knownTokens = new Set((meaningRows || []).map((row) => normalizeText(row.token)).filter(Boolean));
  return coverageRows.filter((row) => !knownTokens.has(row.normalized));
}

function renderConjugationTables(verbs) {
  if (!verbs.length) return "";

  return verbs.map((verb) => {
    const explicitForms = verbConjugations[verb.lemma];
    const inferredForms = explicitForms ? null : inferRegularConjugation(verb.lemma);
    const forms = explicitForms || inferredForms;
    if (!forms) {
      return `
        <div class="hint-block">
          <h3>Conjugation: ${verb.lemma}</h3>
          <p class="hint-inline"><strong>Observed form:</strong> ${verb.token}</p>
          <p class="hint-inline">No reliable full conjugation table available for this verb form yet.</p>
        </div>
      `;
    }
    return `
      <div class="hint-block">
        <h3>Conjugation: ${verb.lemma}</h3>
        ${explicitForms ? "" : '<p class="hint-inline">Regular-pattern inference from lemma ending.</p>'}
        <table class="conj-table">
          <thead>
            <tr><th>Pronoun</th><th>Form</th></tr>
          </thead>
          <tbody>
            <tr><td>ich</td><td>${forms.ich}</td></tr>
            <tr><td>du</td><td>${forms.du}</td></tr>
            <tr><td>er/sie/es</td><td>${forms.erSieEs}</td></tr>
            <tr><td>wir</td><td>${forms.wir}</td></tr>
            <tr><td>ihr</td><td>${forms.ihr}</td></tr>
            <tr><td>sie/Sie</td><td>${forms.sieSie}</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }).join("");
}

function buildHintHtml(germanText, englishMeaning) {
  const tokens = tokenizeGerman(germanText);
  const meaningRows = extractMeaningHints(tokens, englishMeaning);
  const coverageRows = dedupeCoverageRows(
    extractFullSentenceCoverage(germanText, englishMeaning),
    meaningRows
  );
  const verbs = extractVerbHints(tokens);
  const grammarHints = buildGrammarHints(tokens);

  const meanings = meaningRows.length
    ? `<ul class="hint-list">${meaningRows.map((row) => `<li><strong>${row.token}</strong>: ${row.meaning}</li>`).join("")}</ul>`
    : `<p class="hint-inline">No glossary match found for this sentence yet.</p>`;

  return `
    <div class="hint-block">
      <h3>Sentence Meaning</h3>
      <p class="hint-inline"><strong>DE:</strong> ${germanText}</p>
      <p class="hint-inline"><strong>EN:</strong> ${englishMeaning || "Meaning not available."}</p>
    </div>
    <div class="hint-block">
      <h3>Grammar Support</h3>
      <ul class="hint-list">${grammarHints.map((hint) => `<li>${hint}</li>`).join("")}</ul>
    </div>
    <div class="hint-block">
      <h3>Word Meanings</h3>
      ${meanings}
    </div>
    ${renderSentenceCoverage(coverageRows)}
    ${renderVerbOverview(verbs)}
    ${renderConjugationTables(verbs)}
  `;
}

function focusHintPanel(panel) {
  if (!panel) return;
  panel.classList.remove("focused");
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    panel.classList.add("focused");
  }, 30);
  window.setTimeout(() => {
    panel.classList.remove("focused");
  }, 900);
}

function updateIntroHints(index) {
  if (!introHintContent) return;
  const safeIndex = Number.isInteger(index) && index >= 0 && index < introLines.length ? index : 0;
  introHintIndex = safeIndex;
  const line = introLines[safeIndex];
  if (introHintMeta) introHintMeta.textContent = `Line ${safeIndex + 1} of ${introLines.length}`;
  introHintContent.innerHTML = buildHintHtml(line.de, line.en);
}

function updateCompanyHints() {
  if (!companyHintContent) return;
  const entry = currentCompanyEntry();
  if (!entry) {
    companyHintContent.textContent = "No company answer available for hints.";
    return;
  }
  if (companyHintMeta && companyPicker && questionPicker) {
    const companyName = companyPicker.value || "Company";
    const questionIndex = Number.parseInt(questionPicker.value, 10) || 0;
    companyHintMeta.textContent = `${companyName} • Q${questionIndex + 1}`;
  }
  companyHintContent.innerHTML = buildHintHtml(entry.answerDe, entry.answerEn);
}

function updateExperienceHints() {
  if (!experienceHintContent) return;
  const line = currentExperienceLine();
  const chapter = currentExperienceChapter();
  if (!line) {
    experienceHintContent.textContent = "No experience line available for hints.";
    return;
  }
  if (experienceHintMeta && experienceLinePicker) {
    const lineIndex = Number.parseInt(experienceLinePicker.value, 10) || 0;
    experienceHintMeta.textContent = `${chapter ? chapter.role : "Role"} • Line ${lineIndex + 1}`;
  }
  experienceHintContent.innerHTML = buildHintHtml(line.de, line.en);
}

function setupRecognition() {
  if (!recordBtn) return;

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    if (browserNote) browserNote.textContent = "Speech recognition is not available in this browser. Use Chrome or Edge for scoring.";
    recordBtn.disabled = true;
    return;
  }

  speechRecognition = new Recognition();
  speechRecognition.lang = "de-DE";
  speechRecognition.continuous = false;
  speechRecognition.interimResults = false;
  speechRecognition.maxAlternatives = 1;

  speechRecognition.onstart = () => {
    recognitionActive = true;
    recordBtn.textContent = "Listening...";
    playbackStatus.textContent = "Speak now.";
  };

  speechRecognition.onresult = (event) => {
    const result = event.results[event.resultIndex] || event.results[0];
    if (!result || !result[0]) {
      playbackStatus.textContent = "No speech result received. Please try again.";
      return;
    }

    const transcriptRaw = result[0].transcript;
    const transcript = collapseSpelledLetters(transcriptRaw);
    const index = linePicker ? Number.parseInt(linePicker.value, 10) || 0 : 0;
    const target = introLines[index].de;
    const score = similarityScore(target, transcript);

    if (targetLine) targetLine.textContent = target;
    if (spokenLine) spokenLine.textContent = transcript;
    if (scoreLabel) scoreLabel.textContent = `${score}%`;
    playbackStatus.textContent = "Practice result updated.";
  };

  speechRecognition.onerror = (event) => {
    const code = (event && event.error) || "unknown";
    if (code === "not-allowed" || code === "service-not-allowed") {
      playbackStatus.textContent = "Microphone permission blocked. Allow mic access and try again.";
      if (browserNote) browserNote.textContent = "Enable microphone permission for this site in your browser settings.";
      return;
    }
    if (code === "no-speech") {
      playbackStatus.textContent = "No speech detected. Please speak clearly and try again.";
      return;
    }
    if (code === "audio-capture") {
      playbackStatus.textContent = "No microphone detected. Check audio input device.";
      return;
    }
    playbackStatus.textContent = `Speech recognition error: ${code}. Try again.`;
  };

  speechRecognition.onend = () => {
    recognitionActive = false;
    recordBtn.textContent = "Start Speaking";
  };
}

async function warmupMicrophonePermission() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    return true;
  } catch (error) {
    playbackStatus.textContent = "Microphone access denied. Please allow permission and retry.";
    if (browserNote) browserNote.textContent = "Mic permission is required for Speaking Practice scoring.";
    return false;
  }
}

function formatDurationMs(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function getPreferredRecorderMime() {
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
  return candidates.find((mime) => window.MediaRecorder && MediaRecorder.isTypeSupported(mime)) || "";
}

function createDownloadForRecording(blob) {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;
  const ext = blob.type.includes("ogg") ? "ogg" : "webm";
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `german_intro_practice_${stamp}.${ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function stopAndReleaseRecorderStream() {
  if (recorderStream) {
    recorderStream.getTracks().forEach((track) => track.stop());
    recorderStream = null;
  }
}

async function togglePracticeRecorder() {
  if (!recordingMeta || !recordDownloadBtn) return;

  if (!window.MediaRecorder || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    recordingMeta.textContent = "Audio recording is not supported in this browser.";
    return;
  }

  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }

  try {
    recorderStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = getPreferredRecorderMime();
    mediaRecorder = mimeType ? new MediaRecorder(recorderStream, { mimeType }) : new MediaRecorder(recorderStream);
    recorderChunks = [];
    recordingStartTime = Date.now();

    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) recorderChunks.push(event.data);
    };

    mediaRecorder.onstart = () => {
      recordDownloadBtn.textContent = "Stop and Download";
      recordingMeta.textContent = "Recording... click again to stop and download.";
      playbackStatus.textContent = "Recorder started.";
      recorderStopTimer = window.setTimeout(() => {
        if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
      }, 60000);
    };

    mediaRecorder.onstop = () => {
      if (recorderStopTimer) {
        window.clearTimeout(recorderStopTimer);
        recorderStopTimer = null;
      }

      const duration = formatDurationMs(Date.now() - recordingStartTime);
      const type = (mediaRecorder && mediaRecorder.mimeType) || "audio/webm";
      const blob = new Blob(recorderChunks, { type });
      if (blob.size > 0) {
        createDownloadForRecording(blob);
        recordingMeta.textContent = `Saved recording (${duration}).`;
        playbackStatus.textContent = "Recording downloaded.";
      } else {
        recordingMeta.textContent = "No recording data captured.";
      }

      recordDownloadBtn.textContent = "Start Recording + Download";
      stopAndReleaseRecorderStream();
    };

    mediaRecorder.onerror = () => {
      recordingMeta.textContent = "Recorder error. Please try again.";
      recordDownloadBtn.textContent = "Start Recording + Download";
      stopAndReleaseRecorderStream();
    };

    mediaRecorder.start();
  } catch (error) {
    recordingMeta.textContent = "Microphone permission denied or unavailable.";
    playbackStatus.textContent = "Recorder could not start.";
  }
}

function renderCompanyOptions() {
  if (!companyPicker) return;
  const companies = Object.keys(companyAnswers);
  companies.forEach((companyName) => {
    const option = document.createElement("option");
    option.value = companyName;
    option.textContent = companyName;
    companyPicker.appendChild(option);
  });
}

function refreshCompanyQuestion() {
  if (!companyPicker || !questionPicker || !questionDe || !answerDe || !answerEn) return;
  const selectedCompany = companyPicker.value || Object.keys(companyAnswers)[0];
  const entries = companyAnswers[selectedCompany] || [];
  questionPicker.innerHTML = "";

  entries.forEach((entry, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `Q${index + 1}: ${entry.questionDe}`;
    questionPicker.appendChild(option);
  });

  questionPicker.value = "0";
  const firstEntry = entries[0];
  if (!firstEntry) {
    questionDe.textContent = "-";
    answerDe.textContent = "-";
    answerEn.textContent = "-";
    if (companyHintContent) companyHintContent.textContent = "No company answer available for hints.";
    return;
  }

  questionDe.textContent = firstEntry.questionDe;
  answerDe.textContent = firstEntry.answerDe;
  answerEn.textContent = firstEntry.answerEn;
  updateCompanyHints();
}

function currentCompanyEntry() {
  if (!companyPicker || !questionPicker) return null;
  const selectedCompany = companyPicker.value || Object.keys(companyAnswers)[0];
  const entries = companyAnswers[selectedCompany] || [];
  const selectedIndex = Number.parseInt(questionPicker.value, 10);
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= entries.length) {
    return entries[0];
  }
  return entries[selectedIndex];
}

function truncateLabel(text, maxLen) {
  const value = String(text || "");
  if (value.length <= maxLen) return value;
  return `${value.slice(0, Math.max(0, maxLen - 1))}…`;
}

function renderExperienceRoles() {
  if (!experienceRolePicker) return;

  experienceRolePicker.innerHTML = "";
  experienceChapters.forEach((chapter, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = truncateLabel(chapter.role, 48);
    option.title = chapter.role;
    experienceRolePicker.appendChild(option);
  });
}

function currentExperienceChapter() {
  const idx = experienceRolePicker ? Number.parseInt(experienceRolePicker.value, 10) : 0;
  if (!Number.isInteger(idx) || idx < 0 || idx >= experienceChapters.length) {
    return experienceChapters[0];
  }
  return experienceChapters[idx];
}

function currentExperienceLine() {
  const chapter = currentExperienceChapter();
  if (!chapter || !chapter.lines || !chapter.lines.length) return null;

  const idx = experienceLinePicker ? Number.parseInt(experienceLinePicker.value, 10) : 0;
  if (!Number.isInteger(idx) || idx < 0 || idx >= chapter.lines.length) {
    return chapter.lines[0];
  }
  return chapter.lines[idx];
}

function refreshExperienceChapter() {
  if (!experienceLinePicker || !expRoleMeta || !expLineDe || !expLineEn) return;

  const chapter = currentExperienceChapter();
  experienceLinePicker.innerHTML = "";

  chapter.lines.forEach((line, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    const fullLabel = `Line ${index + 1}: ${line.de}`;
    option.textContent = truncateLabel(fullLabel, 62);
    option.title = fullLabel;
    experienceLinePicker.appendChild(option);
  });

  experienceLinePicker.value = "0";
  expRoleMeta.textContent = `${chapter.role} (${chapter.period})`;
  expLineDe.textContent = chapter.lines[0].de;
  expLineEn.textContent = chapter.lines[0].en;
}

function updateExperienceLinePreview() {
  if (!expLineDe || !expLineEn) return;
  const line = currentExperienceLine();
  if (!line) return;
  expLineDe.textContent = line.de;
  expLineEn.textContent = line.en;
}

renderScript();
setupRecognition();
if (shortIntroNode) shortIntroNode.textContent = shortIntro;
renderCompanyOptions();
refreshCompanyQuestion();
renderExperienceRoles();
refreshExperienceChapter();
updateIntroHints(introHintIndex);
updateCompanyHints();
updateExperienceHints();

if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

if (playAllBtn) {
  playAllBtn.addEventListener("click", () => {
    stopSpeech();
    const currentSession = playSession;
    playbackStatus.textContent = "Starting full intro...";
    playAllFrom(0, currentSession);
  });
}

if (pauseResumeBtn) {
  pauseResumeBtn.addEventListener("click", () => {
    if (!window.speechSynthesis) return;

    if (!isPaused) {
      isPaused = true;
      if (helperPauseTimer) {
        window.clearTimeout(helperPauseTimer);
        helperPauseTimer = null;
      }
      window.speechSynthesis.pause();
      pauseResumeBtn.textContent = "Resume";
      playbackStatus.textContent = "Paused.";
    } else {
      isPaused = false;
      window.speechSynthesis.resume();
      if (queuedAction) {
        const nextAction = queuedAction;
        queuedAction = null;
        nextAction();
      }
      pauseResumeBtn.textContent = "Pause";
      playbackStatus.textContent = "Resumed.";
    }
  });
}

if (stopBtn) stopBtn.addEventListener("click", stopSpeech);

if (speedRange && speedValue) {
  speedRange.addEventListener("input", () => {
    speedValue.textContent = `${getSpeechRate().toFixed(2)}x`;
  });
}

if (helperPauseRange && helperPauseValue) {
  helperPauseRange.addEventListener("input", () => {
    helperPauseValue.textContent = `${getHelperPauseMs()}ms`;
  });
}

if (helperModeToggle) {
  helperModeToggle.addEventListener("change", () => {
    const currentRate = getSpeechRate();
    if (speedValue) speedValue.textContent = `${currentRate.toFixed(2)}x`;
    if (helperModeEnabled()) {
      playbackStatus.textContent = "Pronunciation helper mode is enabled.";
    } else {
      playbackStatus.textContent = "Pronunciation helper mode is disabled.";
    }
  });
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const text = introLines.map((line, idx) => `${idx + 1}. ${line.de}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      playbackStatus.textContent = "Script copied to clipboard.";
    } catch (error) {
      playbackStatus.textContent = "Clipboard blocked. Please copy manually from the script panel.";
    }
  });
}

if (listenBtn && linePicker) {
  listenBtn.addEventListener("click", () => {
    const index = Number.parseInt(linePicker.value, 10) || 0;
    stopSpeech();
    speakLine(index);
  });
}

if (recordBtn) {
  recordBtn.addEventListener("click", () => {
    if (!speechRecognition) return;
    if (recognitionActive) {
      speechRecognition.stop();
      return;
    }

    warmupMicrophonePermission().then((ok) => {
      if (!ok || !speechRecognition) return;
      try {
        speechRecognition.start();
      } catch (error) {
        // Handles InvalidStateError if browser still considers recognition active.
        playbackStatus.textContent = "Recognizer is busy. Please wait a moment and try again.";
      }
    });
  });
}

if (recordDownloadBtn) {
  recordDownloadBtn.addEventListener("click", () => {
    togglePracticeRecorder();
  });
}

if (companyPicker) companyPicker.addEventListener("change", refreshCompanyQuestion);

if (questionPicker) {
  questionPicker.addEventListener("change", () => {
    const entry = currentCompanyEntry();
    if (!entry) return;
    questionDe.textContent = entry.questionDe;
    answerDe.textContent = entry.answerDe;
    answerEn.textContent = entry.answerEn;
    updateCompanyHints();
  });
}

if (companyHintBtn) {
  companyHintBtn.addEventListener("click", () => {
    updateCompanyHints();
    focusHintPanel(companyHintPanel);
    playbackStatus.textContent = "Company learner hints shown.";
  });
}

if (playCompanyAnswerBtn) {
  playCompanyAnswerBtn.addEventListener("click", () => {
    const entry = currentCompanyEntry();
    if (!entry) return;
    stopSpeech();
    updateCompanyHints();
    playbackStatus.textContent = "Starting role-play conversation...";
    const currentSession = playSession;
    playCompanyRoleplay(entry, currentSession, () => {
      playbackStatus.textContent = "Company role-play complete.";
    });
  });
}

if (copyCompanyAnswerBtn) {
  copyCompanyAnswerBtn.addEventListener("click", async () => {
    const entry = currentCompanyEntry();
    if (!entry) return;
    const text = `${entry.questionDe}\n${entry.answerDe}`;
    try {
      await navigator.clipboard.writeText(text);
      playbackStatus.textContent = "Company answer copied.";
    } catch (error) {
      playbackStatus.textContent = "Clipboard blocked. Please copy manually.";
    }
  });
}

if (experienceRolePicker) {
  experienceRolePicker.addEventListener("change", () => {
    refreshExperienceChapter();
    updateExperienceHints();
  });
}

if (experienceLinePicker) {
  experienceLinePicker.addEventListener("change", () => {
    updateExperienceLinePreview();
    updateExperienceHints();
  });
}

if (introHintBtn) {
  introHintBtn.addEventListener("click", () => {
    updateIntroHints(introHintIndex);
    focusHintPanel(introHintPanel);
    playbackStatus.textContent = "Intro learner hints shown.";
  });
}

if (experienceHintBtn) {
  experienceHintBtn.addEventListener("click", () => {
    updateExperienceHints();
    focusHintPanel(experienceHintPanel);
    playbackStatus.textContent = "Experience learner hints shown.";
  });
}

if (playExperienceLineBtn) {
  playExperienceLineBtn.addEventListener("click", () => {
    const line = currentExperienceLine();
    if (!line) return;

    stopSpeech();
    updateExperienceHints();
    playbackStatus.textContent = "Playing selected experience line...";
    const currentSession = playSession;
    speakWithCurrentMode(line.de, currentSession, () => {
      playbackStatus.textContent = "Experience line complete.";
    });
  });
}

if (playExperienceRoleBtn) {
  playExperienceRoleBtn.addEventListener("click", () => {
    const chapter = currentExperienceChapter();
    if (!chapter || !chapter.lines.length) return;

    const lines = chapter.lines.map((line) => line.de);
    stopSpeech();
    playbackStatus.textContent = `Playing experience chapter: ${chapter.role}`;
    const currentSession = playSession;

    const playNext = (idx) => {
      if (currentSession !== playSession) return;
      if (idx >= lines.length) {
        playbackStatus.textContent = "Experience chapter complete.";
        return;
      }
      if (experienceLinePicker) experienceLinePicker.value = String(idx);
      updateExperienceLinePreview();
      updateExperienceHints();
      speakWithCurrentMode(lines[idx], currentSession, () => {
        if (currentSession !== playSession || isPaused) return;
        playNext(idx + 1);
      });
    };

    playNext(0);
  });
}

if (copyExperienceRoleBtn) {
  copyExperienceRoleBtn.addEventListener("click", async () => {
    const chapter = currentExperienceChapter();
    if (!chapter || !chapter.lines.length) return;

    const text = `${chapter.role} (${chapter.period})\n` + chapter.lines.map((line, idx) => `${idx + 1}. ${line.de}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      playbackStatus.textContent = "Experience chapter copied.";
    } catch (error) {
      playbackStatus.textContent = "Clipboard blocked. Please copy manually.";
    }
  });
}

if (playShortBtn) {
  playShortBtn.addEventListener("click", () => {
    stopSpeech();
    playbackStatus.textContent = "Playing short version...";
    speakText(shortIntro, () => {
      playbackStatus.textContent = "Short version complete.";
    });
  });
}
