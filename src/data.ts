// All numbers the scripts draw from. Copy lives in index.html so the page reads without JavaScript.

export type Pal = Record<string, string | number>;

// Hero: the valley at four times of day. t = 0 dawn, .33 midday, .66 golden hour, 1 night.
export const TIME_KEYS = [0, 0.33, 0.66, 1];
export const TIME_PAL: Pal[] = [
  { sky1: '#C9D5E0', sky2: '#EBD8CF', far: '#A3ADBD', far2: '#8D9BA8', snow: '#F5E3DB', capO: 1, mistO: .85, forest: '#3E5753', tree: '#304744', meadow: '#7E9C86', hay: '#C8B878', hayO: 0, bloomO: .25, lake1: '#DCE0E0', lake2: '#C3CED1', near: '#6C8F76', near2: '#789A80', snowG: 0, wood: '#5A4636', roof: '#47423F', win: '#F6D79A', winO: .45, starsO: 0, sunC: '#F7CBA8', sunO: .95, ink: '#17251E', bg: '#EDF1EC', scrimA: .55, scrimC: '#EDF1EC', fog: '#F4F6F1' },
  { sky1: '#9CC3E2', sky2: '#EEF3EE', far: '#89A1B5', far2: '#6E899B', snow: '#FFFFFF', capO: 1, mistO: 0, forest: '#2E5A3C', tree: '#224A30', meadow: '#8CC05A', hay: '#D8C060', hayO: 0, bloomO: .55, lake1: '#8ED0CA', lake2: '#5BB2AE', near: '#79AF4A', near2: '#86BA55', snowG: 0, wood: '#6E4A30', roof: '#4A3F38', win: '#F6D79A', winO: 0, starsO: 0, sunC: '#FFEBB0', sunO: 1, ink: '#17251E', bg: '#EDF1EC', scrimA: .5, scrimC: '#EDF1EC', fog: '#F4F6F1' },
  { sky1: '#8DA7C6', sky2: '#F2C399', far: '#A7918C', far2: '#897870', snow: '#F9D5B8', capO: 1, mistO: .15, forest: '#3A4A2C', tree: '#2D3C22', meadow: '#B5A653', hay: '#D8B860', hayO: 0, bloomO: .3, lake1: '#E3B78C', lake2: '#B79A82', near: '#9A9244', near2: '#A69E4D', snowG: 0, wood: '#7A4A2A', roof: '#45362E', win: '#FFD08A', winO: .55, starsO: 0, sunC: '#FFB46A', sunO: 1, ink: '#1E1A14', bg: '#F4E8DA', scrimA: .5, scrimC: '#F4E8DA', fog: '#F6E6D6' },
  { sky1: '#060F1C', sky2: '#1A2A3A', far: '#1F2C3A', far2: '#172330', snow: '#8E9DAC', capO: .85, mistO: .12, forest: '#0F1B16', tree: '#0A1410', meadow: '#17251B', hay: '#2A2A1E', hayO: 0, bloomO: 0, lake1: '#1A2A38', lake2: '#0E1822', near: '#101C14', near2: '#132017', snowG: 0, wood: '#241B15', roof: '#1C1714', win: '#FFC768', winO: 1, starsO: 1, sunC: '#E6EDF4', sunO: 1, ink: '#EEF2EC', bg: '#101A22', scrimA: .5, scrimC: '#08101C', fog: '#3A4A55' }
];
export const TIME_FOG = [1, 0.06, 0.22, 0.3];
// clock: t to minutes after midnight
export const TIME_MIN = [[0, 390], [0.33, 750], [0.66, 1170], [1, 1350]];
export const TIME_LABEL: [number, string][] = [
  [480, 'Mist on the lake'], [600, 'Milking done, coffee outside'], [960, 'Sun on the meadow'],
  [1110, 'Cows heading in'], [1230, 'Golden hour on the peaks'], [1440, 'Stars over the peaks']
];

