
import {
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  Wallet,
  Landmark,
  File,
  Users,
  BarChart,
  User,
  type LucideIcon,
  Shield,
} from 'lucide-react';

export const beneficiaryStats = [
  {
    name: 'Pending Applications',
    value: '2',
    icon: Clock,
  },
  {
    name: 'Verified Applications',
    value: '5',
    icon: CheckCircle2,
  },
  {
    name: 'Funds Disbursed',
    value: '₹ 45,000',
    icon: Landmark,
  },
  {
    name: 'Grievances Raised',
    value: '1',
    icon: FileText,
  },
];

export const fundHistory = [
  {
    id: 'TXN789012',
    scheme: 'Maternity Benefit',
    date: '2024-07-15',
    amount: '₹ 6,000',
    status: 'Received',
  },
  {
    id: 'TXN456789',
    scheme: 'PM-KISAN',
    date: '2024-06-20',
    amount: '₹ 2,000',
    status: 'Received',
  },
  {
    id: 'TXN123456',
    scheme: 'Student Scholarship',
    date: '2024-05-01',
    amount: '₹ 12,000',
    status: 'Received',
  },
];

export const coordinatorStats = [
  { name: 'Total Applications', value: '582', icon: File },
  { name: 'Pending Verification', value: '74', icon: Clock },
  { name: 'Approved', value: '450', icon: CheckCircle2 },
  { name: 'Rejected', value: '58', icon: XCircle },
];

export const applications = [
  {
    id: 'APP-0817',
    name: 'Aarav Sharma',
    scheme: 'PM-KISAN',
    submitted: '2024-07-28',
    risk: 'High (92%)',
    status: 'Pending',
  },
  {
    id: 'APP-0816',
    name: 'Priya Patel',
    scheme: 'Maternity Benefit',
    submitted: '2024-07-27',
    risk: 'Low (15%)',
    status: 'Pending',
  },
  {
    id: 'APP-0815',
    name: 'Rohan Mehta',
    scheme: 'Student Scholarship',
    submitted: '2024-07-27',
    risk: 'Medium (45%)',
    status: 'Pending',
  },
  {
    id: 'APP-0812',
    name: 'Sunita Devi',
    scheme: 'Pension Scheme',
    submitted: '2024-07-25',
    risk: 'Low (8%)',
    status: 'Approved',
  },
  {
    id: 'APP-0811',
    name: 'Vikram Singh',
    scheme: 'PM-KISAN',
    submitted: '2024-07-24',
    risk: 'Low (22%)',
    status: 'Approved',
  },
];

export const disbursalData = [
  { month: 'Jan', disbursed: 4000, pending: 2400 },
  { month: 'Feb', disbursed: 3000, pending: 1398 },
  { month: 'Mar', disbursed: 5000, pending: 9800 },
  { month: 'Apr', disbursed: 4780, pending: 3908 },
  { month: 'May', disbursed: 3890, pending: 4800 },
  { month: 'Jun', disbursed: 4390, pending: 3800 },
  { month: 'Jul', disbursed: 5490, pending: 4300 },
];

export const adminStats = [
  { name: 'Total Funds Disbursed', value: '₹ 1.25 Cr', icon: Landmark },
  { name: 'Pending Signature', value: '₹ 15.4 Lakhs', icon: Clock },
  { name: 'Coordinators Active', value: '28', icon: Users },
  { name: 'High-Risk Flags', value: '12', icon: Shield },
];

export const coordinators = [
  {
    id: 'COORD-01',
    name: 'Anjali Desai',
    district: 'Mumbai',
    appsProcessed: 1240,
    status: 'Active',
  },
  {
    id: 'COORD-02',
    name: 'Rajesh Kumar',
    district: 'Delhi',
    appsProcessed: 980,
    status: 'Active',
  },
  {
    id: 'COORD-03',
    name: 'Suresh Patil',
    district: 'Pune',
    appsProcessed: 1520,
    status: 'Inactive',
  },
];

export const auditorStats = [
  { name: 'Transactions Audited', value: '1,25,890', icon: FileText },
  { name: 'Anomalies Found', value: '214', icon: Shield },
  { name: 'Reports Generated', value: '42', icon: BarChart },
  { name: 'Explainable AI Insights', value: '78', icon: User },
];

