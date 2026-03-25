export const HANDBOOK_META = {
  title: "California Driver's Handbook",
  year: "2025",
  revised: "August 11, 2025",
  attribution:
    "California Driver's Handbook, California Department of Motor Vehicles, licensed under CC BY-NC 4.0.",
};

export const QUESTION_BANK = [
  {
    id: "q01",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "When you apply for an original California driver's license, what kind of knowledge test do you take?",
    choices: [
      "A multiple-choice test based on handbook material.",
      "An oral interview with a DMV examiner only.",
      "A behind-the-wheel test with no written portion."
    ],
    answer: 0,
    explanation:
      "The handbook says original applicants must pass a knowledge test made up of multiple-choice questions.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q02",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "How many chances do you get to pass the knowledge test before you have to reapply?",
    choices: [
      "Two attempts.",
      "Three attempts.",
      "Unlimited attempts within one year."
    ],
    answer: 1,
    explanation:
      "California allows three attempts to pass the knowledge test before a new application is required.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q03",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "If you are a minor and fail the knowledge test, when may you retake it?",
    choices: [
      "The next business day.",
      "After 48 hours.",
      "After seven days, not counting the day you failed."
    ],
    answer: 2,
    explanation:
      "Minors must wait seven days to retake a failed knowledge test, not including the day of failure.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q04",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "Which item is required on the day of your behind-the-wheel drive test?",
    choices: [
      "Proof of insurance and vehicle registration for the test vehicle.",
      "A video recording device mounted on the dashboard.",
      "A written recommendation from a driving school."
    ],
    answer: 0,
    explanation:
      "You must bring a safe vehicle plus valid proof of insurance and registration for the drive test.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q05",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "During a California knowledge test, which of these is not allowed?",
    choices: [
      "Using the California Driver's Handbook or a cell phone.",
      "Reading each question twice.",
      "Wearing corrective lenses."
    ],
    answer: 0,
    explanation:
      "Testing aids such as a handbook or cell phone are not allowed during the knowledge test.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q06",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "For the first 12 months after getting a provisional license, when may you not drive unless an exception applies?",
    choices: [
      "Between 11 p.m. and 5 a.m.",
      "Between 9 p.m. and 6 a.m.",
      "Between midnight and 6 a.m."
    ],
    answer: 0,
    explanation:
      "A provisional driver may not drive between 11 p.m. and 5 a.m. during the first 12 months, unless an exception applies.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q07",
    section: "Section 4: Changing, Replacing, and Renewing Your Driver's License",
    category: "testing",
    prompt: "If you move, how quickly must you notify the DMV of your new address?",
    choices: [
      "Within 10 days.",
      "Within 15 days.",
      "By the next registration renewal."
    ],
    answer: 0,
    explanation:
      "The handbook says you must notify DMV of an address change within ten days.",
    citation: "California Driver's Handbook (2025), Section 4: Changing, Replacing, and Renewing Your Driver's License"
  },
  {
    id: "q08",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "Which advanced driver-assistance feature is not permitted to do the work for you during the drive test?",
    choices: [
      "Backup cameras and blind spot monitors.",
      "Automated parking and lane-departure technology.",
      "Standard seat belt reminders."
    ],
    answer: 1,
    explanation:
      "The drive test measures your driving skill, so technologies like automated parking and lane-departure assistance are not permitted to perform the task for you.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q09",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When may you legally cross a single set of double solid yellow lines?",
    choices: [
      "To pass a slower vehicle whenever the road looks clear.",
      "To enter or leave a driveway or private road, or to make a U-turn when legal.",
      "To move into the fastest lane during rush hour."
    ],
    answer: 1,
    explanation:
      "You generally stay to the right of double solid yellow lines, but you may cross a single set to enter or leave a driveway or private road, or to make a legal U-turn.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q10",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What do double solid white lines mean?",
    choices: [
      "You may cross them if traffic is light.",
      "They mark a lane barrier that you should not cross.",
      "They mark a temporary construction lane only."
    ],
    answer: 1,
    explanation:
      "Double solid white lines mean a lane barrier, such as between regular traffic and an HOV lane. You should not change lanes across them.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q11",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Who may use an HOV lane when the posted rules otherwise apply?",
    choices: [
      "Only cars with at least three people, never motorcycles.",
      "Motorcycles, unless signs say otherwise.",
      "Any vehicle traveling faster than surrounding traffic."
    ],
    answer: 1,
    explanation:
      "The handbook specifically says motorcycles may use HOV lanes unless otherwise posted.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q12",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "How far may you drive in a center left-turn lane?",
    choices: [
      "No more than 200 feet.",
      "No more than 500 feet.",
      "As long as needed to merge with traffic."
    ],
    answer: 0,
    explanation:
      "A center left-turn lane is only for preparing and making a left turn or U-turn, and you may drive in it for only 200 feet.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q13",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When is it legal to drive in a bicycle lane?",
    choices: [
      "Only to pass traffic when your lane is blocked.",
      "Only when parking is permitted, entering or leaving the road, or within 200 feet of a turn.",
      "Any time there are no bicyclists in the lane."
    ],
    answer: 1,
    explanation:
      "California allows drivers to enter a bike lane for specific reasons, including parking where permitted, entering or leaving the road, or preparing to turn within 200 feet of the intersection.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q14",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "You are stopped at a steady red light. When may you turn right?",
    choices: [
      "After a full stop, unless a NO TURN ON RED sign prohibits it, and only when it is safe.",
      "Only after waiting for the light to turn green.",
      "Without stopping if the crosswalk is clear."
    ],
    answer: 0,
    explanation:
      "A right turn on red is allowed only after a complete stop, unless posted otherwise, and only after yielding to traffic and pedestrians.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q15",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What does a red arrow mean?",
    choices: [
      "Stop and remain stopped until a green light or green arrow appears.",
      "Cautiously complete the turn if no one is coming.",
      "Yield, then turn when the crosswalk is clear."
    ],
    answer: 0,
    explanation:
      "A red arrow means stop. You may not turn until the signal changes to a green light or green arrow.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q16",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When is a left turn against a red light allowed in California?",
    choices: [
      "From a one-way street onto another one-way street, if not prohibited and it is safe.",
      "From any street onto a two-way street, after stopping.",
      "Only when a police officer waves you through."
    ],
    answer: 0,
    explanation:
      "California allows a left turn on red only from a one-way street onto a one-way street, after a stop and when no sign prohibits it.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q17",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When may you make a U-turn in a residential district?",
    choices: [
      "Whenever there is no posted speed limit sign.",
      "If no vehicles are approaching within 200 feet.",
      "Only at a green arrow."
    ],
    answer: 1,
    explanation:
      "In a residential district, a U-turn is allowed if no vehicles are approaching within 200 feet and no signs prohibit the turn.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q18",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Where is a U-turn never allowed?",
    choices: [
      "Across a single set of double yellow lines, when safe.",
      "At or on a railroad crossing.",
      "At a green traffic light, unless a sign prohibits it."
    ],
    answer: 1,
    explanation:
      "The handbook specifically says never make a U-turn at or on a railroad crossing.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q19",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When you finish parallel parking, how close should your vehicle be to the curb?",
    choices: [
      "Within 6 inches.",
      "Within 12 inches.",
      "Within 18 inches."
    ],
    answer: 2,
    explanation:
      "The handbook says your vehicle should be parallel to the curb and within 18 inches of it after parallel parking.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q20",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When parking downhill next to a curb, which way should you turn your front wheels?",
    choices: [
      "Toward the curb.",
      "Away from the curb.",
      "Straight ahead."
    ],
    answer: 0,
    explanation:
      "When parked downhill, turn your front wheels into the curb or toward the side of the road.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q21",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When parking uphill next to a curb, which way should you turn your front wheels?",
    choices: [
      "Toward the curb.",
      "Away from the curb.",
      "Straight ahead unless the street is steep."
    ],
    answer: 1,
    explanation:
      "When parked uphill beside a curb, turn your wheels away from the curb so the curb can help stop the vehicle if it rolls.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q22",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When parking on a hill with no curb, which way should you turn the wheels?",
    choices: [
      "To the left, toward the center of the road.",
      "To the right, so the vehicle would roll away from the road center.",
      "Leave them straight and rely on the parking brake."
    ],
    answer: 1,
    explanation:
      "Without a curb, turn the wheels to the right so the vehicle would roll away from the center of the road if the brakes failed.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q23",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What does a white-painted curb mean?",
    choices: [
      "Passenger loading or unloading only.",
      "Loading and unloading freight only.",
      "Short-term parking for disabled placards."
    ],
    answer: 0,
    explanation:
      "A white curb is for stopping long enough to pick up or drop off passengers.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q24",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Who may park next to a blue curb?",
    choices: [
      "Any driver who stays less than 15 minutes.",
      "Only a disabled person or someone transporting them with the proper placard or plates.",
      "Only commercial vehicles making deliveries."
    ],
    answer: 1,
    explanation:
      "Blue curbs are reserved for disabled parking placards and special disabled person license plates.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q25",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "How close may you park to a fire hydrant?",
    choices: [
      "No closer than 15 feet.",
      "No closer than 10 feet.",
      "As close as 3 feet if you stay in the car."
    ],
    answer: 0,
    explanation:
      "It is illegal to park within 15 feet of a fire hydrant or fire station driveway.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q26",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When may you pass another vehicle on the right?",
    choices: [
      "Whenever the other driver is going slower than the speed limit.",
      "When the road ahead is clear, even if you must leave the pavement.",
      "When there are two or more lanes going your way, the driver ahead is turning left, or you are on a one-way street."
    ],
    answer: 2,
    explanation:
      "California allows passing on the right only in limited situations, and you may never leave the paved or main-traveled part of the road to do it.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q27",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "About how early should you signal before exiting a highway?",
    choices: [
      "Two seconds, or about 100 feet.",
      "Five seconds, or about 400 feet.",
      "As soon as you enter the exit lane."
    ],
    answer: 1,
    explanation:
      "The handbook says to signal five seconds before you exit, which is roughly 400 feet.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q28",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What is the safe way to cross several lanes before an exit or merge?",
    choices: [
      "Cross them all at once if there is a large gap.",
      "Cross one lane at a time and check blind spots each time.",
      "Wait until you are almost at the exit and then move over quickly."
    ],
    answer: 1,
    explanation:
      "The handbook tells drivers to cross lanes one at a time, signaling and checking blind spots each time.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q29",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "At an uncontrolled intersection, who has the right-of-way?",
    choices: [
      "The vehicle that gets there first. If two arrive together, yield to the vehicle on the right.",
      "The vehicle on the left, because it is closer to the center line.",
      "The larger vehicle."
    ],
    answer: 0,
    explanation:
      "At intersections without STOP or YIELD signs, the first arrival goes first. If two road users arrive together, you yield to the one on your right.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q30",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "At a T intersection with no STOP or YIELD signs, who has the right-of-way?",
    choices: [
      "Traffic on the through road.",
      "The driver entering from the side road.",
      "Whoever honks first."
    ],
    answer: 0,
    explanation:
      "At a T intersection without signs, vehicles, bicycles, and pedestrians on the through road have the right-of-way.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q31",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "When turning left, who must you yield to?",
    choices: [
      "Only bicyclists and pedestrians.",
      "Pedestrians and any approaching vehicle close enough to be dangerous.",
      "Only vehicles already stopped at the intersection."
    ],
    answer: 1,
    explanation:
      "Left turns require yielding to pedestrians and to approaching traffic that is close enough to create a hazard.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q32",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "Before making a right turn, what should you check for near the curb and crosswalk?",
    choices: [
      "Pedestrians, plus motorcycles and bicycles riding next to you.",
      "Only vehicles directly behind you.",
      "Only buses using the nearest stop."
    ],
    answer: 0,
    explanation:
      "The handbook says right-turn drivers must always check for pedestrians, plus bicycles and motorcycles alongside them.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q33",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "Where do pedestrians have the right-of-way?",
    choices: [
      "Only in crosswalks with flashing lights.",
      "In both marked and unmarked crosswalks.",
      "Only at intersections with stop signs."
    ],
    answer: 1,
    explanation:
      "California treats both marked and unmarked crosswalks as places where pedestrians have the right-of-way.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q34",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "Why should you never pass a vehicle stopped at a crosswalk?",
    choices: [
      "The stopped vehicle might be waiting for a pedestrian you cannot see.",
      "Passing is allowed, but only below 10 mph.",
      "It is only dangerous at night."
    ],
    answer: 0,
    explanation:
      "A stopped vehicle at a crosswalk may be blocking your view of a person crossing the street.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q35",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "A blind pedestrian using a guide dog or white cane has the right-of-way:",
    choices: [
      "Only at marked intersections.",
      "At all times.",
      "Only when a crossing guard is present."
    ],
    answer: 1,
    explanation:
      "Pedestrians who are blind and using guide dogs or white canes have the right-of-way at all times.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q36",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "On a steep narrow mountain road where neither vehicle can pass, which vehicle has the right-of-way?",
    choices: [
      "The vehicle facing downhill.",
      "The vehicle facing uphill.",
      "The larger vehicle."
    ],
    answer: 1,
    explanation:
      "The vehicle facing uphill has the right-of-way because the downhill vehicle usually has more control while backing up.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q37",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "When a bus, streetcar, or trolley is stopped at a safety zone or traffic light, how fast may you pass?",
    choices: [
      "No more than 10 mph.",
      "No more than 20 mph.",
      "At the posted speed limit, if the lane is clear."
    ],
    answer: 0,
    explanation:
      "The handbook caps your speed at 10 mph when passing a bus, streetcar, or trolley stopped at a safety zone or traffic light.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q38",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What should you do when an emergency vehicle using a siren and red lights approaches?",
    choices: [
      "Continue at the speed limit until it passes you.",
      "Drive to the right edge of the road and stop until it has passed.",
      "Pull left so traffic can spread out."
    ],
    answer: 1,
    explanation:
      "When an emergency vehicle approaches with a siren and red lights, you move to the right edge of the road and stop until it passes.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q39",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "If you are already in an intersection when you notice an emergency vehicle, what should you do?",
    choices: [
      "Stop immediately in the intersection.",
      "Back up to clear the crosswalk.",
      "Continue through the intersection, then pull right and stop when safe."
    ],
    answer: 2,
    explanation:
      "If you are in the intersection, clear it first. Then move right and stop as soon as it is safe.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q40",
    section: "Section 8: Safe Driving",
    category: "rules",
    prompt: "What does California's Basic Speed Law require?",
    choices: [
      "Never drive faster than is safe for current road, weather, and traffic conditions.",
      "Always drive exactly the posted speed limit.",
      "Match the speed of the fastest nearby traffic."
    ],
    answer: 0,
    explanation:
      "The Basic Speed Law means you must never drive faster than is safe for the conditions, even if the posted speed limit is higher.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q41",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What is the speed limit within 500 feet of a school while children are outside or crossing the street?",
    choices: [
      "15 mph.",
      "20 mph.",
      "25 mph."
    ],
    answer: 2,
    explanation:
      "The handbook sets the school-area speed limit at 25 mph within 500 feet of a school while children are outside or crossing the street, unless posted lower.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q42",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "A school bus ahead begins flashing yellow warning lights. What should you do?",
    choices: [
      "Speed up to pass before the bus stops.",
      "Slow down and prepare to stop.",
      "Stop immediately and remain stopped until traffic moves."
    ],
    answer: 1,
    explanation:
      "Yellow lights on a school bus mean it is preparing to stop, so you slow down and get ready to stop.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q43",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "When a school bus flashes red lights, you must stop:",
    choices: [
      "Only if you are behind the bus.",
      "From either direction, unless the bus is on the other side of a divided or multilane highway.",
      "Only on two-lane roads."
    ],
    answer: 1,
    explanation:
      "Red school-bus lights require a stop from either direction, except when the bus is on the other side of a divided or multilane highway.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q44",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What is the speed limit within 100 feet of a railroad crossing if you cannot see 400 feet in both directions?",
    choices: [
      "10 mph.",
      "15 mph.",
      "25 mph."
    ],
    answer: 1,
    explanation:
      "California sets this railroad-crossing limit at 15 mph unless the crossing is controlled by gates, a warning signal, or a flagman.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q45",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "When should you begin proceeding over railroad tracks after warning lights have flashed?",
    choices: [
      "As soon as the gate begins rising.",
      "Only after the red lights stop flashing and there is room to cross completely.",
      "As soon as you no longer hear the train horn."
    ],
    answer: 1,
    explanation:
      "You must wait until the red warning lights stop flashing, and you should never start across unless you can clear the tracks completely.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q46",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What is the speed limit at a blind intersection?",
    choices: [
      "10 mph.",
      "15 mph.",
      "20 mph."
    ],
    answer: 1,
    explanation:
      "A blind intersection has a 15 mph speed limit when your view is blocked.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q47",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What is the speed limit in an alley?",
    choices: [
      "10 mph.",
      "15 mph.",
      "25 mph."
    ],
    answer: 1,
    explanation:
      "The handbook sets the speed limit in an alley at 15 mph.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q48",
    section: "Section 7: Laws and Rules of the Road",
    category: "rules",
    prompt: "What is the speed limit in a business or residential district unless otherwise posted?",
    choices: [
      "20 mph.",
      "25 mph.",
      "30 mph."
    ],
    answer: 1,
    explanation:
      "The default speed limit in business and residential districts is 25 mph unless signs say otherwise.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q49",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "What does California law say about wearing a headset or earplugs while driving?",
    choices: [
      "It is illegal to wear them in both ears.",
      "It is always legal as long as you can hear sirens.",
      "It is only illegal for drivers under 18."
    ],
    answer: 0,
    explanation:
      "The handbook states that it is illegal to wear a headset or earplugs in both ears while driving.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q50",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When is hand-over-hand steering most appropriate?",
    choices: [
      "At higher freeway speeds when changing lanes.",
      "During low-speed turns, parking, or recovering from a skid.",
      "Any time you are driving straight on a dry road."
    ],
    answer: 1,
    explanation:
      "California teaches hand-over-hand steering for low-speed turns, parking, and skid recovery situations.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q51",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When approaching an oncoming vehicle at night, within how many feet must you dim your high beams?",
    choices: [
      "300 feet.",
      "500 feet.",
      "700 feet."
    ],
    answer: 1,
    explanation:
      "High beams must be dimmed to low beams within 500 feet of an oncoming vehicle.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q52",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When following another vehicle at night, within how many feet must you dim your high beams?",
    choices: [
      "200 feet.",
      "300 feet.",
      "500 feet."
    ],
    answer: 1,
    explanation:
      "California requires you to dim high beams within 300 feet of a vehicle you are following.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q53",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "If your windshield wipers are on because of rain, fog, or snow, what headlights must you use?",
    choices: [
      "Low-beam headlights.",
      "Parking lights only.",
      "High-beam headlights."
    ],
    answer: 0,
    explanation:
      "When weather requires windshield wipers, California also requires low-beam headlights. Driving on parking lights alone is illegal.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q54",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "What is the recommended minimum following distance under normal conditions?",
    choices: [
      "A one-second gap.",
      "A two-second gap.",
      "A three-second gap."
    ],
    answer: 2,
    explanation:
      "The handbook recommends using the three-second rule to maintain a safe following distance.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q55",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "If a driver is tailgating you, what should you do?",
    choices: [
      "Brake suddenly to warn them back.",
      "Maintain your course and speed, then merge right when safe to let them pass.",
      "Speed up until they can no longer catch you."
    ],
    answer: 1,
    explanation:
      "The handbook advises maintaining your course and speed, then moving right when safe so the tailgater can pass.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q56",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "How should you check a blind spot?",
    choices: [
      "Use your mirrors only.",
      "Quickly look over your shoulder through the side window.",
      "Lean forward and look through the windshield."
    ],
    answer: 1,
    explanation:
      "California says blind spots are checked by turning your head and looking over your shoulder, not by relying only on mirrors.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q57",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "When entering a highway from an on-ramp, you should normally:",
    choices: [
      "Stop at the end of the ramp and wait for a large opening.",
      "Be at or near the speed of traffic and merge when safe.",
      "Drive slower than traffic until someone waves you in."
    ],
    answer: 1,
    explanation:
      "Highway traffic has the right-of-way, so you should approach at or near the speed of traffic and merge safely without stopping unless absolutely necessary.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q58",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "How much space do you generally need to enter traffic from a full stop?",
    choices: [
      "About 150 feet on city streets and about 300 feet on the highway.",
      "About 50 feet in the city and 100 feet on the highway.",
      "The same amount of space everywhere."
    ],
    answer: 0,
    explanation:
      "The handbook says you generally need about half a block in the city, around 150 feet, and a full block on the highway, about 300 feet.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q59",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "You see a vehicle with only one headlight coming toward you at night. What should you assume and do?",
    choices: [
      "It is probably a motorcycle, so move left to give it more space.",
      "It could be a bicycle, motorcycle, or car with a missing headlight, so drive as far right as possible.",
      "Ignore it and keep centered in your lane."
    ],
    answer: 1,
    explanation:
      "One light may belong to a motorcycle, bicycle, or vehicle with a missing headlight, so California advises moving as far right as possible.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q60",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "If an oncoming driver's headlights are too bright, where should you look?",
    choices: [
      "Directly at the headlights until the car passes.",
      "Toward the right edge of your lane.",
      "Into your rearview mirror."
    ],
    answer: 1,
    explanation:
      "The handbook says not to look directly into bright oncoming headlights. Instead, look toward the right edge of your lane.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q61",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "Your vehicle starts to skid on a slippery surface. What should you do first?",
    choices: [
      "Brake hard and hold the wheel steady.",
      "Slowly remove your foot from the accelerator, avoid the brakes, and steer in the direction of the skid.",
      "Turn the wheel away from the skid and accelerate."
    ],
    answer: 1,
    explanation:
      "For a slippery-surface skid, California says to ease off the accelerator, avoid using the brakes, and steer in the direction of the skid.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q62",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "If your vehicle does not have ABS and begins to skid, what should you do?",
    choices: [
      "Quickly pump the brakes until you are at a safe speed.",
      "Hold the brake pedal firmly to the floor.",
      "Accelerate slightly to regain steering."
    ],
    answer: 0,
    explanation:
      "Without ABS, California recommends pumping the brakes if the vehicle begins to skid.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q63",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "In heavy rain or snow, if you cannot see farther than 100 feet, what is the fastest speed the handbook says is safe?",
    choices: [
      "30 mph.",
      "40 mph.",
      "45 mph."
    ],
    answer: 0,
    explanation:
      "If you cannot see farther than 100 feet ahead, the handbook says it is not safe to drive faster than 30 mph.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q64",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "If your vehicle starts hydroplaning, what should you do?",
    choices: [
      "Brake firmly until the tires grip again.",
      "Slow down gradually and do not use the brakes suddenly.",
      "Turn quickly toward the shoulder."
    ],
    answer: 1,
    explanation:
      "When hydroplaning begins, California advises slowing gradually and avoiding sudden braking, which can cause a loss of control.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q65",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When is it appropriate to use your horn?",
    choices: [
      "To show annoyance when traffic is slow.",
      "To avoid a collision or alert oncoming traffic on a narrow mountain road when you cannot see 200 feet ahead.",
      "Any time another driver is not using their turn signal."
    ],
    answer: 1,
    explanation:
      "California limits horn use to safety purposes, including avoiding collisions and warning oncoming traffic on narrow mountain roads with limited visibility.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q66",
    section: "Section 7: Laws and Rules of the Road",
    category: "safeDriving",
    prompt: "What following distance should you allow behind a motorcycle?",
    choices: [
      "At least one second.",
      "At least three seconds.",
      "The same space you would use for a parked car."
    ],
    answer: 1,
    explanation:
      "The handbook recommends a safe three-second following distance behind motorcycles.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q67",
    section: "Section 7: Laws and Rules of the Road",
    category: "safeDriving",
    prompt: "Which statement about motorcycles is true in California?",
    choices: [
      "Lane splitting is illegal statewide.",
      "You should never let a motorcycle use the full lane.",
      "Motorcycles may legally lane split, and you should not try to pass one in the same lane."
    ],
    answer: 2,
    explanation:
      "The handbook says motorcycles may legally lane split, and drivers should never try to pass a motorcycle in the same lane.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q68",
    section: "Section 8: Safe Driving",
    category: "safeDriving",
    prompt: "What is a safe way to position your car beside other vehicles?",
    choices: [
      "Avoid staying in another driver's blind spot or directly alongside a vehicle longer than needed.",
      "Match the speed of the car beside you so you stay even with it.",
      "Drive slightly inside the next lane so others can see you."
    ],
    answer: 0,
    explanation:
      "The handbook advises avoiding other drivers' blind spots and not traveling directly alongside another vehicle any longer than necessary.",
    citation: "California Driver's Handbook (2025), Section 8: Safe Driving"
  },
  {
    id: "q69",
    section: "Section 7: Laws and Rules of the Road",
    category: "safeDriving",
    prompt: "Why should you avoid moving in front of a large truck and slowing down suddenly?",
    choices: [
      "Large trucks take longer to stop than passenger vehicles.",
      "Truck drivers are not allowed to use their brakes on highways.",
      "It is only dangerous if the truck is empty."
    ],
    answer: 0,
    explanation:
      "Large vehicles take more distance to stop, especially when loaded, so cutting in front of them and slowing suddenly creates a serious crash risk.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q70",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "If you are driving slowly on a two-lane road where passing is unsafe and five or more vehicles are behind you, what should you do?",
    choices: [
      "Maintain speed and let them wait for a legal passing zone.",
      "Use a turnout area or lane to let them pass.",
      "Pull halfway onto the shoulder while still moving."
    ],
    answer: 1,
    explanation:
      "California requires you to use a turnout area or lane in this situation so faster traffic can pass safely.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q71",
    section: "Section 7: Laws and Rules of the Road",
    category: "safeDriving",
    prompt: "When you are following a large truck on the freeway, you should:",
    choices: [
      "Drive close behind it so the driver can see you.",
      "Follow farther behind than you would a passenger vehicle.",
      "Stay in its blind spot until a passing lane opens."
    ],
    answer: 1,
    explanation:
      "The handbook warns that large trucks block your view and need extra space, so you should follow them from farther back than a passenger car.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q72",
    section: "Section 7: Laws and Rules of the Road",
    category: "safeDriving",
    prompt: "When approaching a stopped emergency vehicle or tow truck with flashing lights, what must you do?",
    choices: [
      "Move over and slow down.",
      "Keep your speed steady unless traffic is already stopped.",
      "Honk once to let workers know you see them."
    ],
    answer: 0,
    explanation:
      "California's Move Over and Slow Down rule requires drivers to move over and reduce speed around stopped emergency or tow vehicles displaying flashing lights.",
    citation: "California Driver's Handbook (2025), Section 7: Laws and Rules of the Road"
  },
  {
    id: "q73",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "Which BAC limit is illegal for most drivers age 21 or older?",
    choices: [
      "0.05% or higher.",
      "0.08% or higher.",
      "0.10% or higher."
    ],
    answer: 1,
    explanation:
      "For most drivers age 21 and over, driving with a BAC of 0.08% or higher is illegal in California.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q74",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "What BAC is illegal for a driver under 21?",
    choices: [
      "0.01% or higher.",
      "0.04% or higher.",
      "0.08% or higher."
    ],
    answer: 0,
    explanation:
      "Drivers under 21 are subject to a 0.01% BAC limit.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q75",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "What BAC is illegal if you drive a vehicle that requires a commercial license or if you are carrying passengers for hire?",
    choices: [
      "0.01% or higher.",
      "0.04% or higher.",
      "0.06% or higher."
    ],
    answer: 1,
    explanation:
      "The handbook lists 0.04% as the illegal BAC for commercial drivers and for drivers carrying passengers for hire.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q76",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "How must alcohol or cannabis be carried in your vehicle?",
    choices: [
      "Open containers are allowed if they are in the glove box.",
      "The container must be sealed and unopened, or if open, stored in the trunk or a place where passengers do not sit.",
      "Passengers may keep any open container as long as the driver is sober."
    ],
    answer: 1,
    explanation:
      "California requires alcohol or cannabis in a vehicle to be sealed and unopened. If open, it must be kept in the trunk or a non-passenger area, never in the glove box.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q77",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "If a law enforcement officer suspects you of DUI and you refuse the required chemical test, what can happen?",
    choices: [
      "You receive only a warning for the first refusal.",
      "DMV can suspend or revoke your driving privilege for one year.",
      "Nothing, because the test is optional."
    ],
    answer: 1,
    explanation:
      "Refusing a required blood, breath, or urine test can lead DMV to suspend or revoke your driving privilege for one year.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q78",
    section: "Section 9: Alcohol and Drugs",
    category: "alcohol",
    prompt: "After a DUI arrest, how long do you have to request a DMV administrative hearing?",
    choices: [
      "10 days from the date of arrest.",
      "15 days from the date of arrest.",
      "30 days from the date of arrest."
    ],
    answer: 0,
    explanation:
      "The handbook says you may request a DMV administrative hearing within 10 days of the arrest date.",
    citation: "California Driver's Handbook (2025), Section 9: Alcohol and Drugs"
  },
  {
    id: "q79",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "What minimum liability coverage must your insurance include in California?",
    choices: [
      "$30,000 for one death or injury, $60,000 for more than one person, and $15,000 for property damage.",
      "$25,000 for one injury, $50,000 total, and $10,000 for property damage.",
      "$50,000 for one injury and $100,000 for property damage."
    ],
    answer: 0,
    explanation:
      "The current California minimums in the handbook are 30/60/15 for bodily injury or death and property damage.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q80",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "If you are in a collision and do not have proper insurance coverage, your driving privilege may be suspended:",
    choices: [
      "For up to four years, no matter who caused the collision.",
      "Only if you were at fault.",
      "For 30 days only."
    ],
    answer: 0,
    explanation:
      "California may suspend your driving privilege for up to four years if you are in a collision without proper insurance, regardless of fault.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q81",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "Which of these is listed as a common cause of collisions?",
    choices: [
      "Driver distraction.",
      "Checking mirrors too often.",
      "Using a legal turnout lane."
    ],
    answer: 0,
    explanation:
      "The handbook lists driver distraction, unsafe speed, improper turns, and failure to obey right-of-way rules among the most common collision causes.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q82",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "If you are involved in a collision, what must you do first?",
    choices: [
      "Leave the scene if traffic is backing up.",
      "Stop, because someone may be injured and need help.",
      "Move on unless the damage looks serious."
    ],
    answer: 1,
    explanation:
      "California requires you to stop after a collision. Leaving the scene is a hit-and-run and carries severe penalties.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q83",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "If anyone is injured or killed in a collision, when must a report be made to law enforcement?",
    choices: [
      "Within 24 hours.",
      "Within 72 hours.",
      "Only if the damage exceeds $1,000."
    ],
    answer: 0,
    explanation:
      "The handbook says a report must be made to law enforcement within 24 hours if anyone is injured or killed.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q84",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "When must you report a collision to DMV using an SR 1 form?",
    choices: [
      "Only when the police tell you to.",
      "Within 10 days if anyone was injured or killed, or if property damage exceeded $1,000.",
      "Only if you were uninsured."
    ],
    answer: 1,
    explanation:
      "DMV requires an SR 1 report within 10 days if a collision caused more than $1,000 in property damage or if anyone was injured or killed.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q85",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "If you hit a parked vehicle and cannot find the owner, what should you do?",
    choices: [
      "Leave a note with your name, phone number, and address, attach it securely, and report the collision to law enforcement.",
      "Wait a few minutes, then leave if no one appears.",
      "Call your insurance company later and do nothing else."
    ],
    answer: 0,
    explanation:
      "California requires you to try to find the owner. If you cannot, leave identifying information and report the collision to law enforcement.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q86",
    section: "Section 10: Financial Responsibility, Insurance Requirements, and Collisions",
    category: "collisions",
    prompt: "If you kill or injure an animal while driving, what should you do?",
    choices: [
      "Move the animal out of the road yourself.",
      "Call the nearest humane society or law enforcement, and do not try to move an injured animal.",
      "Keep driving unless your car is damaged."
    ],
    answer: 1,
    explanation:
      "The handbook says to notify the nearest humane society or law enforcement and not to try to move an injured animal yourself.",
    citation: "California Driver's Handbook (2025), Section 10: Financial Responsibility, Insurance Requirements, and Collisions"
  },
  {
    id: "q87",
    section: "Section 1: The California Driver's License",
    category: "testing",
    prompt: "Most drivers in California need which type of license to drive a passenger vehicle?",
    choices: [
      "A noncommercial Class C license.",
      "A commercial Class C license.",
      "A motorcycle license."
    ],
    answer: 0,
    explanation:
      "The handbook says most people need a noncommercial Class C driver's license to operate a regular passenger vehicle.",
    citation: "California Driver's Handbook (2025), Section 1: The California Driver's License"
  },
  {
    id: "q88",
    section: "Section 1: The California Driver's License",
    category: "testing",
    prompt: "Beginning in May 2025, when do you need a REAL ID-compliant license or ID card?",
    choices: [
      "Only when registering a vehicle.",
      "To board domestic flights and enter military bases or most federal facilities.",
      "Only when taking the DMV knowledge test."
    ],
    answer: 1,
    explanation:
      "The handbook says a REAL ID is needed for domestic flights, military bases, and most federal facilities.",
    citation: "California Driver's Handbook (2025), Section 1: The California Driver's License"
  },
  {
    id: "q89",
    section: "Section 1: The California Driver's License",
    category: "testing",
    prompt: "What is true about a California ID card?",
    choices: [
      "It can be used to drive if you are over 18.",
      "It is issued for identification only and does not permit you to drive.",
      "It replaces the need for proof of residency."
    ],
    answer: 1,
    explanation:
      "A California ID card is for identification purposes only and does not authorize driving.",
    citation: "California Driver's Handbook (2025), Section 1: The California Driver's License"
  },
  {
    id: "q90",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "What must you provide when applying for an instruction permit or driver's license?",
    choices: [
      "Proof of identity, two proofs of residency, and a social security number, with some exceptions.",
      "Only a birth certificate and current insurance card.",
      "Only a school ID if you are under 18."
    ],
    answer: 0,
    explanation:
      "The handbook lists proof of identity, two proofs of residency, and a social security number among the required application items, with limited exceptions.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q91",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "How old must you be to apply for a Class C instruction permit if you are under 18?",
    choices: [
      "15 years old.",
      "15 and a half years old.",
      "16 years old."
    ],
    answer: 1,
    explanation:
      "Applicants under 18 must be at least 15 1/2 years old to apply for a Class C instruction permit.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q92",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "Before a minor may use an instruction permit, what must happen?",
    choices: [
      "The permit must be validated by a behind-the-wheel instructor when training begins.",
      "The minor must wait 30 days no matter what.",
      "The minor must first drive alone in a parking lot."
    ],
    answer: 0,
    explanation:
      "Minors must wait to use the instruction permit until they start behind-the-wheel training with an instructor who validates the permit.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q93",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "How long must a minor hold an instruction permit before scheduling the behind-the-wheel drive test, unless they turn 18?",
    choices: [
      "Three months.",
      "Six months.",
      "One year."
    ],
    answer: 1,
    explanation:
      "A minor must hold an instruction permit from California or another state for at least six months before scheduling the drive test, unless they turn 18 first.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q94",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "How much supervised practice must a minor complete before getting a California driver's license?",
    choices: [
      "30 hours total, including 5 at night.",
      "40 hours total, including 10 at night.",
      "50 hours total, including 10 at night."
    ],
    answer: 2,
    explanation:
      "The handbook requires at least 50 hours of practice for minors, including 10 hours of night driving.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q95",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "During the first 12 months of a provisional license, passengers under what age are restricted unless a qualified adult is present?",
    choices: [
      "Under 18.",
      "Under 20.",
      "Under 21."
    ],
    answer: 1,
    explanation:
      "A provisional driver cannot carry passengers under 20 years old unless accompanied by a parent, guardian, or another qualified California-licensed driver age 25 or older.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q96",
    section: "Section 2: Getting an Instruction Permit and Driver's License",
    category: "testing",
    prompt: "A provisional driver may drive for school reasons only if they carry:",
    choices: [
      "A note signed by the school principal, dean, or designee.",
      "A student ID card only.",
      "A note from any adult passenger."
    ],
    answer: 0,
    explanation:
      "One exception to provisional restrictions is driving for school or a school activity, but the driver must carry a note signed by the principal, dean, or designee.",
    citation: "California Driver's Handbook (2025), Section 2: Getting an Instruction Permit and Driver's License"
  },
  {
    id: "q97",
    section: "Section 4: Changing, Replacing, and Renewing Your Driver's License",
    category: "testing",
    prompt: "Is it legal to drive with an expired California driver's license?",
    choices: [
      "Yes, for up to 30 days after expiration.",
      "Only if you have proof you renewed online.",
      "No, it is against the law."
    ],
    answer: 2,
    explanation:
      "The handbook states plainly that it is against the law to drive with an expired driver's license.",
    citation: "California Driver's Handbook (2025), Section 4: Changing, Replacing, and Renewing Your Driver's License"
  },
  {
    id: "q98",
    section: "Section 4: Changing, Replacing, and Renewing Your Driver's License",
    category: "testing",
    prompt: "When you receive a replacement driver's license, what happens to your old card?",
    choices: [
      "It remains valid until the replacement is activated.",
      "It is no longer valid and should be destroyed if found later.",
      "It may still be used as long as the address is current."
    ],
    answer: 1,
    explanation:
      "Once a replacement card is issued, the old card is no longer valid. If you later find it, the handbook says to destroy it.",
    citation: "California Driver's Handbook (2025), Section 4: Changing, Replacing, and Renewing Your Driver's License"
  },
  {
    id: "q99",
    section: "Section 4: Changing, Replacing, and Renewing Your Driver's License",
    category: "testing",
    prompt: "If you are out of state and cannot renew before your license expires, what may you request?",
    choices: [
      "A one-year extension of your driver's license.",
      "A five-year extension of your driver's license.",
      "A permanent waiver of renewal requirements."
    ],
    answer: 0,
    explanation:
      "California allows eligible out-of-state drivers to request a one-year extension before the license expires.",
    citation: "California Driver's Handbook (2025), Section 4: Changing, Replacing, and Renewing Your Driver's License"
  },
  {
    id: "q100",
    section: "Section 4: Changing, Replacing, and Renewing Your Driver's License",
    category: "testing",
    prompt: "Which driver's licenses are not eligible for the one-year out-of-state extension?",
    choices: [
      "REAL ID licenses.",
      "Limited-term driver's licenses.",
      "Commercial licenses."
    ],
    answer: 1,
    explanation:
      "The handbook notes that limited-term driver's licenses are not eligible for the one-year extension.",
    citation: "California Driver's Handbook (2025), Section 4: Changing, Replacing, and Renewing Your Driver's License"
  },
  {
    id: "q101",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "At least how far in advance should you signal before turning?",
    choices: [
      "50 feet.",
      "100 feet.",
      "200 feet."
    ],
    answer: 1,
    explanation:
      "The handbook says you should signal at least 100 feet before you turn.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q102",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "How long before changing lanes on a freeway should you signal?",
    choices: [
      "At least two seconds.",
      "At least five seconds.",
      "At least 10 seconds."
    ],
    answer: 1,
    explanation:
      "California says drivers should signal at least five seconds before changing lanes on a freeway.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q103",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When should you turn on your headlights at sunset?",
    choices: [
      "Exactly at sunset.",
      "30 minutes after sunset.",
      "Only once it is fully dark."
    ],
    answer: 1,
    explanation:
      "The handbook says headlights must be used beginning 30 minutes after sunset and until 30 minutes before sunrise.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q104",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "If your vehicle breaks down and you cannot get completely off the road, where should you stop?",
    choices: [
      "Just over a hill so you are farther from traffic.",
      "Where people can see you and your vehicle from behind.",
      "Around a curve where your car is mostly out of the way."
    ],
    answer: 1,
    explanation:
      "The handbook says if you cannot get fully off the road, stop where drivers can see you from behind. Do not stop just over a hill or around a curve.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q105",
    section: "Section 11: Vehicle Registration Requirements",
    category: "registration",
    prompt: "After buying a vehicle in California, how long do you have to transfer ownership into your name?",
    choices: [
      "5 days.",
      "10 days.",
      "20 days."
    ],
    answer: 1,
    explanation:
      "The handbook says you have 10 days after buying a vehicle to transfer ownership into your name.",
    citation: "California Driver's Handbook (2025), Section 11: Vehicle Registration Requirements"
  },
  {
    id: "q106",
    section: "Section 11: Vehicle Registration Requirements",
    category: "registration",
    prompt: "After selling a vehicle, when must you notify DMV?",
    choices: [
      "Within 5 days.",
      "Within 10 days.",
      "Within 30 days."
    ],
    answer: 0,
    explanation:
      "When you sell a vehicle, California requires you to notify DMV within five days by filing a Notice of Transfer and Release of Liability.",
    citation: "California Driver's Handbook (2025), Section 11: Vehicle Registration Requirements"
  },
  {
    id: "q107",
    section: "Section 11: Vehicle Registration Requirements",
    category: "registration",
    prompt: "How long do new residents or people who get a job in California have to register an out-of-state vehicle?",
    choices: [
      "10 days.",
      "20 days.",
      "45 days."
    ],
    answer: 1,
    explanation:
      "The handbook says you have 20 days to register your vehicle after becoming a resident or getting a job in California.",
    citation: "California Driver's Handbook (2025), Section 11: Vehicle Registration Requirements"
  },
  {
    id: "q108",
    section: "Section 11: Vehicle Registration Requirements",
    category: "registration",
    prompt: "Can DMV register an out-of-state vehicle that does not meet California emissions requirements?",
    choices: [
      "Yes, if the owner has insurance.",
      "Yes, for the first year only.",
      "No, DMV cannot register it if it does not qualify."
    ],
    answer: 2,
    explanation:
      "All vehicles registered in California must meet California requirements, including emissions standards. DMV cannot register a vehicle that does not qualify.",
    citation: "California Driver's Handbook (2025), Section 11: Vehicle Registration Requirements"
  },
  {
    id: "q109",
    section: "Section 12: Driver Safety",
    category: "driverSafety",
    prompt: "What can be the basis for a DMV reexamination?",
    choices: [
      "Only a driver's age.",
      "A physical or mental condition or a poor driving record.",
      "Any traffic stop, even without concern about safe driving."
    ],
    answer: 1,
    explanation:
      "The handbook says a physical or mental condition or poor driver record can be the basis for a reexamination, not age alone.",
    citation: "California Driver's Handbook (2025), Section 12: Driver Safety"
  },
  {
    id: "q110",
    section: "Section 12: Driver Safety",
    category: "driverSafety",
    prompt: "Who may refer a driver to DMV for reexamination by submitting form DS 699?",
    choices: [
      "A physician, law enforcement, or a family member.",
      "Only a DMV examiner.",
      "Only a judge."
    ],
    answer: 0,
    explanation:
      "The handbook says drivers can be referred to DMV by a physician, law enforcement, or a family member through a Request for Driver Reexamination form.",
    citation: "California Driver's Handbook (2025), Section 12: Driver Safety"
  },
  {
    id: "q111",
    section: "Section 12: Driver Safety",
    category: "driverSafety",
    prompt: "If you receive a Notice of Priority Reexamination of Driver, how quickly must you contact DMV to begin the process?",
    choices: [
      "Within 24 hours.",
      "Within five working days.",
      "Within 10 calendar days."
    ],
    answer: 1,
    explanation:
      "The handbook says you have five working days to contact DMV after a priority reexamination notice or your driving privilege will be automatically suspended.",
    citation: "California Driver's Handbook (2025), Section 12: Driver Safety"
  },
  {
    id: "q112",
    section: "Section 12: Driver Safety",
    category: "driverSafety",
    prompt: "Which of the following may DMV require during a reexamination?",
    choices: [
      "A knowledge, vision, or driving test.",
      "Only a written apology to DMV.",
      "Only a road test, never a knowledge test."
    ],
    answer: 0,
    explanation:
      "DMV may request medical information, conduct a reexamination, require knowledge, vision, or driving tests, or take other action depending on safety concerns.",
    citation: "California Driver's Handbook (2025), Section 12: Driver Safety"
  },
  {
    id: "q113",
    section: "Section 12: Driver Safety",
    category: "driverSafety",
    prompt: "Driver's license restrictions are based on:",
    choices: [
      "A driver's age alone.",
      "Conditions and the driver's ability, not age alone.",
      "Whether the driver has ever owned a commercial vehicle."
    ],
    answer: 1,
    explanation:
      "The handbook says restrictions are based on conditions and ability, and specifically notes there are no senior-specific restrictions based solely on age.",
    citation: "California Driver's Handbook (2025), Section 12: Driver Safety"
  },
  {
    id: "q114",
    section: "Section 13: Seniors and Driving",
    category: "driverSafety",
    prompt: "If you are 70 years old or older when your California driver's license expires, how must you renew?",
    choices: [
      "By mail only.",
      "Online only.",
      "In person, with a vision test."
    ],
    answer: 2,
    explanation:
      "The handbook says drivers age 70 or older must renew in person and pass a vision test. In some cases, additional exams may also be required.",
    citation: "California Driver's Handbook (2025), Section 13: Seniors and Driving"
  },
  {
    id: "q115",
    section: "Section 13: Seniors and Driving",
    category: "driverSafety",
    prompt: "About when does DMV send a renewal notice before a driver's license expires?",
    choices: [
      "About 30 days before expiration.",
      "About 60 days before expiration.",
      "About 90 days before expiration."
    ],
    answer: 2,
    explanation:
      "DMV sends a renewal notice to the driver's address of record about 90 days before the license expires.",
    citation: "California Driver's Handbook (2025), Section 13: Seniors and Driving"
  },
  {
    id: "q116",
    section: "Section 13: Seniors and Driving",
    category: "driverSafety",
    prompt: "Who is the Mature Driver Improvement Program designed for?",
    choices: [
      "Drivers age 55 and older.",
      "Drivers age 62 and older.",
      "Drivers age 70 and older only."
    ],
    answer: 0,
    explanation:
      "The handbook describes the Mature Driver Improvement Program as an eight-hour course for drivers age 55 and older.",
    citation: "California Driver's Handbook (2025), Section 13: Seniors and Driving"
  },
  {
    id: "q117",
    section: "Section 13: Seniors and Driving",
    category: "driverSafety",
    prompt: "How long is a Mature Driver Improvement Program completion certificate valid?",
    choices: [
      "One year.",
      "Three years.",
      "Five years."
    ],
    answer: 1,
    explanation:
      "A completion certificate from the Mature Driver Improvement Program is valid for three years, and can be renewed with another four-hour course.",
    citation: "California Driver's Handbook (2025), Section 13: Seniors and Driving"
  },
  {
    id: "q118",
    section: "Section 13: Seniors and Driving",
    category: "driverSafety",
    prompt: "At what age are you eligible for a no-fee Senior ID card in California?",
    choices: [
      "55.",
      "62.",
      "65."
    ],
    answer: 1,
    explanation:
      "The handbook says people age 62 or older are eligible for a no-fee Senior ID card.",
    citation: "California Driver's Handbook (2025), Section 13: Seniors and Driving"
  },
  {
    id: "q119",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "If you do not pass your vision test, what may DMV require?",
    choices: [
      "That your eye doctor complete a Report of Vision Examination (DL 62).",
      "That you immediately take the road test again.",
      "That you wait 30 days before reapplying."
    ],
    answer: 0,
    explanation:
      "The handbook says applicants who do not pass the vision test may be asked to have an eye doctor complete a Report of Vision Examination (DL 62).",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q120",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "If you use a rental car for your California drive test, which statement is true?",
    choices: [
      "Any rental car is fine as long as it has insurance.",
      "Your name must be on the rental contract, and the contract must not exclude behind-the-wheel tests.",
      "Rental cars may be used only by drivers under 18."
    ],
    answer: 1,
    explanation:
      "The handbook allows a rental vehicle only if your name is on the contract and the contract does not exclude behind-the-wheel drive tests.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q121",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "If a minor fails the behind-the-wheel drive test, how long must they wait to retake it?",
    choices: [
      "Seven days, not counting the day of failure.",
      "Fourteen days, not counting the day of failure.",
      "Thirty days."
    ],
    answer: 1,
    explanation:
      "The handbook says minors must wait 14 days to retake a failed behind-the-wheel test, not including the day of the failure.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q122",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "During the behind-the-wheel drive test, what is the rule on video or audio recording devices?",
    choices: [
      "They are allowed if the examiner agrees.",
      "They are prohibited unless the recording is live-streamed to DMV.",
      "They are prohibited, and if they cannot be turned off, they must be blocked so no recording occurs."
    ],
    answer: 2,
    explanation:
      "The handbook prohibits recording devices during the drive test. If the device cannot be turned off or disabled, it must be blocked so there is no visual or audio recording.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q123",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When is one-hand steering appropriate?",
    choices: [
      "Only when backing up and looking behind you, or when operating controls that require you to remove a hand from the wheel.",
      "Whenever you are traveling below 25 mph.",
      "Whenever you are in the right lane."
    ],
    answer: 0,
    explanation:
      "The handbook lists only two situations for one-hand steering: backing while looking behind you, and operating controls that require a hand off the wheel.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q124",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "If your signal lights are not working or bright sunlight makes them hard to see, what should you use?",
    choices: [
      "Your horn only.",
      "Hand-and-arm signals.",
      "Your emergency flashers only."
    ],
    answer: 1,
    explanation:
      "The handbook says to use hand-and-arm signals if the vehicle's signal lights are not functioning or are hard to see in bright sunlight.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q125",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "When must you use your headlights because of darkness?",
    choices: [
      "Only when streetlights are off.",
      "When it is too dark to see from 1,000 feet away.",
      "Only after midnight."
    ],
    answer: 1,
    explanation:
      "The handbook says to use headlights whenever it is too dark to see from 1,000 feet away.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q126",
    section: "Section 5: An Introduction to Driving",
    category: "safeDriving",
    prompt: "If your vehicle does not have emergency flashers and you must stop because of vehicle trouble, what should you use?",
    choices: [
      "Your turn signals.",
      "Your high beams.",
      "Your parking brake only."
    ],
    answer: 0,
    explanation:
      "The handbook says to use your turn signals if your vehicle does not have emergency flashers and you must stop because of trouble.",
    citation: "California Driver's Handbook (2025), Section 5: An Introduction to Driving"
  },
  {
    id: "q127",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "A single solid yellow line on your side of a two-way road means:",
    choices: [
      "You may pass if you are driving faster than traffic.",
      "Do not pass if there is only one lane going your direction.",
      "You may use the line as a left-turn lane."
    ],
    answer: 1,
    explanation:
      "A single solid yellow line marks the center of a two-way road, and you should not pass when there is only one lane going your direction and the solid yellow is on your side.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q128",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What does a broken yellow line next to your lane mean?",
    choices: [
      "You may pass if it is safe.",
      "You must stay in your lane at all times.",
      "You may park there temporarily."
    ],
    answer: 0,
    explanation:
      "A broken yellow line means you may pass when the broken line is next to your lane and the pass can be completed safely.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q129",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Broken white lines separate:",
    choices: [
      "Traffic lanes moving in the same direction.",
      "A parking lane from the curb.",
      "A bicycle lane from a turn lane only."
    ],
    answer: 0,
    explanation:
      "Broken white lines separate traffic lanes on roads with two or more lanes going the same direction.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q130",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Large broken lines marking your lane usually mean:",
    choices: [
      "You are entering a school zone.",
      "The lane is ending or you should prepare to exit or merge.",
      "Passing is prohibited for the next mile."
    ],
    answer: 1,
    explanation:
      "End-of-lane markings are often large broken lines that warn you the lane is ending or that you should prepare to exit or merge.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q131",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "A yield line is made of:",
    choices: [
      "A row of solid white triangles pointing toward approaching vehicles.",
      "Yellow diamonds in the center of the road.",
      "Short blue dashes at the curb."
    ],
    answer: 0,
    explanation:
      "A yield line is a row of solid white triangles that shows approaching vehicles where to yield or stop.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q132",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "On a multilane road, which lane is the Number 1 lane?",
    choices: [
      "The far-right lane.",
      "The center lane.",
      "The left or fast lane."
    ],
    answer: 2,
    explanation:
      "The handbook says the left lane is called the Number 1 lane, with lanes to the right numbered 2, 3, and so on.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q133",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Which driver may use an HOV lane without meeting the usual passenger count?",
    choices: [
      "A driver of a low-emission or zero-emission vehicle displaying a DMV-issued decal.",
      "Any driver who is late for work.",
      "Any driver traveling below the speed limit."
    ],
    answer: 0,
    explanation:
      "The handbook says low-emission or zero-emission vehicles may use HOV lanes when displaying the proper DMV-issued decal, subject to posted rules.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q134",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "How is an HOV lane typically marked on the road surface?",
    choices: [
      "With a diamond symbol and the words Carpool Lane.",
      "With a solid red stripe and the word Express.",
      "With blue arrows only."
    ],
    answer: 0,
    explanation:
      "The road surface in an HOV lane is marked with a diamond symbol and the words Carpool Lane.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q135",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "A buffered bike lane uses what kind of markings?",
    choices: [
      "Chevrons or diagonal markings to create greater separation.",
      "A double yellow line and raised markers.",
      "Red paint only."
    ],
    answer: 0,
    explanation:
      "The handbook says buffered bike lanes use chevrons or diagonal markings to provide greater separation from traffic and on-street parking.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q136",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Shared roadway bicycle markings are used to:",
    choices: [
      "Reserve the lane only for bicyclists.",
      "Alert drivers that bicyclists may occupy the lane and help bicyclists keep a safe lane position.",
      "Mark a temporary construction detour."
    ],
    answer: 1,
    explanation:
      "The handbook says shared roadway bicycle markings alert drivers that bicyclists can occupy the lane and help bicyclists maintain a safe lane position.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q137",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "At a dedicated right-turn lane that does not merge into another lane, when may you turn?",
    choices: [
      "Only when the light for through traffic turns green.",
      "You may turn without stopping for the through-traffic red light, but you must obey any signal or sign on the right curb.",
      "Never on red under any circumstances."
    ],
    answer: 1,
    explanation:
      "The handbook says a dedicated right-turn lane may allow you to turn even if the light for through traffic is red, but you must obey any sign or signal controlling the right-turn lane itself.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q138",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "While waiting to make a left turn, why should you keep your wheels pointed straight ahead?",
    choices: [
      "It helps you accelerate faster into the turn.",
      "If you are hit from behind, you are less likely to be pushed into oncoming traffic.",
      "It keeps your brake lights brighter."
    ],
    answer: 1,
    explanation:
      "The handbook warns that if your wheels are already turned left and you are struck from behind, you may be pushed into oncoming traffic.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q139",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When turning right from a one-way street onto another one-way street, you should:",
    choices: [
      "Start in the far-right lane and, if safe, you may end the turn in any lane.",
      "Start in the center lane and end in the far-left lane.",
      "Always end in the lane closest to the right curb only."
    ],
    answer: 0,
    explanation:
      "The handbook's turn examples say a right turn from a one-way street onto another one-way street starts in the far-right lane and may end in any lane if safe.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q140",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "At a T intersection from a one-way street onto a two-way street, which statement is true?",
    choices: [
      "You may turn only right from the far-right lane.",
      "Traffic going straight through the intersection has the right-of-way, and you may turn either right or left from the center lane.",
      "You must always stop and wait for a green arrow."
    ],
    answer: 1,
    explanation:
      "The handbook's example for a T intersection says through traffic has the right-of-way and you may turn either right or left from the center lane.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q141",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When stopping behind another vehicle, how much space should you leave?",
    choices: [
      "Enough space to see the other vehicle's rear wheels.",
      "Enough space to see only its rear bumper.",
      "No extra space if traffic is heavy."
    ],
    answer: 0,
    explanation:
      "The handbook says if you stop behind a vehicle, leave enough space to see its rear wheels.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q142",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When waiting to turn left, what should you assume about an oncoming vehicle with its right-turn signal on?",
    choices: [
      "It will definitely turn before reaching you.",
      "It may be signaling by mistake or may turn after passing you, so wait for it to start the turn.",
      "You may go as soon as the signal begins blinking."
    ],
    answer: 1,
    explanation:
      "The handbook says not to assume an oncoming driver with a right-turn signal will turn before reaching you. Wait until the vehicle actually starts turning.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q143",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "To safely pass near a hill or curve, how far ahead should the hill or curve generally be?",
    choices: [
      "At least one-quarter mile ahead.",
      "At least one-third of a mile ahead.",
      "At least one full mile ahead."
    ],
    answer: 1,
    explanation:
      "The handbook says that to pass safely, a hill or curve should be at least one-third of a mile ahead.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q144",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Where are you not allowed to pass within 100 feet?",
    choices: [
      "An intersection, bridge, tunnel, railroad crossing, or other hazardous area.",
      "A driveway or alley only.",
      "A bike lane only."
    ],
    answer: 0,
    explanation:
      "The handbook says not to pass within 100 feet of an intersection, bridge, tunnel, railroad crossing, or other hazardous area.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q145",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "If another vehicle is passing you, what should you do?",
    choices: [
      "Increase speed to prevent it from cutting in.",
      "Move toward the shoulder.",
      "Maintain your lane position and speed, and allow it to pass."
    ],
    answer: 2,
    explanation:
      "The handbook says if a vehicle is passing you or signals to pass, allow the pass by maintaining your lane position and speed.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q146",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When parallel parking, how large should the space be?",
    choices: [
      "At least three feet longer than your vehicle.",
      "At least one foot longer than your vehicle.",
      "Exactly the same length as your vehicle."
    ],
    answer: 0,
    explanation:
      "The handbook says to look for a parallel parking space that is at least three feet longer than your vehicle.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q147",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When beginning to back into a parallel parking space, about what angle should your vehicle take?",
    choices: [
      "About 15 degrees.",
      "About 45 degrees.",
      "About 90 degrees."
    ],
    answer: 1,
    explanation:
      "The handbook says to begin backing into a parallel parking space at about a 45-degree angle.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q148",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "In straight-line backing practice, how far should you back while staying near the curb?",
    choices: [
      "One vehicle length within one foot of the curb.",
      "Three vehicle lengths while remaining within three feet of the curb.",
      "Five vehicle lengths while remaining within six feet of the curb."
    ],
    answer: 1,
    explanation:
      "The handbook says to back in a straight line for three vehicle lengths while remaining within three feet of the curb.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q149",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What does a green-painted curb mean?",
    choices: [
      "Passenger loading only.",
      "Park for a limited time.",
      "No stopping, standing, or parking."
    ],
    answer: 1,
    explanation:
      "A green curb means parking is allowed only for a limited time, with the limit usually posted on signs or painted on the curb.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q150",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "At a yellow curb, a driver of a noncommercial vehicle is usually required to:",
    choices: [
      "Stay with the vehicle while loading or unloading passengers or freight.",
      "Leave the vehicle immediately after stopping.",
      "Use the curb only at night."
    ],
    answer: 0,
    explanation:
      "The handbook says yellow curbs are for loading and unloading passengers and freight, and drivers of noncommercial vehicles are usually required to stay with the vehicle.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q151",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "A red-painted curb means:",
    choices: [
      "No stopping, standing, or parking, except buses may stop at a bus-only red zone.",
      "Stopping is allowed for less than two minutes.",
      "Passenger loading only."
    ],
    answer: 0,
    explanation:
      "Red curbs mean no stopping, standing, or parking. The handbook notes that buses may stop at red zones marked for buses only.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q152",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "How close may you park to a sidewalk ramp for disabled persons?",
    choices: [
      "No closer than three feet.",
      "No closer than ten feet.",
      "You may park directly next to it if you stay in the car."
    ],
    answer: 0,
    explanation:
      "The handbook says never park within three feet of a sidewalk ramp for disabled persons.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q153",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "May you park in the crosshatched area next to a disabled parking space?",
    choices: [
      "Yes, if you have disabled plates.",
      "No, never.",
      "Yes, but only to load passengers."
    ],
    answer: 1,
    explanation:
      "The handbook says never park in the crosshatched diagonal-lined area next to a designated disabled parking space.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q154",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Who may park in a space designated for parking or fueling zero-emission vehicles?",
    choices: [
      "Any vehicle using hazard flashers.",
      "Only a zero-emission vehicle.",
      "Any hybrid or low-speed vehicle."
    ],
    answer: 1,
    explanation:
      "The handbook says never park in a space designated for parking or fueling zero-emission vehicles unless you are driving a zero-emission vehicle.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q155",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Where is parking prohibited near a safety zone?",
    choices: [
      "Only in front of the sign marking the zone.",
      "Between the safety zone and the curb.",
      "Only during rush hour."
    ],
    answer: 1,
    explanation:
      "The handbook lists parking between a safety zone and the curb as illegal.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q156",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "If you must stop on a freeway because of an emergency, what should you do?",
    choices: [
      "Stop partly in the right lane so help can find you.",
      "Park completely off the pavement and stay in your vehicle with the doors locked until help arrives.",
      "Leave the vehicle and stand behind it."
    ],
    answer: 1,
    explanation:
      "The handbook says that if you must stop on a freeway, park completely off the pavement and stay in your vehicle with the doors locked until help arrives.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q157",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "During a law enforcement stop, what should you do first to show you see the officer?",
    choices: [
      "Turn on your right turn signal.",
      "Turn on your emergency flashers and stop immediately in the lane.",
      "Step out of the vehicle and wave."
    ],
    answer: 0,
    explanation:
      "The handbook says to turn on your right turn signal to acknowledge that you see the officer.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q158",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "During a law enforcement stop, where should you move your vehicle?",
    choices: [
      "Completely onto the right shoulder, even if you are in the HOV lane.",
      "To the left shoulder if traffic is lighter there.",
      "Stop wherever you are as soon as the lights come on."
    ],
    answer: 0,
    explanation:
      "The handbook says to move completely onto the right shoulder during a law enforcement stop, even if you are in the carpool or HOV lane.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q159",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "During a traffic stop, you should usually:",
    choices: [
      "Remain inside your vehicle unless directed to get out, and keep your hands visible.",
      "Step out and walk toward the officer with your documents.",
      "Search the glove box while the officer approaches."
    ],
    answer: 0,
    explanation:
      "The handbook says to remain inside the vehicle unless directed otherwise, roll down the window, and keep hands in clear view before the officer makes contact.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q160",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "Under California law, who may ask about your immigration status during a traffic stop?",
    choices: [
      "Any city or county law enforcement officer.",
      "Only federal law enforcement officers.",
      "Only DMV investigators."
    ],
    answer: 1,
    explanation:
      "The handbook says California law prohibits state and local officers from asking about immigration status, and only federal law enforcement officers may do so.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q161",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "To reduce the risk of collisions when changing lanes, you should:",
    choices: [
      "Stay in one lane as much as possible and avoid weaving in and out of traffic.",
      "Move between lanes often so other drivers can see you.",
      "Use the shoulder instead of waiting for an opening."
    ],
    answer: 0,
    explanation:
      "The handbook says to stay in one lane as much as possible and not weave in and out of traffic.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q162",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "If you miss your turn, what should you do?",
    choices: [
      "Stop in the lane and back up carefully.",
      "Keep driving until you can safely and legally turn around.",
      "Make an immediate turn from whatever lane you are in."
    ],
    answer: 1,
    explanation:
      "The handbook says if you miss a turn, keep driving until you can safely and legally turn around.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q163",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What is a separated bikeway?",
    choices: [
      "A bike lane that is physically separated from motor vehicle traffic and reserved for bicyclists.",
      "A bike route that shares a regular travel lane with cars.",
      "Any shoulder that bicyclists are allowed to use."
    ],
    answer: 0,
    explanation:
      "The handbook says a separated bikeway is physically separated from motor vehicle traffic and is for exclusive bicyclist use.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q164",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "What is the rule for a public transit bus lane?",
    choices: [
      "You may drive in it whenever traffic is slow.",
      "It is illegal to drive, stop, park, or leave a vehicle there, but you may cross it to make a right turn.",
      "It may be used like a bike lane when buses are not present."
    ],
    answer: 1,
    explanation:
      "The handbook says drivers may not drive, stop, park, or leave a vehicle in a bus-only lane, but may cross it to make a right turn.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q165",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "Once you start moving through an intersection, you should:",
    choices: [
      "Keep going and follow through with the maneuver.",
      "Stop in the middle if you change your mind.",
      "Turn across lanes if that gets you back on route sooner."
    ],
    answer: 0,
    explanation:
      "The handbook says once you start moving through an intersection, keep going. If you start a turn, follow through with it.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q166",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "When passing on the right, what must you never do?",
    choices: [
      "Use a one-way street.",
      "Pass a driver who is turning left.",
      "Drive off the paved or main-traveled part of the road."
    ],
    answer: 2,
    explanation:
      "The handbook says drivers may never leave the paved or main-traveled part of the road in order to pass.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q167",
    section: "Section 6: Navigating the Roads",
    category: "roadPosition",
    prompt: "If you are driving in a lane marked with large broken lines, you should be prepared:",
    choices: [
      "For the lane to end or for you to exit or merge.",
      "To stop for a school bus.",
      "To enter a carpool lane."
    ],
    answer: 0,
    explanation:
      "The handbook says large broken lines usually mark an ending lane, so you should be prepared to exit or merge.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q168",
    section: "Section 6: Navigating the Roads",
    category: "safeDriving",
    prompt: "If you are stopped by law enforcement, what documents must the driver produce?",
    choices: [
      "A driver's license, proof of insurance, and vehicle registration.",
      "A passport and birth certificate.",
      "Only a driver's license."
    ],
    answer: 0,
    explanation:
      "The handbook says the driver of a stopped vehicle must produce a driver's license, proof of insurance, and vehicle registration when requested by law enforcement.",
    citation: "California Driver's Handbook (2025), Section 6: Navigating the Roads"
  },
  {
    id: "q169",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "What mirror requirement must your vehicle meet for the California drive test?",
    choices: [
      "At least two rearview mirrors, with one on the left side of the vehicle.",
      "A center rearview mirror only.",
      "Outside mirrors on both sides only, with no inside mirror."
    ],
    answer: 0,
    explanation:
      "The handbook says the test vehicle must have at least two rearview mirrors, and one must be on the left side.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q170",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "Which tire is not allowed during a California drive test?",
    choices: [
      "An all-season tire.",
      "A donut spare tire.",
      "A radial tire."
    ],
    answer: 1,
    explanation:
      "The handbook says the use of a donut tire is not allowed during a drive test.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q171",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "What is true about seat belts in the vehicle used for your drive test?",
    choices: [
      "Only the driver's seat belt must work.",
      "All seat belts must work properly and be used by the people in the vehicle.",
      "Seat belts are optional if the car has airbags."
    ],
    answer: 1,
    explanation:
      "The handbook says all seat belts must work properly and be used by the individual or individuals in the vehicle during the drive test.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  },
  {
    id: "q172",
    section: "Section 3: The Testing Process",
    category: "testing",
    prompt: "What must be true about the driver's side window for the drive test vehicle?",
    choices: [
      "It must open.",
      "It may be permanently sealed if the air conditioner works.",
      "It only needs to crack open one inch."
    ],
    answer: 0,
    explanation:
      "The handbook says the window on the driver side must open for the drive test.",
    citation: "California Driver's Handbook (2025), Section 3: The Testing Process"
  }
];
