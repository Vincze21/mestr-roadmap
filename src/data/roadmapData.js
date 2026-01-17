export const roadmapData = {
  headline: "Cum construim cea mai mare școală de meserii din România",
  subheadline: "De la 0 la 1.000+ absolvenți în 3 ani. Transparent. Ambițios. Realist.",

  years: [
    {
      year: 2026,
      quarters: [
        {
          id: "2026-q1",
          quarter: "Q1",
          period: "Ian-Mar",
          status: "IN_PROGRESS",
          milestones: [
            {
              id: "demo-day-1",
              text: "7 Martie: Primul Demo Day (Oradea)",
              date: "2026-03-07",
              completed: false,
              importance: "Primul demo public unde absolvenții prezintă proiectele finalizate. Validare proof-of-concept: cursanții pot livra lucrări profesionale după 8 săptămâni.",
              context: "Demo Day-ul confirmă că modelul funcționează: oameni fără experiență devin competenți rapid. Invităm potențiali parteneri (firme de construcții) pentru a vedea calitatea absolvenților."
            },
            {
              id: "first-basic-course",
              text: "Primul curs Basic livrat (8-12 absolvenți)",
              completed: false,
              importance: "Prima cohortă completă de la început până la final. Testăm curriculum-ul, timing-ul, metodologia.",
              context: "Acesta e cursul pilot. Învățăm ce funcționează, ce trebuie îmbunătățit. Target: minim 75% show-up rate, 35% conversie către cursul Avansat."
            },
            {
              id: "q1-target",
              text: "32 cursanți Q1",
              completed: false,
              importance: "Baseline pentru scalare. 32 cursanți = 4 cohorte Basic (8 cursanți/cohortă).",
              context: "Prima validare a capacității de recrutare și delivery. Dacă atingem 32, știm că putem dubla în Q2."
            }
          ],
          target: "32 cursanți Q1",
          details: "Trimestrul validării modelului. Livrăm primul curs complet, testăm toate ipotezele, strângem feedback.",
          icon: "🎯"
        },
        {
          id: "2026-q2",
          quarter: "Q2",
          period: "Apr-Iun",
          status: "UPCOMING",
          milestones: [
            {
              id: "advanced-launch",
              text: "Lansare curs Avansat (8 săptămâni)",
              completed: false,
              importance: "Upsell pentru absolvenții Basic. Creștem LTV (lifetime value) per cursant de la 997 RON la 2.994 RON.",
              context: "Cursul Avansat aprofundează: instalații complexe, proiecte pe șantier real, certificări suplimentare. Preț: 1.997 RON."
            },
            {
              id: "validation-metrics",
              text: "Validare model: Show-up >75%, Conversie >35%",
              completed: false,
              importance: "KPI-uri critice pentru scalare. Dacă show-up <75%, pierdem bani. Dacă conversie <35%, LTV e prea mic.",
              context: "Show-up rate = câți cursanți vin constant la ore. Conversie = câți din Basic merg la Avansat. Aceste cifre determină dacă modelul e profitabil la scară."
            }
          ],
          target: "48 cursanți Q2",
          details: "Lansăm cursul Avansat și validăm matematica economică: Show-up + Conversie + LTV.",
          icon: "📈"
        },
        {
          id: "2026-q3",
          quarter: "Q3",
          period: "Iul-Sep",
          status: "UPCOMING",
          milestones: [
            {
              id: "cnfpa-process",
              text: "Început proces autorizare diplomă (CNFPA)",
              completed: false,
              importance: "Diploma autorizată = diferențiere competitivă. Absolvenții pot lucra legal în UE.",
              context: "CNFPA (Consiliul Național de Formare Profesională a Adulților) autorizează programele de formare. Procesul durează 6-12 luni, de aceea începem în Q3 2026."
            },
            {
              id: "smart-cv-launch",
              text: "Smart CV live (profil public absolvenți)",
              completed: false,
              importance: "Marketplace pentru absolvenți. Firmele pot găsi instalatori certificați, absolvenții își construiesc portofoliul.",
              context: "Smart CV = profil digital cu proiecte finalizate, review-uri, certificări. Absolvenții devin găsiți de firme, noi luăm 500-1k RON comision la plasare."
            }
          ],
          target: "48 cursanți Q3",
          details: "Începem procesul de acreditare și lansăm Smart CV pentru absolvenți.",
          icon: "🏅"
        },
        {
          id: "2026-q4",
          quarter: "Q4",
          period: "Oct-Dec",
          status: "UPCOMING",
          milestones: [
            {
              id: "expert-launch",
              text: "Lansare curs Expert (12 săpt, 5.997 RON)",
              completed: false,
              importance: "Premium tier. LTV maxim: Basic (997) + Avansat (1.997) + Expert (5.997) = 8.991 RON/cursant.",
              context: "Cursul Expert pregătește pentru deschiderea propriei afaceri: management proiecte, prețuri, marketing, certificări avansate."
            },
            {
              id: "profit-milestone",
              text: "150k RON profit NET → Decizie GO Cluj",
              completed: false,
              importance: "Trigger pentru expansiune geografică. Profitabilitate în Oradea = proof că modelul funcționează.",
              context: "150k RON profit NET (după toate costurile: traineri, chirie, marketing, salarii) confirmă că putem replica în Cluj."
            }
          ],
          target: "48 cursanți Q4",
          yearTarget: "Total 2026: ~180 cursanți",
          details: "Lansăm cursul Expert și atingem profitabilitate pentru a decide expansiunea în Cluj.",
          icon: "💰"
        }
      ]
    },
    {
      year: 2027,
      quarters: [
        {
          id: "2027-q1",
          quarter: "Q1",
          period: "Ian-Mar",
          status: "UPCOMING",
          milestones: [
            {
              id: "diploma-obtained",
              text: "Diplomă autorizată obținută (Ministerul Muncii)",
              completed: false,
              importance: "Game changer. Absolvenții pot lucra în UE, crește credibilitatea, justifică prețuri premium.",
              context: "Cu diplomă autorizată, MESTR devine instituție de formare recunoscută oficial. Absolvenții primesc certificat recunoscut în toată UE."
            },
            {
              id: "cluj-opening",
              text: "Deschidere Cluj (locația 2)",
              completed: false,
              importance: "Primul oraș nou. Testăm replicabilitatea modelului în alt oraș.",
              context: "Cluj = piață mai mare decât Oradea, mai mulți cursanți potențiali, mai multă concurență. Dacă funcționează aici, funcționează oriunde."
            },
            {
              id: "electrician-trainer",
              text: "Recrutare trainer Electrician",
              completed: false,
              importance: "Primul pas către diversificare meserii. Nu mai depindem doar de instalatori.",
              context: "Electrician = a 2-a meserie. Același model (Basic/Avansat/Expert), același playbook, alt public țintă."
            }
          ],
          target: "64 cursanți Q1 (2 orașe)",
          details: "Expansiune în Cluj și pregătire pentru a doua meserie (Electrician).",
          icon: "🚀"
        },
        {
          id: "2027-q2",
          quarter: "Q2",
          period: "Apr-Iun",
          status: "UPCOMING",
          milestones: [
            {
              id: "electrician-launch",
              text: "Lansare Electrician (Basic/Avansat/Expert)",
              completed: false,
              importance: "A 2-a meserie live. Dublează capacitatea de cursanți, reduce dependența de o singură verticală.",
              context: "Electrician folosește același format: 8 săptămâni Basic, 8 săptămâni Avansat, 12 săptămâni Expert. Aceeași platformă, același proces de marketing."
            },
            {
              id: "skool-community",
              text: "Comunitate MESTR pe Skool (30 RON/lună)",
              completed: false,
              importance: "Revenue recurring. Absolvenții plătesc 30 RON/lună pentru comunitate, resurse, job board.",
              context: "Comunitatea devine hub pentru absolvenți: Q&A live, masterclass lunare, acces la proiecte exclusive, networking cu firme."
            },
            {
              id: "placement-partnerships",
              text: "Partnership firme: Plasare absolvenți (500-1k RON comision)",
              completed: false,
              importance: "A 3-a sursă de revenue (cursuri + comunitate + plasări). Comision 500-1k RON per plasare.",
              context: "Firmele plătesc pentru accesul la absolvenți verificați. Noi devenim talent marketplace pentru meserii."
            }
          ],
          target: "80 cursanți Q2",
          details: "Lansare Electrician, comunitate Skool, și parteneriate pentru plasarea absolvenților.",
          icon: "⚡"
        },
        {
          id: "2027-q3",
          quarter: "Q3",
          period: "Iul-Sep",
          status: "UPCOMING",
          milestones: [
            {
              id: "sudor-launch",
              text: "Lansare Sudor (Basic/Avansat/Expert)",
              completed: false,
              importance: "A 3-a meserie. MESTR devine școală multi-meserie, nu nișă.",
              context: "Sudor = meserie în high demand, salarii mari (6.000-10.000 RON/lună pentru experți). Folosim același playbook testat pe Instalator și Electrician."
            },
            {
              id: "sudor-trainer",
              text: "Recrutare trainer Sudor",
              completed: false,
              importance: "Team expansion. 3 meserii = minim 3 traineri full-time.",
              context: "Trainerii devin asset-ul principal. Recrutăm maeștri cu experiență + empatie pentru predare."
            },
            {
              id: "marketing-scale",
              text: "Scale marketing: 10k RON/lună ads",
              completed: false,
              importance: "Trecem de la organic la paid acquisition. 10k RON/lună = ~50-70 leads qualificați.",
              context: "Cu 3 meserii + 2 orașe, avem bandwidth pentru 10k RON ads. Target: CAC (cost achiziție cursant) <300 RON."
            }
          ],
          target: "96 cursanți Q3",
          details: "Lansare Sudor și scaling agresiv al marketing-ului.",
          icon: "🔥"
        },
        {
          id: "2027-q4",
          quarter: "Q4",
          period: "Oct-Dec",
          status: "UPCOMING",
          milestones: [
            {
              id: "timisoara-decision",
              text: "Decizie Timișoara (profit >300k RON cumulat)",
              completed: false,
              importance: "Al 3-lea oraș. Expansiune la Timișoara = confirmăm că formula funcționează în orice oraș mare din România.",
              context: "300k RON profit cumulat 2027 = trigger pentru Timișoara. Al 3-lea oraș înseamnă 3 meserii x 3 orașe = 9 combinații posibile."
            },
            {
              id: "500-graduates",
              text: "500 absolvenți milestone",
              completed: false,
              importance: "Proof of scale. 500 absolvenți = ~50-100 absolvenți/lună. MESTR devine vizibil la nivel național.",
              context: "500 absolvenți înseamnă: comunitate activă, referral network puternic, reputație solidă în piață."
            },
            {
              id: "revenue-mix",
              text: "Revenue mix: Cursuri 70% + Comunitate 15% + Plasări 15%",
              completed: false,
              importance: "Diversificare revenue. Nu mai depindem 100% de cursuri.",
              context: "Mix-ul de revenue reduce riscul: dacă scad înscrierile, avem comunitate + plasări. LTV per cursant crește semnificativ."
            }
          ],
          target: "96 cursanți Q4",
          yearTarget: "Total 2027: ~340 cursanți",
          details: "Decizie Timișoara, 500 absolvenți milestone, diversificare revenue streams.",
          icon: "🎉"
        }
      ]
    },
    {
      year: 2028,
      quarters: [
        {
          id: "2028-q1-q2",
          quarter: "Q1-Q2",
          period: "Ian-Iun",
          status: "UPCOMING",
          milestones: [
            {
              id: "timisoara-opening",
              text: "Deschidere Timișoara (3 orașe, 3 meserii, 6 traineri)",
              completed: false,
              importance: "Configurația finală pentru 2028: 3 orașe x 3 meserii = 9 fluxuri simultane de cursanți.",
              context: "3 orașe (Oradea, Cluj, Timișoara), 3 meserii (Instalator, Electrician, Sudor), minim 6 traineri. Capacitate: 150 cursanți/trimestru."
            },
            {
              id: "electrician-auto-launch",
              text: "Lansare Electrician Auto (a 4-a meserie)",
              completed: false,
              importance: "Intrare în nișă auto. Electrician Auto = salarii mari, cerere constantă (service-uri, tunning).",
              context: "A 4-a meserie extinde Total Addressable Market (TAM). Electrician Auto atrage public diferit: mai tineri, pasionați de mașini."
            }
          ],
          target: "150 cursanți/trimestru",
          details: "Deschidere Timișoara și lansare Electrician Auto.",
          icon: "🏗️"
        },
        {
          id: "2028-q3-q4",
          quarter: "Q3-Q4",
          period: "Iul-Dec",
          status: "UPCOMING",
          milestones: [
            {
              id: "1000-graduates",
              text: "1.000 absolvenți total",
              completed: false,
              importance: "Symbolic milestone. 1.000 absolvenți = MESTR devine cel mai mare jucător privat în formarea profesională meserii.",
              context: "1.000 absolvenți înseamnă: brand recunoscut național, comunitate vibrantă, parteneriate corporate solide."
            },
            {
              id: "top-3-romania",
              text: "MESTR = Top 3 școli meserii România",
              completed: false,
              importance: "Leadership de piață. Top 3 = poziționare pentru runda de investiție Series A.",
              context: "Cu 1.000 absolvenți, 4 meserii, 3 orașe, MESTR devine referință în industrie."
            },
            {
              id: "corporate-partnerships",
              text: "Parteneriate corporate (Dedeman, Leroy Merlin)",
              completed: false,
              importance: "Corporate partnerships = volum predictibil de cursanți + credibilitate. Dedeman/Leroy Merlin trimit angajați pentru upskilling.",
              context: "Corporații mari plătesc pentru upskilling angajați existenți sau recrutare absolvenți MESTR. Contract B2B = revenue predictibil."
            }
          ],
          target: "150 cursanți/trimestru",
          yearTarget: "Total 2028: ~600 cursanți",
          details: "1.000 absolvenți milestone, Top 3 România, parteneriate corporate.",
          icon: "🏆"
        }
      ]
    }
  ],

  // Current state for dynamic updates
  currentYear: 2026,
  currentQuarter: "Q1",

  // Progress tracking
  getTotalMilestones() {
    let total = 0;
    this.years.forEach(year => {
      year.quarters.forEach(quarter => {
        total += quarter.milestones.length;
      });
    });
    return total;
  },

  getCompletedMilestones() {
    let completed = 0;
    this.years.forEach(year => {
      year.quarters.forEach(quarter => {
        quarter.milestones.forEach(milestone => {
          if (milestone.completed) completed++;
        });
      });
    });
    return completed;
  }
};

export default roadmapData;
