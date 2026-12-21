// Illustrative capability hypotheses, not product recommendations or predictions.
const studioMeta=[
{id:'or',title:'Digital OR by Design',image:'H02',desc:'How could procedural care, expertise and the environment evolve together?',count:10},
{id:'care',title:'Care Orchestration by Design',image:'command-center',desc:'How could people, resources and decisions work as one care ecosystem?',count:6},
{id:'patient',title:'Intelligent Patient Environments by Design',image:'patient-stage-1',desc:'How could environments support people, care teams and changing models of care?',count:6}
];
// title, image, definition, today, +5, +10, workflow, measure, protect, question, client roles, internal roles
const careScenarios=[
['Capacity intelligence','command-center','A shared understanding of demand, staffed capacity and readiness across the enterprise.','Teams reconcile bed, acuity and staffing status manually.','Shared readiness signals could support proactive placement and staffing decisions.','Capacity might be orchestrated across hospital, ambulatory and appropriate home settings.','Admission decision → staffed bed readiness → safe transfer.','Time to staffed bed; avoidable delays; unmet demand.','Adaptable care zones, interoperable status interfaces, collaboration space and manual fallback.','What if the next bed we need is not another physical bed?','COO, nursing operations, capacity management, finance','Operations planning, clinical planning, architecture, Digital Health'],
['Orchestrated patient flow','connected-1','Coordination of transitions across services around the patient, rather than individual queues.','Patients wait while services confirm readiness independently.','Shared milestones could coordinate diagnostics, transport and discharge.','An adaptive pathway could reroute eligible services while retaining accountable human decisions.','Order → readiness → transfer → confirmed handoff.','Wait by transition; missed handoffs; patient experience.','Flexible arrival, waiting and transfer points; legible routes; accessible handoff interfaces.','Which waiting spaces could become unnecessary if the work were better coordinated?','Patient flow, diagnostic services, nursing, transport, patient experience','Medical planning, architecture, operations, Digital Health'],
['Hybrid service delivery','connected-2','A care pathway that connects local, remote and home-based services where appropriate.','Separate appointments and remote care workflows.','Remote expertise and local support could share a coordinated plan.','Care could move among settings with continuity, patient choice and escalation.','Referral → remote or local encounter → follow-up → escalation.','Travel burden; access time; completed follow-up.','Private connected consult space, reliable connectivity, accessible interfaces and adaptable room use.','What if we moved expertise instead of moving the patient?','Clinical service leads, virtual care, ambulatory, home care, patients','Planning, Digital Health, architecture, ICT'],
['Intelligent logistics','H05','Orchestrated movement of supplies, specimens and appropriate assisted patient journeys.','Many routine trips depend on manual dispatch and handoff.','Assisted carts or supervised movement could handle selected routes.','Shared dispatch might coordinate material and approved patient movement with destination readiness.','Request → load or assist → route → accountable handoff.','Failed deliveries; staff travel time; supervision and safety demands.','Service routes, lift interfaces, staging, charging, safe passing and exception pathways.','What would need to be true for a Waymo-like bed to support a safe journey?','Supply chain, transport, nursing, safety, infection prevention, facilities','Industrial engineering, architecture, medical planning, Digital Health'],
['Workforce orchestration','work-0','Connecting work, available expertise and care demand without assuming more staffing or more space.','Fixed assignments and separate escalation channels.','Teams could share demand signals and redistribute suitable tasks.','Skills and support could be coordinated across physical and virtual teams, with local accountability.','Identify need → assign role → complete or escalate → confirm.','Time for direct care; duplicated work; staff experience.','Flexible work points, acoustic privacy, team spaces, supply proximity and reliable communication.','What would we design differently if work followed the patient rather than the department?','CNO, bedside staff, education, staffing, operations','Clinical planning, workplace design, architecture, Digital Health'],
['Distributed situational awareness','operations-2','Relevant operational information reaches accountable people wherever decisions are made.','Separate control rooms, dashboards and calls.','Shared exception signals could reach local teams and enterprise coordination.','A distributed operating model might coordinate responses without relying on one physical command center.','Detect issue → assign owner → respond → close loop.','Time to acknowledge and resolve; false alerts; unclear ownership.','Resilient connectivity, local work points, display flexibility, privacy and offline procedures.','If the command center disappeared, what capability must remain?','Operations, safety, emergency management, ICT, facilities','Digital Health, operations, architecture, engineering']
];
const patientScenarios=[
['Patient agency','H07','Accessible ways for people and families to understand, participate and request help.','Patients rely on calls, printed information and staff availability.','Accessible, multilingual interfaces could support preferences and routine information.','Patient choices could travel across settings while preserving personal support and consent.','Request or preference → appropriate response → patient confirmation.','Understanding of care plan; time to assistance; accessibility feedback.','Reachable controls, inclusive alternatives to screens, family space, privacy and clear escalation.','What if a room were designed around what a patient can safely do independently?','Patients, families, nursing, accessibility, patient experience','Interior design, clinical planning, Digital Health'],
['Ambient intelligence','H01','Context-aware sensing that could reduce routine interactions without turning care into surveillance.','Care is organized around the bed; staff observe, document and manage separate equipment.','Integrated sensors and interfaces could simplify the bed-centered room and return attention to the patient.','A multi-zone environment could support care at the bed, in a recovery area or at a connected consultation point, with ambient context and clinical supplies available where appropriate.','Observe → validate context → staff review → documented action.','Documentation burden; interruptions; false signals; consent experience.','Flexible bed and recovery zones, clinical access and utilities, replaceable sensing and network pathways, privacy zones and manual alternatives.','If the bed is no longer the center of every interaction, what must remain within reach and what could move to the care edge?','Bedside nursing, privacy, patient safety, informatics, patients','Digital Health, ICT, architecture, clinical engineering'],
['Virtual care at the point of need','connected-2','Bringing remote clinical expertise into the patient relationship without replacing essential bedside care.','Remote consultations depend on separate devices and scheduled sessions.','Integrated communication could connect bedside and remote teams for appropriate tasks.','Distributed expertise might follow the patient across rooms, clinics and home.','Request help → connect expert → local action → agreed follow-up.','Time to advice; completed follow-up; patient and staff experience.','Acoustic and visual privacy, inclusive camera/display placement, robust connectivity and bedside fallback.','Which interactions should always remain human and in person?','CNO, virtual care, bedside team, specialists, patients','Clinical planning, architecture, ICT, Digital Health'],
['Responsive environments','H09','Building systems and room controls adaptable to changing care needs and personal preferences.','Fixed lighting, controls and equipment layouts serve defined room types.','Configurable controls and modular interfaces could support multiple workflows.','Adaptable infrastructure might enable reassignment of suitable room functions with less disruption.','Change in need → adjust approved setting → confirm safe environment.','Reconfiguration disruption; comfort; usability; maintenance burden.','Replaceable systems, accessible service zones, flexible mounting and manual overrides.','What would we protect now if the room’s purpose changed twice in its lifetime?','Facilities, nursing, infection prevention, clinical engineering, patient experience','Architecture, interiors, MEP, ICT, Digital Health'],
['Clinical team support','H06','Shared care context, task allocation and escalation at the point of care.','Bedside teams switch between systems and interruptions.','Relevant tasks and context could be shared with local and remote support.','Teams might allocate suitable work dynamically while keeping decision responsibility clear.','Need identified → task assigned → response → closed loop.','Duplicate work; time for care; missed escalation; alert burden.','Team collaboration zones, bedside access, device integration options and acoustic privacy.','What work could disappear before we add more technology to the room?','Bedside nursing, operational leads, informatics, safety, clinical engineering','Clinical planning, Digital Health, architecture, ICT'],
['Connected transitions','visual-transition','Continuity of the care plan beyond the patient room, including family and receiving teams.','Discharge information is assembled across separate teams and visits.','Shared preparation and remote education could support a confirmed transition.','Context and support might follow a patient home or to the next care setting, with consent.','Prepare → confirm readiness → handoff → follow-up.','Understanding of next steps; missed follow-up; waiting for discharge.','Private education and family spaces, accessible communication, flexible transition zones.','What if the room were only one stop in the care environment?','Case management, nursing, home care, patient experience, receiving providers','Clinical planning, design, Digital Health, operations']
];
const orExtras=[
['Context-aware controls and shared situational cues.','Setup → context → reviewed response.','Setup interruptions; team clarity.','Perioperative nursing, anesthesia, surgeons, informatics','Architecture, ICT, clinical engineering, Digital Health','What should the room understand without introducing more distractions?'],
['Robotic workflows and flexible intervention infrastructure.','Setup → intervention → equipment turnover.','Changeover time; reconfiguration burden.','Perioperative leadership, surgeons, sterile processing','Medical planning, architecture, engineering','What if the next robot does not fit the room we design today?'],
['Spatial data and visual guidance for collaborative decisions.','Acquire image → interpret → share context.','Time to shared interpretation; workflow interruptions.','Surgeons, imaging, anesthesia, informatics','Architecture, ICT, clinical engineering','What if the team could see the same spatial context anywhere?'],
['Predictive coordination across the surgical ecosystem.','Schedule → confirm readiness → adapt → turnover.','Delayed starts; readiness; resource conflicts.','Perioperative operations, staffing, sterile processing','Operations, architecture, Digital Health','What if rooms were scheduled around actual readiness?'],
['Coordinated movement of materials and appropriate loads.','Request → dispatch → handoff.','Staff travel time; missing supplies; wait.','Supply chain, sterile processing, transport','Architecture, operations, engineering','What if supply movement became a shared system?'],
['Remote access to appropriate specialists and team collaboration.','Request expertise → connect → decide → follow up.','Time to specialist advice; team clarity.','Surgeons, clinical education, privacy','Architecture, ICT, Digital Health','What if expertise traveled rather than people?'],
['Contextual review and learning with consent.','Capture approved context → review → improve.','Review participation; documentation burden.','Perioperative teams, education, privacy','Architecture, ICT, Digital Health','What if every case could inform the next without compromising trust?'],
['Procedural models beyond conventional room boundaries.','Assess setting → prepare → deliver → escalate.','Access; preparation disruption; safety.','Clinical leadership, ambulatory teams, facilities','Medical planning, architecture, engineering','Which procedures might no longer need a conventional OR?'],
['Infrastructure designed for uncertain technology and care models.','Identify change → access services → reconfigure.','Disruption; adaptability; maintenance burden.','Facilities, clinical engineering, perioperative leads','Architecture, MEP, ICT, Digital Health','What building decisions could close off future options?'],
['Shared information and patient-team connection across the journey.','Prepare → procedure → recovery → follow-up.','Handoff reliability; understanding.','Patients, perioperative nursing, case management','Clinical planning, architecture, Digital Health','What information should travel with the patient?']
];
const studioScenarios={or:futures.map((t,i)=>[t[0],t[1],orExtras[i][0],...t.slice(2,5),orExtras[i][1],orExtras[i][2],t[5],orExtras[i][5],orExtras[i][3],orExtras[i][4]]),care:careScenarios,patient:patientScenarios};
const studioMatrix=[
['Ambient intelligence','Context-aware sensing and interface design',[0,5,1]],
['Robotics & mobility','Assisted movement and changing equipment',[1,3,null]],
['Spatial intelligence','Shared spatial context and navigable environments',[2,1,3]],
['Predictive intelligence','Anticipate needs and capacity constraints',[3,0,4]],
['Distributed expertise','Local and remote teams work together',[5,2,2]],
['Adaptive infrastructure','Protect options for changing care models',[8,4,3]]
];
const translationStudio=[
[['care',1],['care',0],['care',5],['care',2]],
[['patient',0],['patient',4],['patient',2]],
[['care',0],['care',1],['care',2]],
[['care',4],['patient',4],['patient',2]],
[['care',3],['care',3],['care',1]],
[['or',0],['or',1],['or',5]]
];
const translatorStudio=['care','patient','care','patient','care','or'];