export const ledgerData = [
  {
    hash: '0xabc...def',
    timestamp: '2024-07-29 10:05:12',
    type: 'DISBURSAL',
    details: '₹2000 to A/C XXXX1234 for PM-KISAN',
    risk: 'Low',
  },
  {
    hash: '0x123...456',
    timestamp: '2024-07-29 09:45:30',
    type: 'APPROVAL',
    details: 'APP-0812 approved by Rajesh Kumar',
    risk: 'N/A',
  },
  {
    hash: '0x789...abc',
    timestamp: '2024-07-28 18:22:01',
    type: 'APPLICATION',
    details: 'APP-0817 submitted by Aarav Sharma',
    risk: 'High',
  },
  {
    hash: '0xdef...ghi',
    timestamp: '2024-07-28 14:10:55',
    type: 'REJECTION',
    details: 'APP-0755 rejected by Sanjay Verma',
    risk: 'Medium',
  },
  {
    hash: '0xghi...jkl',
    timestamp: '2024-07-28 11:30:00',
    type: 'DISBURSAL',
    details: '₹5000 to A/C XXXX5678 for Maternity Benefit',
    risk: 'Low',
  },
  {
    hash: '0xjkl...mno',
    timestamp: '2024-07-27 16:00:00',
    type: 'FLAG_RISK',
    details: 'System flagged APP-0921 (Geeta Devi) for manual review. Risk: 78%',
    risk: 'High',
  },
];

export const superAdminStats = [
    { name: 'Active Users', value: '1,45,234', icon: Users },
    { name: 'API Status', value: 'All Green', icon: CheckCircle2, color: 'text-green-500' },
    { name: 'System Load', value: 'Optimal', icon: BarChart },
    { name: 'Security Events', value: '2', icon: Shield },
]

export const availableSchemes = [
    {
        id: 'scheme-poa-rules',
        name: 'PoA Rules, 1995 – Rule 12(4) & Annexure I',
        purpose: 'Prescribes monetary relief / compensation for victims of atrocities under SC/ST (PoA) Act',
        notes: 'Central relief schedule: ₹85,000 to ₹8,25,000 (depending on offence). Sources: Social Justice, Press Information Bureau',
        eligibility: 'Victim must be a member of a Scheduled Caste or a Scheduled Tribe. An FIR must be registered for an offence listed in the PoA Act.',
        documentsRequired: ['FIR Copy or Incident Description', 'Caste Certificate', 'Medical Report (if applicable)', 'Court Orders (if any)'],
    },
    {
        id: 'scheme-ambedkar-relief',
        name: 'Dr. Ambedkar National Relief to SC/ST Victims',
        purpose: 'Provides instant monetary relief for heinous offences (murder, rape, arson, permanent disability)',
        notes: 'Up to ₹5,00,000 in addition to normal relief under PoA Rules. Source: cvmc.in',
        eligibility: 'Victim must be an SC/ST member who has suffered a heinous crime as defined by the scheme.',
        documentsRequired: ['FIR Copy or Incident Description', 'Caste Certificate', 'Death Certificate / Disability Certificate'],
    },
    {
        id: 'scheme-pcr-central-assistance',
        name: 'Central Assistance for PCR / PoA Acts',
        purpose: 'Financial support / central assistance to States/UTs to strengthen enforcement, judicial infrastructure, etc.',
        notes: 'The scheme supports implementation of PCR Act and PoA Act. Source: Social Justice',
        eligibility: 'This is a state-level scheme, not for direct application by individuals. It is used by state governments to improve their systems.',
        documentsRequired: [],
    },
    {
        id: 'scheme-victim-compensation-general',
        name: 'Victim Compensation Scheme (General)',
        purpose: 'Monetary or supportive assistance to victims of various crimes, not specific to SC/ST.',
        notes: 'Tamil Nadu has its Victim Compensation Scheme for women victims / survivors of sexual assault & other crimes. Source: tnlegalservices.tn.gov.in',
        eligibility: 'Any citizen who is a victim of a crime as defined under the respective state\'s scheme.',
        documentsRequired: ['FIR Copy', 'Medical Report', 'Proof of Identity'],
    },
    {
        id: 'scheme-inter-caste',
        name: 'Inter-Caste Marriage Incentive',
        purpose: 'To encourage inter-caste marriages and reduce caste-based prejudice.',
        notes: 'Varies by state. Often requires the marriage to be registered and valid.',
        eligibility: 'One of the spouses must be from a Scheduled Caste. The marriage must be legally registered. This is often the first marriage for both spouses.',
        documentsRequired: ['Marriage Certificate', 'Caste Certificate of the SC spouse', 'Joint Photograph', 'Proof of Residence'],
    },
    {
        id: 'scheme-maharashtra-assistance',
        name: 'Financial Assistance to SC/ST Victims (Maharashtra)',
        purpose: 'Financial assistance and rehabilitation to families of SC/ST atrocity victims',
        notes: 'In Maharashtra, benefit ranging from ₹0.85 lakh to ₹8.25 lakh depending on severity. Source: Social Justice Department',
        eligibility: 'Must be a resident of Maharashtra and a victim of an atrocity under the PoA Act.',
        documentsRequired: ['FIR Copy', 'Caste Certificate', 'Domicile Certificate of Maharashtra'],
    },
    {
        id: 'scheme-haryana-relief',
        name: 'Monetary Relief to Victim of Atrocities (Haryana)',
        purpose: 'Provides financial assistance to SC atrocity victims',
        notes: 'Amounts between ₹85,000 to ₹8,25,000. Source: haryanascbc.gov.in',
        eligibility: 'Must be a resident of Haryana and a victim of an atrocity.',
        documentsRequired: ['FIR Copy', 'Caste Certificate', 'Parivar Pehchan Patra (PPP)'],
    },
    {
        id: 'scheme-kerala-jeevanam',
        name: 'Jeevanam Self-Employment Scheme (Kerala)',
        purpose: 'Financial aid for dependents / victims to start small self-employment ventures',
        notes: 'One time aid (approx ₹20,000) to dependents of victims or seriously injured persons. Source: Wikipedia',
        eligibility: 'Dependents of victims or seriously injured persons in Kerala due to atrocities.',
        documentsRequired: ['Proof of relation to victim', 'Project proposal for venture', 'FIR Copy'],
    },
];

