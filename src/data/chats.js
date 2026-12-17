export const DEFAULT_CHAT_ID = 'dianne-russell'

export const FALLBACK_PROFILE_ID = 1

const hello = {
  from: 'them',
  text: "Hello there! How's everything",
  time: '8:00PM',
  day: 'Today',
}

function makeChat(id, name, avatar, extra = {}) {
  return {
    id,
    name,
    avatar,
    online: true,
    unread: 0,
    time: '2 mins',
    preview: "Hello there! How's everything",
    messages: [{ ...hello, id: `${id}-1` }],
    ...extra,
  }
}

const dianneMessages = [
  { id: 'd1', from: 'me', text: 'Please give me my daily rountine for my health and excise', time: '8:00PM', day: 'Yesterday' },
  { id: 'd2', from: 'them', text: 'Sure, Here are some of the daily routine that you can follow.', time: '8:00PM', day: 'Yesterday' },
  { id: 'd3', from: 'me', text: 'Thank you', time: '8:00PM', day: 'Yesterday' },
  { id: 'd4', from: 'them', text: 'Hey Jacob! By voice assistance i will track your nutrition record.', time: '8:00PM', day: 'Today' },
  { id: 'd5', from: 'me', text: 'Please give me my daily rountine for my health and excise', time: '9:00PM', day: 'Today' },
  { id: 'd6', from: 'them', text: 'Sure, Here are some of the daily routine that you can follow.', time: '8:00PM', day: 'Today' },
  { id: 'd7', from: 'me', text: 'Thank you', time: '8:00PM', day: 'Today' },
  { id: 'd8', from: 'me', text: 'Please give me my daily rountine for my health and excise', time: '9:00PM', day: 'Today' },
]

export const seedChats = [
  makeChat('ronald-richards', 'Ronald Richards', 'ronald', { unread: 4 }),
  makeChat('dianne-russell', 'Dianne Russell', 'dianne', { unread: 4, messages: dianneMessages }),
  makeChat('arlene-mccoy', 'Arlene McCoy', 'arlene'),
  makeChat('kristin-watson', 'Kristin Watson', 'kristin', { online: false }),
  makeChat('savannah-nguyen', 'Savannah Nguyen', 'savannah'),
  makeChat('floyd-miles', 'Floyd Miles', 'floyd'),
  makeChat('kathryn-murphy', 'Kathryn Murphy', 'kathryn', { online: false }),
  makeChat('darlene-robertson', 'Darlene Robertson', 'darlene', { online: false }),
  makeChat('guy-hawkins', 'Guy Hawkins', 'guy'),
  makeChat('eleanor-pena', 'Eleanor Pena', 'eleanor', { online: false }),
  makeChat('jane-cooper', 'Jane Cooper', 'jane'),
]
