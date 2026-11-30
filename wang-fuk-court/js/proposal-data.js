/* =====================================================================
   proposal-data.js: "My proposal" in index.html #realign
   (heading in index.html: "Put power and responsibility back together").
   main.js → buildProposal() turns this into HTML.

   CITATIONS: write {cite:id1,id2} where the (Author, Year) goes.
   Ids are in js/citations.js; full entries on sources.html.
   Colours: "The problem at Wang Fuk Court" label = orange (what went wrong),
            "My recommendation" label = green (structure / policy).
   ===================================================================== */
window.PROPOSAL = {
  intro: "Each recommendation follows one principle: whoever holds power over a building's safety should also carry responsibility for it.",

  // Labels for the five parts of every card, in display order
  labels: {
    problem: "The problem at Wang Fuk Court",
    already: "What the government is already doing",
    recommend: "My recommendation",
    why: "Why it realigns power and responsibility",
    tradeoff: "The trade-off",
  },

  cards: [
    {
      title: "Let owners stop a project, not just start one",
      problem: "The law already requires the chairman to call a meeting within 14 days once 5% of owners ask {cite:bd-bmg-ch4}. The obstacles were collecting about 100 signatures among mostly older owners, and time. Owners approved the renovation in January 2024 and the contract was signed in April. By the time more than 1,000 owners removed their corporation in September, the contract could not be undone {cite:wfc-archive,sixthtone-2025}.",
      already: "The government proposes raising the bar to approve large repairs: for works costing HK$120,000 or more per household, a 20% quorum and in-person votes from at least 10% of owners or 200 owners {cite:standard-2026-thresholds,chinadaily-2026-bmo}.",
      recommend: [
        "A low-threshold safety channel: if a small group of owners (for example 2%, or 50 households) raises a fire safety concern or questions a major repair contract, the owners' corporation's government liaison officer must review it within 14 days and can require an owners' meeting or an independent review {cite:standard-2026-reform}.",
        "Help older owners organise: allow electronic signatures through the government's iAM Smart system, with district office staff helping to collect and verify them.",
        "A cooling-off period: a major repair contract cannot be signed until 60 days after owners approve it. During that time, owners can call a review meeting. Emergency works are exempt.",
      ],
      why: "The government's reforms make it harder to approve a risky contract. These make it easier to object to one. Together, they give the owners who carry the responsibility a real power to say no.",
      tradeoff: "A cooling-off period delays necessary repairs, and a low threshold could be used to block works for other reasons. Limiting the channel to safety concerns and major contracts reduces this risk.",
      note: "The figures 2%, 50 households and 60 days are my proposals, not current law.",
    },
    {
      title: "The government as project manager for aging subsidized estates",
      problem: "Wang Fuk Court used the Urban Renewal Authority's ‘Smart Tender’ platform. At the inquiry, a URA officer said the platform did not check for bid-rigging or judge whether prices were reasonable, and only gave the owners' corporation a summary of bids. Bids for the consultant contract ranged from about HK$40,000 to over HK$2 million {cite:standard-2026-ura}. A URA director agreed this created a ‘false sense of security’ {cite:scmp-2026-ura}.",
      already: "An enhanced Smart Tender scheme will vet consultants and contractors in advance. But the URA will take part in choosing them only for government-funded projects; for other projects it will only give advice {cite:tvb-2026-smarttender}.",
      recommend: [
        "For Home Ownership Scheme and Tenants Purchase Scheme estates over 30 years old, major repairs required by mandatory inspection should be managed from start to finish by the Housing Authority or the URA: choosing the consultant, running the tender, supervising the works and signing off on safety.",
        "That body carries legal responsibility for the safety of the works.",
        "Owners still pay, with means-tested grants for older owners, building on the existing Building Maintenance Grant Scheme for Elderly Owners {cite:clic-elderly-grant}.",
      ],
      why: "The body with the expertise to run the project would also be responsible for it. This reverses the pattern of responsibilization: power and responsibility move back together.",
      tradeoff: "This costs money and staff, and a URA board member has questioned whether it has the capacity {cite:tvb-2026-smarttender}. But the government is already spending about HK$6.8 billion to buy back flats after the fire {cite:newsgov-2026-buyout}. Prevention is cheaper.",
    },
    {
      title: "Prevent bid-rigging before it happens, not only punish it after",
      problem: "Owners had no way to tell whether prices were fair. Prosecutors allege the consultant hid the main contractor's litigation record {cite:rthk-2026-charges}. Officials gave a week's notice before an inspection, and the contractor bought compliant netting only after learning of it {cite:standard-2026-deficiencies,star-2026-donttell}.",
      already: "The government will make bid-rigging in building maintenance a criminal offence, with up to 10 years in prison {cite:dimsum-2026-criminalise}.",
      recommend: [
        "Public reference prices: the URA publishes reference costs for common repair items, and bids far above or below them are automatically flagged to owners.",
        "A public record of contractors and consultants: litigation, safety incidents and convictions, searchable by any owner.",
        "Unannounced inspections of major repair sites.",
      ],
      why: "Criminal penalties punish those who are caught. These measures give owners the information they lacked, so the people who carry the responsibility can actually check the professionals they hire.",
      tradeoff: "Reference prices can be gamed if cartels cluster their bids just under the benchmark, and unannounced inspections need more inspectors.",
    },
  ],

  // Summary table after the cards (stacks into cards on phones)
  summary: {
    caption: "Summary of the three recommendations",
    columns: ["Recommendation", "Problem at Wang Fuk Court", "Government is already", "I add", "Effect on power and responsibility"],
    rows: [
      ["1. Let owners stop a project", "Contract signed before owners could organise", "Raising the bar to approve", "Safety channel, e-signatures, cooling-off", "Gives owners who carry responsibility the power to say no"],
      ["2. Government as project manager", "Tender platform gave bid summaries only", "Joining only government-funded tenders", "Full management of repairs in 30+ year subsidized estates", "The body with expertise also carries responsibility"],
      ["3. Prevent bid-rigging", "No price checks, hidden records, pre-announced inspections", "Criminalising bid-rigging", "Reference prices, public records, surprise inspections", "Gives owners the information to check professionals"],
    ],
  },

  closing: "The fire did not happen because owners failed to take responsibility. It happened because they were given responsibility without power.",
};