// Seasons: same valley, four seasons.
export const SEASON_PAL: Pal[] = [
  { sky1: '#C5DBEA', sky2: '#F3F2EA', far: '#9FB3C2', far2: '#86A0B0', snow: '#FFFFFF', capO: 1, mistO: .1, forest: '#2F5A3E', tree: '#244A32', meadow: '#94C266', hay: '#D7BE6A', hayO: 0, bloomO: 1, lake1: '#9AD2CC', lake2: '#6FB5B0', near: '#8DBA62', near2: '#97C26A', snowG: 0, wood: '#6E4A30', roof: '#4A3F38', win: '#F6D79A', winO: 0, starsO: 0, sunC: '#FFEBB0', sunO: 0, leaf: '#A6C96A', leafO: 1, trunk: '#4A3A30' },
  { sky1: '#AFD0E6', sky2: '#F2EEDC', far: '#93AAB8', far2: '#7B95A6', snow: '#FFFFFF', capO: .5, mistO: 0, forest: '#2A5236', tree: '#1F432A', meadow: '#C8B65E', hay: '#E2C870', hayO: 1, bloomO: .2, lake1: '#7FC6C2', lake2: '#5AAEAA', near: '#7DAF4E', near2: '#88B858', snowG: 0, wood: '#6E4A30', roof: '#4A3F38', win: '#F6D79A', winO: 0, starsO: 0, sunC: '#FFEBB0', sunO: 0, leaf: '#5E8F3E', leafO: 1, trunk: '#4A3A30' },
  { sky1: '#D2D7D6', sky2: '#EAECE8', far: '#B0B9BC', far2: '#9AA6AA', snow: '#F4F6F6', capO: .85, mistO: .9, forest: '#4B6650', tree: '#3E5843', meadow: '#A3A877', hay: '#B9AE80', hayO: .25, bloomO: 0, lake1: '#C8D4D2', lake2: '#B4C4C2', near: '#9AA77A', near2: '#A3AE82', snowG: 0, wood: '#5E4232', roof: '#47403C', win: '#F6D79A', winO: .25, starsO: 0, sunC: '#FFEBB0', sunO: 0, leaf: '#D9A93A', leafO: 1, trunk: '#4A3A30' },
  { sky1: '#B7CDDE', sky2: '#F2F6F8', far: '#B9C9D5', far2: '#A5B8C6', snow: '#FFFFFF', capO: 1, mistO: .25, forest: '#43605A', tree: '#38544E', meadow: '#E9EFF1', hay: '#E9EFF1', hayO: 0, bloomO: 0, lake1: '#BCD0DA', lake2: '#9DB7C4', near: '#E6EDF0', near2: '#EEF3F5', snowG: 1, wood: '#5A4030', roof: '#E8EEF1', win: '#FFD08A', winO: .6, starsO: 0, sunC: '#FFEBB0', sunO: 0, leaf: '#7A6450', leafO: .35, trunk: '#5A4638' }
];

export const MAP_PINS: [string, string, string, number, number][] = [
  ['1', 'Reception and farm kitchen', '', 300, 150],
  ['2', 'Les Granges and the Mazot', '2 min', 190, 260],
  ['3', 'Sheep barn and the Hayloft', '4 min', 300, 440],
  ['4', 'Small-animal house', '5 min', 430, 470],
  ['5', 'Jetty and the Boathouse', '6 min', 560, 390],
  ['6', 'Path to the alpage', '40 min', 700, 160],
  ['7', "Chalet d'Alpage", '12 min', 470, 90],
  ['8', 'Fire pit', '3 min', 245, 350]
];

export const MIST = [9, 8, 10, 12, 9, 6, 5, 7, 14, 20, 22, 13];

// Travel times in minutes
export const TRAVEL: [string, number, boolean][] = [
  ['Chambéry station', 40, true], ['Annecy', 50, false], ['Grenoble', 80, false],
  ['Geneva airport', 90, false], ['Lyon', 120, false], ['Turin', 190, false]
];