// Visual contexts are conversation cues, not claims that a technology is available at a particular horizon.
const horizonImages={
or:[
['H10','H01','H04'],
['robotics-today','robotics-five','robotics-ten'],
['visual-imaging','H03','H02'],
['H10','H04','operations-2'],
['H05','H04','operations-2'],
['H10','H06','connected-2'],
['H10','H03','H06'],
['H10','H02','connected-2'],
['infrastructure-today','infrastructure-five','infrastructure-ten'],
['visual-readiness','H07','connected-1']
],
care:[
['care-stage-0','care-stage-1','care-stage-2'],
['visual-arrival','legible-wayfinding','connected-1'],
['visual-readiness','connected-2','H06'],
['H05','supervised-mobility','operations-2'],
['care-stage-0','work-0','care-stage-2'],
['care-stage-0','command-center','care-stage-2']
],
patient:[
['patient-stage-0','patient-stage-1','patient-stage-2'],
['patient-stage-0','patient-stage-1','ambient-spatial-ten'],
['patient-stage-0','patient-stage-1','connected-2'],
['patient-stage-0','H09','patient-stage-2'],
['patient-stage-0','H06','patient-stage-2'],
['visual-readiness','visual-transition','connected-2']
]
};
const visualDescriptions={
'care-stage-0':'Staff working at separate hospital operations desks.',
'care-stage-1':'Interdisciplinary team coordinating care around a shared display.',
'care-stage-2':'Distributed team station with local and remote coordination.',
'patient-stage-0':'Patient and nurse in a conventional inpatient room.',
'patient-stage-1':'Patient room with discreet sensing, integrated controls and remote clinician.',
'patient-stage-2':'Adaptable, human-centred patient environment with bedside conversation and family space.',
'ambient-spatial-ten':'Illustrative recovery suite with a distinct clinical bed zone, a central recovery and conversation area, and connected consultation and support at the room edge.',
'H01':'Procedural room with adjacent control and monitoring station.',
'H02':'Hybrid operating room with surgical imaging and robotic equipment.',
'H03':'Clinical team collaborating around spatial anatomy imagery.',
'H04':'Procedural team with shared operational displays.',
'H05':'Supplies, manual cart and automated material transport.',
'H06':'Remote specialist participating in a clinical team discussion.',
'H07':'Patient, bedside nurse and connected clinical interface.',
'H09':'Accessible building service and equipment infrastructure.',
'H10':'Operating team working around patient and monitoring systems.',
'visual-readiness':'Patient and family discussing the care plan with a clinician.',
'visual-imaging':'Patient receiving diagnostic imaging.',
'visual-arrival':'Patient entering a care setting with staff support.',
'visual-transition':'Patient and family leaving a care setting.',
'legible-wayfinding':'Accessible hospital arrival and wayfinding.',
'operations-2':'Illustrated campus-wide network of operations and care services.',
'connected-1':'Illustrated connected clinical service network.',
'connected-2':'Consult room with integrated remote specialist.',
'work-0':'Shared collaborative and private team workspaces.',
'command-center':'Hospital command center with shared information displays.',
'supervised-mobility':'Concept for staff-supervised assisted patient movement.'
};
