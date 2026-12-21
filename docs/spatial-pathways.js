// Spatial planning hypotheses for the public-safe pilot. The horizons are
// conversation anchors, not forecasts, requirements, or maturity scores.
// Each entry: stage titles, Today/+5/+10 descriptions, design choice, proof gate.
const spatialPathways = {
  or: [
    {
      titles:['Equipment-centered room','Integrated procedure room','Care-centered intervention environment'],
      stages:['Multiple carts, controls and displays compete with the sterile field and team attention.','Integrated controls and discreet sensing could reduce equipment clutter; keep local control at the point of care.','A configurable procedural core could separate sterile intervention, preparation and remote support rather than moving every person and device into the room.'],
      decision:'Protect a clear sterile work zone, interoperable controls, sensor replacement routes and a reachable manual override. Reserve flexible team/support space at the room edge.',
      proof:'Mock up routine and exception workflows. Test sterile access, visibility, control ownership, manual recovery and interruption burden before removing equipment or space.'
    },
    {
      titles:['Robot-specific setup','Shared robotic infrastructure','Reconfigurable intervention suite'],
      stages:['Dedicated systems, carts, teams and storage shape the room around current robotic platforms.','Flexible access, adaptable mounting and distributed equipment staging could support multiple robotic setups.','An intervention suite could change configuration between approved procedures, with selected support and equipment outside the sterile core.'],
      decision:'Protect structural and utility adaptability, service access, clear equipment transfer routes and safe clearances rather than designing to a single robot envelope.',
      proof:'Run swept-path, docking, emergency conversion and turnover simulations with the actual clinical team; test support requirements for different equipment configurations.'
    },
    {
      titles:['Images at separate workstations','Shared spatial planning','Integrated procedure and planning zones'],
      stages:['Imaging and anatomy are interpreted on separate screens or outside the procedure room.','Shared spatial models could support collaborative preparation, while image quality and verified registration remain essential.','A connected planning zone and sterile procedure zone could share verified anatomy context without requiring every participant to surround the table.'],
      decision:'Protect sightlines, configurable displays, network and image interfaces, and an adjacent collaborative space with appropriate access controls.',
      proof:'Compare team comprehension, image registration integrity, line of sight and distraction in realistic simulations; maintain conventional image review if guidance fails.'
    },
    {
      titles:['Schedule-led suite','Readiness-led coordination','Perioperative readiness commons'],
      stages:['Rooms, instruments, staff and patients are scheduled through separate queues and waiting areas.','Shared readiness information could coordinate pre-op, sterile processing, staffing and turnover around exceptions.','Flexible prep and recovery zones around an intervention core could adjust to actual readiness and demand rather than treating fixed rooms as separate queues.'],
      decision:'Protect adaptable preparation and recovery capacity, clear transfer routes and shared local workpoints. Do not assume fewer rooms before demand is validated.',
      proof:'Simulate arrivals, delays, urgent cases and downtime; compare staffed readiness, first-case delays, queue lengths and recovery bottlenecks.'
    },
    {
      titles:['Manual supply trips','Assisted logistics routes','Shared service network'],
      stages:['Staff fetch supplies and instruments along mixed clinical and service circulation.','Supervised transport and tracked staging could connect sterile supply, storage and procedure teams.','Coordinated service-edge hubs could deliver approved loads near care zones without routing routine material trips through every clinical room.'],
      decision:'Protect separate clean/soiled flows, staging, service lift interfaces, charging capacity and recovery paths without allocating permanent space to one vehicle type.',
      proof:'Model representative loads, traffic peaks, infection prevention, failed handoffs and blocked routes. Measure staff travel and delivery reliability with manual recovery.'
    },
    {
      titles:['Expertise travels to the room','Connected team support','Distributed intervention team'],
      stages:['Specialists and observers often travel, wait or crowd the procedural room to participate.','Integrated communication could allow suitable review and consultation from nearby support spaces or remote sites.','A network of procedure, planning and consultation nodes could distribute appropriate expertise while clinical responsibility remains local.'],
      decision:'Protect protected communication zones, acoustics, clinical sightlines, accessible interfaces and suitable adjacent space for in-person or remote collaboration.',
      proof:'Exercise connectivity loss, emergency escalation, consent, local responsibility and communication latency; verify which activities require physical presence.'
    },
    {
      titles:['Case review after the event','Context-linked team learning','A learning loop beside intervention'],
      stages:['Case review and education often happen after staff reconstruct events in a separate room.','Consent-based contextual review could make debriefs timely, with approved data separated from routine surveillance.','A nearby private team learning zone could support preparation, reflective review and recurring improvement without occupying the sterile core.'],
      decision:'Provide private review space, controlled capture and display interfaces, explicit consent boundaries and replaceable storage/network pathways.',
      proof:'Evaluate capture accuracy, access, retention, staff acceptance and the burden of review; measure improvements only against defined baselines.'
    },
    {
      titles:['Central procedure rooms','Selected distributed intervention','Network of capable local suites'],
      stages:['Appropriate procedures are concentrated in designated rooms with dedicated staff and infrastructure.','Selected workflows could use other qualified settings with connected expertise and standardized escalation.','A network of acuity-appropriate local suites could perform eligible interventions with shared support and rapid transfer to higher-acuity care when required.'],
      decision:'Protect adaptable clinical access, utility capacity, infection prevention and escalation routes. Define which intervention types must remain centralized before reducing specialized space.',
      proof:'Validate case mix, licensure and clinical requirements with responsible specialists; rehearse conversion, recovery and emergency transfer.'
    },
    {
      titles:['Fixed equipment services','Replaceable service modules','Adaptable infrastructure platform'],
      stages:['Services designed for current equipment can make replacement disruptive to clinical areas.','Accessible utility and mounting modules could help teams change approved equipment with less construction.','A durable structural and service framework could support repeated changes in clinical layouts without rebuilding every affected room.'],
      decision:'Protect accessible non-clinical maintenance routes, documented spare capacity, demountable interfaces and physical separation of services that need independent replacement.',
      proof:'Test replacement scenarios and outage isolation, structural loads, utility margins and lifecycle cost. Verify safe continued operation of adjacent spaces.'
    },
    {
      titles:['Disconnected touchpoints','Shared perioperative journey','Connected preparation and recovery network'],
      stages:['Preparation, intervention and recovery rely on separate communications and patient handoffs.','Accessible shared milestones could support patients and teams before arrival, during care and at discharge.','A coordinated journey could shift appropriate preparation and recovery interactions into private remote or local care spaces rather than concentrating all support in the suite.'],
      decision:'Protect private family education, accessible communication, flexible transition space and a human escalation route; do not substitute self-service for needed support.',
      proof:'Trace an entire patient journey including accessibility, language, consent, missed handoffs and transition delays; test alternatives for patients who cannot connect digitally.'
    }
  ],
  care:[
    {
      titles:['Department-led queues','Shared capacity visibility','Distributed capacity ecosystem'],
      stages:['Bed, staffing and demand forecasts are reconciled at separate departmental workpoints.','Shared readiness signals could support proactive staffed placement and coordinated decisions.','A distributed care model could assign appropriate care to staffed hospital, ambulatory or home settings, with local coordination and in-person escalation nodes.'],
      decision:'Protect flexible staffed care zones, shared coordination workpoints, interoperable readiness interfaces and safe transfer routes instead of equating capacity with bed count.',
      proof:'Simulate surge, acuity, staffing, transport and home eligibility; compare unmet demand and delayed placement with no reduction in safety.'
    },
    {
      titles:['Independent waiting areas','Aligned transition milestones','Flow-centered care pathways'],
      stages:['Waiting accumulates between independently managed diagnostic and treatment services.','Shared milestones could coordinate readiness and transport, with patient-directed wayfinding.','Flexible arrival and transition points could serve several eligible pathways with active exception support rather than assigning every service its own waiting queue.'],
      decision:'Protect accessible routes, flexible waiting/transfer capacity, privacy and real-time assistance. Do not eliminate seating before variability and access needs are measured.',
      proof:'Trace representative patients, including delayed and accessible journeys; model peak waits, missed handoffs, congestion and manual support.'
    },
    {
      titles:['Visit-centered clinics','Connected consultation points','Care distributed across settings'],
      stages:['Physical visits and virtual appointments often use different schedules, rooms and workstreams.','Private local consult rooms could connect remote expertise with on-site clinical support.','Care could move between local evaluation, remote expertise, community or home follow-up, with suitable physical hubs and urgent return pathways.'],
      decision:'Protect adaptable local consultation space, clinical assessment access, resilient connectivity and privacy; validate which work can safely be delivered remotely.',
      proof:'Compare travel, accessibility, completion and escalation for eligible populations; rehearse connectivity failure and in-person conversion.'
    },
    {
      titles:['Manual service movement','Supervised assisted journeys','Connected mobility and service hubs'],
      stages:['Staff and carts share corridors and lifts, with routine trips queued by manual dispatch.','Approved assisted carts and supervised patient movement could use sequenced routes and reliable destination handoff.','A coordinated mobility/service network could use transfer hubs, distributed staging and accessible lift interfaces while preserving safe manual paths.'],
      decision:'Protect service circulation, passing and turning space, charging and staging, clear patient transfer points and clean/soiled segregation without committing to autonomous beds.',
      proof:'Test human supervision, obstruction, emergency stop, transfer responsibility, infection prevention and accessibility under actual corridor and lift conditions.'
    },
    {
      titles:['Department-centered staffing','Shared task and team spaces','Distributed skills and support'],
      stages:['Teams work from fixed stations, with interruptions and escalation across separate channels.','Shared workload signals and nearby private workpoints could support local and remote team collaboration.','Appropriate work could follow the patient across flexible clinical neighborhoods, with accessible bedside care, distributed support and staff respite.'],
      decision:'Protect adaptable team workpoints, acoustic privacy, line of sight, supply proximity and human escalation; avoid interpreting coordination as an assumed staffing reduction.',
      proof:'Measure time for direct care, duplication, workload and staff experience; rehearse workload spikes and local response when remote support is unavailable.'
    },
    {
      titles:['Central dashboard and calls','Coordinated exception response','Distributed operational awareness'],
      stages:['Separate control rooms and dashboards create handoffs between people who detect and resolve issues.','Shared exception signals could reach local teams with accountable enterprise coordination.','Decision-making could be distributed across clinical neighborhoods and resilient coordination nodes instead of relying on a single room full of screens.'],
      decision:'Protect flexible local workpoints, resilient connectivity, private exception handling and a fallback coordination location; distinguish shared awareness from surveillance.',
      proof:'Rehearse loss of the central display or network, assign responsible roles, measure acknowledgement and resolution, and test escalation of conflicting signals.'
    }
  ],
  patient:[
    {
      titles:['Staff-dependent room','Accessible room controls','Patient-directed care and recovery'],
      stages:['Patients rely on staff visits, call systems and printed information for everyday choices.','Reachable, multilingual and accessible interfaces could support simple choices with an equivalent human alternative.','A room could offer distinct rest, recovery, family and care-discussion zones so eligible patients can participate outside the bed without losing access to help.'],
      decision:'Protect accessible controls, circulation and transfer zones, family seating and privacy, and reachable non-digital assistance.',
      proof:'Test with varied mobility, vision, hearing, language and cognitive needs; compare understanding, ability to request help and response time.'
    },
    {
      titles:['Bed-centered care','The connected room','A multi-zone care environment'],
      stages:['Care is organized around the bed; staff observe, document and manage separate equipment.','Integrated sensors and interfaces could simplify the bed-centered room and return attention to the patient.','A multi-zone environment could support care at the bed, in a recovery area or at a connected consultation point, with ambient context and clinical supplies available where appropriate.'],
      decision:'Protect flexible bed and recovery zones, clinical access and utilities, replaceable sensing and network pathways, privacy zones and manual alternatives.',
      proof:'Test everyday and exception workflows with patients and staff, including consent withdrawal, incorrect signals, loss of connectivity and local clinical response.'
    },
    {
      titles:['Separate video equipment','Integrated bedside connection','Distributed expertise at the care edge'],
      stages:['Remote consultations depend on separate devices, scheduled sessions and staff arranging the connection.','Integrated, consented communication could connect remote and local clinicians without placing a cart in every room.','A connected consult or team-support zone could bring appropriate expertise to patients and local clinicians while still protecting bedside examination, privacy and human contact.'],
      decision:'Protect privacy and acoustics, camera/display positions, local controls, clinical exam access and the ability to switch to in-person care.',
      proof:'Rehearse connection failure, patient consent, accessibility, clinical response and handoff responsibility; measure time to expertise and completed follow-up.'
    },
    {
      titles:['Fixed room configuration','Configurable room settings','Flexible clinical and recovery zones'],
      stages:['Fixed lighting, controls, storage and equipment layouts limit how rooms support different needs.','Configurable controls and replaceable interfaces could adapt comfort and selected workflows within approved room functions.','Flexible room zones could support different eligible care or recovery configurations, with service access and safe clinical utilities available where needed.'],
      decision:'Protect replaceable mounting and services, clinical access, independent manual overrides and privacy; do not assume every room can change acuity or infection status.',
      proof:'Test conversion time, staffing, infection prevention, utility and regulatory constraints, maintenance access and local control before changing a room designation.'
    },
    {
      titles:['Bedside tasks in isolation','Local and remote support','Team support at the care edge'],
      stages:['Bedside staff switch among separate systems and workpoints while handling calls and routine tasks.','Shared tasks, supplies and context could connect the bedside to local or remote support.','A care neighborhood could offer a patient-facing clinical zone plus nearby private team work and remote collaboration zones, reducing selected non-care travel.'],
      decision:'Protect clear bedside access, private team workpoints, supplies near care, device integration and local accountability for escalation.',
      proof:'Time direct care, duplicated tasks and interruptions; practice workload spikes and missed escalation with remote support unavailable.'
    },
    {
      titles:['Discharge from the room','Coordinated transition support','Care extends into the next setting'],
      stages:['Discharge information is assembled by separate teams, often with family and patient education at the bedside.','Shared readiness and accessible education could support more reliable handoff to receiving teams.','A private transition/consultation point could connect the patient, family and next setting before departure, with alternative follow-up channels and accountable escalation.'],
      decision:'Protect accessible private education space, family participation, assessment and transport access, and non-digital transition support; preserve necessary bedside teaching.',
      proof:'Trace language and accessibility needs, understanding of next steps, successful handoff and follow-up; rehearse inability to connect or return.'
    }
  ]
};
// Keep the single source of truth for screen, enlarged image, and exports.
for (const [id, paths] of Object.entries(spatialPathways)) {
  paths.forEach((path,n)=>studioScenarios[id][n].splice(3,3,...path.stages));
}