export const schemesMap: { [key: string]: string } = availableSchemes.reduce((acc, scheme) => {
    acc[scheme.id] = scheme.name;
    return acc;
}, {} as { [key: string]: string });

export const districts = [
    { id: 'ariyalur', name: 'Ariyalur' },
    { id: 'chengalpattu', name: 'Chengalpattu' },
    { id: 'chennai', name: 'Chennai' },
    { id: 'coimbatore', name: 'Coimbatore' },
    { id: 'cuddalore', name: 'Cuddalore' },
    { id: 'dharmapuri', name: 'Dharmapuri' },
    { id: 'dindigul', name: 'Dindigul' },
    { id: 'erode', name: 'Erode' },
    { id: 'kallakurichi', name: 'Kallakurichi' },
    { id: 'kanchipuram', name: 'Kanchipuram' },
    { id: 'kanyakumari', name: 'Kanyakumari' },
    { id: 'karur', name: 'Karur' },
    { id: 'krishnagiri', name: 'Krishnagiri' },
    { id: 'madurai', name: 'Madurai' },
    { id: 'mayiladuthurai', name: 'Mayiladuthurai' },
    { id: 'nagapattinam', name: 'Nagapattinam' },
    { id: 'namakkal', name: 'Namakkal' },
    { id: 'nilgiris', name: 'Nilgiris' },
    { id: 'perambalur', name: 'Perambalur' },
    { id: 'pudukkottai', name: 'Pudukkottai' },
    { id: 'ramanathapuram', name: 'Ramanathapuram' },
    { id: 'ranipet', name: 'Ranipet' },
    { id: 'salem', name: 'Salem' },
    { id: 'sivaganga', name: 'Sivaganga' },
    { id: 'tenkasi', name: 'Tenkasi' },
    { id: 'thanjavur', name: 'Thanjavur' },
    { id: 'theni', name: 'Theni' },
    { id: 'thoothukudi', name: 'Thoothukudi' },
    { id: 'tiruchirappalli', name: 'Tiruchirappalli' },
    { id: 'tirunelveli', name: 'Tirunelveli' },
    { id: 'tirupathur', name: 'Tirupathur' },
    { id: 'tiruppur', name: 'Tiruppur' },
    { id: 'tiruvallur', name: 'Tiruvallur' },
    { id: 'tiruvannamalai', name: 'Tiruvannamalai' },
    { id: 'tiruvarur', name: 'Tiruvarur' },
    { id: 'vellore', name: 'Vellore' },
    { id: 'viluppuram', name: 'Viluppuram' },
    { id: 'virudhunagar', name: 'Virudhunagar' },
];


    