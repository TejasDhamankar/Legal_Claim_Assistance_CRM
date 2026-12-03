/** lib/dynamic-fields.ts
 * Every mass-tort “application type” maps to its own list
 * of { key, label, type } objects that the UI renders
 * dynamically when that case is chosen.
 */
export const DYNAMIC_FIELDS: Record<
  string,
  Array<{
    key: string;
    label: string;
    type: 'text' | 'date' | 'radio' | 'checkbox' | 'textarea' | 'email' | 'phone';
    options?: { label: string; value: string }[];
    required?: boolean;
  }>
> = {
  /* ───────────────────────── HAIR RELAXER ──────────────────────── */
  'Hair Relaxer': [
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio' },
    { key: 'Brand Used', label: 'Brand Of Hair Relaxer Used', type: 'text' },
    { key: 'Start Date', label: 'Hair Relaxer Used Start Date', type: 'date' },
    { key: 'Stop Date', label: 'Hair Relaxer Used Stop Date', type: 'date' },
    { key: 'Usage Frequency', label: 'How Often Used (≥ 3×/yr For > 1 yr)', type: 'text' },
    { key: 'Injury Type', label: 'Type Of Injury', type: 'text' },
    { key: 'Diagnosis Date', label: 'Diagnosis Date', type: 'date' },
    { key: 'Healthcare Facility', label: 'Healthcare Provider / Facility', type: 'text' },
    { key: 'Breast Cancer Or Lynch', label: 'Diagnosed With Breast Cancer / Lynch ?', type: 'radio' }
  ],

  /* ───────────────────────── DEPO PROVERA ──────────────────────── */
  'Depo Provera': [
    { key: 'Year Used', label: 'Year Brand Drug First Used', type: 'text' },
    { key: 'Usage Duration', label: 'Total Years Depo-Provera Used', type: 'text' },
    { key: 'Shot Frequency', label: 'How Often Did You Take A Shot?', type: 'text' },
    { key: 'Illness', label: 'Illness Diagnosed With', type: 'text' },
    { key: 'Symptoms', label: 'Symptoms', type: 'text' },
    { key: 'Diagnosing Doctor', label: 'Doctor Who Diagnosed You', type: 'text' }
  ],

  /* ───────────────────────── RIDESHARE ────────────────────────── */
  'Rideshare': [
    { key: 'Incident Date', label: 'Date Of Incident', type: 'date', required: true },
    { key: 'Incident Reported Person Name', label: 'Name Of The Person Incident Reported', type: 'text', required: true },
    { key: 'Incident Reported Person Number', label: 'Number Of The Person Incident Reported', type: 'phone', required: true },
    { key: 'Type Of Assault', label: 'Type Of Assault', type: 'radio', required: true, options: [
        { label: 'Exposure Of Genitals', value: 'Exposure of genitals' },
        { label: 'Fondling', value: 'Fondling' },
        { label: 'Inappropriate Touching', value: 'Inappropriate Touching' },
        { label: 'Kissing', value: 'Kissing' },
        { label: 'Masturbation', value: 'Masturbation' },
        { label: 'Oral Sex', value: 'Oral Sex' },
        { label: 'Penetration', value: 'Penetration' },
        { label: 'Sexual Intercourse', value: 'Sexual Intercourse' }
      ] 
    },
    { key: 'Proof Of Ride', label: 'Proof Of Ride?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    }
  ],

  /* ───────────────────────── ROUNDUP ───────────────────────────── */
  'Roundup': [
    { key: 'Roundup Type', label: 'Type Of Roundup Used (Concentrate / Pre-Mix)', type: 'text' },
    { key: 'Use Duration', label: 'Total Years Roundup Used (› 1 yr)', type: 'text' },
    { key: 'Use Start', label: 'Use Started (MM/YYYY)', type: 'text' },
    { key: 'Nhl Diagnosed', label: 'Diagnosed With Non-Hodgkin’s Lymphoma?', type: 'radio' },
    { key: 'Nhl Diagnosis Date', label: 'Date Of NHL Diagnosis', type: 'date' },
    { key: 'Treated For NHL', label: 'Received Treatment For NHL?', type: 'radio' },
    { key: 'Treatment Type', label: 'Treatment Received (Chemo / Radiation / Both)', type: 'text' },
    { key: 'Hospital Name', label: 'Hospital Name', type: 'text' },
    { key: 'Hospital Address', label: 'Hospital Address', type: 'text' },
    { key: 'Doctor Name', label: 'Doctor Name', type: 'text' },
    { key: 'Doctor Designation', label: 'Doctor Designation', type: 'text' }
  ],

  /* ───────────────────────── NEC ───────────────────────────────── */
  'NEC': [
    { key: 'Qualifying Injury', label: 'Qualifying Injury', type: 'text' },
    { key: 'Child Name', label: 'Child Name', type: 'text' },
    { key: 'Child DOB', label: 'Child DOB', type: 'date' },
    { key: 'Diagnose Date', label: 'NEC Diagnose Date', type: 'date' },
    { key: 'Weeks At Birth', label: 'Weeks Of Pregnancy When Gave Birth', type: 'text' },
    { key: 'Cow Milk Formula', label: 'Infant Given Cow-Milk Formula/Fortifier?', type: 'radio' },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio' }
  ],

  /* ───────────────────────── ROBLOX ────────────────────────────── */
  'Roblox': [
    { key: 'Incident Date', label: 'Date Of Incident', type: 'date', required: true },
    { key: 'Roblox Id And User', label: 'Roblox ID And User Name', type: 'text', required: true },
    { key: 'Abuser Roblox Id', label: 'Abuser’s Roblox ID', type: 'text', required: true },
    { key: 'Type Of Issue', label: 'Type Of Issue', type: 'text', required: true },
    { key: 'Other Apps Involved', label: 'Were There Any Other Apps Involved In The Abuse?', type: 'text', required: true },
    { key: 'Other App Id', label: 'ID Of Other App (If Any)', type: 'text', required: false },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', 'value': 'No' }
      ]
    }
  ],

  /* ───────────────────────── ILLINOIS ABUSE ────────────────────── */
  'Illinois Abuse': [
    { key: 'Incident Date', label: 'Date Of Incident', type: 'date', required: true },
    { key: 'Type Of Abuse', label: 'Type Of Abuse', type: 'text', required: true },
    { key: 'Location Of Incident', label: 'Location / Facility Name', type: 'text', required: true },
    { key: 'Other Details', label: 'Additional Incident Details', type: 'textarea' },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    }
  ],

  /* ───────────────────────── PARAQUAT ──────────────────────────── */
  'Paraquat': [
    { key: 'Exposure Date', label: 'Date Of Exposure To Paraquat', type: 'date' },
    { key: 'Company Name', label: 'Company You Worked For', type: 'text' },
    { key: 'Exposures Per Year', label: 'Times Per Year Exposed (≥ 8 Lifetime)', type: 'text' },
    { key: 'Genetic Testing', label: 'Had Genetic Testing For Parkinson’s?', type: 'radio' },
    { key: 'Parkinson Dx Date', label: 'Parkinson’s Date Of Diagnosis', type: 'date' },
    { key: 'Symptoms', label: 'Symptoms Of Illness', type: 'text' },
    { key: 'Doctor Name', label: 'Diagnosing Doctor Name', type: 'text' },
    { key: 'Hospital', label: 'Hospital Name And Address', type: 'text' }
  ],

  /* ───────────────────────── TALCUM ────────────────────────────── */
  'Talcum': [
    { key: 'Usage Years', label: 'Start – End Year Of Talcum Usage', type: 'text' },
    { key: 'Diagnosis', label: 'Diagnosis', type: 'text' },
    { key: 'Year Dx', label: 'Year Of Dx', type: 'text' },
    { key: 'Treatment', label: 'Treatment', type: 'text' },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio' },
    { key: 'Hospital Name', label: 'Hospital Name', type: 'text' }
  ],

  /* ───────────────────────── CALIFORNIA PRISON SEXUAL ABUSE ───── */
  // Core contact fields (name, phone, DOB, email, notes, address) live on the lead form.
  'California Prison Sexual Abuse': [
    {
      key: 'State Where Abuse Happened',
      label: 'State where abuse happened',
      type: 'text',
      required: true,
    },
    {
      key: 'Institution',
      label: 'Which institution did the abuse occur in',
      type: 'radio',
      required: true,
      options: [
        { label: 'California Juvenile Detention Center', value: 'California Juvenile Detention Center' },
        { label: "Chowchilla Women's Prison", value: "Chowchilla Women's Prison" },
        { label: "California Women's Prison", value: "California Women's Prison" },
        { label: 'Illinois Juvenile Detention Center', value: 'Illinois Juvenile Detention Center' },
        { label: 'None of the above', value: 'None of the above' },
      ],
    },
    {
      key: 'Abuse Type',
      label: 'Abuse type',
      type: 'radio',
      required: true,
      options: [
        { label: 'Physical', value: 'Physical' },
        { label: 'Virtual', value: 'Virtual' },
        { label: 'Both', value: 'Both' },
      ],
    },
    {
      key: 'Evidence Of Abuse',
      label: 'Do you currently have or can you get the evidence of the abuse?',
      type: 'radio',
      required: true,
      options: [
        { label: 'Physical abuse injury', value: 'Physical abuse injury' },
        { label: 'Rape or Statutory Rape', value: 'Rape or Statutory Rape' },
        { label: 'Attempted rape or attempted statutory rape', value: 'Attempted rape or attempted statutory rape' },
        { label: 'Sexual assault', value: 'Sexual assault' },
        { label: 'Manual stimulation', value: 'Manual stimulation' },
        { label: 'Oral copulation', value: 'Oral copulation' },
        { label: 'Digital penetration', value: 'Digital penetration' },
        { label: 'Touching or kissing of sexual body part, may be over or under clothing', value: 'Touching or kissing of sexual body part, may be over or under clothing' },
        { label: 'Sexual Trafficking', value: 'Sexual Trafficking' },
        { label: 'Meeting in person with intent to assault', value: 'Meeting in person with intent to assault' },
        { label: 'None of above', value: 'None of above' },
      ],
    },
  ],

  /* ───────────────────────── JUVENILE DETENTION ────────────────── */
  // Core contact fields (name, phone, DOB, email, notes) live on the lead form.
  'Juvenile Detention': [
    {
      key: "Victim's Name",
      label: "Victim's Name",
      type: 'text',
      required: true,
    },
    {
      key: 'Abuse Type',
      label: 'Abuse Type',
      type: 'text',
      required: true,
    },
    {
      key: 'JID Number',
      label: '(JID) Juvenile ID Number/Detention ID or Booking Number',
      type: 'text',
      required: true,
    },
    {
      key: 'Tried To Report Abuse',
      label: 'Tried to report abuse or seek medical attention',
      type: 'radio',
      required: true,
      options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' },
      ],
    },
    {
      key: 'Abuse Year',
      label: 'Abuse Year',
      type: 'text',
      required: true,
    },
    {
      key: 'Facility Name',
      label: 'Facility Name',
      type: 'text',
      required: true,
    },
  ],

  /* ───────────────────────── AFFF ──────────────────────────────── */
  'AFFF': [
    { key: 'Exposed To AFFF', label: 'Were You Or A Loved One Exposed To AFFF', type: 'radio' },
    { key: 'When Exposed', label: 'When Were You Or A Loved One Exposed To AFFF?', type: 'text' },
    { key: 'Exposure Frequency', label: 'How Many Times Were You Exposed To AFFF Over The Last 10 Years?', type: 'radio' },
    { key: 'First Exposure Date', label: 'When Were You First Exposed To AFFF?', type: 'date' },
    { key: 'Was Firefighter', label: 'Was The Injured Party A Fire Fighter?', type: 'radio' },
    { key: 'Firefighter Duration', label: 'How Long Was The Injured Part A Fire Fighter?', type: 'text' },
    { key: 'Fire Station', label: 'What Station (City State And Name) Did They Work At?', type: 'text' },
    { key: 'Fire Station Years', label: 'What Years Did They Work At The Fire Station?', type: 'text' },
    { key: 'Last Exposure Date', label: 'When Were You Last Exposed To AFFF?', type: 'date' },
    { key: 'Calling On Behalf Of', label: 'Are You Calling On Behalf Of Yourself, Or Someone Else?', type: 'radio' },
    { key: 'Claimant Name', label: 'Claimant Name', type: 'text' },
    { key: 'Claimant Gender', label: 'Claimant Gender', type: 'radio' },
    { key: 'Relationship', label: 'What Is The Relationship To The Party You Are Calling On Behalf Of?', type: 'radio' },
    { key: 'Is Deceased', label: 'Is The Affected Person Deceased?', type: 'radio' },
    { key: 'Date Of Death', label: 'Date Of Death', type: 'text' },
    { key: 'Disease Type', label: 'Category A What Type Of Disease Did The Injured Party Suffer From?', type: 'radio' },
    { key: 'Diagnosis Date', label: 'Diagnosis Date', type: 'date' },
    { key: 'Has Legal Representation', label: 'Do You Have Legal Representation?', type: 'radio' },
    { key: 'Preferred Contact Method', label: 'What Is Your Preferred Method Of Contact?', type: 'radio' },
  ],

  /* ───────────────────────── MVA (MOTOR VEHICLE ACCIDENT) ──────── */
  'MVA': [
    { key: 'Accident Date', label: 'Date Of Accident', type: 'date', required: true },
    { key: 'Accident Location', label: 'Accident Location (City / State)', type: 'text', required: true },
    { key: 'Vehicle Type', label: 'Type Of Accident', type: 'radio', required: true, options: [
        { label: 'Car', value: 'Car' },
        { label: 'Truck / Commercial Vehicle', value: 'Truck / Commercial Vehicle' },
        { label: 'Motorcycle', value: 'Motorcycle' },
        { label: 'Rideshare', value: 'Rideshare' },
        { label: 'Pedestrian', value: 'Pedestrian' },
        { label: 'Bicycle', value: 'Bicycle' },
        { label: 'Other', value: 'Other' }
      ]
    },
    { key: 'Role In Accident', label: 'Were You The Driver, Passenger, Or Pedestrian?', type: 'radio', required: true, options: [
        { label: 'Driver', value: 'Driver' },
        { label: 'Passenger', value: 'Passenger' },
        { label: 'Pedestrian', value: 'Pedestrian' }
      ]
    },
    { key: 'At Fault', label: 'Was The Other Party At Fault?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' },
        { label: 'Unsure', value: 'Unsure' }
      ]
    },
    { key: 'Police Report', label: 'Was A Police Report Filed?', type: 'radio', options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    },
    { key: 'Injuries', label: 'Injuries Sustained', type: 'textarea', required: true },
    { key: 'Medical Treatment', label: 'Received Medical Treatment Within 14 Days?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    },
    { key: 'Hospital Name', label: 'Hospital / Treating Provider', type: 'text' },
    { key: 'Other Party Insurance', label: "Other Party's Insurance Company", type: 'text' },
    { key: 'Attorney', label: 'Are You Currently Represented By An  Attorney?', type: 'radio', required: true, options: [
        { label: 'Yes', value: 'Yes' },
        { label: 'No', value: 'No' }
      ]
    }
  ]
};

