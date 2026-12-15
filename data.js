const PLACES=[
{id:"lib",name:"Central Library",type:"Library",f:["ramp","lift","tactile","washroom"],note:"Lift reaches all 3 floors."},
{id:"cs",name:"Computer Science Block",type:"Department",f:["ramp","lift","washroom"],note:"Lift is on the east side."},
{id:"cafe",name:"Main Cafeteria",type:"Food",f:["ramp","washroom"],note:"Step-free entrance on the north side."},
{id:"fee",name:"Admin and Fee Office",type:"Office",f:["ramp","lift","tactile"],note:"Counter 1 is lowered for wheelchair users."},
{id:"mosque",name:"Campus Mosque",type:"Prayer",f:["ramp","washroom"],note:"Wudu area has a ramp."},
{id:"med",name:"Medical Centre",type:"Health",f:["ramp","lift","tactile","washroom"],note:"Open 8 am to 8 pm."}];
const FEAT={ramp:"Ramp",lift:"Lift",tactile:"Tactile path",washroom:"Accessible washroom"};
const ROUTES={
lib:{sf:{mins:7,steps:["Start at the Main Gate and take the paved path on the right.","Walk straight for 150 metres. The path is flat and has a tactile strip.","Turn left at the fountain and use the ramp to the Library entrance.","Enter and take the lift on your right to your floor."]},sh:{mins:4,steps:["Start at the Main Gate and walk straight.","Climb the 12 steps in front of the fountain.","Enter the Library through the main doors."]}},
cs:{sf:{mins:9,steps:["Start at the Main Gate and follow the paved path west.","Pass the Cafeteria and keep left.","Use the ramp on the east side of the CS Block.","Take the lift next to the reception desk."]},sh:{mins:5,steps:["Start at the Main Gate and turn left.","Climb the 8 steps at the front of the CS Block.","Enter through the glass doors."]}},
cafe:{sf:{mins:5,steps:["Start at the Main Gate and take the east path.","Follow the flat path for 100 metres.","Enter through the step-free north entrance."]},sh:{mins:3,steps:["Start at the Main Gate and walk east.","Climb the 4 steps at the front entrance."]}},
fee:{sf:{mins:6,steps:["Start at the Main Gate and take the central path.","Continue past the fountain.","Use the ramp on the left of the Admin Block.","Counter 1 is the lowered counter inside."]},sh:{mins:3,steps:["Start at the Main Gate and walk straight.","Climb the 10 steps to the Admin Block.","Go to any counter."]}},
mosque:{sf:{mins:8,steps:["Start at the Main Gate and take the south-east path.","Follow the tactile strip for 120 metres.","Use the ramp at the mosque gate.","The wudu area is on the left."]},sh:{mins:5,steps:["Start at the Main Gate and cut across the lawn.","Climb the 6 steps at the side gate."]}},
med:{sf:{mins:7,steps:["Start at the Main Gate and take the north path.","Follow the tactile strip to the roundabout.","Use the ramp to the Medical Centre.","Reception is straight ahead, with a lift to the first floor."]},sh:{mins:4,steps:["Start at the Main Gate and walk north.","Climb the 9 steps at the entrance."]}}};
const REPORTS=[
{id:"R-101",type:"Lift out of service",place:"Computer Science Block",desc:"East lift is not working since morning.",status:"Open",date:"2026-12-08"},
{id:"R-102",type:"Ramp blocked",place:"Main Cafeteria",desc:"Bikes are parked on the ramp.",status:"Open",date:"2026-12-09"},
{id:"R-103",type:"Tactile path broken",place:"Central Library",desc:"Tiles are missing near the entrance.",status:"Resolved",date:"2026-12-05"}];
