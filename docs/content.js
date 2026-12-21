const tasks=[
["translate","Reframe a client request","A client wants a command center. What are they trying to enable?","H04","Account owner"],
["briefs","Start a workforce conversation","Find a provocative question about workforce capacity.","shift-care-shared","Practitioner"],
["engage","Introduce Digital Health","Find the right engagement and prepare a usable introduction.","consult","Business development"],
["futures","Connect a future to design","Identify a decision worth protecting for the future.","H02","Designer"],
["game","Explore connected care","Play through a patient journey and compare trade-offs.","campus","Facilitator"],
["feedback","Evaluate the value","Would you use the resource in a real conversation?","visual-coordination","Leadership"]
];
const themes=[
["operations","Intelligent operations","operations-0","Care teams spend time locating supplies, coordinating transport and responding to competing demands. What if the system helped coordinate that work across traditional departmental boundaries?","What if patient transport could be automated on appropriate routes?","Which journeys are safe candidates for assistance? What exceptions need a human?","What adjacencies, visibility, routes and interfaces should we protect now?","Automated carts and supervised mobility are examples to explore, not a commitment to a particular product."],
["workforce","Workforce by design","shift-care-shared","Workforce scarcity is not solely a staffing problem. The physical and digital environment shapes where clinicians spend their time and where they can deliver care.","What if expertise could move instead of people?","Which tasks could be supported remotely, and which need the clinician physically present?","How could visibility, acoustic privacy and team spaces support changing models of work?","Virtual nursing and distributed specialist support offer possible models."],
["orchestrated","Orchestrated care","visual-coordination","Care crosses services, settings and organizations. Patients and families may experience the gaps between them rather than the care itself.","What if the care journey, rather than the department, became the organizing principle?","Where would responsibility shift? How could patients and teams see the next step?","What interfaces and connections between physical and virtual settings could design enable?","Shared care plans and coordinated transitions are examples, not guarantees."]
];
const placeholders=["Care beyond the hospital","Digital procedural environments","Patient and family experience","Resilience and adaptability","Data-enabled decisions"];
const futures=[
["An environment that understands context","H01","Manual coordination and multiple controls","Situational interfaces could reduce repetitive tasks","Responsive environments could coordinate devices around care","Protect interoperable controls and manual override."],
["Next-generation robotics","H02","Robotic systems with dedicated teams and setup","More varied robotic workflows could share infrastructure","Flexible interventions could cross conventional room boundaries","Protect access, utilities, service zones and flexible clearance."],
["Spatial intelligence","H03","Images and anatomy reviewed on screens","Integrated spatial planning could inform team decisions","Visual guidance could support real-time collaboration","Protect sightlines, display flexibility and image interfaces."],
["A surgical ecosystem that anticipates","H04","Schedules and resource information are fragmented","Shared signals could help anticipate resource constraints","Coordination could extend across the care ecosystem","Protect data connections and adaptable operational spaces."],
["Materials move intelligently","H05","Manual transport and conventional supply routes","Assisted movement could handle routine logistics","Coordinated movement could reduce unnecessary handling","Protect routes, transfer points and safe exception handling."],
["Expertise without boundaries","H06","Specialists largely participate in person","Remote collaboration could supplement local teams","Distributed expertise could be available across settings","Protect privacy, connectivity, acoustics and team workflow."],
["A learning procedural environment","H07","Retrospective learning and case review","More contextual review could support improvement","Continuous learning could inform team preparation","Protect consent, data boundaries and review spaces."],
["Care beyond conventional rooms","H08","Procedures concentrated in designated settings","Some appropriate workflows could become more distributed","Models could evolve beyond established central spaces","Protect adaptability, infrastructure access and safety boundaries."],
["Adaptive infrastructure","H09","Fixed infrastructure serves today's requirements","Modular infrastructure could accommodate new capabilities","Adaptable building systems could make change less disruptive","Protect service access and replaceable systems."],
["Care teams and patients connected","H10","Communication across separate systems and spaces","Connected touchpoints could support a shared care journey","More coordinated transitions could bridge physical and virtual care","Protect accessible communication and privacy."]
];
const translations=[
["Command center","Coordinated care, capacity and situational awareness","Which decisions are currently delayed because the relevant information or accountable people are not connected?"],
["Smart patient room","Patient experience, staff capacity and clinical coordination","What should be easier for patients, families and care teams?"],
["More beds","Usable care capacity","What is constraining usable capacity today: demand, staffing, transitions or physical space?"],
["Virtual nursing","Workforce support and continuity","Which tasks benefit from remote support, and where must care remain in person?"],
["Robotic transport","Reliable movement and staff time","Which journeys might be assisted without compromising safety, accountability or dignity?"],
["Digital operating room","Adaptable procedural care","Which clinical decisions, workflows and future models should the environment enable?"]
];
const models=[
["Inspire","15–30 minute introduction","Identify a useful question and confirm whether deeper exploration is worthwhile.","A short conversation and agreed next step."],
["Envision","Facilitated workshop","Explore plausible futures and agree which outcomes matter.","Priorities and questions for design."],
["Translate","Scoped advisory engagement","Connect desired outcomes to design decisions and required evidence.","A decision register or evaluation scope."],
["Activate","Integrated project support","Carry agreed decisions through requirements, interfaces and readiness.","Coordinated project responsibilities and milestones."]
];
const questions=["This helped me frame a better conversation or decision.","I found a resource I could use immediately.","This helped me identify a potential opportunity or design question.","I would return to this platform without prompting."];
const roles=["Leadership","Account owner","Practitioner","Business development","Digital health practitioner","Other"];
const outcomes=["Improved a conversation","Identified a possible engagement","Identified a design question","Found a reusable resource","No clear benefit yet"];
