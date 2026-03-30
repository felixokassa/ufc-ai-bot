// -------------------------------------------------------------------
// Community Data Layer -- props-ready for Supabase Realtime / DB
// Replace mock data with real Supabase queries.
// -------------------------------------------------------------------

export interface CommunityThread {
  id: number
  title: string
  titleFr: string
  author: string
  avatar: string
  league: string
  leagueColor: string
  createdAt: string
  views: number
  isPinned: boolean
  posts: CommunityPost[]
}

export interface CommunityPost {
  id: number
  threadId: number
  author: string
  avatar: string
  content: string
  contentFr: string
  createdAt: string
  upvotes: number
  isOp: boolean
}

export const mockThreads: CommunityThread[] = [
  {
    id: 1,
    title: "UFC Paris 2026 Hype Thread",
    titleFr: "UFC Paris 2026 - Discussion",
    author: "MMAAnalyst_FR",
    avatar: "MA",
    league: "UFC",
    leagueColor: "#C8102E",
    createdAt: "2h ago",
    views: 2451,
    isPinned: true,
    posts: [
      {
        id: 1,
        threadId: 1,
        author: "MMAAnalyst_FR",
        avatar: "MA",
        content: "Who else is hyped for UFC Paris? The card is stacked with French fighters. Saint-Denis might get the main event slot. Thoughts on matchups?",
        contentFr: "Qui d'autre est hyp\u00E9 pour l'UFC Paris ? La card est pleine de combattants fran\u00E7ais. Saint-Denis pourrait avoir le main event. Des id\u00E9es sur les matchups ?",
        createdAt: "2h ago",
        upvotes: 34,
        isOp: true,
      },
      {
        id: 2,
        threadId: 1,
        author: "OctagonOracle",
        avatar: "OO",
        content: "Saint-Denis vs Fiziev would be insane! Both guys love to bang. I think BSD takes it on the ground though, his submission game is next level.",
        contentFr: "Saint-Denis vs Fiziev serait dingue ! Les deux adorent frapper. Je pense que BSD gagne au sol, son jeu de soumission est top niveau.",
        createdAt: "1h ago",
        upvotes: 21,
        isOp: false,
      },
      {
        id: 3,
        threadId: 1,
        author: "KhabibFan99",
        avatar: "KF",
        content: "The Paris crowd is going to be electric. Doumbe on the prelims too? French MMA is booming right now.",
        contentFr: "L'ambiance \u00E0 Paris va \u00EAtre \u00E9lectrique. Doumb\u00E9 en pr\u00E9lims aussi ? Le MMA fran\u00E7ais explose en ce moment.",
        createdAt: "45m ago",
        upvotes: 15,
        isOp: false,
      },
    ],
  },
  {
    id: 2,
    title: "Topuria vs Holloway - Who Won the Standup?",
    titleFr: "Topuria vs Holloway - Qui a gagn\u00E9 le standup ?",
    author: "StrikeSensei",
    avatar: "SS",
    league: "UFC",
    leagueColor: "#C8102E",
    createdAt: "5h ago",
    views: 1832,
    isPinned: false,
    posts: [
      {
        id: 4,
        threadId: 2,
        author: "StrikeSensei",
        avatar: "SS",
        content: "Rewatched the fight twice. Topuria's pressure and body work were incredible. Max landed some clean shots in R3-R4 but El Matador never looked hurt. Pure dominance.",
        contentFr: "J'ai revu le combat deux fois. La pression de Topuria et son travail au corps \u00E9taient incroyables. Max a touch\u00E9 proprement aux R3-R4 mais El Matador n'a jamais sembl\u00E9 touch\u00E9.",
        createdAt: "5h ago",
        upvotes: 28,
        isOp: true,
      },
      {
        id: 5,
        threadId: 2,
        author: "GrappleKing",
        avatar: "GK",
        content: "Topuria's chin is insane. Max landed bombs that would KO most featherweights. The power difference was the key factor here.",
        contentFr: "Le menton de Topuria est dingue. Max a touch\u00E9 des bombes qui auraient KO la plupart des plumes. La diff\u00E9rence de puissance \u00E9tait le facteur cl\u00E9.",
        createdAt: "4h ago",
        upvotes: 19,
        isOp: false,
      },
    ],
  },
  {
    id: 3,
    title: "Cross-League Rankings Discussion",
    titleFr: "Discussion sur le classement inter-organisations",
    author: "CageSideVIP",
    avatar: "CV",
    league: "Global",
    leagueColor: "#22C55E",
    createdAt: "8h ago",
    views: 967,
    isPinned: false,
    posts: [
      {
        id: 6,
        threadId: 3,
        author: "CageSideVIP",
        avatar: "CV",
        content: "The global algorithm needs a strength-of-schedule modifier. Beating cans in smaller orgs shouldn't give you as many points as fighting top 5 UFC guys. Discuss.",
        contentFr: "L'algorithme global a besoin d'un modificateur de force de calendrier. Battre des d\u00E9butants dans les petites orgas ne devrait pas donner autant de points que combattre des top 5 UFC.",
        createdAt: "8h ago",
        upvotes: 41,
        isOp: true,
      },
    ],
  },
  {
    id: 4,
    title: "ARES FC is the Future of European MMA",
    titleFr: "ARES FC est le futur du MMA europ\u00E9en",
    author: "FightLabPro",
    avatar: "FL",
    league: "ARES",
    leagueColor: "#FFB800",
    createdAt: "1d ago",
    views: 743,
    isPinned: false,
    posts: [
      {
        id: 7,
        threadId: 4,
        author: "FightLabPro",
        avatar: "FL",
        content: "Production quality is getting better every event. The talent pool in France/Europe is insane right now. ARES FC 22 in Paris is going to be massive.",
        contentFr: "La qualit\u00E9 de production s'am\u00E9liore \u00E0 chaque \u00E9v\u00E9nement. Le vivier de talents en France/Europe est incroyable. ARES FC 22 \u00E0 Paris va \u00EAtre \u00E9norme.",
        createdAt: "1d ago",
        upvotes: 22,
        isOp: true,
      },
    ],
  },
  {
    id: 5,
    title: "Prediction Challenge: Who finishes 2026 as P4P #1?",
    titleFr: "Challenge Pronostic : Qui termine 2026 en P4P #1 ?",
    author: "RoundOneKO",
    avatar: "RK",
    league: "Global",
    leagueColor: "#22C55E",
    createdAt: "2d ago",
    views: 1205,
    isPinned: false,
    posts: [
      {
        id: 8,
        threadId: 5,
        author: "RoundOneKO",
        avatar: "RK",
        content: "Cast your votes! Islam Makhachev at LW, Topuria at FW, or a surprise pick? I'm going with Islam -- his grappling is just too dominant right now.",
        contentFr: "Votez ! Islam Makhachev en l\u00E9ger, Topuria en plume, ou une surprise ? Je mise sur Islam -- son grappling est trop dominant.",
        createdAt: "2d ago",
        upvotes: 33,
        isOp: true,
      },
    ],
  },
]