DYNAMIC_FIELDS['Juvenile Detention Center (JDC)'] = DYNAMIC_FIELDS['Illinois Abuse'];

/* ───────────── STANDARD CASE INTAKE (shared question set) ─────────
 * First/last name, street address, phone, email and DOB live on the
 * lead form; these are the remaining contact, case, diagnosis, POA
 * and victim questions.
 */
const STANDARD_CASE_INTAKE: (typeof DYNAMIC_FIELDS)[string] = [
  // Contact details not covered by the core lead form
  { key: 'Middle Name', label: 'Middle Name', type: 'text' },
  { key: 'City', label: 'City', type: 'text' },
  { key: 'State', label: 'State', type: 'text' },
  { key: 'Gender', label: 'Gender', type: 'radio', options: [
      { label: 'Male', value: 'Male' },
      { label: 'Female', value: 'Female' },
      { label: 'Other', value: 'Other' }
    ]
  },
  { key: 'Area Code', label: 'Area Code', type: 'text' },

  // Case information
  { key: 'Case Number', label: 'Case Number', type: 'text' },
  { key: 'Date First Exposure', label: 'Date First Exposure', type: 'date' },
  { key: 'Date Last Exposure', label: 'Date Last Exposure', type: 'date' },
  { key: 'Description', label: 'Description', type: 'textarea' },

  // Diagnosis information
  { key: 'Diagnosis', label: 'Diagnosis', type: 'text' },
  { key: 'Diagnosis Year', label: 'Diagnosis Year', type: 'date' },
  { key: "Diagnosing Doctor's Name", label: "Diagnosing Doctor's Name", type: 'text' },
  { key: "Treating Doctor's Name", label: "Treating Doctor's Name", type: 'text' },
  { key: "Diagnosing Hospital's Name", label: "Diagnosing Hospital's Name", type: 'text' },
  { key: 'Treating Facility Name', label: 'Treating Facility Name', type: 'text' },
  { key: "Diagnosing Hospital's Address", label: "Diagnosing Hospital's Address", type: 'text' },
  { key: 'Treating Facility Address', label: 'Treating Facility Address', type: 'text' },
  { key: 'Diagnosing Facility Phone Number', label: 'Diagnosing Facility Phone Number', type: 'phone' },
  { key: 'Treating Facility Phone Number', label: 'Treating Facility Phone Number', type: 'phone' },

  // POA
  { key: 'Power Of Attorney', label: 'Power Of Attorney (POA)', type: 'text' },

  // Victim
  { key: 'Victim Name', label: 'Victim Name', type: 'text' },
  { key: 'Victim Full Name', label: 'Victim Full Name', type: 'text' },
  { key: 'Victim Last Name', label: 'Victim Last Name', type: 'text' },
  { key: 'Victim DOB', label: 'Victim DOB', type: 'date' },
  { key: 'Victim DOD', label: 'Victim DOD', type: 'date' },
];

/** Torts where every question, including the core contact fields
 *  (name, email, phone, DOB, address), is optional. */
export const ALL_OPTIONAL_TYPES = new Set(['Bard Port', 'Lung Cancer', 'Chlorpyrifos', 'AirTag', 'JDC PA']);

for (const tort of ALL_OPTIONAL_TYPES) {
  DYNAMIC_FIELDS[tort] = STANDARD_CASE_INTAKE;
}
