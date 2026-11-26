export const paperAssets = {
  logo: '/nsbe-logo.png',
  hero: '/hero.jpg',
} as const

export type BoardMember = {
  name: string
  role: string
  degree: string
  image?: string
}

const image = (id: string) => `/people/${id}.jpg`

export const boardGroups: { title: string; members: BoardMember[] }[] = [
  { title: 'Executive Officers', members: [
    { name: 'Chamara', role: 'President', degree: 'Computer Science · Senior', image: image('3MAQ7AFR21VBSWRKD6ZWW9KMQB') },
    { name: 'Herben', role: 'Vice President', degree: 'Mechanical Engineering · Senior', image: image('0CWWQ3KA4KH9JT9FZ6T4GAQ8GX') },
    { name: 'Robson', role: 'Treasurer', degree: 'Computer Engineering · Senior', image: image('4HZTKN9FDAPC01KSNF7K2X5PX8') },
    { name: 'Elizabeth', role: 'Secretary', degree: 'Computer Science · Senior', image: image('6TREEFT1JFD1MP52S4CN73EC2H') },
  ] },
  { title: 'Operations & Governance', members: [
    { name: 'Dominic', role: 'Board Advisor', degree: 'Computer Science · Senior', image: image('5WWYX1BC7BVTCW8VZ2ZNC96SQ1') },
    { name: 'Ezai', role: 'Finance Chair', degree: 'Civil Engineering · Sophomore', image: image('0S0THJG5CJFYJ93ZQV406JNNYW') },
    { name: 'Brandon', role: 'Parliamentarian', degree: 'Mechanical Engineering · Junior', image: image('6JJY0CVVGKSGMMNKZRWN3AP951') },
  ] },
  { title: 'Academics & Development', members: [
    { name: 'Timothy Weathers', role: 'Academic Excellence Chair', degree: 'Electrical Engineering · Sophomore', image: image('4WKQN9PA0S2S3Z9XA2TDGB23HZ') },
    { name: 'Evary', role: 'NLI Chair', degree: 'Computer Engineering · Senior', image: image('7NC0ZTNC9CZFB4VE5QCBMW8MXE') },
    { name: 'Bianca Guillaume', role: 'Professional Development Chair', degree: 'Computer Science · Junior', image: image('721MTDZVN9625XN98C2YK03J13') },
    { name: 'Kyle Francis', role: 'Technical Chair', degree: 'Computer Science · Senior', image: image('173J4WXTV0QNS6Y11HYSSPH9CT') },
    { name: 'Gutenberg', role: 'Technical Chair', degree: 'Computer Science · Senior', image: image('2DR0KZNWF4BEQAB65Z2BMSR4Y6') },
  ] },
  { title: 'Programs & Outreach', members: [
    { name: 'Jesslynn', role: 'Convention Chair', degree: 'Biomedical Engineering · Graduate', image: image('4F32MJ5TW4WNF7FR7HNB9RRB86') },
    { name: 'Michaelle Blaise', role: 'PCI Chair', degree: 'Civil Engineering · Junior', image: image('5KWHRJNZWG3Q3FP31ST9KKG1FE') },
    { name: 'Jonathan', role: 'Engineering Diversity Chair', degree: 'Mechanical Engineering · Senior' },
    { name: 'Joseph Oche', role: 'International Diversity Chair', degree: 'Mechanical Engineering · Senior', image: image('1ZR3RS48Z4WNB0ET2SB85WRB8Y') },
    { name: 'Jayden Josue', role: 'Membership Chair', degree: 'Mechanical Engineering · Junior', image: image('0B6KRYMXV09NB7672SJAZPGXDY') },
  ] },
  { title: 'Media & Technology', members: [
    { name: 'Teylor', role: 'Communications Chair', degree: 'Computer Science · Senior', image: image('532KWR4XX85QV6Q71198FQ05BY') },
    { name: 'Richelle W.', role: 'Public Relations Chair', degree: 'Computer Science · Graduate', image: image('38SCB5JQ4Z9BER18TEE7A7FRPN') },
    { name: 'Christopher M.', role: 'Social Media Chair', degree: 'Computer Science · Senior', image: image('6N83HTXR9W5ZNBTA4BYVMP8DRJ') },
    { name: 'Justin E.', role: 'Historian', degree: 'Electrical Engineering · Junior', image: image('59JRNHHXA2PW293ZNKG2EGMFRC') },
    { name: 'Ritchy Hisne', role: 'Technology Chair', degree: 'Mechanical Engineering · Senior', image: image('53JH8W5ZT0FMF8PF2SDBKRG1D6') },
  ] },
  { title: 'Senators', members: [
    { name: 'Luke', role: 'Senator', degree: 'Electrical Engineering · Junior', image: image('5BA0JGN1SC673E7A0XW9ZJ82BY') },
    { name: 'Shermie Paul', role: 'Senator', degree: 'Computer Engineering · Senior', image: image('4QEBWVRYV6HM0CZTMHTK9KXHER') },
  ] },
]
