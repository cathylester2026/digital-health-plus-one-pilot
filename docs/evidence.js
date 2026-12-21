// Publicly documented precedents; design implications are discussion hypotheses, not facts about the projects.
// Maturity is use-case specific; not a calendar forecast, certification or product selection.
const flagshipEvidence={
'or:1':{
title:'Robotics and the future of intervention',
decision:'If the intervention changes, does it still need the same room, support spaces and care pathway?',
design:[
['Space & clinical program','Room geometry, equipment sweeps, anesthesia and emergency access; dedicated versus shared rooms; prep/recovery and instrument flow.','H02','Compare approved procedure mix and a future modality in a full-scale workflow mock-up.'],
['Structure & replacement','Equipment and ceiling loads, grid, service zones, equipment movement and replacement routes.','H08','Verify candidate load and replacement envelopes before structural and stacking decisions harden.'],
['MEP & infection prevention','Power, gases, heat, ventilation, cleaning, service isolation and access.','H09','Test alternative equipment envelopes against safe environmental and maintenance requirements.'],
['Digital & team operations','Imaging, device interfaces, local control, AV, network resilience, fleet readiness and reprocessing.','H03','Prove team roles, instrument turnaround, loss of connectivity and local rescue before activation.']
],
cases:[
{title:'UC Davis Health · 48X Complex',status:'Built / opened 2025',kind:'Facility design evidence',image:'robotics-five',fact:'The outpatient surgery complex opened in July 2025; its 14 operating rooms are designed to accommodate robotic technology. The design team describes universal integrated rooms alongside hybrid and robotic ORs.',implication:'Explore flexible procedure rooms and an ambulatory service model together; do not equate robotic readiness with one dedicated room for every device.',sources:[['Health system project record','https://health.ucdavis.edu/facilities/projects/48x-complex'],['Design team project description','https://smithgroup.com/projects/uc-davis-health-48x-complex']]},
{title:'UVA Health · histotripsy',status:'Clinical use announced 2025',kind:'Alternative intervention precedent',image:'robotics-ten',fact:'UVA reported introducing non-invasive focused ultrasound treatment for selected liver tumors in March 2025 through its interventional radiology service.',implication:'Test whether selected future interventions change the procedure setting, imaging, anesthesia, recovery and referral pathway. This is not evidence that conventional surgery disappears.',sources:[['UVA Health announcement','https://med.virginia.edu/department-news/uva-is-1st-in-virginia-to-offer-histotripsy-an-innovative-treatment-for-liver-tumors']]}
],
maturity:[
['Conventional baseline','Approved clinical program and conventional interventions remain the reference.','Map case mix, outcomes, staffing, room constraints and rescue pathway.'],
['Point robotic assistance','An approved modality is supported in selected rooms with trained local teams.','Prove equipment clearances, local rescue, competencies and instrument workflow.'],
['Integrated procedural ecosystem','Multiple approved modalities share reliable interfaces, resources and selected adaptable spaces.','Validate scheduling, reconfiguration, connectivity, cleaning and turnaround.'],
['Networked intervention','Eligible cases and expertise may be coordinated across appropriate settings, with accountable local care.','Validate eligibility, governance, referral, transfer, consent, local rescue and downtime.'],
['Bounded adaptive intervention','Selected advanced assistance or modality changes are evaluated within explicit, approved limits.','Require evidence, regulatory and clinical authorization, oversight, fallback and monitored performance.']
],protect:'Protect the approved clinical program and physically recoverable options; provision future interfaces only when justified. Avoid assuming remote control, autonomy or reduced OR count.'
},
'care:0':{
title:'Capacity intelligence',
decision:'Are we designing more beds, or designing the capability to make staffed capacity usable across services?',
design:[
['Planning & capacity','Usable staffed capacity, surge options, alternative care settings and shared support rather than licensed bed count alone.','H04','Model demand, skill mix, bed readiness and discharge constraints against the approved baseline.'],
['Care transitions','Arrival, diagnostic and discharge pathways, adaptable waiting and transfer space; transport and environmental-services handoffs.','connected-1','Walk a delayed admission and discharge end to end; identify space and workflow bottlenecks.'],
['Coordination topology','Central hub, distributed team workpoints or hybrid approach; collaboration, privacy, acoustics, sightlines and lighting.','care-stage-1','Map who makes each decision and where, under routine and surge conditions.'],
['Data & resilient infrastructure','Interoperable readiness signals, adaptable displays, connectivity, status sources and downtime communications.','care-stage-2','Demonstrate closed-loop acknowledgement and recovery when data or systems are unavailable.']
],
cases:[
{title:'Johns Hopkins · Judy Reitz Capacity Command Center',status:'Operational / expanded model',kind:'Built environment + operating model',image:'care-stage-1',fact:'Johns Hopkins describes a purpose-designed center with shared workstations, acoustic treatment, adjustable lighting and flexible flooring. In 2025 it reported system-wide capacity dashboards replacing its legacy display platform.',implication:'Separate the durable collaboration environment from a shorter-lived analytics platform; design for central and distributed decision-making.',sources:[['Physical design and operating model','https://www.hopkinsmedicine.org/c3'],['2025 enterprise dashboard rollout','https://it.johnshopkins.edu/featured-articles/epic-capacity-management-dashboards-go-live-system-wide/']]},
{title:'Humber River Health · Command Centre',status:'Operational / reported 2024',kind:'Operational precedent',image:'operations-2',fact:'Humber reports a central operations system that monitors risks and gives decision-makers real-time information. It attributes improved flow and the equivalent of 35 beds of capacity in its first year to the initiative.',implication:'Before expanding beds or waiting space, test whether better coordination releases existing staffed capacity. The reported result is institution-specific, not transferable or an independent causal estimate.',sources:[['Hospital report','https://www.hrh.ca/2024/08/27/the-heart-of-humber-besides-its-people/']]}
],
maturity:[
['Descriptive','Reconcile current occupancy, staffed capacity and demand, even if manually.','Agree definitions, trusted sources and ownership.'],
['Diagnostic','Identify where delays and unready resources are occurring across services.','Validate timely status, accountable handoffs and consistent data.'],
['Predictive','Forecast demand, staffing or bed readiness with reviewed predictions.','Test reliability, uncertainty and false signals against observed operations.'],
['Prescriptive','Recommend placement, staffing or routing actions; authorized people decide.','Exercise cross-service action, escalation, exceptions and closure.'],
['Bounded orchestration','Automate selected low-risk coordination steps under approved constraints.','Prove auditability, override, resilience and ongoing operational governance.']
],protect:'Make information and decisions portable. Protect collaboration, flexible workpoints and pathways without assuming one permanent command center or a reduced bed program.'
},
'patient:1':{
title:'Ambient intelligence',
decision:'What should care environments understand without asking staff or patients to become system operators?',
design:[
['Space, sensing & sightlines','Sensor mounting and view coverage, bedside positions, curtains, doors, family zones and room layout.','patient-stage-1','Test representative bed positions, occlusion, accessibility and privacy in a full-scale mock-up.'],
['Patient experience & privacy','Consent, visible recording indicators, patient-accessible controls, non-sensing zones and alternatives to digital interactions.','patient-stage-2','Walk the patient journey, private care, visitors and opt-out scenarios with patients and staff.'],
['Care team workflow','Bedside and virtual team workpoints, display placement, acoustic privacy, escalation, documentation and notification routing.','H06','Test who receives signals, confirms observations and acts; avoid adding duplicate work or alarm burden.'],
['ICT, power & lifecycle','Replaceable mounting, accessible pathways, network capacity, approved edge/cloud architecture and data controls.','H09','Test installation, service access, isolation, failure recovery and migration independent of device selection.']
],
cases:[
{title:'Henry Ford Jackson Hospital · virtual acute care nursing',status:'Launched 2025; additional AI features announced',kind:'Built room retrofit + operating model',image:'patient-stage-1',fact:'Henry Ford reported a hybrid nursing program using smart cameras integrated with existing room TVs, activation indicators and a camera position that changes when idle. Additional ambient keyword and fall-risk features were announced for later rollout.',implication:'Design privacy mechanisms as part of the room, not merely a software feature. Confirm camera/display sightlines, audio and staff escalation before deployment.',sources:[['Health system announcement','https://www.henryford.com/news/2025/09/virtual-nursing-model-launches']]},
{title:'Houston Methodist · care redesign',status:'Use cases in operation and testing',kind:'Ambient sensing precedent',image:'patient-stage-2',fact:'Houston Methodist describes room-based monitoring used in fall prevention, hand hygiene and clinical documentation, alongside testing of further sensing applications.',implication:'Treat different sensing use cases independently; a shared infrastructure may accommodate new uses, but coverage, consent, risk and clinical verification differ.',sources:[['Innovation center care-redesign program','https://www.houstonmethodist.org/center-for-innovation/our-work/care-redesign/']]}
],
maturity:[
['Manual baseline','Clinicians observe and record events; patient controls are separate.','Understand what is captured, by whom, and what should never be sensed.'],
['Connected point use','A defined virtual interaction or observation function is validated in a selected setting.','Test accessibility, notification, privacy, consent and staff response.'],
['Integrated context','Approved room signals connect to role-based clinical workflows with verification.','Validate the signal, identity, documentation approval and false alerts.'],
['Contextual assistance','Relevant context or recommendations are surfaced for human review.','Demonstrate clinical performance, consent, bias review and workflow acceptance.'],
['Bounded responsive environment','Selected low-risk actions may be coordinated by the environment within approved boundaries.','Require clinical governance, audit, manual override, monitoring and safe fallback.']
],protect:'Plan flexible sensor and communication infrastructure, human interaction and consent today; do not commit to continuous capture or autonomous clinical decisions.'
}
};
const readinessAxes=[
['Technology readiness','Is the capability demonstrated and appropriate for the intended use?'],
['Organizational readiness','Are workflow ownership, competency, staffing, approvals and escalation in place?'],
['Facility readiness','Can the physical and digital environment support, maintain and adapt the capability?'],
['Evidence confidence','Does the evidence match this population, setting, risk and outcome?']
];