// Original concept renders showing specific spatial consequences, not real projects.
const spatialVisuals=[
  ['or',0,'or-context-ten','Illustrative procedural core with integrated clinical control and a separate team-support workpoint.'],
  ['or',2,'or-spatial-ten','Illustrative sterile procedure core beside a separate connected spatial planning zone.'],
  ['or',3,'or-readiness-ten','Illustrative perioperative readiness commons with adjacent prep and recovery bays and procedure doors.'],
  ['or',7,'or-distributed-ten','Illustrative smaller local intervention suite with a remote specialist and clinical transfer access.']
];
for(const [id,n,asset,description] of spatialVisuals){
  horizonImages[id][n][2]=asset;
  visualDescriptions[asset]=description;
}
Object.assign(visualDescriptions,{
  'robotics-today':'Illustrative robotic operating room with dedicated equipment and setup.',
  'robotics-five':'Illustrative procedure suite with integrated robotic and imaging infrastructure.',
  'robotics-ten':'Illustrative reconfigurable intervention space and flexible shared team workpoints.',
  'infrastructure-today':'Illustration of fixed building services in a technical corridor.',
  'infrastructure-five':'Illustration of accessible modular utility equipment in a service corridor.',
  'infrastructure-ten':'Illustration of a service framework allowing independent equipment access and replacement.'
});
const carePatientSpatialVisuals=[
  ['care',0,'care-capacity-ten','Illustrative local care neighborhood with adaptable treatment bays and remote coordination at a shared team workpoint.'],
  ['care',1,'care-flow-ten','Illustrative arrival and transition commons with accessible routes, staffed assistance, flexible seating and private alcoves.'],
  ['care',3,'care-mobility-ten','Illustrative supervised patient transfer beside service lifts, recessed supply staging and accessible circulation.'],
  ['care',5,'care-awareness-ten','Illustrative clinical neighborhood with local workpoints and a private interdisciplinary coordination room.'],
  ['patient',0,'patient-agency-ten','Illustrative patient-directed recovery zone with reachable controls, family seating, nurse and separate clinical bed zone.'],
  ['patient',2,'patient-virtual-ten','Illustrative private connected consultation alcove beside a clinical bed zone.'],
  ['patient',3,'patient-responsive-ten','Illustrative adaptable suite with movable service and privacy module separating a clinical bed zone and recovery activities.'],
  ['patient',4,'patient-team-ten','Illustrative adjacent clinical zone, recessed supplies and hand hygiene, and separate team collaboration room with remote expertise.']
];
for(const [id,n,asset,description] of carePatientSpatialVisuals){
  horizonImages[id][n][2]=asset;
  visualDescriptions[asset]=description;
}
